"""Kinopoisk Unofficial API client, no-key fallback search, and cached image fetcher."""

from __future__ import annotations

import hashlib
import ipaddress
import logging
import re
import socket
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

import httpx

logger = logging.getLogger("studio_t58.kinopoisk")

KP_BASE_URL = "https://kinopoiskapiunofficial.tech"
MAX_IMAGE_BYTES = 15 * 1024 * 1024  # 15 MB
DEFAULT_TIMEOUT = 15.0

ALLOWED_IMAGE_TYPES = {
    "image/jpeg": ".jpg",
    "image/jpg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/gif": ".gif",
}


class KinopoiskError(RuntimeError):
    """Raised when Kinopoisk API request fails or returns an error status."""

    def __init__(self, message: str, status_code: int = 400):
        super().__init__(message)
        self.status_code = status_code


def parse_kp_rating(value: Any) -> float | None:
    """Parse Kinopoisk/IMDb rating values safely, ignoring percentages and nulls."""
    if value is None:
        return None
    if isinstance(value, (int, float)):
        val = float(value)
        return round(val, 1) if 0.0 < val <= 10.0 else None
    text = str(value).strip()
    if not text or text.lower() in ("null", "none", "n/a") or "%" in text:
        return None
    try:
        val = float(text.replace(",", "."))
        return round(val, 1) if 0.0 < val <= 10.0 else None
    except ValueError:
        return None


def parse_kp_year(value: Any) -> int | None:
    if value is None:
        return None
    if isinstance(value, int):
        return value if 1880 <= value <= 2100 else None
    m = re.search(r"(18|19|20)\d{2}", str(value))
    if not m:
        return None
    yr = int(m.group(0))
    return yr if 1880 <= yr <= 2100 else None


def parse_duration_minutes(value: Any) -> int | None:
    """Convert either integer minutes (126) or 'HH:MM' ('02:06') into minutes."""
    if value is None:
        return None
    if isinstance(value, int):
        return value if value > 0 else None
    text = str(value).strip()
    if not text or text.lower() in ("null", "none"):
        return None
    if ":" in text:
        parts = text.split(":")
        try:
            hours = int(parts[0])
            mins = int(parts[1])
            total = hours * 60 + mins
            return total if total > 0 else None
        except (ValueError, IndexError):
            return None
    try:
        mins = int(text)
        return mins if mins > 0 else None
    except ValueError:
        return None


def parse_age_rating(value: Any) -> str:
    if not value:
        return ""
    m = re.search(r"(\d+)", str(value))
    return f"{m.group(1)}+" if m else ""


def format_duration_ru(minutes: int | None) -> str:
    if not minutes or minutes <= 0:
        return ""
    h, m = divmod(int(minutes), 60)
    if h and m:
        return f"{h} ч {m:02d} мин"
    if h:
        return f"{h} ч"
    return f"{m} мин"


def format_duration_en(minutes: int | None) -> str:
    if not minutes or minutes <= 0:
        return ""
    h, m = divmod(int(minutes), 60)
    if h and m:
        return f"{h}h {m:02d}m"
    if h:
        return f"{h}h"
    return f"{m}m"


