"""Tests for STUDIO-T58 Film Studio: Kinopoisk parsing, journal DB, cover export, and SSRF guard."""

import base64
import json

import httpx
import pytest
from fastapi.testclient import TestClient

from studio_t58.auth import YouTubeAuth
from studio_t58.config import AppPaths, ConfigStore
from studio_t58.db import Database
from studio_t58.kinopoisk import (
    KinopoiskClient,
    KinopoiskError,
    format_film_description,
    parse_age_rating,
    parse_duration_minutes,
    parse_kp_rating,
    parse_kp_year,
)
from studio_t58.manager import UploadManager
from studio_t58.server import create_app


class DummyAuth(YouTubeAuth):
    def __init__(self, tmp_path):
        super().__init__(tmp_path / "secrets.json", tmp_path / "token.json")

    def status(self, fetch_channel: bool = False):
        return {
            "has_secrets": False,
            "authenticated": False,
            "channel": None,
            "error": None,
        }


def _mock_kp_transport(request: httpx.Request) -> httpx.Response:
    url = str(request.url)
    if "/api/v2.1/films/search-by-keyword" in url:
        return httpx.Response(
            200,
            json={
                "keyword": "Железный человек",
                "films": [
                    {
                        "filmId": 61237,
                        "nameRu": "Железный человек",
                        "nameEn": "Iron Man",
                        "year": "2008",
                        "rating": "8.0",
                        "filmLength": "02:06",
                        "genres": [{"genre": "фантастика"}, {"genre": "боевик"}],
                        "countries": [{"country": "США"}],
                        "posterUrl": "https://example.com/poster.jpg",
                        "posterUrlPreview": "https://example.com/poster_small.jpg",
                        "description": "Тони Старк строит костюм.",
                    }
                ],
            },
        )
    if url.endswith("/api/v2.2/films/61237"):
        return httpx.Response(
            200,
            json={
                "kinopoiskId": 61237,
                "nameRu": "Железный человек",
                "nameOriginal": "Iron Man",
                "year": 2008,
                "ratingKinopoisk": 8.0,
                "ratingImdb": 7.9,
                "filmLength": 126,
                "ratingAgeLimits": "age12",
                "slogan": "Героями становятся",
                "shortDescription": "Блокбастер, запустивший киновселенную Marvel",
                "description": "Миллиардер Тони Старк попадает в плен и создает броню.",
                "posterUrl": "https://example.com/poster.jpg",
                "coverUrl": "https://example.com/cover.jpg",
                "genres": [{"genre": "фантастика"}, {"genre": "боевик"}],
                "countries": [{"country": "США"}],
                "webUrl": "https://www.kinopoisk.ru/film/61237/",
            },
        )
    if "/api/v1/staff" in url:
        return httpx.Response(
            200,
            json=[
                {"nameRu": "Джон Фавро", "professionKey": "DIRECTOR"},
                {"nameRu": "Роберт Дауни мл.", "professionKey": "ACTOR"},
                {"nameRu": "Джефф Бриджес", "professionKey": "ACTOR"},
            ],
        )
    if "/api/v2.2/films/61237/images" in url:
        return httpx.Response(
            200,
            json={
                "total": 1,
                "items": [
                    {
                        "imageUrl": "https://example.com/still1.jpg",
                        "previewUrl": "https://example.com/still1_sm.jpg",
                    }
                ],
            },
        )
    return httpx.Response(404, json={"message": "Not found"})


def test_kp_parsers_and_description_formatter():
    assert parse_kp_rating("8.0") == 8.0
    assert parse_kp_rating("99%") is None
    assert parse_kp_rating("null") is None
    assert parse_kp_year("2008") == 2008
    assert parse_kp_year("null") is None
    assert parse_duration_minutes("02:06") == 126
    assert parse_duration_minutes(126) == 126
    assert parse_age_rating("age16") == "16+"

    desc_ru = format_film_description(
        {
            "title_ru": "Железный человек",
            "title_orig": "Iron Man",
            "year": 2008,
            "directors": "Джон Фавро",
            "genres": "фантастика, боевик",
            "countries": "США",
            "duration_min": 126,
            "age_rating": "12+",
            "actors": "Роберт Дауни мл., Джефф Бриджес",
            "rating_kp": 8.0,
            "rating_imdb": 7.9,
            "user_rating": 9.0,
            "description": "Описание фильма.",
            "user_notes": "Отличный старт.",
        },
        "ru",
    )
    assert "Железный человек (Iron Man) [2008]" in desc_ru
    assert "Режиссёр: Джон Фавро" in desc_ru
    assert "В ролях: Роберт Дауни мл., Джефф Бриджес" in desc_ru
    assert "Хронометраж: 2 ч 06 мин (12+)" in desc_ru
    assert "Моя оценка 9/10" in desc_ru
    assert "Отличный старт." in desc_ru


