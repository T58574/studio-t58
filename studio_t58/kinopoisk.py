"""Kinopoisk Unofficial API client, hashtag generator, fallback search, and cached image proxy."""

from __future__ import annotations

import hashlib
import ipaddress
import logging
import re
import socket
import threading
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

import httpx

logger = logging.getLogger("studio_t58.kinopoisk")

KP_BASE_URL = "https://kinopoiskapiunofficial.tech"
MAX_IMAGE_BYTES = 15 * 1024 * 1024  # 15 MB
MAX_CACHED_IMAGES = 200
DEFAULT_TIMEOUT = 15.0

ALLOWED_IMAGE_TYPES = {
    "image/jpeg": ".jpg",
    "image/jpg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/gif": ".gif",
}
CACHE_EXT_MIME = (
    (".jpg", "image/jpeg"),
    (".png", "image/png"),
    (".webp", "image/webp"),
    (".gif", "image/gif"),
)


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
            total = int(parts[0]) * 60 + int(parts[1])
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


def format_duration(minutes: int | None, lang: str = "ru") -> str:
    if not minutes or minutes <= 0:
        return ""
    h, m = divmod(int(minutes), 60)
    if lang == "en":
        if h and m:
            return f"{h}h {m:02d}m"
        return f"{h}h" if h else f"{m}m"
    if h and m:
        return f"{h} ч {m:02d} мин"
    return f"{h} ч" if h else f"{m} мин"


def _to_hashtag_token(raw: str, camel: bool = True) -> str:
    """Convert a phrase into a clean alphanumeric hashtag token without #."""
    words = re.findall(r"[0-9A-Za-zА-Яа-яЁё]+", raw or "")
    if not words:
        return ""
    if camel and len(words) > 1:
        token = "".join(w[:1].upper() + w[1:] for w in words)
    else:
        token = "".join(words)
    return token[:42]


def generate_film_hashtags(film: dict[str, Any], lang: str = "ru") -> list[str]:
    """Generate clean, deduplicated YouTube / RuTube hashtags for a film."""
    is_ru = lang != "en"
    tags: list[str] = []
    seen: set[str] = set()

    def add(raw: str, *, camel: bool = True, lower: bool = False) -> None:
        tok = _to_hashtag_token(raw, camel=camel)
        if not tok or len(tok) < 2:
            return
        if lower:
            tok = tok.lower()
        key = tok.lower()
        if key in seen:
            return
        seen.add(key)
        tags.append(f"#{tok}")

    title_ru = (film.get("title_ru") or "").strip()
    title_orig = (film.get("title_orig") or "").strip()
    year = film.get("year")
    film_type = str(film.get("film_type") or "FILM").upper()
    is_series = "SERIES" in film_type

    if title_ru:
        add(title_ru, camel=True)
        # If title has a sequel number/colon, also add base franchise name
        base_ru = re.split(r"[:\-—]|(?:\s+\d+$)", title_ru)[0].strip()
        if base_ru and base_ru.lower() != title_ru.lower() and len(base_ru) >= 3:
            add(base_ru, camel=True)
    if title_orig and title_orig.lower() != title_ru.lower():
        add(title_orig, camel=True)
        base_orig = re.split(r"[:\-—]|(?:\s+\d+$)", title_orig)[0].strip()
        if base_orig and base_orig.lower() != title_orig.lower() and len(base_orig) >= 3:
            add(base_orig, camel=True)

    if year:
        add(f"{'сериал' if is_series else 'фильм'}{year}" if is_ru else f"{'series' if is_series else 'movie'}{year}", lower=True)
        add(f"кино{year}" if is_ru else f"cinema{year}", lower=True)

    for genre in (film.get("genres") or "").split(",")[:4]:
        g = genre.strip()
        if g:
            add(g, camel=False, lower=True)

    for director in (film.get("directors") or "").split(",")[:1]:
        d = director.strip()
        if d:
            add(d, camel=True)

    for actor in (film.get("actors") or "").split(",")[:3]:
        a = actor.strip()
        if a:
            add(a, camel=True)

    base_tags = (
        ["сериалы", "обзорсериала", "кино", "чтопосмотреть"]
        if (is_ru and is_series)
        else ["кино", "фильмы", "кинообзор", "обзорфильма", "чтопосмотреть"]
        if is_ru
        else ["series", "tvshow", "review", "cinema"]
        if is_series
        else ["movies", "cinema", "moviereview", "film"]
    )
    for bt in base_tags:
        add(bt, lower=True)

    return tags[:15]


