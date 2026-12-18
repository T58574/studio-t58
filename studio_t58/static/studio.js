(() => {
  const S = window.STUDIO_T58;
  if (!S) return;

  const MAX_IMAGE_CACHE = 40;

  const TEXT = {
    en: {
      searchEmpty: "Enter a movie title to search",
      searchNoResults: "Nothing found for this query",
      filmLoaded: (t) => `Loaded: ${t}`,
      manualReset: "Blank cover ready",
      exportedOk: (name, kb, ok) =>
        `Exported ${name} (${kb} KB)${ok ? " · YT/RuTube OK" : " · >2 MB for YouTube"}`,
      openFolder: "Show in folder",
      copiedDesc: "Formatted description copied for YouTube / RuTube",
      copiedTitle: "Title copied",
      copiedHashtags: "Hashtags copied",
      hashtagsRegenerated: "Hashtags regenerated",
      noHashtags: "No hashtags to copy yet",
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
      lblKp: "KP",
      hoursUnit: "h",
      minUnit: "m",
      noStills: "Backdrop frames will appear after searching a film",
      defaultTitle: "IRON MAN",
      defaultHook: "Search any movie above — poster, director, cast, ratings, hashtags, and cover will generate automatically.",
      defaultBadge: "FILM REVIEW",
      autoColorDone: "Accent extracted from poster",
    },
    ru: {
      searchEmpty: "Введи название фильма для поиска",
      searchNoResults: "По этому запросу ничего не найдено",
      filmLoaded: (t) => `Загружен фильм: ${t}`,
      manualReset: "Чистый макет готов",
      exportedOk: (name, kb, ok) =>
        `Сохранено: ${name} (${kb} КБ)${ok ? " · подходит для YT/RuTube" : " · тяжелее 2 МБ для YT"}`,
      openFolder: "Открыть папку",
      copiedDesc: "Готовое описание скопировано для YT / RuTube",
      copiedTitle: "Заголовок скопирован",
      copiedHashtags: "Хештеги скопированы",
      hashtagsRegenerated: "Хештеги обновлены",
      noHashtags: "Сначала найди фильм или введи название",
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
      lblKp: "КП",
      hoursUnit: "ч",
      minUnit: "мин",
      noStills: "Кадры для фона появятся после поиска фильма",
      defaultTitle: "Железный человек",
      defaultHook: "Найди любой фильм в поиске сверху — постер, кадры, режиссёр, актёры, хештеги и обложка подтянутся автоматически.",
      defaultBadge: "КИНООБЗОР",
      autoColorDone: "Акцентный цвет взят с постера",
    },
  };

  function st(key, ...args) {
    const lang = S.getLang() === "en" ? "en" : "ru";
    const val = (TEXT[lang] || TEXT.ru)[key];
    return typeof val === "function" ? val(...args) : val ?? key;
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
    downloadBtn: document.getElementById("studioDownloadBtn"),
    exportBtn: document.getElementById("studioExportBtn"),
    exportResult: document.getElementById("studioExportResult"),

    dossierBadges: document.getElementById("studioDossierBadges"),
    dossierContent: document.getElementById("studioDossierContent"),
    copyTitleBtn: document.getElementById("studioCopyTitleBtn"),
    copyDescBtn: document.getElementById("studioCopyDescBtn"),
    kpLink: document.getElementById("studioKpLink"),
    hashtagsInput: document.getElementById("studioHashtagsInput"),
    includeHashtags: document.getElementById("studioIncludeHashtags"),
    regenHashtagsBtn: document.getElementById("studioRegenHashtagsBtn"),
    copyHashtagsBtn: document.getElementById("studioCopyHashtagsBtn"),
    targetVideoSelect: document.getElementById("studioTargetVideoSelect"),
    applyVideoBtn: document.getElementById("studioApplyVideoBtn"),

    titleInput: document.getElementById("studioTitleInput"),
    subtitleInput: document.getElementById("studioSubtitleInput"),
    badgeInput: document.getElementById("studioBadgeInput"),
    hookInput: document.getElementById("studioHookInput"),
    userRatingInput: document.getElementById("studioUserRatingInput"),
    yearInput: document.getElementById("studioYearInput"),
    genresInput: document.getElementById("studioGenresInput"),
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
  };

  const defaultCoverSettings = () => ({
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
    searchItems: [],
    lastExportPath: "",
    film: {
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
      poster_url: "",
      backdrop_url: "",
      stills: [],
      web_url: "",
      hashtags_ru: [],
      hashtags_en: [],
    },
    hashtagsText: "",
    hashtagsTouched: false,
    includeHashtags: true,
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

      const buckets = Array.from({ length: 24 }, () => ({ weight: 0, r: 0, g: 0, b: 0 }));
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
      const hsl = rgbToHsl(best.r / best.weight, best.g / best.weight, best.b / best.weight);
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
        if (studioState.imageCache.size >= MAX_IMAGE_CACHE) {
          const oldestKey = studioState.imageCache.keys().next().value;
          if (oldestKey !== undefined) studioState.imageCache.delete(oldestKey);
        }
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

  function truncateToWidth(ctx, text, maxWidth) {
    const cleaned = String(text || "").replace(/\s+/g, " ").trim();
    if (!cleaned || ctx.measureText(cleaned).width <= maxWidth) return cleaned;
    let out = cleaned;
    while (out.length > 3 && ctx.measureText(`${out}…`).width > maxWidth) {
      out = out.slice(0, -1).trimEnd();
    }
    return `${out}…`;
  }

  function wrapLines(ctx, text, maxWidth, maxLines) {
    const cleaned = String(text || "").replace(/\s+/g, " ").trim();
    if (!cleaned || maxLines <= 0) return [];
    const words = cleaned.split(" ");
    const lines = [];
    let current = "";

    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width <= maxWidth) {
        current = test;
      } else if (current) {
        lines.push(current);
        current = word;
        if (lines.length >= maxLines) break;
      } else {
        lines.push(word);
        current = "";
        if (lines.length >= maxLines) break;
      }
    }
    if (current && lines.length < maxLines) {
      lines.push(current);
    }

    if (lines.join(" ").length < cleaned.length && lines.length > 0) {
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
    const padX = opts.padX ?? 20;
    const height = opts.height ?? 64;
    const font = opts.font || '800 28px "Montserrat", "Onest", sans-serif';
    ctx.font = font;
    const tw = ctx.measureText(text).width;
    const w = tw + padX * 2;
    const r = opts.radius ?? 10;

    ctx.save();
    roundedRectPath(ctx, x, y, w, height, r);
    ctx.fillStyle = opts.bg || "rgba(255,255,255,0.1)";
    ctx.fill();
    if (opts.border) {
      ctx.lineWidth = opts.borderWidth || 2;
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

  function drawRatingRow(ctx, x, y, maxW, film, cover) {
    const accent = cover.accentColor || "#e0a44b";
    const accentFg = isLightColor(accent) ? "#0b0b0e" : "#ffffff";

    const items = [];
    if (
      cover.showMyScore &&
      film.user_rating !== null &&
      film.user_rating !== undefined &&
      film.user_rating !== ""
    ) {
      const score = Number(film.user_rating);
      if (!Number.isNaN(score)) {
        items.push({
          text: `★ ${score % 1 === 0 ? score.toFixed(0) : score.toFixed(1)} / 10`,
          bg: accent,
          color: accentFg,
          isPrimary: true,
        });
      }
    }
    if (cover.showRatings) {
      if (film.rating_kp !== null && film.rating_kp !== undefined) {
        items.push({
          text: `${st("lblKp")} ${Number(film.rating_kp).toFixed(1)}`,
          bg: "rgba(15, 16, 22, 0.9)",
          border: "rgba(255, 136, 48, 0.72)",
          color: "#ffbe80",
          isPrimary: false,
        });
      }
      if (film.rating_imdb !== null && film.rating_imdb !== undefined) {
        items.push({
          text: `IMDb ${Number(film.rating_imdb).toFixed(1)}`,
          bg: "rgba(15, 16, 22, 0.9)",
          border: "rgba(245, 197, 24, 0.72)",
          color: "#f7dc7a",
          isPrimary: false,
        });
      }
    }
    if (!items.length) return;

    // Pick large thumbnail-legible sizing, stepping down gently only if 3 wide pills exceed maxW
    const tiers = [
      { height: 68, scoreSz: 32, subSz: 29, padX: 24, subPadX: 22, gap: 16 },
      { height: 62, scoreSz: 28, subSz: 25, padX: 20, subPadX: 18, gap: 14 },
      { height: 56, scoreSz: 24, subSz: 22, padX: 16, subPadX: 15, gap: 12 },
    ];
    let chosen = tiers[tiers.length - 1];
    for (const tier of tiers) {
      let total = 0;
      items.forEach((it, idx) => {
        const sz = it.isPrimary ? tier.scoreSz : tier.subSz;
        const px = it.isPrimary ? tier.padX : tier.subPadX;
        ctx.font = `800 ${sz}px "Montserrat", "Onest", sans-serif`;
        total += ctx.measureText(it.text).width + px * 2 + (idx > 0 ? tier.gap : 0);
      });
      if (total <= maxW) {
        chosen = tier;
        break;
      }
    }

    let cursorX = x;
    for (const it of items) {
      const sz = it.isPrimary ? chosen.scoreSz : chosen.subSz;
      const px = it.isPrimary ? chosen.padX : chosen.subPadX;
      const w = drawPill(ctx, cursorX, y, it.text, {
        bg: it.bg,
        border: it.border,
        borderWidth: 2,
        color: it.color,
        height: chosen.height,
        padX: px,
        radius: 10,
        font: `800 ${sz}px "Montserrat", "Onest", sans-serif`,
      });
      cursorX += w + chosen.gap;
    }
  }

  function drawGrainOverlay(ctx, alpha = 0.026) {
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
      const g = film.genres
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 3)
        .join(", ");
      if (g) bits.push(g);
    }
    if (film.duration_min) bits.push(formatRuntime(film.duration_min));
    return bits.join("  •  ");
  }

  // --- Editorial ("Журнал") Cover Renderer (1280x720 normalized space) ---
  function drawEditorialCover(ctx, film, cover, posterImg, bgImg) {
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

    // Subtle texture still on the text panel at controlled opacity
    if (bgImg) {
      ctx.save();
      ctx.globalAlpha = Math.max(0.04, (1 - dim) * 0.34);
      drawCoverImage(ctx, bgImg, 0, 0, 1280, 720, 0.4);
      ctx.restore();
    }

    const panelW = 468;
    let textX = 64;
    let textW = 700;

    if (side === "left") {
      if (posterImg) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, panelW, 720);
        ctx.clip();
        drawCoverImage(ctx, posterImg, 0, 0, panelW, 720, 0.22);
        ctx.restore();
      }
      ctx.fillStyle = accent;
      ctx.fillRect(panelW, 0, 5, 720);
      textX = panelW + 52;
      textW = 1280 - textX - 48;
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
      ctx.fillRect(px - 5, 0, 5, 720);
      textX = 52;
      textW = px - 104;
    } else {
      if (bgImg || posterImg) {
        ctx.save();
        ctx.globalAlpha = Math.max(0.2, 1 - dim * 0.7);
        drawCoverImage(ctx, bgImg || posterImg, 0, 0, 1280, 720, 0.3);
        ctx.restore();
      }
      const grad = ctx.createLinearGradient(0, 0, 1280, 0);
      grad.addColorStop(0, `rgba(${bgR},${bgG},${bgB},0.94)`);
      grad.addColorStop(0.75, `rgba(${bgR},${bgG},${bgB},0.68)`);
      grad.addColorStop(1, `rgba(${bgR},${bgG},${bgB},0.36)`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1280, 720);
      ctx.fillStyle = accent;
      ctx.fillRect(0, 0, 10, 720);
      textX = 72;
      textW = 920;
    }

    let y = 44;

    // Top row: badge + studio mark
    const badge = (cover.topBadge || "").trim();
    if (badge) {
      ctx.font = '800 19px "Montserrat", "Onest", sans-serif';
      ctx.fillStyle = accent;
      ctx.textBaseline = "top";
      ctx.textAlign = "left";
      ctx.fillText(badge.toUpperCase(), textX, y);
    }
    if (cover.showBrand) {
      ctx.font = '700 16px "Montserrat", "Onest", sans-serif';
      ctx.fillStyle = "rgba(255,255,255,0.42)";
      ctx.textBaseline = "top";
      ctx.textAlign = "right";
      ctx.fillText("STUDIO-T58", textX + textW, y + 2);
      ctx.textAlign = "left";
    }
    y += 38;

    // Top hairline
    ctx.fillStyle = "rgba(255,255,255,0.16)";
    ctx.fillRect(textX, y, textW, 1.5);
    y += 22;

    // Bold editorial headline
    const title = (film.title_ru || "").trim() || st("defaultTitle");
    const fitted = fitTitleLines(
      ctx,
      title,
      textW,
      3,
      Math.round(74 * scale),
      Math.round(40 * scale),
      (sz) => `900 ${sz}px "Montserrat", "Onest", sans-serif`
    );
    ctx.font = `900 ${fitted.size}px "Montserrat", "Onest", sans-serif`;
    ctx.fillStyle = "#f8f8fa";
    ctx.textBaseline = "top";
    ctx.textAlign = "left";
    const lineH = Math.round(fitted.size * 1.06);
    for (const ln of fitted.lines) {
      ctx.fillText(ln, textX, y);
      y += lineH;
    }
    y += 8;

    // Original subtitle
    const subtitle = (film.title_orig || "").trim();
    if (subtitle && subtitle.toLowerCase() !== title.toLowerCase()) {
      ctx.font = '600 24px "Onest", sans-serif';
      ctx.fillStyle = "rgba(255,255,255,0.68)";
      ctx.fillText(truncateToWidth(ctx, subtitle, textW), textX, y);
      y += 34;
    }

    // Metadata specs (year • genres • runtime + director)
    if (cover.showMeta) {
      const meta = buildMetaLine(film);
      if (meta) {
        ctx.font = '700 23px "Onest", sans-serif';
        ctx.fillStyle = "rgba(255,255,255,0.92)";
        ctx.fillText(truncateToWidth(ctx, meta, textW), textX, y);
        y += 33;
      }
      if (film.directors) {
        ctx.font = '600 21px "Onest", sans-serif';
        ctx.fillStyle = "rgba(255,255,255,0.72)";
        ctx.fillText(truncateToWidth(ctx, `${st("lblDirector")}: ${film.directors}`, textW), textX, y);
        y += 31;
      }
    }

    // Large, thumbnail-readable short description / hook
    const ruleY = 576;
    const hook = (film.short_description || film.slogan || "").trim() || st("defaultHook");
    const availH = ruleY - 18 - (y + 14);
    if (hook && availH >= 34) {
      y += 14;
      // Use 27px by default for crisp readability on YT/RuTube feeds; step down only if space is tight
      let hookFont = 27;
      let hookLineH = 36;
      if (availH < 108) {
        hookFont = 24;
        hookLineH = 32;
      }
      const maxHookLines = Math.max(1, Math.min(4, Math.floor(availH / hookLineH)));
      ctx.font = `500 ${hookFont}px "Onest", sans-serif`;
      ctx.fillStyle = "#eef0f5";
      const hookLines = wrapLines(ctx, hook, textW, maxHookLines);
      for (const hl of hookLines) {
        ctx.fillText(hl, textX, y);
        y += hookLineH;
      }
    }

    // Bottom editorial baseline rule + oversized rating badges
    ctx.fillStyle = "rgba(255,255,255,0.16)";
    ctx.fillRect(textX, ruleY, textW, 1.5);
    drawRatingRow(ctx, textX, ruleY + 24, textW, film, cover);
    drawGrainOverlay(ctx, 0.026);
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
    drawEditorialCover(ctx, studioState.film, studioState.cover, studioState.posterImg, studioState.backdropImg);
    ctx.restore();
  }

  function scheduleRender() {
    if (studioState.renderScheduled) return;
    studioState.renderScheduled = true;
    requestAnimationFrame(renderCanvasNow);
  }

  // --- Hashtag & Description Formatting ---

  function toHashtagToken(raw, camel = true) {
    const words = String(raw || "").match(/[0-9A-Za-zА-Яа-яЁё]+/g);
    if (!words || !words.length) return "";
    const joined =
      camel && words.length > 1
        ? words.map((w) => w.slice(0, 1).toUpperCase() + w.slice(1)).join("")
        : words.join("");
    return joined.slice(0, 42);
  }

  function generateClientHashtags(film, lang = S.getLang()) {
    const isRu = lang !== "en";
    const tags = [];
    const seen = new Set();

    const add = (raw, { camel = true, lower = false } = {}) => {
      let tok = toHashtagToken(raw, camel);
      if (!tok || tok.length < 2) return;
      if (lower) tok = tok.toLowerCase();
      const key = tok.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      tags.push(`#${tok}`);
    };

    const titleRu = (film.title_ru || "").trim();
    const titleOrig = (film.title_orig || "").trim();
    const isSeries = String(film.film_type || "FILM").toUpperCase().includes("SERIES");

    if (titleRu) {
      add(titleRu, { camel: true });
      const baseRu = titleRu.split(/[:\-—]|(?:\s+\d+$)/)[0].trim();
      if (baseRu && baseRu.toLowerCase() !== titleRu.toLowerCase() && baseRu.length >= 3) {
        add(baseRu, { camel: true });
      }
    }
    if (titleOrig && titleOrig.toLowerCase() !== titleRu.toLowerCase()) {
      add(titleOrig, { camel: true });
      const baseOrig = titleOrig.split(/[:\-—]|(?:\s+\d+$)/)[0].trim();
      if (baseOrig && baseOrig.toLowerCase() !== titleOrig.toLowerCase() && baseOrig.length >= 3) {
        add(baseOrig, { camel: true });
      }
    }

    if (film.year) {
      add(isRu ? `фильм${film.year}` : `movie${film.year}`, { camel: false, lower: true });
    }

    if (film.genres) {
      film.genres
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 3)
        .forEach((g) => add(g, { camel: false, lower: true }));
    }

    if (film.directors) {
      const firstDir = film.directors.split(",")[0]?.trim();
      if (firstDir) add(firstDir, { camel: true });
    }

    if (film.actors) {
      film.actors
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 3)
        .forEach((a) => add(a, { camel: true }));
    }

    const baseTags = isRu
      ? isSeries
        ? ["сериал", "кино", "обзорсериала", "чтопосмотреть"]
        : ["кино", "фильм", "обзорфильма", "чтопосмотреть"]
      : isSeries
      ? ["series", "tvshow", "review", "whattowatch"]
      : ["movies", "cinema", "moviereview", "film"];

    for (const bt of baseTags) {
      if (tags.length >= 15) break;
      add(bt, { camel: false, lower: true });
    }

    return tags.slice(0, 15);
  }

  function refreshAutoHashtags(force = false) {
    if (studioState.hashtagsTouched && !force) return;
    const isRu = S.getLang() !== "en";
    const f = studioState.film;
    const hasFilm = Boolean(f.title_ru || f.title_orig || f.genres || f.directors);
    if (!hasFilm) {
      studioState.hashtagsText = "";
      els.hashtagsInput.value = "";
      return;
    }
    const preset = isRu ? f.hashtags_ru : f.hashtags_en;
    const list =
      !force && Array.isArray(preset) && preset.length ? preset : generateClientHashtags(f, isRu ? "ru" : "en");
    studioState.hashtagsText = list.join(" ");
    els.hashtagsInput.value = studioState.hashtagsText;
  }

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

    const runtimeStr = film.duration_min
      ? formatRuntime(film.duration_min) + (film.age_rating ? ` (${film.age_rating})` : "")
      : "";
    const ratings = [];
    if (film.rating_kp != null) {
      ratings.push(`${isRu ? "Кинопоиск" : "KP"} ${Number(film.rating_kp).toFixed(1)}`);
    }
    if (film.rating_imdb != null) {
      ratings.push(`IMDb ${Number(film.rating_imdb).toFixed(1)}`);
    }
    if (film.user_rating != null && film.user_rating !== "") {
      ratings.push(`${isRu ? "Моя оценка" : "My score"} ${film.user_rating}/10`);
    }

    pushIf(isRu ? "Режиссёр" : "Director", film.directors);
    pushIf(isRu ? "Жанр" : "Genre", film.genres);
    pushIf(isRu ? "Страна" : "Country", film.countries);
    pushIf(isRu ? "Хронометраж" : "Runtime", runtimeStr);
    pushIf(isRu ? "В ролях" : "Cast", film.actors);
    if (ratings.length) {
      lines.push(`${isRu ? "Рейтинг" : "Rating"}: ${ratings.join(" | ")}`);
    }
    const syn = (film.description || film.short_description || "").trim();
    if (syn) lines.push("", isRu ? "О фильме:" : "Synopsis:", syn);

    const hashtags = (els.hashtagsInput.value || "").trim();
    if (studioState.includeHashtags && hashtags) {
      lines.push("", hashtags);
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
    const rawHashtags = (els.hashtagsInput.value || "")
      .split(/\s+/)
      .map((t) => t.replace(/^#+/, "").trim())
      .filter(Boolean);
    bits.push(...rawHashtags, "STUDIO-T58");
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
    els.userRatingInput.value =
      f.user_rating !== null && f.user_rating !== undefined ? String(f.user_rating) : "";
    els.yearInput.value = f.year ? String(f.year) : "";
    els.genresInput.value = f.genres || "";
    els.hashtagsInput.value = studioState.hashtagsText || "";
    els.includeHashtags.checked = studioState.includeHashtags;

    els.showMyScore.checked = c.showMyScore !== false;
    els.showRatings.checked = c.showRatings !== false;
    els.showMeta.checked = c.showMeta !== false;
    els.showBrand.checked = c.showBrand !== false;

    els.accentInput.value = c.accentColor || "#e0a44b";
    els.dimRange.value = String(c.backdropDim ?? 68);
    els.dimValue.textContent = `${c.backdropDim ?? 68}%`;
    els.titleScaleRange.value = String(c.titleScale ?? 100);
    els.titleScaleValue.textContent = `${c.titleScale ?? 100}%`;

    document.querySelectorAll("[data-poster-side]").forEach((b) => {
      b.classList.toggle("active", b.dataset.posterSide === c.posterSide);
    });
    document.querySelectorAll("[data-resolution]").forEach((b) => {
      b.classList.toggle("active", b.dataset.resolution === c.resolution);
    });
    document.querySelectorAll("[data-export-format]").forEach((b) => {
      b.classList.toggle("active", b.dataset.exportFormat === c.exportFormat);
    });
    document.querySelectorAll(".score-chip[data-quick-score]").forEach((b) => {
      const raw = b.dataset.quickScore;
      const active =
        raw !== "" &&
        f.user_rating !== null &&
        f.user_rating !== undefined &&
        Number(f.user_rating) === Number(raw);
      b.classList.toggle("active", active);
    });
  }

  function renderDossier() {
    const f = studioState.film;
    const esc = S.escapeHtml;

    const pills = [];
    if (f.user_rating !== null && f.user_rating !== undefined && f.user_rating !== "") {
      pills.push(`<span class="dossier-pill dossier-pill-my">★ ${esc(f.user_rating)}/10</span>`);
    }
    if (f.rating_kp != null) {
      pills.push(
        `<span class="dossier-pill dossier-pill-kp">${esc(st("lblKp"))} ${Number(f.rating_kp).toFixed(1)}</span>`
      );
    }
    if (f.rating_imdb != null) {
      pills.push(
        `<span class="dossier-pill dossier-pill-imdb">IMDb ${Number(f.rating_imdb).toFixed(1)}</span>`
      );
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
    const actorsList = (f.actors || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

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
        const rating =
          item.rating_kp != null
            ? `<span class="sr-rating tabular">${Number(item.rating_kp).toFixed(1)}</span>`
            : "";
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
        },
        true
      );
      S.toast(st("filmLoaded", item.title_ru));
    }
  }

  function loadFilmIntoEditor(filmData, autoColor = false) {
    studioState.film = {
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
      poster_url: filmData.poster_url || "",
      backdrop_url: filmData.backdrop_url || filmData.poster_url || "",
      stills: Array.isArray(filmData.stills) ? filmData.stills : [],
      web_url: filmData.web_url || "",
      hashtags_ru: Array.isArray(filmData.hashtags_ru) ? filmData.hashtags_ru : [],
      hashtags_en: Array.isArray(filmData.hashtags_en) ? filmData.hashtags_en : [],
    };

    studioState.hashtagsTouched = false;
    refreshAutoHashtags(false);
    syncInputsFromState();
    renderDossier();
    renderStillsStrip();
    refreshFilmArtworks(autoColor);
  }

  function resetBlankCover() {
    els.exportResult.classList.add("hidden");
    studioState.film = {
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
      poster_url: "",
      backdrop_url: "",
      stills: [],
      web_url: "",
      hashtags_ru: [],
      hashtags_en: [],
    };
    studioState.hashtagsTouched = false;
    studioState.hashtagsText = "";
    studioState.posterImg = null;
    studioState.backdropImg = null;
    syncInputsFromState();
    renderDossier();
    renderStillsStrip();
    scheduleRender();
    S.toast(st("manualReset"));
  }

  // --- Export & Download ---

  function getCanvasDataUrl() {
    renderCanvasNow();
    return studioState.cover.exportFormat === "png"
      ? els.canvas.toDataURL("image/png")
      : els.canvas.toDataURL("image/jpeg", 0.92);
  }

  function makeCoverStem() {
    const title = (studioState.film.title_ru || studioState.film.title_orig || "studio_t58_cover").trim();
    const year = studioState.film.year ? `_${studioState.film.year}` : "";
    return `${title}${year}_cover`;
  }

  async function exportCoverToDisk() {
    els.exportBtn.disabled = true;
    try {
      const res = await S.api("/api/studio/export-cover", {
        method: "POST",
        body: JSON.stringify({
          data_url: getCanvasDataUrl(),
          filename: makeCoverStem(),
          output_dir: els.coverOutDir.value.trim(),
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
    const ext = studioState.cover.exportFormat === "png" ? "png" : "jpg";
    const a = document.createElement("a");
    a.href = getCanvasDataUrl();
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

  async function copyToClipboard(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      S.toast(successMsg);
    } catch (_) {
      S.toast(text);
    }
  }

  // --- Event Bindings ---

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
  els.openSettingsBtn.addEventListener("click", () => S.openSettings("covers"));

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

  // Inspector bindings
  els.titleInput.addEventListener("input", () => {
    studioState.film.title_ru = els.titleInput.value;
    studioState.film.hashtags_ru = [];
    studioState.film.hashtags_en = [];
    refreshAutoHashtags(false);
    scheduleRender();
  });
  els.subtitleInput.addEventListener("input", () => {
    studioState.film.title_orig = els.subtitleInput.value;
    studioState.film.hashtags_ru = [];
    studioState.film.hashtags_en = [];
    refreshAutoHashtags(false);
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
    document.querySelectorAll(".score-chip[data-quick-score]").forEach((b) => {
      b.classList.toggle(
        "active",
        raw !== "" && b.dataset.quickScore !== "" && Number(b.dataset.quickScore) === Number(raw)
      );
    });
    renderDossier();
    scheduleRender();
  });
  document.querySelectorAll(".score-chip[data-quick-score]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const raw = btn.dataset.quickScore;
      studioState.film.user_rating = raw === "" ? null : Number(raw);
      els.userRatingInput.value = raw;
      document.querySelectorAll(".score-chip[data-quick-score]").forEach((b) => {
        b.classList.toggle("active", raw !== "" && b === btn);
      });
      renderDossier();
      scheduleRender();
    });
  });
  els.yearInput.addEventListener("input", () => {
    const val = Number(els.yearInput.value);
    studioState.film.year = val >= 1888 && val <= 2100 ? val : null;
    studioState.film.hashtags_ru = [];
    studioState.film.hashtags_en = [];
    refreshAutoHashtags(false);
    renderDossier();
    scheduleRender();
  });
  els.genresInput.addEventListener("input", () => {
    studioState.film.genres = els.genresInput.value;
    studioState.film.hashtags_ru = [];
    studioState.film.hashtags_en = [];
    refreshAutoHashtags(false);
    renderDossier();
    scheduleRender();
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

  // Export & folder picker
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
  els.exportBtn.addEventListener("click", exportCoverToDisk);
  els.downloadBtn.addEventListener("click", downloadCoverInBrowser);

  // Dossier & Hashtags actions
  els.hashtagsInput.addEventListener("input", () => {
    studioState.hashtagsTouched = true;
    studioState.hashtagsText = els.hashtagsInput.value;
  });
  els.includeHashtags.addEventListener("change", () => {
    studioState.includeHashtags = els.includeHashtags.checked;
  });
  els.regenHashtagsBtn.addEventListener("click", () => {
    studioState.hashtagsTouched = false;
    refreshAutoHashtags(true);
    if (els.hashtagsInput.value.trim()) {
      S.toast(st("hashtagsRegenerated"));
    } else {
      S.toast(st("noHashtags"), true);
    }
  });
  els.copyHashtagsBtn.addEventListener("click", () => {
    const text = (els.hashtagsInput.value || "").trim();
    if (!text) {
      S.toast(st("noHashtags"), true);
      return;
    }
    copyToClipboard(text, st("copiedHashtags"));
  });

  els.copyDescBtn.addEventListener("click", () => {
    copyToClipboard(buildClientFormattedDescription(studioState.film), st("copiedDesc"));
  });

  els.copyTitleBtn.addEventListener("click", () => {
    const f = studioState.film;
    const title = [f.title_ru || f.title_orig || st("defaultTitle"), f.year ? `(${f.year})` : ""]
      .filter(Boolean)
      .join(" ");
    copyToClipboard(title, st("copiedTitle"));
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
        }),
      });
      S.toast(st("appliedToVideo", res.video?.filename || title));
      await S.refreshVideos();
    } catch (err) {
      S.toast(err.message, true);
    }
  });

  // Bridge hooks from app.js
  S.onLangChange(() => {
    if (!studioState.badgeTouched) {
      studioState.cover.topBadge = st("defaultBadge");
      els.badgeInput.value = studioState.cover.topBadge;
    }
    refreshAutoHashtags(false);
    renderDossier();
    renderStillsStrip();
    renderCatalogVideoDropdown();
    scheduleRender();
  });

  S.onViewChange((view) => {
    if (view === "studio") {
      renderCatalogVideoDropdown();
      scheduleRender();
    }
  });

  S.onVideosChange(() => {
    renderCatalogVideoDropdown();
  });

  S.onConfigChange((cfg) => {
    els.apiWarn.classList.toggle("hidden", Boolean(cfg.kinopoisk_api_key));
    if (cfg.covers_output_dir && !els.coverOutDir.value) {
      els.coverOutDir.value = cfg.covers_output_dir;
    }
  });

  // Initial state
  syncInputsFromState();
  renderDossier();
  renderStillsStrip();
  renderCatalogVideoDropdown();
  scheduleRender();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => scheduleRender());
  }
})();