def format_film_description(film: dict[str, Any], lang: str = "ru") -> str:
    """Format a clean, readable YouTube / RuTube video description block."""
    title_ru = (film.get("title_ru") or "").strip()
    title_orig = (film.get("title_orig") or "").strip()
    year = film.get("year")
    directors = (film.get("directors") or "").strip()
    genres = (film.get("genres") or "").strip()
    countries = (film.get("countries") or "").strip()
    actors = (film.get("actors") or "").strip()
    duration_min = film.get("duration_min")
    age_rating = (film.get("age_rating") or "").strip()
    rating_kp = film.get("rating_kp")
    rating_imdb = film.get("rating_imdb")
    user_rating = film.get("user_rating")
    description = (film.get("description") or film.get("short_description") or "").strip()
    user_notes = (film.get("user_notes") or "").strip()

    is_ru = lang != "en"
    lines: list[str] = []

    header = title_ru or title_orig or ("Без названия" if is_ru else "Untitled")
    if title_orig and title_orig.lower() != header.lower():
        header = f"{header} ({title_orig})"
    if year:
        header = f"{header} [{year}]"
    lines.append(header)
    lines.append("")

    if is_ru:
        if directors:
            lines.append(f"Режиссёр: {directors}")
        if genres:
            lines.append(f"Жанр: {genres}")
        if countries:
            lines.append(f"Страна: {countries}")
        if duration_min:
            dur_str = format_duration_ru(duration_min)
            if age_rating:
                dur_str = f"{dur_str} ({age_rating})"
            lines.append(f"Хронометраж: {dur_str}")
        if actors:
            lines.append(f"В ролях: {actors}")
        rating_bits: list[str] = []
        if rating_kp is not None:
            rating_bits.append(f"Кинопоиск {rating_kp:.1f}")
        if rating_imdb is not None:
            rating_bits.append(f"IMDb {rating_imdb:.1f}")
        if user_rating is not None:
            rating_bits.append(f"Моя оценка {user_rating:g}/10")
        if rating_bits:
            lines.append(f"Рейтинг: {' | '.join(rating_bits)}")
        if description:
            lines.append("")
            lines.append("О фильме:")
            lines.append(description)
        if user_notes:
            lines.append("")
            lines.append("Впечатления:")
            lines.append(user_notes)
    else:
        if directors:
            lines.append(f"Director: {directors}")
        if genres:
            lines.append(f"Genre: {genres}")
        if countries:
            lines.append(f"Country: {countries}")
        if duration_min:
            dur_str = format_duration_en(duration_min)
            if age_rating:
                dur_str = f"{dur_str} ({age_rating})"
            lines.append(f"Runtime: {dur_str}")
        if actors:
            lines.append(f"Cast: {actors}")
        rating_bits = []
        if rating_kp is not None:
            rating_bits.append(f"KP {rating_kp:.1f}")
        if rating_imdb is not None:
            rating_bits.append(f"IMDb {rating_imdb:.1f}")
        if user_rating is not None:
            rating_bits.append(f"My score {user_rating:g}/10")
        if rating_bits:
            lines.append(f"Rating: {' | '.join(rating_bits)}")
        if description:
            lines.append("")
            lines.append("Synopsis:")
            lines.append(description)
        if user_notes:
            lines.append("")
            lines.append("Notes:")
            lines.append(user_notes)

    return "\n".join(lines).strip()


def _validate_public_image_url(url: str) -> str:
    """Validate an image URL and reject private/loopback addresses (SSRF guard)."""
    cleaned = (url or "").strip()
    parsed = urlparse(cleaned)
    if parsed.scheme not in ("http", "https"):
        raise KinopoiskError("Разрешены только http/https ссылки на изображения.", 400)
    host = (parsed.hostname or "").strip().lower()
    if not host:
        raise KinopoiskError("Некорректный адрес изображения.", 400)
    if host in ("localhost", "localhost.localdomain") or host.endswith(".local"):
        raise KinopoiskError("Локальные адреса запрещены для прокси изображений.", 400)
    try:
        infos = socket.getaddrinfo(host, parsed.port or (443 if parsed.scheme == "https" else 80))
    except socket.gaierror as exc:
        raise KinopoiskError(f"Не удалось разрешить хост изображения: {host}", 400) from exc
    for info in infos:
        addr_str = info[4][0]
        ip = ipaddress.ip_address(addr_str)
        if (
            ip.is_private
            or ip.is_loopback
            or ip.is_link_local
            or ip.is_multicast
            or ip.is_reserved
            or ip.is_unspecified
        ):
            raise KinopoiskError("Недопустимый IP-адрес для загрузки изображения.", 400)
    return cleaned