def format_film_description(
    film: dict[str, Any],
    lang: str = "ru",
    include_hashtags: bool = True,
) -> str:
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

    is_ru = lang != "en"
    lines: list[str] = []

    header = title_ru or title_orig or ("Без названия" if is_ru else "Untitled")
    if title_orig and title_orig.lower() != header.lower():
        header = f"{header} ({title_orig})"
    if year:
        header = f"{header} [{year}]"
    lines.append(header)
    lines.append("")

    labels = (
        {
            "director": "Режиссёр",
            "genre": "Жанр",
            "country": "Страна",
            "runtime": "Хронометраж",
            "cast": "В ролях",
            "rating": "Рейтинг",
            "kp": "Кинопоиск",
            "my": "Моя оценка",
            "about": "О фильме:",
        }
        if is_ru
        else {
            "director": "Director",
            "genre": "Genre",
            "country": "Country",
            "runtime": "Runtime",
            "cast": "Cast",
            "rating": "Rating",
            "kp": "KP",
            "my": "My score",
            "about": "Synopsis:",
        }
    )

    if directors:
        lines.append(f"{labels['director']}: {directors}")
    if genres:
        lines.append(f"{labels['genre']}: {genres}")
    if countries:
        lines.append(f"{labels['country']}: {countries}")
    if duration_min:
        dur_str = format_duration(duration_min, lang)
        if age_rating:
            dur_str = f"{dur_str} ({age_rating})"
        lines.append(f"{labels['runtime']}: {dur_str}")
    if actors:
        lines.append(f"{labels['cast']}: {actors}")

    rating_bits: list[str] = []
    if rating_kp is not None:
        rating_bits.append(f"{labels['kp']} {float(rating_kp):.1f}")
    if rating_imdb is not None:
        rating_bits.append(f"IMDb {float(rating_imdb):.1f}")
    if user_rating is not None and str(user_rating).strip() != "":
        rating_bits.append(f"{labels['my']} {float(user_rating):g}/10")
    if rating_bits:
        lines.append(f"{labels['rating']}: {' | '.join(rating_bits)}")

    if description:
        lines.append("")
        lines.append(labels["about"])
        lines.append(description)

    if include_hashtags:
        hashtags = generate_film_hashtags(film, lang)
        if hashtags:
            lines.append("")
            lines.append(" ".join(hashtags))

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
        infos = socket.getaddrinfo(
            host, parsed.port or (443 if parsed.scheme == "https" else 80)
        )
    except socket.gaierror as exc:
        raise KinopoiskError(
            f"Не удалось разрешить хост изображения: {host}", 400
        ) from exc
    for info in infos:
        ip = ipaddress.ip_address(info[4][0])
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
    """Pooled client for Kinopoisk Unofficial API v2.2 with parallel fetch & bounded image cache."""

    def __init__(
        self,
        cache_dir: Path,
        http_client: httpx.Client | None = None,
    ):
        self.cache_dir = Path(cache_dir)
        self.cache_dir.mkdir(parents=True, exist_ok=True)
        self._owns_client = http_client is None
        self._http = http_client or httpx.Client(
            timeout=DEFAULT_TIMEOUT,
            follow_redirects=True,
            limits=httpx.Limits(max_connections=16, max_keepalive_connections=8),
        )
        self._prune_lock = threading.Lock()

    def close(self) -> None:
        if self._owns_client:
            try:
                self._http.close()
            except Exception:
                pass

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

        try:
            resp = self._http.get(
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

        items: list[dict[str, Any]] = []
        for f in (data.get("films") or [])[:15]:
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
        try:
            resp = self._http.get(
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

        items: list[dict[str, Any]] = []
        for r in payload.get("results") or []:
            artwork = (r.get("artworkUrl100") or "").replace("100x100bb", "600x900bb")
            duration_ms = r.get("trackTimeMillis")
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
                    "duration_min": int(round(duration_ms / 60000)) if duration_ms else None,
                    "poster_url": artwork,
                    "poster_preview_url": r.get("artworkUrl100") or artwork,
                    "short_description": (r.get("shortDescription") or "").strip(),
                    "description": (r.get("longDescription") or "").strip(),
                }
            )
        return {"source": "fallback", "items": items}

    def _fetch_staff(self, kp_id: int, headers: dict[str, str]) -> tuple[list[str], list[str]]:
        directors: list[str] = []
        actors: list[str] = []
        try:
            resp = self._http.get(
                f"{KP_BASE_URL}/api/v1/staff",
                params={"filmId": kp_id},
                headers=headers,
            )
            if resp.status_code != 200:
                return directors, actors
            staff = resp.json()
            if not isinstance(staff, list):
                return directors, actors
            for person in staff:
                name = (person.get("nameRu") or person.get("nameEn") or "").strip()
                if not name:
                    continue
                prof = person.get("professionKey")
                if prof == "DIRECTOR" and len(directors) < 3 and name not in directors:
                    directors.append(name)
                elif prof == "ACTOR" and len(actors) < 8 and name not in actors:
                    actors.append(name)
        except httpx.HTTPError as exc:
            logger.warning("Failed to fetch staff for film %s: %s", kp_id, exc)
        return directors, actors

    def _fetch_images(self, kp_id: int, headers: dict[str, str]) -> list[dict[str, str]]:
        stills: list[dict[str, str]] = []
        seen: set[str] = set()
        for img_type in ("STILL", "WALLPAPER", "SHOOTING"):
            if len(stills) >= 8:
                break
            try:
                resp = self._http.get(
                    f"{KP_BASE_URL}/api/v2.2/films/{kp_id}/images",
                    params={"type": img_type, "page": 1},
                    headers=headers,
                )
                if resp.status_code != 200:
                    continue
                for item in resp.json().get("items") or []:
                    url = (item.get("imageUrl") or "").strip()
                    prev = (item.get("previewUrl") or url).strip()
                    if url and url not in seen:
                        seen.add(url)
                        stills.append({"image_url": url, "preview_url": prev})
                        if len(stills) >= 8:
                            break
            except httpx.HTTPError:
                continue
        return stills

    def get_film_details(self, kp_id: int, api_key: str) -> dict[str, Any]:
        key = (api_key or "").strip()
        if not key:
            raise KinopoiskError(
                "Укажи API-ключ Kinopoisk в Настройках, чтобы загружать полные данные о фильме.",
                400,
            )

        fid = int(kp_id)
        headers = self._headers(key)

        def fetch_detail() -> dict[str, Any]:
            resp = self._http.get(f"{KP_BASE_URL}/api/v2.2/films/{fid}", headers=headers)
            self._raise_for_kp_status(resp)
            return resp.json()

        try:
            with ThreadPoolExecutor(max_workers=3) as pool:
                f_detail = pool.submit(fetch_detail)
                f_staff = pool.submit(self._fetch_staff, fid, headers)
                f_images = pool.submit(self._fetch_images, fid, headers)

                detail = f_detail.result()
                directors, actors = f_staff.result()
                extra_stills = f_images.result()
        except KinopoiskError:
            raise
        except httpx.HTTPError as exc:
            raise KinopoiskError(
                f"Ошибка сети при загрузке фильма: {exc}", 502
            ) from exc

        stills: list[dict[str, str]] = []
        seen_urls: set[str] = set()
        cover_url = (detail.get("coverUrl") or "").strip()
        if cover_url:
            stills.append({"image_url": cover_url, "preview_url": cover_url})
            seen_urls.add(cover_url)
        for item in extra_stills:
            if item["image_url"] not in seen_urls and len(stills) < 8:
                seen_urls.add(item["image_url"])
                stills.append(item)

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
            "kinopoisk_id": int(detail.get("kinopoiskId") or fid),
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
            "web_url": (
                detail.get("webUrl") or f"https://www.kinopoisk.ru/film/{fid}/"
            ).strip(),
        }
        film["hashtags_ru"] = generate_film_hashtags(film, "ru")
        film["hashtags_en"] = generate_film_hashtags(film, "en")
        film["formatted_description_ru"] = format_film_description(film, "ru")
        film["formatted_description_en"] = format_film_description(film, "en")
        return film

    def _prune_cache_if_needed(self) -> None:
        if not self._prune_lock.acquire(blocking=False):
            return
        try:
            files = [p for p in self.cache_dir.glob("img_*") if p.is_file()]
            if len(files) <= MAX_CACHED_IMAGES:
                return
            files.sort(key=lambda p: p.stat().st_mtime)
            for old in files[: len(files) - MAX_CACHED_IMAGES]:
                try:
                    old.unlink(missing_ok=True)
                except OSError:
                    pass
        finally:
            self._prune_lock.release()

    def fetch_image_cached(self, url: str) -> tuple[bytes, str]:
        """Download and cache a remote poster/still safely for same-origin Canvas drawing."""
        cleaned = _validate_public_image_url(url)
        digest = hashlib.sha256(cleaned.encode("utf-8")).hexdigest()[:32]

        for ext, mime in CACHE_EXT_MIME:
            cached = self.cache_dir / f"img_{digest}{ext}"
            if cached.exists() and cached.is_file():
                return cached.read_bytes(), mime

        try:
            resp = self._http.get(
                cleaned,
                headers={"User-Agent": "STUDIO-T58/4.0"},
            )
            if resp.status_code != 200:
                raise KinopoiskError(
                    f"Не удалось скачать изображение (HTTP {resp.status_code}).", 502
                )
            raw = resp.content
            content_type = (
                (resp.headers.get("content-type") or "").split(";")[0].strip().lower()
            )
            if content_type not in ALLOWED_IMAGE_TYPES:
                if raw[:3] == b"\xff\xd8\xff":
                    content_type = "image/jpeg"
                elif raw[:8] == b"\x89PNG\r\n\x1a\n":
                    content_type = "image/png"
                elif raw[:4] == b"RIFF" and raw[8:12] == b"WEBP":
                    content_type = "image/webp"
                else:
                    raise KinopoiskError("Сервер вернул не изображение.", 400)
            if len(raw) > MAX_IMAGE_BYTES:
                raise KinopoiskError("Изображение слишком большое (> 15 МБ).", 400)
        except KinopoiskError:
            raise
        except httpx.HTTPError as exc:
            raise KinopoiskError(f"Ошибка загрузки изображения: {exc}", 502) from exc

        ext = ALLOWED_IMAGE_TYPES[content_type]
        target = self.cache_dir / f"img_{digest}{ext}"
        tmp = self.cache_dir / f"img_{digest}{ext}.tmp"
        tmp.write_bytes(raw)
        tmp.replace(target)
        self._prune_cache_if_needed()
        return raw, content_type