def test_image_proxy_blocks_private_addresses(tmp_path):
    kp = KinopoiskClient(tmp_path / "cache")
    with pytest.raises(KinopoiskError):
        kp.fetch_image_cached("http://127.0.0.1:8765/secret.png")
    with pytest.raises(KinopoiskError):
        kp.fetch_image_cached("http://localhost/test.jpg")
    with pytest.raises(KinopoiskError):
        kp.fetch_image_cached("file:///etc/passwd")


def test_studio_api_end_to_end_search_journal_export_and_apply(tmp_path):
    paths = AppPaths.from_root(tmp_path)
    cfg = ConfigStore(paths.config_file)
    cfg.update(kinopoisk_api_key="test-key-placeholder")
    db = Database(paths.db_file)
    auth = DummyAuth(tmp_path)
    manager = UploadManager(db, cfg, auth)
    mock_http = httpx.Client(transport=httpx.MockTransport(_mock_kp_transport))
    kp = KinopoiskClient(paths.cache_dir, http_client=mock_http)

    app = create_app(
        paths=paths,
        db=db,
        config_store=cfg,
        auth=auth,
        manager=manager,
        kinopoisk=kp,
    )
    client = TestClient(app)

    # 1. Search
    r_search = client.get("/api/studio/search", params={"q": "Железный человек"})
    assert r_search.status_code == 200
    body = r_search.json()
    assert body["source"] == "kinopoisk"
    assert body["items"][0]["kinopoisk_id"] == 61237

    # 2. Full details
    r_detail = client.get("/api/studio/film/61237")
    assert r_detail.status_code == 200
    film = r_detail.json()
    assert film["directors"] == "Джон Фавро"
    assert "Роберт Дауни мл." in film["actors"]
    assert len(film["stills"]) == 2  # coverUrl + still1
    assert "Режиссёр: Джон Фавро" in film["formatted_description_ru"]

    # 3. Save to screening journal
    film["user_rating"] = 9.0
    film["watch_status"] = "watched"
    film["user_notes"] = "Классика"
    film["cover_settings"] = {"preset": "editorial", "posterSide": "right"}
    r_save = client.post("/api/studio/films", json=film)
    assert r_save.status_code == 200
    saved = r_save.json()["film"]
    assert saved["id"] is not None
    assert saved["user_rating"] == 9.0
    assert saved["cover_settings"]["preset"] == "editorial"
    assert r_save.json()["stats"]["total"] == 1
    assert r_save.json()["stats"]["counts"]["watched"] == 1

    # 4. Export cover PNG to disk
    tiny_png = base64.b64encode(
        b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x01\x00\x00\x00\x01"
        b"\x08\x02\x00\x00\x00\x90wS\xde\x00\x00\x00\x0cIDATx\x9cc```\x00\x00"
        b"\x00\x04\x00\x01\xf6\x178U\x00\x00\x00\x00IEND\xaeB`\x82"
    ).decode("ascii")
    r_exp = client.post(
        "/api/studio/export-cover",
        json={
            "data_url": f"data:image/png;base64,{tiny_png}",
            "filename": "Iron_Man_2008",
            "film_id": saved["id"],
        },
    )
    assert r_exp.status_code == 200
    exp = r_exp.json()
    assert exp["filename"] == "Iron_Man_2008.png"
    assert exp["yt_limit_ok"] is True
    assert (paths.covers_dir / "Iron_Man_2008.png").exists()

    # 5. Apply metadata to a catalog video
    vid = db.upsert_scanned_file(
        str(tmp_path / "iron_man_review.mp4"),
        "iron_man_review.mp4",
        "iron_man_review",
        1024,
        100.0,
    )
    r_apply = client.post(
        "/api/studio/apply-to-video",
        json={
            "video_id": vid["id"],
            "title": "Железный человек (2008)",
            "description": film["formatted_description_ru"],
            "tags": "Железный человек, 2008, фантастика",
            "film_id": saved["id"],
        },
    )
    assert r_apply.status_code == 200
    updated_vid = db.get_video(vid["id"])
    assert updated_vid["title"] == "Железный человек (2008)"
    assert "Джон Фавро" in updated_vid["description"]

    # 6. Delete film from journal
    r_del = client.delete(f"/api/studio/films/{saved['id']}")
    assert r_del.status_code == 200
    assert r_del.json()["stats"]["total"] == 0

    mock_http.close()
    manager.shutdown()