class KinopoiskClient:
    """Client for Kinopoisk Unofficial API v2.2 with local poster caching."""

    def __init__(
        self,
        cache_dir: Path,
        http_client: httpx.Client | None = None,
    ):
        self.cache_dir = Path(cache_dir)
        self.cache_dir.mkdir(parents=True, exist_ok=True)
        self._injected_client = http_client

    def _client(self) -> httpx.Client:
        if self._injected_client is not None:
            return self._injected_client
        return httpx.Client(timeout=DEFAULT_TIMEOUT, follow_redirects=True)

    def _headers(self, api_key: str) -> dict[str, str]:
        return {
            "X-API-KEY": api_key.strip(),
            "Content-Type": "application/json",
            "Accept": "application/json",
        }

    def _raise_for_kp_status(self, resp: httpx.Response) -> None:
        if resp.status_code == 200:
            return
        if resp.status_code == 401:
            raise KinopoiskError(
                "Неверный API-ключ Kinopoisk. Проверь ключ в Настройках.", 401
            )
        if resp.status_code == 402:
            raise KinopoiskError(
                "Превышен дневной лимит запросов Kinopoisk API.", 429
            )
        if resp.status_code == 404:
            raise KinopoiskError("Фильм не найден в Kinopoisk.", 404)
        if resp.status_code == 429:
            raise KinopoiskError(
                "Слишком много запросов к Kinopoisk API. Подожди пару секунд.", 429
            )
        raise KinopoiskError(
            f"Ошибка Kinopoisk API (HTTP {resp.status_code}).", 502
        )

    def search_films(
        self, query: str, api_key: str = "", page: int = 1
    ) -> dict[str, Any]:
        cleaned = (query or "").strip()
        if not cleaned:
            return {"source": "none", "items": []}

        key = (api_key or "").strip()
        if not key:
            return self._search_fallback_itunes(cleaned)

        own_client = self._injected_client is None
        client = self._client()
        try:
            resp = client.get(
                f"{KP_BASE_URL}/api/v2.1/films/search-by-keyword",
                params={"keyword": cleaned, "page": max(1, int(page))},
                headers=self._headers(key),
            )
            self._raise_for_kp_status(resp)
            data = resp.json()
        except KinopoiskError:
            raise
        except httpx.HTTPError as exc:
            raise KinopoiskError(
                f"Не удалось подключиться к Kinopoisk API: {exc}", 502
            ) from exc
        finally:
            if own_client:
                client.close()

        raw_films = data.get("films") or []
        items: list[dict[str, Any]] = []
        for f in raw_films[:15]:
            kp_id = f.get("filmId")
            if not kp_id:
                continue
            genres_list = [
                g.get("genre", "").strip()
                for g in (f.get("genres") or [])
                if isinstance(g, dict) and g.get("genre")
            ]
            countries_list = [
                c.get("country", "").strip()
                for c in (f.get("countries") or [])
                if isinstance(c, dict) and c.get("country")
            ]
            title_ru = (f.get("nameRu") or "").strip()
            title_orig = (f.get("nameEn") or "").strip()
            if not title_ru and title_orig:
                title_ru = title_orig
            items.append(
                {
                    "kinopoisk_id": int(kp_id),
                    "title_ru": title_ru,
                    "title_orig": title_orig,
                    "year": parse_kp_year(f.get("year")),
                    "rating_kp": parse_kp_rating(f.get("rating")),
                    "film_type": str(f.get("type") or "FILM"),
                    "genres": ", ".join(genres_list[:4]),
                    "countries": ", ".join(countries_list[:3]),
                    "duration_min": parse_duration_minutes(f.get("filmLength")),
                    "poster_url": (f.get("posterUrl") or "").strip(),
                    "poster_preview_url": (
                        f.get("posterUrlPreview") or f.get("posterUrl") or ""
                    ).strip(),
                    "short_description": (f.get("description") or "").strip()[:260],
                }
            )
        return {"source": "kinopoisk", "items": items}

    def _search_fallback_itunes(self, query: str) -> dict[str, Any]:
        """Lightweight no-key movie search fallback via iTunes Search API."""
        own_client = self._injected_client is None
        client = self._client()
        try:
            resp = client.get(
                "https://itunes.apple.com/search",
                params={
                    "term": query,
                    "media": "movie",
                    "country": "ru",
                    "lang": "ru_ru",
                    "limit": 10,
                },
            )
            if resp.status_code != 200:
                return {"source": "fallback", "items": []}
            payload = resp.json()
        except httpx.HTTPError:
            return {"source": "fallback", "items": []}
        finally:
            if own_client:
                client.close()

        items: list[dict[str, Any]] = []
        for r in payload.get("results") or []:
            artwork = (r.get("artworkUrl100") or "").replace("100x100bb", "600x900bb")
            duration_ms = r.get("trackTimeMillis")
            duration_min = int(round(duration_ms / 60000)) if duration_ms else None
            items.append(
                {
                    "kinopoisk_id": None,
                    "title_ru": (r.get("trackName") or "").strip(),
                    "title_orig": "",
                    "year": parse_kp_year(r.get("releaseDate")),
                    "rating_kp": None,
                    "rating_imdb": None,
                    "film_type": "FILM",
                    "directors": (r.get("artistName") or "").strip(),
                    "genres": (r.get("primaryGenreName") or "").strip(),
                    "countries": (r.get("country") or "").strip(),
                    "actors": "",
                    "duration_min": duration_min,
                    "poster_url": artwork,
                    "poster_preview_url": r.get("artworkUrl100") or artwork,
                    "short_description": (r.get("shortDescription") or "").strip(),
                    "description": (r.get("longDescription") or "").strip(),
                }
            )
        return {"source": "fallback", "items": items}

    def get_film_details(self, kp_id: int, api_key: str) -> dict[str, Any]:
        key = (api_key or "").strip()
        if not key:
            raise KinopoiskError(
                "Укажи API-ключ Kinopoisk в Настройках, чтобы загружать полные данные о фильме.",
                400,
            )

        own_client = self._injected_client is None
        client = self._client()
        headers = self._headers(key)
        try:
            detail_resp = client.get(
                f"{KP_BASE_URL}/api/v2.2/films/{int(kp_id)}", headers=headers
            )
            self._raise_for_kp_status(detail_resp)
            detail = detail_resp.json()

            # Staff (directors + actors) — non-fatal if missing
            directors: list[str] = []
            actors: list[str] = []
            try:
                staff_resp = client.get(
                    f"{KP_BASE_URL}/api/v1/staff",
                    params={"filmId": int(kp_id)},
                    headers=headers,
                )
                if staff_resp.status_code == 200:
                    staff = staff_resp.json()
                    if isinstance(staff, list):
                        for person in staff:
                            name = (
                                person.get("nameRu") or person.get("nameEn") or ""
                            ).strip()
                            if not name:
                                continue
                            prof = person.get("professionKey")
                            if prof == "DIRECTOR" and len(directors) < 3 and name not in directors:
                                directors.append(name)
                            elif prof == "ACTOR" and len(actors) < 8 and name not in actors:
                                actors.append(name)
            except httpx.HTTPError as exc:
                logger.warning("Failed to fetch staff for film %s: %s", kp_id, exc)

            # Horizontal backdrops / stills — non-fatal if missing
            stills: list[dict[str, str]] = []
            seen_urls: set[str] = set()
            cover_url = (detail.get("coverUrl") or "").strip()
            if cover_url:
                stills.append({"image_url": cover_url, "preview_url": cover_url})
                seen_urls.add(cover_url)

            for img_type in ("STILL", "WALLPAPER", "SHOOTING"):
                if len(stills) >= 8:
                    break
                try:
                    img_resp = client.get(
                        f"{KP_BASE_URL}/api/v2.2/films/{int(kp_id)}/images",
                        params={"type": img_type, "page": 1},
                        headers=headers,
                    )
                    if img_resp.status_code != 200:
                        continue
                    for item in (img_resp.json().get("items") or []):
                        url = (item.get("imageUrl") or "").strip()
                        prev = (item.get("previewUrl") or url).strip()
                        if url and url not in seen_urls:
                            seen_urls.add(url)
                            stills.append({"image_url": url, "preview_url": prev})
                            if len(stills) >= 8:
                                break
                except httpx.HTTPError:
                    continue
        except KinopoiskError:
            raise
        except httpx.HTTPError as exc:
            raise KinopoiskError(
                f"Ошибка сети при загрузке фильма: {exc}", 502
            ) from exc
        finally:
            if own_client:
                client.close()

        genres_list = [
            g.get("genre", "").strip()
            for g in (detail.get("genres") or [])
            if isinstance(g, dict) and g.get("genre")
        ]
        countries_list = [
            c.get("country", "").strip()
            for c in (detail.get("countries") or [])
            if isinstance(c, dict) and c.get("country")
        ]

        title_ru = (
            detail.get("nameRu")
            or detail.get("nameOriginal")
            or detail.get("nameEn")
            or ""
        ).strip()
        title_orig = (detail.get("nameOriginal") or detail.get("nameEn") or "").strip()
        poster_url = (detail.get("posterUrl") or "").strip()
        backdrop_url = stills[0]["image_url"] if stills else poster_url

        film: dict[str, Any] = {
            "kinopoisk_id": int(detail.get("kinopoiskId") or kp_id),
            "title_ru": title_ru,
            "title_orig": title_orig,
            "year": parse_kp_year(detail.get("year")),
            "film_type": str(detail.get("type") or "FILM"),
            "directors": ", ".join(directors),
            "genres": ", ".join(genres_list[:5]),
            "countries": ", ".join(countries_list[:4]),
            "actors": ", ".join(actors),
            "duration_min": parse_duration_minutes(detail.get("filmLength")),
            "age_rating": parse_age_rating(detail.get("ratingAgeLimits")),
            "slogan": (detail.get("slogan") or "").strip(),
            "short_description": (detail.get("shortDescription") or "").strip(),
            "description": (detail.get("description") or "").strip(),
            "rating_kp": parse_kp_rating(detail.get("ratingKinopoisk")),
            "rating_imdb": parse_kp_rating(detail.get("ratingImdb")),
            "poster_url": poster_url,
            "backdrop_url": backdrop_url,
            "stills": stills,
            "web_url": (detail.get("webUrl") or f"https://www.kinopoisk.ru/film/{kp_id}/").strip(),
        }
        return film

    def fetch_image_cached(self, url: str) -> tuple[bytes, str]:
        """Download and cache a remote poster/still safely for same-origin Canvas drawing."""
        cleaned = _validate_public_image_url(url)
        digest = hashlib.sha256(cleaned.encode("utf-8")).hexdigest()[:32]

        for ext, mime in (
            (".jpg", "image/jpeg"),
            (".png", "image/png"),
            (".webp", "image/webp"),
            (".gif", "image/gif"),
        ):
            cached = self.cache_dir / f"img_{digest}{ext}"
            if cached.exists() and cached.is_file():
                return cached.read_bytes(), mime

        own_client = self._injected_client is None
        client = self._client()
        try:
            resp = client.get(
                cleaned,
                headers={"User-Agent": "STUDIO-T58/4.0"},
            )
            if resp.status_code != 200:
                raise KinopoiskError(
                    f"Не удалось скачать изображение (HTTP {resp.status_code}).", 502
                )
            content_type = (resp.headers.get("content-type") or "").split(";")[0].strip().lower()
            if content_type not in ALLOWED_IMAGE_TYPES:
                # Fallback check by magic bytes
                raw = resp.content
                if raw[:3] == b"\xff\xd8\xff":
                    content_type = "image/jpeg"
                elif raw[:8] == b"\x89PNG\r\n\x1a\n":
                    content_type = "image/png"
                elif raw[:4] == b"RIFF" and raw[8:12] == b"WEBP":
                    content_type = "image/webp"
                else:
                    raise KinopoiskError("Сервер вернул не изображение.", 400)
            else:
                raw = resp.content
            if len(raw) > MAX_IMAGE_BYTES:
                raise KinopoiskError("Изображение слишком большое (> 15 МБ).", 400)
        except KinopoiskError:
            raise
        except httpx.HTTPError as exc:
            raise KinopoiskError(f"Ошибка загрузки изображения: {exc}", 502) from exc
        finally:
            if own_client:
                client.close()

        ext = ALLOWED_IMAGE_TYPES[content_type]
        target = self.cache_dir / f"img_{digest}{ext}"
        tmp = self.cache_dir / f"img_{digest}{ext}.tmp"
        tmp.write_bytes(raw)
        tmp.replace(target)
        return raw, content_type
