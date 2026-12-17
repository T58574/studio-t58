(() => {
  const S = window.STUDIO_T58;
  if (!S) return;

  const TEXT = {
    en: {
      searchEmpty: "Enter a movie title to search",
      searchNoResults: "Nothing found for this query",
      loadingFilm: "Loading film data…",
      filmLoaded: (t) => `Loaded: ${t}`,
      manualReset: "Blank cover ready",
      savedToJournal: (t) => `Saved to journal: ${t}`,
      deletedFromJournal: (t) => `Removed from journal: ${t}`,
      exportedOk: (name, kb, ok) =>
        `Exported ${name} (${kb} KB)${ok ? " · YT/RuTube OK" : " · >2 MB for YouTube"}`,
      openFolder: "Show in folder",
      copiedDesc: "Formatted description copied for YouTube / RuTube",
      copiedTitle: "Title copied",
      appliedToVideo: (name) => `Applied film metadata to ${name}`,
      noCatalogVideos: "No videos in Catalog yet",
      selectVideoFirst: "Select a video from Catalog first",
      uploadedPoster: "Custom poster loaded",
      uploadedBackdrop: "Custom backdrop loaded",
      lblDirector: "Director",
      lblGenres: "Genre",
      lblCountryYear: "Country & Year",
      lblRuntime: "Runtime",
      lblCast: "Cast",
      lblSynopsis: "Synopsis",
      lblMyScore: "My score",
      lblKp: "KP",
      lblImdb: "IMDb",
      statusLabels: {
        watched: "Watched",
        planned: "Planned",
        watching: "Watching",
        dropped: "Dropped",
      },
      journalEmptyTitle: "Your screening journal is empty",
      journalEmptySub: "Find a film in Cover Lab and click «Save to journal» to start tracking what you watched.",
      btnOpenLab: "Open in Lab",
      btnCopyInfo: "Copy info",
      btnDelete: "Delete",
      confirmDeleteFilm: (title) => `Remove «${title}» from your screening journal?`,
      hoursUnit: "h",
      minUnit: "m",
      noStills: "Backdrop frames will appear after searching a film",
      defaultTitle: "IRON MAN",
      defaultSubtitle: "Iron Man",
      defaultHook: "Search any movie above — poster, director, cast, ratings, and cover will generate automatically.",
      defaultBadge: "FILM REVIEW",
      autoColorDone: "Accent extracted from poster",
    },
    ru: {
      searchEmpty: "Введи название фильма для поиска",
      searchNoResults: "По этому запросу ничего не найдено",
      loadingFilm: "Загружаю данные фильма…",
      filmLoaded: (t) => `Загружен фильм: ${t}`,
      manualReset: "Чистый макет готов",
      savedToJournal: (t) => `Сохранено в дневник: ${t}`,
      deletedFromJournal: (t) => `Удалено из дневника: ${t}`,
      exportedOk: (name, kb, ok) =>
        `Сохранено: ${name} (${kb} КБ)${ok ? " · подходит для YT/RuTube" : " · тяжелее 2 МБ для YT"}`,
      openFolder: "Открыть папку",
      copiedDesc: "Готовое описание скопировано для YT / RuTube",
      copiedTitle: "Заголовок скопирован",
      appliedToVideo: (name) => `Описание фильма применено к: ${name}`,
      noCatalogVideos: "В Каталоге пока нет видео",
      selectVideoFirst: "Сначала выбери видео из Каталога",
      uploadedPoster: "Свой постер загружен",
      uploadedBackdrop: "Свой фон загружен",
      lblDirector: "Режиссёр",
      lblGenres: "Жанр",
      lblCountryYear: "Страна и год",
      lblRuntime: "Хронометраж",
      lblCast: "В ролях",
      lblSynopsis: "Описание",
      lblMyScore: "Моя оценка",
      lblKp: "КП",
      lblImdb: "IMDb",
      statusLabels: {
        watched: "Просмотрено",
        planned: "В планах",
        watching: "Смотрю",
        dropped: "Дропнул",
      },
      journalEmptyTitle: "Дневник просмотров пока пуст",
      journalEmptySub: "Найди фильм в генераторе и нажми «В дневник», чтобы вести свою личную киностудию.",
      btnOpenLab: "В генератор",
      btnCopyInfo: "Копировать инфо",
      btnDelete: "Удалить",
      confirmDeleteFilm: (title) => `Удалить «${title}» из дневника просмотров?`,
      hoursUnit: "ч",
      minUnit: "мин",
      noStills: "Кадры для фона появятся после поиска фильма",
      defaultTitle: "Железный человек",
      defaultSubtitle: "Iron Man",
      defaultHook: "Найди любой фильм в поиске сверху — постер, кадры, режиссёр, актёры и обложка подтянутся автоматически.",
      defaultBadge: "КИНООБЗОР",
      autoColorDone: "Акцентный цвет взят с постера",
    },
  };

  function st(key, ...args) {
    const lang = S.getLang() === "en" ? "en" : "ru";
    const val = (TEXT[lang] || TEXT.ru)[key];
    return typeof val === "function" ? val(...args) : val ?? key;
  }

  function todayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function formatRuntime(mins) {
    if (!mins || mins <= 0) return "";
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h && m) return `${h} ${st("hoursUnit")} ${String(m).padStart(2, "0")} ${st("minUnit")}`;
    if (h) return `${h} ${st("hoursUnit")}`;
    return `${m} ${st("minUnit")}`;
  }

  function proxyImageUrl(url) {
    if (!url) return "";
    if (url.startsWith("/api/") || url.startsWith("data:")) return url;
    return `/api/studio/image?url=${encodeURIComponent(url)}`;
  }

  const els = {
    navCount: document.getElementById("studioNavCount"),
    journalTabCount: document.getElementById("studioJournalTabCount"),
    labSubView: document.getElementById("studioLabSubView"),
    journalSubView: document.getElementById("studioJournalSubView"),
    searchInput: document.getElementById("studioSearchInput"),
    searchBtn: document.getElementById("studioSearchBtn"),
    searchResults: document.getElementById("studioSearchResults"),
    newManualBtn: document.getElementById("studioNewManualBtn"),
    apiWarn: document.getElementById("studioApiWarn"),
    openSettingsBtn: document.getElementById("studioOpenSettingsBtn"),

    canvas: document.getElementById("studioCanvas"),
    canvasLoading: document.getElementById("studioCanvasLoading"),
    coverOutDir: document.getElementById("studioCoverOutDir"),
    pickCoverDirBtn: document.getElementById("studioPickCoverDirBtn"),
    saveJournalBtn: document.getElementById("studioSaveJournalBtn"),
    downloadBtn: document.getElementById("studioDownloadBtn"),
    exportBtn: document.getElementById("studioExportBtn"),
    exportResult: document.getElementById("studioExportResult"),

    dossierBadges: document.getElementById("studioDossierBadges"),
    dossierContent: document.getElementById("studioDossierContent"),
    copyTitleBtn: document.getElementById("studioCopyTitleBtn"),
    copyDescBtn: document.getElementById("studioCopyDescBtn"),
    kpLink: document.getElementById("studioKpLink"),
    targetVideoSelect: document.getElementById("studioTargetVideoSelect"),
    applyVideoBtn: document.getElementById("studioApplyVideoBtn"),

    titleInput: document.getElementById("studioTitleInput"),
    subtitleInput: document.getElementById("studioSubtitleInput"),
    badgeInput: document.getElementById("studioBadgeInput"),
    hookInput: document.getElementById("studioHookInput"),
    userRatingInput: document.getElementById("studioUserRatingInput"),
    watchStatusSelect: document.getElementById("studioWatchStatusSelect"),
    watchedDateInput: document.getElementById("studioWatchedDateInput"),
    yearInput: document.getElementById("studioYearInput"),
    genresInput: document.getElementById("studioGenresInput"),
    notesInput: document.getElementById("studioNotesInput"),
    showMyScore: document.getElementById("studioShowMyScore"),
    showRatings: document.getElementById("studioShowRatings"),
    showMeta: document.getElementById("studioShowMeta"),
    showBrand: document.getElementById("studioShowBrand"),
    accentInput: document.getElementById("studioAccentInput"),
    autoColorBtn: document.getElementById("studioAutoColorBtn"),
    dimRange: document.getElementById("studioDimRange"),
    dimValue: document.getElementById("studioDimValue"),
    titleScaleRange: document.getElementById("studioTitleScaleRange"),
    titleScaleValue: document.getElementById("studioTitleScaleValue"),
    stillsStrip: document.getElementById("studioStillsStrip"),
    customPosterFile: document.getElementById("studioCustomPosterFile"),
    customBackdropFile: document.getElementById("studioCustomBackdropFile"),

    jStatTotal: document.getElementById("jStatTotal"),
    jStatWatched: document.getElementById("jStatWatched"),
    jStatAvg: document.getElementById("jStatAvg"),
    jStatHours: document.getElementById("jStatHours"),
    journalSortSelect: document.getElementById("journalSortSelect"),
    journalSearchInput: document.getElementById("journalSearchInput"),
    journalGrid: document.getElementById("journalGrid"),
  };

  const defaultCoverSettings = () => ({
    preset: "cinema",
    posterSide: "left",
    resolution: "1280x720",
    exportFormat: "jpeg",
    accentColor: "#e0a44b",
    backdropDim: 68,
    titleScale: 100,
    topBadge: st("defaultBadge"),
    showMyScore: true,
    showRatings: true,
    showMeta: true,
    showBrand: true,
  });

  const studioState = {
    subTab: "lab",
    journalFilter: "all",
    journalSort: "updated",
    journalSearch: "",
    films: [],
    stats: { total: 0, counts: {}, avg_user_rating: null, watched_minutes: 0 },
    searchItems: [],
    lastExportPath: "",
    film: {
      id: null,
      kinopoisk_id: null,
      title_ru: "",
      title_orig: "",
      year: null,
      film_type: "FILM",
      directors: "",
      genres: "",
      countries: "",
      actors: "",
      duration_min: null,
      age_rating: "",
      slogan: "",
      short_description: "",
      description: "",
      rating_kp: null,
      rating_imdb: null,
      user_rating: null,
      watch_status: "watched",
      watched_at: todayIso(),
      user_notes: "",
      poster_url: "",
      backdrop_url: "",
      stills: [],
      web_url: "",
      cover_path: "",
      linked_video_id: null,
    },
    cover: defaultCoverSettings(),
    posterImg: null,
    backdropImg: null,
    imageCache: new Map(),
    grainPatternCanvas: null,
    renderScheduled: false,
    badgeTouched: false,
  };

  // --- Color Helpers ---

  function hexToRgb(hex) {
    const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex || "");
    if (!m) return { r: 224, g: 164, b: 75 };
    return {
      r: parseInt(m[1], 16),
      g: parseInt(m[2], 16),
      b: parseInt(m[3], 16),
    };
  }

  function rgbToHex(r, g, b) {
    return (
      "#" +
      [r, g, b]
        .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0"))
        .join("")
    );
  }

  function rgbToHsl(r, g, b) {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
      else if (max === g) h = ((b - r) / d + 2) / 6;
      else h = ((r - g) / d + 4) / 6;
    }
    return { h, s, l };
  }

  function hslToRgb(h, s, l) {
    if (s === 0) {
      const v = Math.round(l * 255);
      return { r: v, g: v, b: v };
    }
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    return {
      r: Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
      g: Math.round(hue2rgb(p, q, h) * 255),
      b: Math.round(hue2rgb(p, q, h - 1 / 3) * 255),
    };
  }

  function rgbaStr(hex, alpha) {
    const { r, g, b } = hexToRgb(hex);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function isLightColor(hex) {
    const { r, g, b } = hexToRgb(hex);
    return (r * 299 + g * 587 + b * 114) / 1000 > 152;
  }

  function extractDominantAccent(img) {
    if (!img || !img.naturalWidth) return null;
    try {
      const off = document.createElement("canvas");
      off.width = 40;
      off.height = 60;
      const octx = off.getContext("2d", { willReadFrequently: true });
      octx.drawImage(img, 0, 0, off.width, off.height);
      const data = octx.getImageData(0, 0, off.width, off.height).data;

      const buckets = new Array(24).fill(null).map(() => ({
        weight: 0,
        r: 0,
        g: 0,
        b: 0,
      }));
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const { h, s, l } = rgbToHsl(r, g, b);
        if (l < 0.16 || l > 0.88 || s < 0.24) continue;
        const idx = Math.min(23, Math.floor(h * 24));
        const w = s * (1.2 - Math.abs(l - 0.5));
        buckets[idx].weight += w;
        buckets[idx].r += r * w;
        buckets[idx].g += g * w;
        buckets[idx].b += b * w;
      }

      let best = null;
      for (const bk of buckets) {
        if (bk.weight > 0 && (!best || bk.weight > best.weight)) best = bk;
      }
      if (!best) return "#e0a44b";
      const avgR = best.r / best.weight;
      const avgG = best.g / best.weight;
      const avgB = best.b / best.weight;
      const hsl = rgbToHsl(avgR, avgG, avgB);
      const tuned = hslToRgb(
        hsl.h,
        Math.max(0.55, Math.min(0.84, hsl.s)),
        Math.max(0.48, Math.min(0.62, hsl.l))
      );
      return rgbToHex(tuned.r, tuned.g, tuned.b);
    } catch (_) {
      return null;
    }
  }

  function loadImage(url) {
    return new Promise((resolve) => {
      if (!url) {
        resolve(null);
        return;
      }
      const proxied = proxyImageUrl(url);
      if (studioState.imageCache.has(proxied)) {
        resolve(studioState.imageCache.get(proxied));
        return;
      }
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        studioState.imageCache.set(proxied, img);
        resolve(img);
      };
      img.onerror = () => resolve(null);
      img.src = proxied;
    });
  }

  // --- Canvas Drawing Primitives ---

  function getGrainCanvas() {
    if (studioState.grainPatternCanvas) return studioState.grainPatternCanvas;
    const c = document.createElement("canvas");
    c.width = 140;
    c.height = 140;
    const gctx = c.getContext("2d");
    const imgData = gctx.createImageData(c.width, c.height);
    const d = imgData.data;
    for (let i = 0; i < d.length; i += 4) {
      const v = Math.floor(Math.random() * 255);
      d[i] = v;
      d[i + 1] = v;
      d[i + 2] = v;
      d[i + 3] = 255;
    }
    gctx.putImageData(imgData, 0, 0);
    studioState.grainPatternCanvas = c;
    return c;
  }

  function roundedRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawCoverImage(ctx, img, x, y, w, h, focusY = 0.5) {
    if (!img || !img.naturalWidth || !img.naturalHeight) return;
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const boxRatio = w / h;
    let sw, sh, sx, sy;
    if (imgRatio > boxRatio) {
      sh = img.naturalHeight;
      sw = sh * boxRatio;
      sx = (img.naturalWidth - sw) / 2;
      sy = 0;
    } else {
      sw = img.naturalWidth;
      sh = sw / boxRatio;
      sx = 0;
      sy = (img.naturalHeight - sh) * focusY;
    }
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  }

  function wrapLines(ctx, text, maxWidth, maxLines) {
    const cleaned = String(text || "").replace(/\s+/g, " ").trim();
    if (!cleaned) return [];
    const words = cleaned.split(" ");
    const lines = [];
    let current = "";

    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width <= maxWidth) {
        current = test;
      } else {
        if (current) {
          lines.push(current);
          current = word;
          if (lines.length >= maxLines) break;
        } else {
          // Single super-long word
          lines.push(word);
          current = "";
          if (lines.length >= maxLines) break;
        }
      }
    }
    if (current && lines.length < maxLines) {
      lines.push(current);
    }

    // Add ellipsis if truncated
    const joined = lines.join(" ");
    if (joined.length < cleaned.length && lines.length > 0) {
      let last = lines[lines.length - 1];
      while (last.length > 3 && ctx.measureText(`${last}…`).width > maxWidth) {
        last = last.slice(0, -1).trimEnd();
      }
      lines[lines.length - 1] = `${last}…`;
    }
    return lines;
  }

  function fitTitleLines(ctx, text, maxWidth, maxLines, maxFontSize, minFontSize, fontBuilder) {
    const cleaned = String(text || "").replace(/\s+/g, " ").trim();
    if (!cleaned) return { size: maxFontSize, lines: [] };

    for (let size = maxFontSize; size >= minFontSize; size -= 2) {
      ctx.font = fontBuilder(size);
      const words = cleaned.split(" ");
      const lines = [];
      let current = "";
      let overflowed = false;

      for (const word of words) {
        if (ctx.measureText(word).width > maxWidth) {
          overflowed = true;
          break;
        }
        const test = current ? `${current} ${word}` : word;
        if (ctx.measureText(test).width <= maxWidth) {
          current = test;
        } else {
          if (current) lines.push(current);
          current = word;
          if (lines.length >= maxLines) {
            overflowed = true;
            break;
          }
        }
      }
      if (!overflowed && current) {
        lines.push(current);
        if (lines.length <= maxLines) {
          return { size, lines };
        }
      }
    }

    ctx.font = fontBuilder(minFontSize);
    return { size: minFontSize, lines: wrapLines(ctx, cleaned, maxWidth, maxLines) };
  }

  function drawPill(ctx, x, y, text, opts = {}) {
    const padX = opts.padX ?? 16;
    const height = opts.height ?? 38;
    const font = opts.font || '700 18px "Onest", sans-serif';
    ctx.font = font;
    const tw = ctx.measureText(text).width;
    const w = tw + padX * 2;
    const r = opts.radius ?? 10;

    ctx.save();
    roundedRectPath(ctx, x, y, w, height, r);
    ctx.fillStyle = opts.bg || "rgba(255,255,255,0.1)";
    ctx.fill();
    if (opts.border) {
      ctx.lineWidth = opts.borderWidth || 1.5;
      ctx.strokeStyle = opts.border;
      ctx.stroke();
    }
    ctx.fillStyle = opts.color || "#ffffff";
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillText(text, x + padX, y + height / 2 + 1);
    ctx.restore();
    return w;
  }

  function drawRatingRow(ctx, x, y, film, cover, opts = {}) {
    let cursorX = x;
    const h = opts.height ?? 44;
    const gap = opts.gap ?? 12;
    const accent = cover.accentColor || "#e0a44b";
    const accentFg = isLightColor(accent) ? "#0b0b0e" : "#ffffff";

    if (cover.showMyScore && film.user_rating !== null && film.user_rating !== undefined && film.user_rating !== "") {
      const score = Number(film.user_rating);
      if (!Number.isNaN(score)) {
        const scoreLabel = `★ ${score % 1 === 0 ? score.toFixed(0) : score.toFixed(1)} / 10`;
        const w = drawPill(ctx, cursorX, y, scoreLabel, {
          bg: accent,
          color: accentFg,
          height: h,
          padX: 18,
          radius: opts.radius ?? 10,
          font: opts.scoreFont || '800 22px "Montserrat", "Onest", sans-serif',
        });
        cursorX += w + gap;
      }
    }

    if (cover.showRatings) {
      if (film.rating_kp !== null && film.rating_kp !== undefined) {
        const w = drawPill(ctx, cursorX, y, `${st("lblKp")} ${Number(film.rating_kp).toFixed(1)}`, {
          bg: opts.darkBg || "rgba(18, 19, 24, 0.84)",
          border: "rgba(255, 136, 48, 0.55)",
          color: "#ffb673",
          height: h,
          padX: 15,
          radius: opts.radius ?? 10,
          font: opts.subFont || '700 19px "Onest", sans-serif',
        });
        cursorX += w + gap;
      }
      if (film.rating_imdb !== null && film.rating_imdb !== undefined) {
        const w = drawPill(ctx, cursorX, y, `IMDb ${Number(film.rating_imdb).toFixed(1)}`, {
          bg: opts.darkBg || "rgba(18, 19, 24, 0.84)",
          border: "rgba(245, 197, 24, 0.55)",
          color: "#f5d76e",
          height: h,
          padX: 15,
          radius: opts.radius ?? 10,
          font: opts.subFont || '700 19px "Onest", sans-serif',
        });
        cursorX += w + gap;
      }
    }
    return cursorX;
  }

  function drawStudioWatermark(ctx, corner = "bottom-right") {
    ctx.save();
    ctx.font = '700 14px "Montserrat", "Onest", sans-serif';
    ctx.fillStyle = "rgba(255, 255, 255, 0.44)";
    ctx.textBaseline = "bottom";
    const label = "STUDIO-T58";
    if (corner === "bottom-left") {
      ctx.textAlign = "left";
      ctx.fillText(label, 52, 694);
    } else if (corner === "top-right") {
      ctx.textBaseline = "top";
      ctx.textAlign = "right";
      ctx.fillText(label, 1236, 30);
    } else {
      ctx.textAlign = "right";
      ctx.fillText(label, 1236, 694);
    }
    ctx.restore();
  }

  function drawGrainOverlay(ctx, alpha = 0.032) {
    ctx.save();
    ctx.globalAlpha = alpha;
    const pat = ctx.createPattern(getGrainCanvas(), "repeat");
    if (pat) {
      ctx.fillStyle = pat;
      ctx.fillRect(0, 0, 1280, 720);
    }
    ctx.restore();
  }

  function buildMetaLine(film) {
    const bits = [];
    if (film.year) bits.push(String(film.year));
    if (film.genres) {
      const g = film.genres.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 3).join(", ");
      if (g) bits.push(g);
    }
    if (film.duration_min) bits.push(formatRuntime(film.duration_min));
    return bits.join("  •  ");
  }

  function drawFramedPoster(ctx, img, x, y, w, h, opts = {}) {
    const r = opts.radius ?? 16;
    ctx.save();
    if (opts.angle) {
      ctx.translate(x + w / 2, y + h / 2);
      ctx.rotate(opts.angle);
      ctx.translate(-(x + w / 2), -(y + h / 2));
    }

    // Deep ambient shadow
    ctx.shadowColor = "rgba(0, 0, 0, 0.72)";
    ctx.shadowBlur = opts.shadowBlur ?? 44;
    ctx.shadowOffsetX = opts.shadowX ?? 0;
    ctx.shadowOffsetY = opts.shadowY ?? 22;
    roundedRectPath(ctx, x, y, w, h, r);
    ctx.fillStyle = "#141418";
    ctx.fill();
    ctx.shadowColor = "transparent";

    // Clipped image
    ctx.save();
    roundedRectPath(ctx, x, y, w, h, r);
    ctx.clip();
    if (img) {
      drawCoverImage(ctx, img, x, y, w, h, 0.25);
    } else {
      const g = ctx.createLinearGradient(x, y, x + w, y + h);
      g.addColorStop(0, "#1c1e26");
      g.addColorStop(1, "#101116");
      ctx.fillStyle = g;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.16)";
      ctx.font = '700 22px "Montserrat", sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("POSTER", x + w / 2, y + h / 2);
    }
    // Subtle top specular highlight
    const gloss = ctx.createLinearGradient(x, y, x, y + h * 0.35);
    gloss.addColorStop(0, "rgba(255,255,255,0.14)");
    gloss.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gloss;
    ctx.fillRect(x, y, w, h * 0.35);
    ctx.restore();

    // Crisp rim border
    roundedRectPath(ctx, x, y, w, h, r);
    ctx.lineWidth = opts.borderWidth ?? 2;
    ctx.strokeStyle = opts.borderColor || "rgba(255, 255, 255, 0.22)";
    ctx.stroke();
    ctx.restore();
  }

  // --- Preset 1: CINEMA ---
  function drawPresetCinema(ctx, film, cover, posterImg, bgImg) {
    const accent = cover.accentColor || "#e0a44b";
    const dim = (cover.backdropDim ?? 68) / 100;
    const side = cover.posterSide || "left";
    const scale = (cover.titleScale ?? 100) / 100;

    // Base fill
    ctx.fillStyle = "#08090c";
    ctx.fillRect(0, 0, 1280, 720);

    // Blurred full-bleed backdrop
    const backdropSource = bgImg || posterImg;
    if (backdropSource) {
      ctx.save();
      ctx.filter = side === "none" ? "brightness(0.86) contrast(1.06)" : "blur(7px) saturate(1.15)";
      drawCoverImage(ctx, backdropSource, -24, -24, 1328, 768, 0.35);
      ctx.restore();
    }

    // Directional scrim so text always pops
    const scrim =
      side === "right"
        ? ctx.createLinearGradient(0, 0, 1280, 0)
        : side === "left"
        ? ctx.createLinearGradient(1280, 0, 0, 0)
        : ctx.createLinearGradient(0, 720, 0, 0);

    if (side === "none") {
      scrim.addColorStop(0, `rgba(7, 8, 11, ${Math.min(0.96, dim + 0.24)})`);
      scrim.addColorStop(0.55, `rgba(7, 8, 11, ${Math.min(0.82, dim)})`);
      scrim.addColorStop(1, `rgba(7, 8, 11, ${Math.max(0.22, dim - 0.32)})`);
    } else {
      scrim.addColorStop(0, `rgba(8, 9, 13, ${Math.min(0.97, dim + 0.24)})`);
      scrim.addColorStop(0.62, `rgba(8, 9, 13, ${Math.min(0.9, dim + 0.08)})`);
      scrim.addColorStop(1, `rgba(8, 9, 13, ${Math.max(0.28, dim - 0.26)})`);
    }
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, 1280, 720);

    // Subtle accent radial wash behind poster
    const glowX = side === "right" ? 1020 : side === "left" ? 260 : 280;
    const glow = ctx.createRadialGradient(glowX, 360, 20, glowX, 360, 440);
    glow.addColorStop(0, rgbaStr(accent, 0.28));
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1280, 720);

    // Poster placement
    let textX = 76;
    let textW = 720;
    if (side === "left") {
      drawFramedPoster(ctx, posterImg, 72, 86, 366, 548, {
        radius: 16,
        borderColor: rgbaStr(accent, 0.45),
        borderWidth: 2,
      });
      textX = 492;
      textW = 720;
    } else if (side === "right") {
      drawFramedPoster(ctx, posterImg, 842, 86, 366, 548, {
        radius: 16,
        borderColor: rgbaStr(accent, 0.45),
        borderWidth: 2,
      });
      textX = 72;
      textW = 720;
    } else {
      textX = 76;
      textW = 940;
    }

    // Text column vertical flow
    let y = side === "none" ? 228 : 106;

    // Top badge
    const badge = (cover.topBadge || "").trim();
    if (badge) {
      drawPill(ctx, textX, y, badge.toUpperCase(), {
        bg: rgbaStr(accent, 0.18),
        border: rgbaStr(accent, 0.6),
        color: "#ffffff",
        height: 34,
        padX: 15,
        radius: 8,
        font: '700 14px "Montserrat", "Onest", sans-serif',
      });
      y += 54;
    }

    // Title
    const title = (film.title_ru || "").trim() || st("defaultTitle");
    const fitted = fitTitleLines(
      ctx,
      title,
      textW,
      3,
      Math.round(72 * scale),
      Math.round(36 * scale),
      (sz) => `800 ${sz}px "Montserrat", "Onest", sans-serif`
    );
    ctx.save();
    ctx.font = `800 ${fitted.size}px "Montserrat", "Onest", sans-serif`;
    ctx.fillStyle = "#ffffff";
    ctx.textBaseline = "top";
    ctx.textAlign = "left";
    ctx.shadowColor = "rgba(0,0,0,0.55)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    const lineH = Math.round(fitted.size * 1.09);
    for (const ln of fitted.lines) {
      ctx.fillText(ln, textX, y);
      y += lineH;
    }
    ctx.restore();
    y += 10;

    // Subtitle (original title)
    const subtitle = (film.title_orig || "").trim();
    if (subtitle && subtitle.toLowerCase() !== title.toLowerCase()) {
      ctx.font = '600 22px "Onest", sans-serif';
      ctx.fillStyle = "rgba(255,255,255,0.68)";
      ctx.textBaseline = "top";
      ctx.fillText(subtitle.slice(0, 62), textX, y);
      y += 34;
    }

    // Meta line (year • genres • runtime)
    if (cover.showMeta) {
      const meta = buildMetaLine(film);
      if (meta) {
        ctx.font = '600 19px "Onest", sans-serif';
        ctx.fillStyle = accent;
        ctx.textBaseline = "top";
        ctx.fillText(meta, textX, y);
        y += 34;
      }
    }

    // Accent hairline divider
    ctx.fillStyle = rgbaStr(accent, 0.72);
    ctx.fillRect(textX, y + 2, 76, 3);
    y += 22;

    // Hook / short description (clamped so it never collides with bottom ratings)
    const hook = (film.short_description || film.slogan || "").trim() || st("defaultHook");
    const availCinema = 574 - y;
    const maxHookLines = Math.max(0, Math.min(side === "none" ? 2 : 3, Math.floor(availCinema / 30)));
    if (hook && maxHookLines > 0) {
      ctx.font = '400 21px "Onest", sans-serif';
      ctx.fillStyle = "rgba(240, 242, 247, 0.84)";
      ctx.textBaseline = "top";
      const hookLines = wrapLines(ctx, hook, textW - 10, maxHookLines);
      for (const hl of hookLines) {
        ctx.fillText(hl, textX, y);
        y += 30;
      }
    }

    // Ratings anchored cleanly near bottom
    drawRatingRow(ctx, textX, 588, film, cover, { height: 46 });

    if (cover.showBrand) {
      drawStudioWatermark(ctx, side === "right" ? "top-right" : "bottom-right");
    }
    drawGrainOverlay(ctx, 0.03);
  }

  // --- Preset 2: EDITORIAL (Swiss Split) ---
  function drawPresetEditorial(ctx, film, cover, posterImg, bgImg) {
    const accent = cover.accentColor || "#e0a44b";
    const dim = (cover.backdropDim ?? 68) / 100;
    const side = cover.posterSide || "left";
    const scale = (cover.titleScale ?? 100) / 100;
    const { r, g, b } = hexToRgb(accent);

    // Deep matte studio canvas tinted subtly with accent
    const bgR = Math.round(12 + r * 0.055);
    const bgG = Math.round(13 + g * 0.055);
    const bgB = Math.round(16 + b * 0.055);
    ctx.fillStyle = `rgb(${bgR}, ${bgG}, ${bgB})`;
    ctx.fillRect(0, 0, 1280, 720);

    // Subtle texture still on the text panel at very low opacity
    if (bgImg) {
      ctx.save();
      ctx.globalAlpha = Math.max(0.04, (1 - dim) * 0.35);
      drawCoverImage(ctx, bgImg, 0, 0, 1280, 720, 0.4);
      ctx.restore();
    }

    const panelW = 472;
    let textX = 72;
    let textW = 684;

    if (side === "left") {
      if (posterImg) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, panelW, 720);
        ctx.clip();
        drawCoverImage(ctx, posterImg, 0, 0, panelW, 720, 0.22);
        ctx.restore();
      }
      // Subtle edge fade into accent bar
      ctx.fillStyle = accent;
      ctx.fillRect(panelW, 0, 4, 720);
      textX = panelW + 58;
      textW = 1280 - textX - 58;
    } else if (side === "right") {
      const px = 1280 - panelW;
      if (posterImg) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(px, 0, panelW, 720);
        ctx.clip();
        drawCoverImage(ctx, posterImg, px, 0, panelW, 720, 0.22);
        ctx.restore();
      }
      ctx.fillStyle = accent;
      ctx.fillRect(px - 4, 0, 4, 720);
      textX = 64;
      textW = px - 122;
    } else {
      // Full-bleed editorial
      if (bgImg || posterImg) {
        ctx.save();
        ctx.globalAlpha = Math.max(0.18, 1 - dim * 0.72);
        drawCoverImage(ctx, bgImg || posterImg, 0, 0, 1280, 720, 0.3);
        ctx.restore();
      }
      const grad = ctx.createLinearGradient(0, 0, 1280, 0);
      grad.addColorStop(0, `rgba(${bgR},${bgG},${bgB},0.94)`);
      grad.addColorStop(0.75, `rgba(${bgR},${bgG},${bgB},0.65)`);
      grad.addColorStop(1, `rgba(${bgR},${bgG},${bgB},0.35)`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1280, 720);
      ctx.fillStyle = accent;
      ctx.fillRect(0, 0, 10, 720);
      textX = 78;
      textW = 860;
    }

    let y = 64;

    // Top row: badge + studio mark
    const badge = (cover.topBadge || "").trim();
    if (badge) {
      ctx.font = '700 15px "Montserrat", "Onest", sans-serif';
      ctx.fillStyle = accent;
      ctx.textBaseline = "top";
      ctx.textAlign = "left";
      ctx.fillText(badge.toUpperCase(), textX, y);
    }
    if (cover.showBrand) {
      ctx.font = '700 14px "Montserrat", "Onest", sans-serif';
      ctx.fillStyle = "rgba(255,255,255,0.38)";
      ctx.textBaseline = "top";
      ctx.textAlign = "right";
      ctx.fillText("STUDIO-T58", textX + textW, y);
      ctx.textAlign = "left";
    }
    y += 42;

    // Top hairline
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    ctx.fillRect(textX, y, textW, 1);
    y += 28;

    // Oversized editorial headline
    const title = (film.title_ru || "").trim() || st("defaultTitle");
    const fitted = fitTitleLines(
      ctx,
      title,
      textW,
      3,
      Math.round(70 * scale),
      Math.round(36 * scale),
      (sz) => `900 ${sz}px "Montserrat", "Onest", sans-serif`
    );
    ctx.font = `900 ${fitted.size}px "Montserrat", "Onest", sans-serif`;
    ctx.fillStyle = "#f8f8fa";
    ctx.textBaseline = "top";
    const lineH = Math.round(fitted.size * 1.07);
    for (const ln of fitted.lines) {
      ctx.fillText(ln, textX, y);
      y += lineH;
    }
    y += 10;

    // Original subtitle
    const subtitle = (film.title_orig || "").trim();
    if (subtitle && subtitle.toLowerCase() !== title.toLowerCase()) {
      ctx.font = '500 20px "Onest", sans-serif';
      ctx.fillStyle = "rgba(255,255,255,0.52)";
      ctx.fillText(subtitle.slice(0, 58), textX, y);
      y += 32;
    }

    // Metadata specs
    if (cover.showMeta) {
      const meta = buildMetaLine(film);
      if (meta) {
        ctx.font = '600 18px "Onest", sans-serif';
        ctx.fillStyle = "rgba(255,255,255,0.82)";
        ctx.fillText(meta, textX, y);
        y += 28;
      }
      if (film.directors) {
        ctx.font = '500 17px "Onest", sans-serif';
        ctx.fillStyle = "rgba(255,255,255,0.54)";
        ctx.fillText(`${st("lblDirector")}: ${film.directors}`, textX, y);
        y += 28;
      }
    }

    y += 12;
    const hook = (film.short_description || film.slogan || "").trim() || st("defaultHook");
    const maxEdHook = Math.max(0, Math.min(3, Math.floor((552 - y) / 29)));
    if (hook && maxEdHook > 0) {
      ctx.font = '400 20px "Onest", sans-serif';
      ctx.fillStyle = "rgba(235,237,242,0.82)";
      const hookLines = wrapLines(ctx, hook, textW, maxEdHook);
      for (const hl of hookLines) {
        ctx.fillText(hl, textX, y);
        y += 29;
      }
    }

    // Bottom editorial baseline rule + ratings
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    ctx.fillRect(textX, 566, textW, 1);
    drawRatingRow(ctx, textX, 592, film, cover, { height: 50, radius: 6 });
    drawGrainOverlay(ctx, 0.028);
  }

  // --- Preset 3: COLLECTOR CARD ---
  function drawPresetCard(ctx, film, cover, posterImg, bgImg) {
    const accent = cover.accentColor || "#e0a44b";
    const dim = (cover.backdropDim ?? 68) / 100;
    const side = cover.posterSide || "left";
    const scale = (cover.titleScale ?? 100) / 100;

    ctx.fillStyle = "#090a0e";
    ctx.fillRect(0, 0, 1280, 720);

    const bgSrc = bgImg || posterImg;
    if (bgSrc) {
      ctx.save();
      ctx.filter = "blur(14px) saturate(1.25)";
      drawCoverImage(ctx, bgSrc, -40, -40, 1360, 800, 0.35);
      ctx.restore();
    }

    // Atmospheric vignette
    ctx.fillStyle = `rgba(8, 9, 13, ${Math.min(0.92, dim + 0.06)})`;
    ctx.fillRect(0, 0, 1280, 720);

    const bloom = ctx.createRadialGradient(640, 360, 80, 640, 360, 680);
    bloom.addColorStop(0, rgbaStr(accent, 0.24));
    bloom.addColorStop(1, "rgba(0,0,0,0.45)");
    ctx.fillStyle = bloom;
    ctx.fillRect(0, 0, 1280, 720);

    let cardX = 486;
    let cardW = 732;
    const cardY = 82;
    const cardH = 556;

    if (side === "left") {
      drawFramedPoster(ctx, posterImg, 78, 90, 356, 534, {
        radius: 18,
        angle: -0.025,
        borderColor: "rgba(255,255,255,0.34)",
        borderWidth: 2,
      });
      cardX = 486;
      cardW = 724;
    } else if (side === "right") {
      drawFramedPoster(ctx, posterImg, 846, 90, 356, 534, {
        radius: 18,
        angle: 0.025,
        borderColor: "rgba(255,255,255,0.34)",
        borderWidth: 2,
      });
      cardX = 70;
      cardW = 724;
    } else {
      cardX = 96;
      cardW = 1088;
    }

    // Frosted dark glass slab
    ctx.save();
    roundedRectPath(ctx, cardX, cardY, cardW, cardH, 22);
    ctx.fillStyle = "rgba(13, 14, 19, 0.84)";
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.stroke();

    // Accent top bar clipped to card
    ctx.save();
    roundedRectPath(ctx, cardX, cardY, cardW, cardH, 22);
    ctx.clip();
    ctx.fillStyle = accent;
    ctx.fillRect(cardX, cardY, cardW, 5);
    ctx.restore();
    ctx.restore();

    const innerX = cardX + 44;
    const innerW = cardW - 88;
    let y = cardY + 42;

    const badge = (cover.topBadge || "").trim();
    if (badge) {
      drawPill(ctx, innerX, y, badge.toUpperCase(), {
        bg: rgbaStr(accent, 0.16),
        border: rgbaStr(accent, 0.5),
        color: accent,
        height: 32,
        padX: 14,
        radius: 999,
        font: '700 13px "Montserrat", "Onest", sans-serif',
      });
      y += 48;
    }

    const title = (film.title_ru || "").trim() || st("defaultTitle");
    const fitted = fitTitleLines(
      ctx,
      title,
      innerW,
      3,
      Math.round(62 * scale),
      Math.round(34 * scale),
      (sz) => `800 ${sz}px "Montserrat", "Onest", sans-serif`
    );
    ctx.font = `800 ${fitted.size}px "Montserrat", "Onest", sans-serif`;
    ctx.fillStyle = "#ffffff";
    ctx.textBaseline = "top";
    for (const ln of fitted.lines) {
      ctx.fillText(ln, innerX, y);
      y += Math.round(fitted.size * 1.1);
    }
    y += 10;

    if (cover.showMeta) {
      const meta = buildMetaLine(film);
      if (meta) {
        ctx.font = '600 18px "Onest", sans-serif';
        ctx.fillStyle = "rgba(255,255,255,0.68)";
        ctx.fillText(meta, innerX, y);
        y += 32;
      }
    }

    const hook = (film.short_description || film.slogan || "").trim() || st("defaultHook");
    const maxCardHook = Math.max(0, Math.min(3, Math.floor((cardY + cardH - 102 - y) / 29)));
    if (hook && maxCardHook > 0) {
      ctx.font = '400 20px "Onest", sans-serif';
      ctx.fillStyle = "rgba(232,234,240,0.86)";
      const hookLines = wrapLines(ctx, hook, innerW, maxCardHook);
      for (const hl of hookLines) {
        ctx.fillText(hl, innerX, y);
        y += 29;
      }
    }

    // Bottom score strip inside card
    drawRatingRow(ctx, innerX, cardY + cardH - 86, film, cover, { height: 46, radius: 12 });

    if (cover.showBrand) {
      ctx.save();
      ctx.font = '700 13px "Montserrat", "Onest", sans-serif';
      ctx.fillStyle = "rgba(255,255,255,0.34)";
      ctx.textBaseline = "bottom";
      ctx.textAlign = "right";
      ctx.fillText("STUDIO-T58", cardX + cardW - 36, cardY + cardH - 36);
      ctx.restore();
    }
    drawGrainOverlay(ctx, 0.03);
  }

  // --- Preset 4: BOLD YT / RUTUBE ---
  function drawPresetYtBold(ctx, film, cover, posterImg, bgImg) {
    const accent = cover.accentColor || "#e0a44b";
    const accentFg = isLightColor(accent) ? "#0b0b0e" : "#ffffff";
    const dim = (cover.backdropDim ?? 68) / 100;
    const side = cover.posterSide || "left";
    const scale = (cover.titleScale ?? 100) / 100;

    ctx.fillStyle = "#08080b";
    ctx.fillRect(0, 0, 1280, 720);

    const bgSrc = bgImg || posterImg;
    if (bgSrc) {
      ctx.save();
      ctx.filter = "contrast(1.16) saturate(1.22)";
      drawCoverImage(ctx, bgSrc, 0, 0, 1280, 720, 0.32);
      ctx.restore();
    }

    // High-contrast scrim
    ctx.fillStyle = `rgba(7, 8, 12, ${Math.min(0.9, Math.max(0.45, dim))})`;
    ctx.fillRect(0, 0, 1280, 720);

    // Bold diagonal accent geometry
    ctx.save();
    ctx.fillStyle = rgbaStr(accent, 0.22);
    ctx.beginPath();
    if (side === "right") {
      ctx.moveTo(760, 0);
      ctx.lineTo(1280, 0);
      ctx.lineTo(1280, 720);
      ctx.lineTo(650, 720);
    } else {
      ctx.moveTo(0, 0);
      ctx.lineTo(540, 0);
      ctx.lineTo(430, 720);
      ctx.lineTo(0, 720);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Accent outer frame bar at bottom
    ctx.fillStyle = accent;
    ctx.fillRect(0, 708, 1280, 12);

    let textX = 64;
    let textW = 736;
    if (side === "left") {
      drawFramedPoster(ctx, posterImg, 54, 62, 392, 588, {
        radius: 14,
        borderColor: accent,
        borderWidth: 4,
      });
      textX = 490;
      textW = 736;
    } else if (side === "right") {
      drawFramedPoster(ctx, posterImg, 834, 62, 392, 588, {
        radius: 14,
        borderColor: accent,
        borderWidth: 4,
      });
      textX = 58;
      textW = 736;
    } else {
      textX = 68;
      textW = 1040;
    }

    let y = 76;

    // High-contrast top ribbon badge
    const badge = (cover.topBadge || "").trim();
    if (badge) {
      drawPill(ctx, textX, y, badge.toUpperCase(), {
        bg: accent,
        color: accentFg,
        height: 40,
        padX: 18,
        radius: 6,
        font: '800 18px "Oswald", "Montserrat", sans-serif',
      });
      y += 58;
    }

    // Impact condensed uppercase headline
    const title = ((film.title_ru || "").trim() || st("defaultTitle")).toUpperCase();
    const fitted = fitTitleLines(
      ctx,
      title,
      textW,
      3,
      Math.round(98 * scale),
      Math.round(48 * scale),
      (sz) => `700 ${sz}px "Oswald", "Montserrat", sans-serif`
    );
    ctx.save();
    ctx.font = `700 ${fitted.size}px "Oswald", "Montserrat", sans-serif`;
    ctx.textBaseline = "top";
    ctx.textAlign = "left";
    ctx.lineJoin = "round";
    ctx.lineWidth = 10;
    ctx.strokeStyle = "rgba(6, 7, 10, 0.92)";
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "rgba(0,0,0,0.75)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;
    const lineH = Math.round(fitted.size * 1.04);
    for (const ln of fitted.lines) {
      ctx.strokeText(ln, textX, y);
      ctx.fillText(ln, textX, y);
      y += lineH;
    }
    ctx.restore();
    y += 14;

    if (cover.showMeta) {
      const meta = buildMetaLine(film);
      if (meta) {
        ctx.font = '700 22px "Onest", sans-serif';
        ctx.fillStyle = accent;
        ctx.textBaseline = "top";
        ctx.fillText(meta, textX, y);
        y += 38;
      }
    }

    const hook = (film.short_description || film.slogan || "").trim();
    const maxYtHook = Math.max(0, Math.min(2, Math.floor((562 - y - 22) / 32)));
    if (hook && maxYtHook > 0) {
      ctx.font = '600 22px "Onest", sans-serif';
      const hookLines = wrapLines(ctx, hook, textW - 28, maxYtHook);
      if (hookLines.length) {
        const boxH = hookLines.length * 32 + 22;
        ctx.save();
        roundedRectPath(ctx, textX, y, Math.min(textW, 700), boxH, 10);
        ctx.fillStyle = "rgba(10, 11, 15, 0.76)";
        ctx.fill();
        ctx.fillStyle = accent;
        ctx.fillRect(textX, y, 5, boxH);
        ctx.fillStyle = "#f4f4f6";
        ctx.textBaseline = "top";
        hookLines.forEach((hl, idx) => {
          ctx.fillText(hl, textX + 20, y + 12 + idx * 32);
        });
        ctx.restore();
      }
    }

    // Extra bold score stamp at bottom
    drawRatingRow(ctx, textX, 578, film, cover, {
      height: 58,
      radius: 8,
      scoreFont: '700 30px "Oswald", "Montserrat", sans-serif',
      subFont: '700 22px "Oswald", "Onest", sans-serif',
    });

    if (cover.showBrand) {
      drawStudioWatermark(ctx, side === "right" ? "top-right" : "bottom-right");
    }
    drawGrainOverlay(ctx, 0.025);
  }

  function renderCanvasNow() {
    studioState.renderScheduled = false;
    const canvas = els.canvas;
    if (!canvas) return;
    const [w, h] = (studioState.cover.resolution || "1280x720").split("x").map(Number);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w || 1280;
      canvas.height = h || 720;
    }
    const ctx = canvas.getContext("2d");
    ctx.save();
    ctx.scale(canvas.width / 1280, canvas.height / 720);

    const preset = studioState.cover.preset || "cinema";
    if (preset === "editorial") {
      drawPresetEditorial(ctx, studioState.film, studioState.cover, studioState.posterImg, studioState.backdropImg);
    } else if (preset === "poster_card") {
      drawPresetCard(ctx, studioState.film, studioState.cover, studioState.posterImg, studioState.backdropImg);
    } else if (preset === "yt_bold") {
      drawPresetYtBold(ctx, studioState.film, studioState.cover, studioState.posterImg, studioState.backdropImg);
    } else {
      drawPresetCinema(ctx, studioState.film, studioState.cover, studioState.posterImg, studioState.backdropImg);
    }
    ctx.restore();
  }

  function scheduleRender() {
    if (studioState.renderScheduled) return;
    studioState.renderScheduled = true;
    requestAnimationFrame(renderCanvasNow);
  }

  // --- Film Info Formatting (client-side live sync) ---

  function buildClientFormattedDescription(film) {
    const isRu = S.getLang() !== "en";
    const lines = [];
    let header = (film.title_ru || film.title_orig || (isRu ? "Без названия" : "Untitled")).trim();
    if (film.title_orig && film.title_orig.trim().toLowerCase() !== header.toLowerCase()) {
      header += ` (${film.title_orig.trim()})`;
    }
    if (film.year) header += ` [${film.year}]`;
    lines.push(header, "");

    const pushIf = (label, val) => {
      if (val && String(val).trim()) lines.push(`${label}: ${String(val).trim()}`);
    };

    if (isRu) {
      pushIf("Режиссёр", film.directors);
      pushIf("Жанр", film.genres);
      pushIf("Страна", film.countries);
      if (film.duration_min) {
        const d = formatRuntime(film.duration_min) + (film.age_rating ? ` (${film.age_rating})` : "");
        pushIf("Хронометраж", d);
      }
      pushIf("В ролях", film.actors);
      const r = [];
      if (film.rating_kp != null) r.push(`Кинопоиск ${Number(film.rating_kp).toFixed(1)}`);
      if (film.rating_imdb != null) r.push(`IMDb ${Number(film.rating_imdb).toFixed(1)}`);
      if (film.user_rating != null && film.user_rating !== "") r.push(`Моя оценка ${film.user_rating}/10`);
      if (r.length) lines.push(`Рейтинг: ${r.join(" | ")}`);
      const syn = (film.description || film.short_description || "").trim();
      if (syn) lines.push("", "О фильме:", syn);
      if (film.user_notes && film.user_notes.trim()) lines.push("", "Впечатления:", film.user_notes.trim());
    } else {
      pushIf("Director", film.directors);
      pushIf("Genre", film.genres);
      pushIf("Country", film.countries);
      if (film.duration_min) {
        const d = formatRuntime(film.duration_min) + (film.age_rating ? ` (${film.age_rating})` : "");
        pushIf("Runtime", d);
      }
      pushIf("Cast", film.actors);
      const r = [];
      if (film.rating_kp != null) r.push(`KP ${Number(film.rating_kp).toFixed(1)}`);
      if (film.rating_imdb != null) r.push(`IMDb ${Number(film.rating_imdb).toFixed(1)}`);
      if (film.user_rating != null && film.user_rating !== "") r.push(`My score ${film.user_rating}/10`);
      if (r.length) lines.push(`Rating: ${r.join(" | ")}`);
      const syn = (film.description || film.short_description || "").trim();
      if (syn) lines.push("", "Synopsis:", syn);
      if (film.user_notes && film.user_notes.trim()) lines.push("", "Notes:", film.user_notes.trim());
    }
    return lines.join("\n").trim();
  }

  function buildAutoTags(film) {
    const bits = [];
    if (film.title_ru) bits.push(film.title_ru);
    if (film.title_orig) bits.push(film.title_orig);
    if (film.year) bits.push(String(film.year));
    if (film.genres) bits.push(...film.genres.split(",").map((s) => s.trim()).filter(Boolean));
    if (film.directors) bits.push(...film.directors.split(",").map((s) => s.trim()).filter(Boolean));
    bits.push("STUDIO-T58", S.getLang() === "en" ? "movie review" : "обзор фильма");
    return [...new Set(bits)].join(", ").slice(0, 480);
  }

  // --- UI Sync ---

  function syncInputsFromState() {
    const f = studioState.film;
    const c = studioState.cover;
    els.titleInput.value = f.title_ru || "";
    els.subtitleInput.value = f.title_orig || "";
    els.badgeInput.value = c.topBadge || "";
    els.hookInput.value = f.short_description || f.slogan || "";
    els.userRatingInput.value = f.user_rating !== null && f.user_rating !== undefined ? String(f.user_rating) : "";
    els.watchStatusSelect.value = f.watch_status || "watched";
    els.watchedDateInput.value = f.watched_at || todayIso();
    els.yearInput.value = f.year ? String(f.year) : "";
    els.genresInput.value = f.genres || "";
    els.notesInput.value = f.user_notes || "";

    els.showMyScore.checked = c.showMyScore !== false;
    els.showRatings.checked = c.showRatings !== false;
    els.showMeta.checked = c.showMeta !== false;
    els.showBrand.checked = c.showBrand !== false;

    els.accentInput.value = c.accentColor || "#e0a44b";
    els.dimRange.value = String(c.backdropDim ?? 68);
    els.dimValue.textContent = `${c.backdropDim ?? 68}%`;
    els.titleScaleRange.value = String(c.titleScale ?? 100);
    els.titleScaleValue.textContent = `${c.titleScale ?? 100}%`;

    document.querySelectorAll(".preset-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.preset === c.preset);
    });
    document.querySelectorAll("[data-poster-side]").forEach((b) => {
      b.classList.toggle("active", b.dataset.posterSide === c.posterSide);
    });
    document.querySelectorAll("[data-resolution]").forEach((b) => {
      b.classList.toggle("active", b.dataset.resolution === c.resolution);
    });
    document.querySelectorAll("[data-export-format]").forEach((b) => {
      b.classList.toggle("active", b.dataset.exportFormat === c.exportFormat);
    });
    document.querySelectorAll(".score-chip").forEach((b) => {
      const val = Number(b.dataset.quickScore);
      b.classList.toggle("active", f.user_rating !== null && Number(f.user_rating) === val);
    });
  }

  function renderDossier() {
    const f = studioState.film;
    const esc = S.escapeHtml;

    // Rating pills in header
    const pills = [];
    if (f.user_rating !== null && f.user_rating !== undefined && f.user_rating !== "") {
      pills.push(`<span class="dossier-pill dossier-pill-my">★ ${esc(f.user_rating)}/10</span>`);
    }
    if (f.rating_kp != null) {
      pills.push(`<span class="dossier-pill dossier-pill-kp">${esc(st("lblKp"))} ${Number(f.rating_kp).toFixed(1)}</span>`);
    }
    if (f.rating_imdb != null) {
      pills.push(`<span class="dossier-pill dossier-pill-imdb">IMDb ${Number(f.rating_imdb).toFixed(1)}</span>`);
    }
    els.dossierBadges.innerHTML = pills.join("");

    if (f.web_url) {
      els.kpLink.href = f.web_url;
      els.kpLink.classList.remove("hidden");
    } else {
      els.kpLink.classList.add("hidden");
    }

    const hasData = Boolean(f.title_ru || f.directors || f.genres || f.actors || f.description);
    if (!hasData) {
      els.dossierContent.innerHTML = `
        <div class="empty-state compact-empty">
          <p class="empty-title">${esc(S.t("studioDossierEmptyTitle"))}</p>
          <p class="empty-sub">${esc(S.t("studioDossierEmptySub"))}</p>
        </div>`;
      return;
    }

    const countryYear = [f.countries, f.year ? String(f.year) : ""].filter(Boolean).join(" · ");
    const runtimeStr = [formatRuntime(f.duration_min), f.age_rating].filter(Boolean).join(" · ");
    const actorsList = (f.actors || "").split(",").map((s) => s.trim()).filter(Boolean);

    els.dossierContent.innerHTML = `
      <div class="dossier-grid">
        ${f.directors ? `<div class="dossier-item"><span class="dossier-key">${esc(st("lblDirector"))}</span><span class="dossier-val">${esc(f.directors)}</span></div>` : ""}
        ${f.genres ? `<div class="dossier-item"><span class="dossier-key">${esc(st("lblGenres"))}</span><span class="dossier-val">${esc(f.genres)}</span></div>` : ""}
        ${countryYear ? `<div class="dossier-item"><span class="dossier-key">${esc(st("lblCountryYear"))}</span><span class="dossier-val">${esc(countryYear)}</span></div>` : ""}
        ${runtimeStr ? `<div class="dossier-item"><span class="dossier-key">${esc(st("lblRuntime"))}</span><span class="dossier-val">${esc(runtimeStr)}</span></div>` : ""}
      </div>
      ${
        actorsList.length
          ? `<div class="dossier-block">
              <div class="dossier-key">${esc(st("lblCast"))}</div>
              <div class="dossier-chips">${actorsList.map((a) => `<span class="cast-chip">${esc(a)}</span>`).join("")}</div>
            </div>`
          : ""
      }
      ${
        f.description || f.short_description
          ? `<div class="dossier-block">
              <div class="dossier-key">${esc(st("lblSynopsis"))}</div>
              <p class="dossier-synopsis">${esc(f.description || f.short_description)}</p>
            </div>`
          : ""
      }
    `;
  }

  function renderStillsStrip() {
    const stills = studioState.film.stills || [];
    const currentBg = studioState.film.backdrop_url || "";
    const candidates = [...stills];
    if (studioState.film.poster_url) {
      candidates.push({
        image_url: studioState.film.poster_url,
        preview_url: studioState.film.poster_url,
        isPoster: true,
      });
    }
    if (!candidates.length) {
      els.stillsStrip.innerHTML = `<div class="stills-empty">${S.escapeHtml(st("noStills"))}</div>`;
      return;
    }
    els.stillsStrip.innerHTML = candidates
      .map((item, idx) => {
        const active = item.image_url === currentBg ? " active" : "";
        return `<button class="still-thumb${active}" type="button" data-still-idx="${idx}" title="${item.isPoster ? "Poster" : `Frame ${idx + 1}`}">
          <img src="${S.escapeHtml(proxyImageUrl(item.preview_url || item.image_url))}" alt="" loading="lazy" />
        </button>`;
      })
      .join("");
  }

  function renderCatalogVideoDropdown() {
    const videos = S.getVideos() || [];
    const active = videos.filter((v) => !v.local_deleted && !v.hidden);
    const list = active.length ? active : videos;
    if (!list.length) {
      els.targetVideoSelect.innerHTML = `<option value="">${S.escapeHtml(st("noCatalogVideos"))}</option>`;
      els.applyVideoBtn.disabled = true;
      return;
    }
    const prev = els.targetVideoSelect.value;
    els.targetVideoSelect.innerHTML = list
      .slice(0, 80)
      .map((v) => `<option value="${v.id}">${S.escapeHtml(v.title || v.filename)}</option>`)
      .join("");
    if (prev && list.some((v) => String(v.id) === prev)) {
      els.targetVideoSelect.value = prev;
    }
    els.applyVideoBtn.disabled = false;
  }

  async function refreshFilmArtworks(autoExtractColor = false) {
    els.canvasLoading.classList.remove("hidden");
    try {
      const [pImg, bImg] = await Promise.all([
        loadImage(studioState.film.poster_url),
        loadImage(studioState.film.backdrop_url || studioState.film.poster_url),
      ]);
      studioState.posterImg = pImg;
      studioState.backdropImg = bImg || pImg;
      if (autoExtractColor && pImg) {
        const extracted = extractDominantAccent(pImg);
        if (extracted) {
          studioState.cover.accentColor = extracted;
          els.accentInput.value = extracted;
        }
      }
    } finally {
      els.canvasLoading.classList.add("hidden");
      scheduleRender();
    }
  }

  // --- Search & Load Film ---

  function hideSearchDropdown() {
    els.searchResults.classList.add("hidden");
  }

  function renderSearchDropdown(items) {
    if (!items.length) {
      els.searchResults.innerHTML = `<div class="search-empty-item">${S.escapeHtml(st("searchNoResults"))}</div>`;
      els.searchResults.classList.remove("hidden");
      return;
    }
    els.searchResults.innerHTML = items
      .map((item, idx) => {
        const poster = item.poster_preview_url || item.poster_url;
        const rating = item.rating_kp != null ? `<span class="sr-rating tabular">${Number(item.rating_kp).toFixed(1)}</span>` : "";
        const sub = [item.title_orig, item.year, item.genres].filter(Boolean).join(" · ");
        return `
          <button class="search-result-item" type="button" data-search-idx="${idx}">
            <div class="sr-poster">
              ${poster ? `<img src="${S.escapeHtml(proxyImageUrl(poster))}" alt="" loading="lazy" />` : ""}
            </div>
            <div class="sr-body">
              <div class="sr-top">
                <span class="sr-title">${S.escapeHtml(item.title_ru || item.title_orig)}</span>
                ${rating}
              </div>
              <div class="sr-sub">${S.escapeHtml(sub)}</div>
            </div>
          </button>`;
      })
      .join("");
    els.searchResults.classList.remove("hidden");
  }

  async function runFilmSearch() {
    const q = els.searchInput.value.trim();
    if (!q) {
      S.toast(st("searchEmpty"), true);
      els.searchInput.focus();
      return;
    }
    els.searchBtn.disabled = true;
    try {
      const res = await S.api(`/api/studio/search?q=${encodeURIComponent(q)}`);
      els.apiWarn.classList.toggle("hidden", Boolean(res.has_api_key));
      studioState.searchItems = res.items || [];
      renderSearchDropdown(studioState.searchItems);
    } catch (err) {
      S.toast(err.message, true);
    } finally {
      els.searchBtn.disabled = false;
    }
  }

  async function selectSearchItem(item) {
    hideSearchDropdown();
    els.exportResult.classList.add("hidden");
    if (item.kinopoisk_id) {
      els.canvasLoading.classList.remove("hidden");
      try {
        const full = await S.api(`/api/studio/film/${item.kinopoisk_id}`);
        loadFilmIntoEditor(full, true);
        S.toast(st("filmLoaded", full.title_ru || full.title_orig));
      } catch (err) {
        els.canvasLoading.classList.add("hidden");
        S.toast(err.message, true);
      }
    } else {
      loadFilmIntoEditor(
        {
          ...studioState.film,
          id: null,
          kinopoisk_id: null,
          title_ru: item.title_ru || "",
          title_orig: item.title_orig || "",
          year: item.year || null,
          directors: item.directors || "",
          genres: item.genres || "",
          countries: item.countries || "",
          actors: item.actors || "",
          duration_min: item.duration_min || null,
          short_description: item.short_description || "",
          description: item.description || "",
          rating_kp: item.rating_kp ?? null,
          rating_imdb: item.rating_imdb ?? null,
          poster_url: item.poster_url || "",
          backdrop_url: item.poster_url || "",
          stills: [],
          web_url: "",
          cover_settings: {},
        },
        true
      );
      S.toast(st("filmLoaded", item.title_ru));
    }
  }

  function loadFilmIntoEditor(filmData, autoColor = false) {
    const savedCover = filmData.cover_settings && typeof filmData.cover_settings === "object" ? filmData.cover_settings : {};
    studioState.film = {
      id: filmData.id ?? null,
      kinopoisk_id: filmData.kinopoisk_id ?? null,
      title_ru: filmData.title_ru || "",
      title_orig: filmData.title_orig || "",
      year: filmData.year ?? null,
      film_type: filmData.film_type || "FILM",
      directors: filmData.directors || "",
      genres: filmData.genres || "",
      countries: filmData.countries || "",
      actors: filmData.actors || "",
      duration_min: filmData.duration_min ?? null,
      age_rating: filmData.age_rating || "",
      slogan: filmData.slogan || "",
      short_description:
        filmData.short_description ||
        filmData.slogan ||
        (filmData.description ? filmData.description.split(/(?<=[.!?])\s+/)[0].slice(0, 170) : ""),
      description: filmData.description || "",
      rating_kp: filmData.rating_kp ?? null,
      rating_imdb: filmData.rating_imdb ?? null,
      user_rating: filmData.user_rating ?? null,
      watch_status: filmData.watch_status || "watched",
      watched_at: filmData.watched_at || todayIso(),
      user_notes: filmData.user_notes || "",
      poster_url: filmData.poster_url || "",
      backdrop_url: filmData.backdrop_url || filmData.poster_url || "",
      stills: Array.isArray(filmData.stills) ? filmData.stills : [],
      web_url: filmData.web_url || "",
      cover_path: filmData.cover_path || "",
      linked_video_id: filmData.linked_video_id ?? null,
    };

    const hasSavedAccent = Boolean(savedCover.accentColor);
    studioState.cover = {
      ...defaultCoverSettings(),
      ...studioState.cover,
      ...savedCover,
    };
    syncInputsFromState();
    renderDossier();
    renderStillsStrip();
    refreshFilmArtworks(autoColor && !hasSavedAccent);
  }

  function resetBlankCover() {
    els.exportResult.classList.add("hidden");
    studioState.film = {
      id: null,
      kinopoisk_id: null,
      title_ru: "",
      title_orig: "",
      year: new Date().getFullYear(),
      film_type: "FILM",
      directors: "",
      genres: "",
      countries: "",
      actors: "",
      duration_min: null,
      age_rating: "",
      slogan: "",
      short_description: "",
      description: "",
      rating_kp: null,
      rating_imdb: null,
      user_rating: 8.5,
      watch_status: "watched",
      watched_at: todayIso(),
      user_notes: "",
      poster_url: "",
      backdrop_url: "",
      stills: [],
      web_url: "",
      cover_path: "",
      linked_video_id: null,
    };
    studioState.posterImg = null;
    studioState.backdropImg = null;
    syncInputsFromState();
    renderDossier();
    renderStillsStrip();
    scheduleRender();
    S.toast(st("manualReset"));
  }

  // --- Journal CRUD & Rendering ---

  async function refreshJournal() {
    try {
      const res = await S.api("/api/studio/films");
      studioState.films = res.films || [];
      studioState.stats = res.stats || { total: 0, counts: {}, avg_user_rating: null, watched_minutes: 0 };
      updateJournalCounters();
      renderJournalGrid();
    } catch (_) {}
  }

  function updateJournalCounters() {
    const stats = studioState.stats;
    const total = stats.total || 0;
    els.journalTabCount.textContent = String(total);
    els.navCount.textContent = String(total);
    els.navCount.classList.toggle("hidden", total === 0);

    els.jStatTotal.textContent = String(total);
    els.jStatWatched.textContent = String(stats.counts?.watched || 0);
    els.jStatAvg.textContent = stats.avg_user_rating != null ? `${Number(stats.avg_user_rating).toFixed(1)} / 10` : "—";
    const hours = Math.round((stats.watched_minutes || 0) / 60);
    els.jStatHours.textContent = `${hours} ${st("hoursUnit")}`;

    const setCount = (key, val) => {
      const node = document.querySelector(`[data-jcount="${key}"]`);
      if (node) node.textContent = String(val);
    };
    setCount("all", total);
    setCount("watched", stats.counts?.watched || 0);
    setCount("planned", stats.counts?.planned || 0);
    setCount("watching", stats.counts?.watching || 0);
    setCount("dropped", stats.counts?.dropped || 0);
  }

  function renderJournalGrid() {
    const esc = S.escapeHtml;
    const q = (studioState.journalSearch || "").trim().toLowerCase();
    let list = studioState.films.filter((f) => {
      if (studioState.journalFilter !== "all" && f.watch_status !== studioState.journalFilter) {
        return false;
      }
      if (q) {
        const hay = `${f.title_ru} ${f.title_orig} ${f.directors} ${f.genres} ${f.actors} ${f.year || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sortMode = studioState.journalSort;
    list = [...list].sort((a, b) => {
      if (sortMode === "user_rating") return (b.user_rating ?? -1) - (a.user_rating ?? -1);
      if (sortMode === "rating_kp") return (b.rating_kp ?? -1) - (a.rating_kp ?? -1);
      if (sortMode === "year") return (b.year ?? 0) - (a.year ?? 0);
      return String(b.updated_at || "").localeCompare(String(a.updated_at || ""));
    });

    if (!list.length) {
      els.journalGrid.innerHTML = `
        <div class="empty-state">
          <p class="empty-title">${esc(st("journalEmptyTitle"))}</p>
          <p class="empty-sub">${esc(st("journalEmptySub"))}</p>
        </div>`;
      return;
    }

    const statusLabels = st("statusLabels");
    els.journalGrid.innerHTML = list
      .map((f) => {
        const poster = f.poster_url ? `<img src="${esc(proxyImageUrl(f.poster_url))}" alt="" loading="lazy" />` : `<div class="jcard-poster-empty">T58</div>`;
        const myBadge = f.user_rating != null ? `<span class="jcard-score tabular">★ ${esc(f.user_rating)}</span>` : "";
        const kpBadge = f.rating_kp != null ? `<span class="jcard-kp tabular">${esc(st("lblKp"))} ${Number(f.rating_kp).toFixed(1)}</span>` : "";
        const stLabel = statusLabels[f.watch_status] || f.watch_status;
        const meta = [f.year, f.genres].filter(Boolean).join(" · ");
        return `
          <article class="journal-card" data-film-id="${f.id}">
            <div class="jcard-poster">
              ${poster}
              <span class="jcard-status jstatus-${esc(f.watch_status)}">${esc(stLabel)}</span>
              ${myBadge}
            </div>
            <div class="jcard-body">
              <div class="jcard-head">
                <h4 class="jcard-title" title="${esc(f.title_ru)}">${esc(f.title_ru)}</h4>
                ${kpBadge}
              </div>
              <div class="jcard-meta">${esc(meta || f.title_orig || "")}</div>
              ${f.directors ? `<div class="jcard-director">${esc(st("lblDirector"))}: ${esc(f.directors)}</div>` : ""}
              ${f.user_notes ? `<p class="jcard-notes">${esc(f.user_notes)}</p>` : ""}
              <div class="jcard-actions">
                <button class="btn btn-secondary btn-xs" type="button" data-j-open="${f.id}">${esc(st("btnOpenLab"))}</button>
                <button class="btn btn-ghost btn-xs" type="button" data-j-copy="${f.id}">${esc(st("btnCopyInfo"))}</button>
                <button class="btn btn-ghost btn-xs jcard-del" type="button" data-j-del="${f.id}">${esc(st("btnDelete"))}</button>
              </div>
            </div>
          </article>`;
      })
      .join("");
  }

  async function saveCurrentToJournal(silent = false) {
    const title = (studioState.film.title_ru || "").trim();
    if (!title) {
      S.toast(st("searchEmpty"), true);
      els.titleInput.focus();
      return null;
    }
    const payload = {
      ...studioState.film,
      cover_settings: { ...studioState.cover },
    };
    try {
      const res = await S.api("/api/studio/films", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      studioState.film.id = res.film.id;
      studioState.stats = res.stats;
      await refreshJournal();
      if (!silent) S.toast(st("savedToJournal", res.film.title_ru));
      return res.film;
    } catch (err) {
      S.toast(err.message, true);
      return null;
    }
  }

  // --- Export & Download ---

  function getCanvasDataUrl() {
    renderCanvasNow();
    const isPng = studioState.cover.exportFormat === "png";
    return isPng
      ? els.canvas.toDataURL("image/png")
      : els.canvas.toDataURL("image/jpeg", 0.92);
  }

  function makeCoverStem() {
    const title = (studioState.film.title_ru || studioState.film.title_orig || "studio_t58_cover").trim();
    const year = studioState.film.year ? `_${studioState.film.year}` : "";
    return `${title}${year}_${studioState.cover.preset}`;
  }

  async function exportCoverToDisk() {
    els.exportBtn.disabled = true;
    try {
      const dataUrl = getCanvasDataUrl();
      const res = await S.api("/api/studio/export-cover", {
        method: "POST",
        body: JSON.stringify({
          data_url: dataUrl,
          filename: makeCoverStem(),
          output_dir: els.coverOutDir.value.trim(),
          film_id: studioState.film.id,
        }),
      });
      studioState.lastExportPath = res.path;
      const kb = Math.max(1, Math.round(res.size_bytes / 1024));
      S.toast(st("exportedOk", res.filename, kb, res.yt_limit_ok));
      els.exportResult.innerHTML = `
        <span class="export-res-text">${S.escapeHtml(st("exportedOk", res.filename, kb, res.yt_limit_ok))}</span>
        <button id="studioRevealExportBtn" class="btn btn-ghost btn-xs" type="button">${S.escapeHtml(st("openFolder"))}</button>
      `;
      els.exportResult.classList.remove("hidden");
      const revBtn = document.getElementById("studioRevealExportBtn");
      if (revBtn) {
        revBtn.addEventListener("click", async () => {
          try {
            await S.api("/api/studio/reveal-file", {
              method: "POST",
              body: JSON.stringify({ path: studioState.lastExportPath }),
            });
          } catch (err) {
            S.toast(err.message, true);
          }
        });
      }
    } catch (err) {
      S.toast(err.message, true);
    } finally {
      els.exportBtn.disabled = false;
    }
  }

  function downloadCoverInBrowser() {
    const dataUrl = getCanvasDataUrl();
    const ext = studioState.cover.exportFormat === "png" ? "png" : "jpg";
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `${makeCoverStem().replace(/[<>:"/\\|?*]+/g, "_")}.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function uploadCustomFile(file, kind) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const res = await S.api("/api/studio/upload-image", {
          method: "POST",
          body: JSON.stringify({ data_url: String(reader.result || "") }),
        });
        if (kind === "poster") {
          studioState.film.poster_url = res.url;
          if (!studioState.film.backdrop_url) studioState.film.backdrop_url = res.url;
          await refreshFilmArtworks(true);
          renderStillsStrip();
          S.toast(st("uploadedPoster"));
        } else {
          studioState.film.backdrop_url = res.url;
          await refreshFilmArtworks(false);
          renderStillsStrip();
          S.toast(st("uploadedBackdrop"));
        }
      } catch (err) {
        S.toast(err.message, true);
      }
    };
    reader.readAsDataURL(file);
  }

  // --- Sub-tabs ---

  function setStudioSubTab(tab) {
    studioState.subTab = tab === "journal" ? "journal" : "lab";
    document.querySelectorAll(".studio-subtab").forEach((b) => {
      b.classList.toggle("active", b.dataset.studioTab === studioState.subTab);
    });
    els.labSubView.classList.toggle("hidden", studioState.subTab !== "lab");
    els.journalSubView.classList.toggle("hidden", studioState.subTab !== "journal");
    if (studioState.subTab === "journal") {
      refreshJournal();
    } else {
      scheduleRender();
    }
  }

  // --- Event Bindings ---

  document.querySelectorAll(".studio-subtab").forEach((btn) => {
    btn.addEventListener("click", () => setStudioSubTab(btn.dataset.studioTab));
  });

  els.searchBtn.addEventListener("click", runFilmSearch);
  els.searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runFilmSearch();
    } else if (e.key === "Escape") {
      hideSearchDropdown();
    }
  });
  els.newManualBtn.addEventListener("click", resetBlankCover);
  els.openSettingsBtn.addEventListener("click", () => S.openSettings());

  els.searchResults.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-search-idx]");
    if (!btn) return;
    const item = studioState.searchItems[Number(btn.dataset.searchIdx)];
    if (item) selectSearchItem(item);
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".studio-search-box")) {
      hideSearchDropdown();
    }
  });

  // Preset, poster side, resolution, format controls
  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      studioState.cover.preset = btn.dataset.preset;
      syncInputsFromState();
      scheduleRender();
    });
  });

  document.querySelectorAll("[data-poster-side]").forEach((btn) => {
    btn.addEventListener("click", () => {
      studioState.cover.posterSide = btn.dataset.posterSide;
      syncInputsFromState();
      scheduleRender();
    });
  });

  document.querySelectorAll("[data-resolution]").forEach((btn) => {
    btn.addEventListener("click", () => {
      studioState.cover.resolution = btn.dataset.resolution;
      syncInputsFromState();
      scheduleRender();
    });
  });

  document.querySelectorAll("[data-export-format]").forEach((btn) => {
    btn.addEventListener("click", () => {
      studioState.cover.exportFormat = btn.dataset.exportFormat;
      syncInputsFromState();
    });
  });

  // Inspector text & journal bindings
  els.titleInput.addEventListener("input", () => {
    studioState.film.title_ru = els.titleInput.value;
    scheduleRender();
  });
  els.subtitleInput.addEventListener("input", () => {
    studioState.film.title_orig = els.subtitleInput.value;
    scheduleRender();
  });
  els.badgeInput.addEventListener("input", () => {
    studioState.badgeTouched = true;
    studioState.cover.topBadge = els.badgeInput.value;
    scheduleRender();
  });
  els.hookInput.addEventListener("input", () => {
    studioState.film.short_description = els.hookInput.value;
    scheduleRender();
  });
  els.userRatingInput.addEventListener("input", () => {
    const raw = els.userRatingInput.value.trim();
    studioState.film.user_rating = raw === "" ? null : Number(raw);
    document.querySelectorAll(".score-chip").forEach((b) => {
      b.classList.toggle("active", raw !== "" && Number(b.dataset.quickScore) === Number(raw));
    });
    renderDossier();
    scheduleRender();
  });
  document.querySelectorAll(".score-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = Number(btn.dataset.quickScore);
      studioState.film.user_rating = val;
      els.userRatingInput.value = String(val);
      document.querySelectorAll(".score-chip").forEach((b) => b.classList.toggle("active", b === btn));
      renderDossier();
      scheduleRender();
    });
  });
  els.watchStatusSelect.addEventListener("change", () => {
    studioState.film.watch_status = els.watchStatusSelect.value;
  });
  els.watchedDateInput.addEventListener("change", () => {
    studioState.film.watched_at = els.watchedDateInput.value;
  });
  els.yearInput.addEventListener("input", () => {
    const val = Number(els.yearInput.value);
    studioState.film.year = val >= 1888 && val <= 2100 ? val : null;
    renderDossier();
    scheduleRender();
  });
  els.genresInput.addEventListener("input", () => {
    studioState.film.genres = els.genresInput.value;
    renderDossier();
    scheduleRender();
  });
  els.notesInput.addEventListener("input", () => {
    studioState.film.user_notes = els.notesInput.value;
  });

  // Toggles
  [
    [els.showMyScore, "showMyScore"],
    [els.showRatings, "showRatings"],
    [els.showMeta, "showMeta"],
    [els.showBrand, "showBrand"],
  ].forEach(([el, key]) => {
    el.addEventListener("change", () => {
      studioState.cover[key] = el.checked;
      scheduleRender();
    });
  });

  // Visual controls
  els.accentInput.addEventListener("input", () => {
    studioState.cover.accentColor = els.accentInput.value;
    scheduleRender();
  });
  document.querySelectorAll(".swatch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      studioState.cover.accentColor = btn.dataset.swatch;
      els.accentInput.value = btn.dataset.swatch;
      scheduleRender();
    });
  });
  els.autoColorBtn.addEventListener("click", () => {
    const extracted = extractDominantAccent(studioState.posterImg || studioState.backdropImg);
    if (extracted) {
      studioState.cover.accentColor = extracted;
      els.accentInput.value = extracted;
      scheduleRender();
      S.toast(st("autoColorDone"));
    }
  });
  els.dimRange.addEventListener("input", () => {
    studioState.cover.backdropDim = Number(els.dimRange.value);
    els.dimValue.textContent = `${studioState.cover.backdropDim}%`;
    scheduleRender();
  });
  els.titleScaleRange.addEventListener("input", () => {
    studioState.cover.titleScale = Number(els.titleScaleRange.value);
    els.titleScaleValue.textContent = `${studioState.cover.titleScale}%`;
    scheduleRender();
  });

  els.stillsStrip.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-still-idx]");
    if (!btn) return;
    const idx = Number(btn.dataset.stillIdx);
    const candidates = [...(studioState.film.stills || [])];
    if (studioState.film.poster_url) {
      candidates.push({ image_url: studioState.film.poster_url });
    }
    const picked = candidates[idx];
    if (picked?.image_url) {
      studioState.film.backdrop_url = picked.image_url;
      renderStillsStrip();
      refreshFilmArtworks(false);
    }
  });

  els.customPosterFile.addEventListener("change", () => {
    const f = els.customPosterFile.files?.[0];
    if (f) uploadCustomFile(f, "poster");
    els.customPosterFile.value = "";
  });
  els.customBackdropFile.addEventListener("change", () => {
    const f = els.customBackdropFile.files?.[0];
    if (f) uploadCustomFile(f, "backdrop");
    els.customBackdropFile.value = "";
  });

  // Export / save / folder picker
  els.pickCoverDirBtn.addEventListener("click", async () => {
    try {
      const res = await S.api("/api/pick-folder", {
        method: "POST",
        body: JSON.stringify({ initial_dir: els.coverOutDir.value.trim() || null }),
      });
      if (res.folder) els.coverOutDir.value = res.folder;
    } catch (err) {
      S.toast(err.message, true);
    }
  });
  els.saveJournalBtn.addEventListener("click", () => saveCurrentToJournal(false));
  els.exportBtn.addEventListener("click", exportCoverToDisk);
  els.downloadBtn.addEventListener("click", downloadCoverInBrowser);

  // Dossier actions
  els.copyDescBtn.addEventListener("click", async () => {
    const text = buildClientFormattedDescription(studioState.film);
    try {
      await navigator.clipboard.writeText(text);
      S.toast(st("copiedDesc"));
    } catch (_) {
      S.toast(text);
    }
  });

  els.copyTitleBtn.addEventListener("click", async () => {
    const f = studioState.film;
    const title = [f.title_ru || f.title_orig || st("defaultTitle"), f.year ? `(${f.year})` : ""]
      .filter(Boolean)
      .join(" ");
    try {
      await navigator.clipboard.writeText(title);
      S.toast(st("copiedTitle"));
    } catch (_) {
      S.toast(title);
    }
  });

  els.applyVideoBtn.addEventListener("click", async () => {
    const videoId = Number(els.targetVideoSelect.value);
    if (!videoId) {
      S.toast(st("selectVideoFirst"), true);
      return;
    }
    const f = studioState.film;
    const title = [f.title_ru || f.title_orig || "Film", f.year ? `(${f.year})` : ""]
      .filter(Boolean)
      .join(" ");
    try {
      const res = await S.api("/api/studio/apply-to-video", {
        method: "POST",
        body: JSON.stringify({
          video_id: videoId,
          title,
          description: buildClientFormattedDescription(f),
          tags: buildAutoTags(f),
          film_id: f.id,
        }),
      });
      S.toast(st("appliedToVideo", res.video?.filename || title));
      await S.refreshVideos();
    } catch (err) {
      S.toast(err.message, true);
    }
  });

  // Journal filter & actions
  document.querySelectorAll("[data-journal-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      studioState.journalFilter = btn.dataset.journalFilter;
      document.querySelectorAll("[data-journal-filter]").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      renderJournalGrid();
    });
  });
  els.journalSortSelect.addEventListener("change", () => {
    studioState.journalSort = els.journalSortSelect.value;
    renderJournalGrid();
  });
  els.journalSearchInput.addEventListener("input", () => {
    studioState.journalSearch = els.journalSearchInput.value;
    renderJournalGrid();
  });

  els.journalGrid.addEventListener("click", async (e) => {
    const openBtn = e.target.closest("[data-j-open]");
    if (openBtn) {
      const id = Number(openBtn.dataset.jOpen);
      const film = studioState.films.find((x) => x.id === id);
      if (film) {
        loadFilmIntoEditor(film, false);
        setStudioSubTab("lab");
      }
      return;
    }
    const copyBtn = e.target.closest("[data-j-copy]");
    if (copyBtn) {
      const id = Number(copyBtn.dataset.jCopy);
      const film = studioState.films.find((x) => x.id === id);
      if (film) {
        const text = buildClientFormattedDescription(film);
        try {
          await navigator.clipboard.writeText(text);
          S.toast(st("copiedDesc"));
        } catch (_) {}
      }
      return;
    }
    const delBtn = e.target.closest("[data-j-del]");
    if (delBtn) {
      const id = Number(delBtn.dataset.jDel);
      const film = studioState.films.find((x) => x.id === id);
      if (!film) return;
      if (!window.confirm(st("confirmDeleteFilm", film.title_ru))) return;
      try {
        await S.api(`/api/studio/films/${id}`, { method: "DELETE" });
        if (studioState.film.id === id) studioState.film.id = null;
        S.toast(st("deletedFromJournal", film.title_ru));
        await refreshJournal();
      } catch (err) {
        S.toast(err.message, true);
      }
    }
  });

  // Bridge hooks from app.js
  S.onLangChange(() => {
    if (!studioState.badgeTouched) {
      studioState.cover.topBadge = st("defaultBadge");
      els.badgeInput.value = studioState.cover.topBadge;
    }
    renderDossier();
    renderStillsStrip();
    renderCatalogVideoDropdown();
    updateJournalCounters();
    renderJournalGrid();
    scheduleRender();
  });

  S.onViewChange((view) => {
    if (view === "studio") {
      renderCatalogVideoDropdown();
      refreshJournal();
      scheduleRender();
    }
  });

  S.onVideosChange(() => {
    renderCatalogVideoDropdown();
  });

  S.onConfigChange((cfg) => {
    els.apiWarn.classList.toggle("hidden", Boolean(cfg.kinopoisk_api_key));
    if (document.activeElement !== els.coverOutDir && !els.coverOutDir.value && cfg.covers_output_dir) {
      els.coverOutDir.value = cfg.covers_output_dir;
    }
  });

  // Initial studio setup
  syncInputsFromState();
  renderDossier();
  renderStillsStrip();
  renderCatalogVideoDropdown();
  refreshJournal();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => scheduleRender());
  } else {
    scheduleRender();
  }
})();
