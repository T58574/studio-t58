(() => {
  const I18N = {
    en: {
      navCatalog: "Catalog",
      navMerge: "Merge",
      navStudio: "Film Studio",
      authChecking: "Checking account…",
      authConnected: "YouTube connected",
      authSignedOut: "Not signed in",
      signInGoogle: "Sign in with Google",
      openingBrowser: "Opening browser…",
      speedLabel: "Speed",
      speedTooltip: "Combined upload speed across active streams",
      quotaLabel: "Quota",
      quotaTooltip: "Default YouTube Data API v3 quota: 6 uploads/day, resets at midnight Pacific Time",
      streamsLabel: "Streams",
      settings: "Settings",
      secretsMissingTitle: "client_secrets.json not found",
      secretsMissingDesc: "Place your OAuth Desktop client JSON from Google Cloud Console in the project root (see README.md), then reload the page.",
      quotaExhaustedTitle: "Daily YouTube API quota reached",
      quotaExhaustedDefault: "Queue will resume automatically after quota resets at midnight Pacific Time.",
      quotaResumeIn: (dur) => `Queue will resume automatically in ${dur} (midnight Pacific Time).`,
      channelLimitTitle: "Daily channel upload limit reached",
      channelLimitResumeIn: (dur) => `YouTube enforces a rolling 24-hour upload limit on this channel (not midnight PT). Next automatic retry in ${dur}.`,
      tryNow: "Try now",
      folderPlaceholder: "Path to video folder, e.g. D:\\Videos\\Captures",
      chooseFolder: "Choose folder",
      scan: "Scan",
      scanning: "Scanning…",
      includeSubfolders: "Include subfolders",
      archivedTotal: "Archived total:",
      freedOnDisk: "Freed on disk:",
      activeMergeTitle: "Active render",
      cancelRender: "Cancel render",
      cancellingRender: "Cancelling…",
      activeUploads: "Active uploads",
      pauseAll: "Pause all",
      resumeQueue: "Resume queue",
      queuePausedHint: "Queue is paused. Click «Resume queue» to continue uploading.",
      tabActive: "Active",
      tabAll: "All",
      tabNew: "New",
      tabWorking: "In progress",
      tabUploaded: "Uploaded",
      tabErrors: "Errors",
      tabHidden: "Hidden",
      hideCompletedLabel: "Hide uploaded & deleted",
      hideCompletedHint: "Keep uploaded and deleted videos out of the main list (still counted in stats)",
      hideCompletedAction: "Archive done",
      hideBtn: "Hide",
      unhideBtn: "Restore",
      searchPlaceholder: "Search by filename…",
      selectAllNew: "Select all new",
      clearSelection: "Clear selection",
      nothingSelected: "Nothing selected",
      selectedCount: (n, size) => `Selected: ${n} (${size})`,
      sendToMerge: "Merge selected",
      uploadSelected: "Start upload",
      uploadSelectedCount: (n) => `Start upload (${n})`,
      emptyInitialTitle: "Choose a folder and click Scan",
      emptyInitialSub: "STUDIO-T58 will check your local database and show what is already on YouTube and what is ready to upload.",
      emptyFilterTitle: "No files match this filter",
      emptyFilterSub: "Try switching tabs, turning off the hide filter, or clearing the search box.",
      eventLog: "Event log",
      noEvents: "No events yet.",
      settingsTitle: "Settings",
      privacyLabel: "Visibility for new uploads",
      privacyPrivate: "Private (personal archive)",
      privacyUnlisted: "Unlisted",
      privacyPublic: "Public",
      privacyHint: "Unverified YouTube API projects keep uploaded videos locked as private.",
      chunkLabel: "Chunk size",
      chunk16: "16 MB (saves progress more frequently)",
      chunk32: "32 MB (recommended for 1–5h videos)",
      chunk64: "64 MB (maximum throughput on fast links)",
      chunkHint: "Upload session and byte offset are saved after each chunk so restarts never lose progress.",
      defaultDescLabel: "Default description",
      defaultDescPlaceholder: "Used when a video has no custom description",
      defaultTagsLabel: "Default tags",
      tagsPlaceholder: "archive, gameplay, uncut (comma-separated)",
      tagsHint: "Comma-separated tags (up to 500 characters total).",
      ffmpegPathLabel: "FFmpeg path (optional)",
      ffmpegPathPlaceholder: "Auto-detect from PATH or winget",
      kpKeyLabel: "Kinopoisk Unofficial API key",
      kpKeyPlaceholder: "Paste X-API-KEY from kinopoiskapiunofficial.tech",
      kpKeyHint: "Used by Film Studio to fetch posters, stills, director, cast, ratings, and synopsis.",
      coversDirLabel: "Default covers export folder",
      coversDirPlaceholder: "Leave empty to use ./covers",
      studioTabLab: "Cover Lab",
      studioTabJournal: "Screening Journal",
      studioSearchPlaceholder: "Search film on Kinopoisk, e.g. Iron Man…",
      studioSearchBtn: "Find film",
      studioNewManual: "Blank cover",
      studioNoKeyHint: "Kinopoisk API key is not configured — using limited fallback search.",
      studioConfigureKey: "Add API key",
      presetCinema: "Cinema",
      presetEditorial: "Editorial",
      presetCard: "Collector",
      presetYtBold: "Bold YT",
      posterLeft: "Left",
      posterRight: "Right",
      posterNone: "Full",
      studioLoadingFilm: "Loading film data & poster…",
      studioOutDirPlaceholder: "Covers output folder",
      studioSaveJournal: "Save to journal",
      studioDownloadBrowser: "Download",
      studioExportCover: "Export cover",
      studioDossierTitle: "Film info sheet",
      studioCopyTitle: "Copy title",
      studioCopyDesc: "Copy for YT / RuTube",
      studioDossierEmptyTitle: "Search any film above",
      studioDossierEmptySub: "Director, genres, cast, ratings, and synopsis will load automatically together with the poster and frames.",
      studioApplyLabel: "Apply description & tags to catalog video:",
      studioApplyBtn: "Apply to video",
      inspTextTitle: "Cover text",
      inspFilmTitle: "Film title",
      inspSubtitle: "Original",
      inspTopBadge: "Top label",
      inspHook: "Short description / hook",
      inspRatingTitle: "Score & journal",
      inspMyRating: "My score (0–10)",
      inspStatus: "Status",
      statusWatched: "Watched",
      statusPlanned: "Planned",
      statusWatching: "Watching",
      statusDropped: "Dropped",
      inspWatchedDate: "Watched date",
      inspYear: "Year",
      inspGenres: "Genres",
      inspNotes: "Personal notes",
      inspNotesPlaceholder: "Short impressions for your journal…",
      toggleMyScore: "My score",
      toggleKpImdb: "KP / IMDb",
      toggleMeta: "Year & genre",
      inspVisualTitle: "Visual & artwork",
      inspAutoColor: "Auto",
      inspBackdropDim: "Backdrop dim",
      inspTitleScale: "Title scale",
      inspBackdropFrames: "Backdrop frame",
      inspUploadPoster: "Upload poster",
      inspUploadBackdrop: "Upload backdrop",
      jStatTotal: "In studio",
      jStatWatched: "Watched",
      jStatAvg: "Average score",
      jStatHours: "Watch time",
      jFilterAll: "All",
      jSortRecent: "Recently updated",
      jSortMyScore: "My score",
      jSortKp: "Kinopoisk rating",
      jSortYear: "Release year",
      jSearchPlaceholder: "Filter films…",
      metaModalTitle: "Video metadata",
      videoTitleLabel: "Title",
      videoDescLabel: "Description",
      videoDescPlaceholder: "Leave empty to use default description",
      editMeta: "Edit",
      toastMetaSaved: "Metadata saved",
      signOut: "Sign out",
      cancel: "Cancel",
      save: "Save",
      deleteModalTitle: "Delete local file from PC?",
      deleteModalLead: "This video is already on YouTube. Open the preview to verify it before removing the local copy.",
      deleteFreeSize: (size) => `Will free on disk: ${size}`,
      deleteSourcesTitle: "Delete source clips from PC?",
      deleteSourcesLead: "The merged video is already on YouTube. Removing source clips will free disk space while keeping the parts list in history.",
      deleteSourcesConfirm: "Delete source clips",
      openOnYouTube: "Open on YouTube",
      checkInStudio: "Check in Studio",
      deleteFromPc: "Delete from PC",
      deletedFromPc: "Deleted from PC",
      preview: "Preview",
      studio: "Studio",
      pause: "Pause",
      pausing: "Pausing…",
      resume: "Resume",
      addToQueue: "Queue",
      fileRecording: "Still recording",
      fileMissing: "File missing",
      statusRecording: "Recording",
      statusNew: "New",
      statusQueued: "Queued",
      statusUploading: (pct) => `Uploading ${pct}%`,
      statusPaused: (pct) => (pct > 0 ? `Paused ${pct}%` : "Paused"),
      statusUploaded: "Uploaded",
      statusError: "Error",
      etaLeft: (dur) => `${dur} left`,
      etaCalc: "calculating…",
      mergedBadge: (n, dur) => (dur ? `Merged · ${n} parts · ${dur}` : `Merged · ${n} parts`),
      partsComposition: (mode) => `Built from source clips (${mode})`,
      partOnDisk: "on disk",
      partDeleted: "deleted",
      partHidden: "hidden",
      copyTimestamps: "Copy timestamps",
      timestampsCopied: "Timestamps copied to clipboard",
      deleteSourcesBtn: (n) => `Delete source clips (${n})`,
      deleteSourcesLockedHint: "Source clips can be deleted once the merged video is uploaded to YouTube.",
      allSourcesDeleted: "All source clips already removed from PC.",
      ffmpegChecking: "Checking FFmpeg…",
      ffmpegReady: (ver) => `FFmpeg ${ver} ready`,
      ffmpegMissing: "FFmpeg not found",
      ffmpegMissingSub: "Install FFmpeg 9.x (winget install Gyan.FFmpeg) or set its path in Settings.",
      ffmpegEncoders: (list) => `Hardware/CPU encoders: ${list}`,
      refreshFfmpeg: "Re-check FFmpeg",
      mergeLibraryTitle: "Available clips",
      mergeAddFiles: "+ Add files…",
      mergeTimelineTitle: "Merge order",
      sortByDate: "By date ↑",
      sortByName: "By name",
      clearList: "Clear",
      mergeEmptyTitle: "Pick clips on the left to build a big video",
      mergeEmptySub: "Drag rows to reorder. Identical clips stitch losslessly in seconds; mixed clips render via AMD AMF GPU.",
      mergeNoLibrary: "No local clips available. Scan a folder in Catalog or click «+ Add files…».",
      mergeOutputDirLabel: "Output folder",
      mergeOutputDirPlaceholder: "Choose where to save merged video",
      mergeFilenameLabel: "Output filename",
      mergeFilenamePlaceholder: "e.g. Session_2026-12-15_Full",
      mergeContainerLabel: "Container",
      mergeModeLabel: "Render engine",
      modeAuto: "Auto (Lossless copy if compatible)",
      modeCopy: "Lossless Copy (no re-encode)",
      modeAv1Amf: "GPU · AMD AV1 (RX 7800 XT)",
      modeHevcAmf: "GPU · AMD HEVC (H.265)",
      modeH264Amf: "GPU · AMD H.264",
      modeCpu: "CPU · H.264 (libx264)",
      mergeQualityLabel: "GPU Quality (QVBR)",
      qualHigh: "High (archival detail)",
      qualBalanced: "Balanced (recommended)",
      qualCompact: "Compact (faster upload)",
      mergeChaptersLabel: "Add timestamps (chapters) to file & YouTube description",
      mergeAutoHideLabel: "Hide source clips from catalog after merge",
      startMergeBtn: "Render merged video",
      renderingBusy: "Render in progress…",
      probingClips: "Analyzing clip streams with ffprobe…",
      compatCopyOk: "Compatible streams · instant lossless copy (0% quality loss)",
      compatNeedsGpu: (mode, reason) => `Mixed parameters · GPU render (${mode}) required: ${reason}`,
      mergeSummary: (n, dur, size, free) =>
        `${n} clips · ${dur} · ${size}` + (free ? ` · Free on drive: ${free}` : ""),
      addClipBtn: "Add",
      addedClipBtn: "Added",
      toastEnterFolder: "Enter a folder path first",
      toastScanned: (total, fresh) => `Found ${total} videos (${fresh} new)`,
      toastQueued: (n) => `Added to queue: ${n}`,
      toastSignedIn: "Signed in to Google",
      toastSignedOut: "Signed out",
      toastStreams: (n) => `Concurrent streams: ${n}`,
      toastSaved: "Settings saved",
      toastPausedAll: "Queue paused",
      toastResumedAll: "Queue resumed",
      toastRetryingQuota: "Trying to resume queue…",
      toastDeleted: (name, size) => `Deleted from PC: ${name} (${size})`,
      toastHiddenDone: (n) => (n > 0 ? `Archived ${n} completed/deleted videos` : "Nothing to archive"),
      toastVideoHidden: "Video hidden from main list",
      toastVideoRestored: "Video restored to catalog",
      toastMergeStarted: (name) => `Render started: ${name}`,
      toastMergeDone: "Merge finished! Ready to upload in Catalog.",
      toastMergeCancelled: "Render cancellation requested",
      toastSourcesDeleted: (n, size) => `Deleted ${n} source clips (${size})`,
      toastServerError: (msg) => `Failed to reach local server: ${msg}`,
      units: ["B", "KB", "MB", "GB", "TB"],
      speedUnit: "MB/s",
      durH: "h",
      durM: "m",
      durS: "s",
      locale: "en-US",
    },
    ru: {
      navCatalog: "Каталог",
      navMerge: "Склейка",
      navStudio: "Киностудия",
      authChecking: "Проверка аккаунта…",
      authConnected: "YouTube подключён",
      authSignedOut: "Не авторизован",
      signInGoogle: "Войти через Google",
      openingBrowser: "Открываю браузер…",
      speedLabel: "Скорость",
      speedTooltip: "Суммарная скорость всех активных потоков",
      quotaLabel: "Квота",
      quotaTooltip: "Стандартная дневная квота YouTube Data API v3: 6 загрузок в сутки, сброс в полночь по Pacific Time",
      streamsLabel: "Потоки",
      settings: "Настройки",
      secretsMissingTitle: "Не найден файл client_secrets.json",
      secretsMissingDesc: "Положи OAuth-клиент из Google Cloud Console рядом с программой (смотри инструкцию в README.md), затем обнови страницу.",
      quotaExhaustedTitle: "Дневная квота YouTube API исчерпана",
      quotaExhaustedDefault: "Очередь автоматически продолжится после сброса квоты в полночь по Pacific Time.",
      quotaResumeIn: (dur) => `Очередь автоматически продолжится через ${dur} (полночь по Pacific Time).`,
      channelLimitTitle: "Достигнут суточный лимит загрузок канала",
      channelLimitResumeIn: (dur) => `У канала действует скользящий 24-часовой лимит YouTube (не полночь PT). Следующая автопопытка через ${dur}.`,
      tryNow: "Попробовать сейчас",
      folderPlaceholder: "Путь к папке с записями, например D:\\Videos\\Captures",
      chooseFolder: "Выбрать папку",
      scan: "Сканировать",
      scanning: "Сканирую…",
      includeSubfolders: "Включая подпапки",
      archivedTotal: "Загружено в архив:",
      freedOnDisk: "Освобождено на ПК:",
      activeMergeTitle: "Идёт склейка",
      cancelRender: "Отменить рендер",
      cancellingRender: "Отмена…",
      activeUploads: "Активные загрузки",
      pauseAll: "Пауза всех",
      resumeQueue: "Продолжить очередь",
      queuePausedHint: "Очередь поставлена на паузу. Нажми «Продолжить очередь», чтобы возобновить загрузку.",
      tabActive: "Активные",
      tabAll: "Все",
      tabNew: "Новые",
      tabWorking: "В работе",
      tabUploaded: "Загружено",
      tabErrors: "Ошибки",
      tabHidden: "Скрытые",
      hideCompletedLabel: "Скрывать загруженные и удалённые",
      hideCompletedHint: "Убирает загруженные и удалённые видео из основного списка (статистика сохраняется)",
      hideCompletedAction: "Скрыть завершённые",
      hideBtn: "Скрыть",
      unhideBtn: "Вернуть",
      searchPlaceholder: "Поиск по имени файла…",
      selectAllNew: "Выбрать все новые",
      clearSelection: "Снять выбор",
      nothingSelected: "Ничего не выбрано",
      selectedCount: (n, size) => `Выбрано: ${n} (${size})`,
      sendToMerge: "Склеить выбранные",
      uploadSelected: "Отправить в путь",
      uploadSelectedCount: (n) => `Отправить в путь (${n})`,
      emptyInitialTitle: "Укажи папку и нажми «Сканировать»",
      emptyInitialSub: "Скрипт сверит файлы с локальной базой и покажет, что уже на YouTube, а что можно отправить в очередь.",
      emptyFilterTitle: "По этому фильтру ничего нет",
      emptyFilterSub: "Попробуй переключить вкладку, отключить скрытие завершённых или очистить поиск.",
      eventLog: "Журнал событий",
      noEvents: "Событий пока нет.",
      settingsTitle: "Настройки",
      privacyLabel: "Доступ для новых видео",
      privacyPrivate: "Приватное (личный архив)",
      privacyUnlisted: "По ссылке (unlisted)",
      privacyPublic: "Открытое (public)",
      privacyHint: "Без прохождения аудита YouTube API видео автоматически остаются приватными.",
      chunkLabel: "Размер чанка",
      chunk16: "16 МБ (чаще сохраняет прогресс)",
      chunk32: "32 МБ (рекомендуется для 1–5 ч видео)",
      chunk64: "64 МБ (максимальный поток на быстром канале)",
      chunkHint: "Прогресс и сессия докачки сохраняются после каждого чанка — перезапуск ПК не сбросит загрузку.",
      defaultDescLabel: "Описание по умолчанию",
      defaultDescPlaceholder: "Используется, если у видео не задано своё описание",
      defaultTagsLabel: "Теги по умолчанию",
      tagsPlaceholder: "архив, геймплей, запись (через запятую)",
      tagsHint: "Теги через запятую (до 500 символов суммарно).",
      ffmpegPathLabel: "Путь к FFmpeg (необязательно)",
      ffmpegPathPlaceholder: "Автопоиск из PATH или winget",
      kpKeyLabel: "API-ключ Kinopoisk Unofficial",
      kpKeyPlaceholder: "Вставь X-API-KEY с kinopoiskapiunofficial.tech",
      kpKeyHint: "Нужен Киностудии для автопоиска постеров, кадров, режиссёра, актёров, рейтингов и описания.",
      coversDirLabel: "Папка сохранения обложек по умолчанию",
      coversDirPlaceholder: "По умолчанию используется ./covers",
      studioTabLab: "Генератор обложек",
      studioTabJournal: "Дневник просмотров",
      studioSearchPlaceholder: "Найти фильм на Кинопоиске, например: Железный человек…",
      studioSearchBtn: "Найти",
      studioNewManual: "Чистый макет",
      studioNoKeyHint: "Ключ Kinopoisk API не задан — работает базовый поиск без полного описания.",
      studioConfigureKey: "Указать ключ",
      presetCinema: "Кино",
      presetEditorial: "Журнал",
      presetCard: "Карточка",
      presetYtBold: "Яркий YT",
      posterLeft: "Слева",
      posterRight: "Справа",
      posterNone: "Во весь кадр",
      studioLoadingFilm: "Загружаю данные фильма и постер…",
      studioOutDirPlaceholder: "Папка для экспорта обложек",
      studioSaveJournal: "В дневник",
      studioDownloadBrowser: "Скачать",
      studioExportCover: "Экспорт обложки",
      studioDossierTitle: "Карточка фильма",
      studioCopyTitle: "Копировать заголовок",
      studioCopyDesc: "Копировать для YT / RuTube",
      studioDossierEmptyTitle: "Найди любой фильм в поиске сверху",
      studioDossierEmptySub: "Режиссёр, жанр, актёры, рейтинги, описание, постер и кадры подтянутся автоматически.",
      studioApplyLabel: "Применить описание и теги к видео в Каталоге:",
      studioApplyBtn: "Применить к видео",
      inspTextTitle: "Текст на обложке",
      inspFilmTitle: "Название фильма",
      inspSubtitle: "Оригинал",
      inspTopBadge: "Плашка сверху",
      inspHook: "Краткое описание / слоган",
      inspRatingTitle: "Оценка и дневник",
      inspMyRating: "Моя оценка (0–10)",
      inspStatus: "Статус",
      statusWatched: "Просмотрено",
      statusPlanned: "В планах",
      statusWatching: "Смотрю",
      statusDropped: "Дропнул",
      inspWatchedDate: "Дата просмотра",
      inspYear: "Год",
      inspGenres: "Жанры",
      inspNotes: "Заметки для дневника",
      inspNotesPlaceholder: "Личные впечатления о фильме…",
      toggleMyScore: "Моя оценка",
      toggleKpImdb: "КП / IMDb",
      toggleMeta: "Год и жанр",
      inspVisualTitle: "Оформление и графика",
      inspAutoColor: "Авто",
      inspBackdropDim: "Затемнение фона",
      inspTitleScale: "Размер названия",
      inspBackdropFrames: "Кадр для фона",
      inspUploadPoster: "Свой постер",
      inspUploadBackdrop: "Свой фон",
      jStatTotal: "Всего в студии",
      jStatWatched: "Просмотрено",
      jStatAvg: "Средняя оценка",
      jStatHours: "Время просмотра",
      jFilterAll: "Все",
      jSortRecent: "Недавние",
      jSortMyScore: "По моей оценке",
      jSortKp: "По рейтингу КП",
      jSortYear: "По году выхода",
      jSearchPlaceholder: "Поиск по дневнику…",
      metaModalTitle: "Метаданные видео",
      videoTitleLabel: "Заголовок",
      videoDescLabel: "Описание",
      videoDescPlaceholder: "Оставь пустым, чтобы взять описание по умолчанию",
      editMeta: "Инфо",
      toastMetaSaved: "Метаданные сохранены",
      signOut: "Выйти из Google",
      cancel: "Отмена",
      save: "Сохранить",
      deleteModalTitle: "Удалить файл с компьютера?",
      deleteModalLead: "Видео уже загружено на YouTube. Убедись, что предпросмотр открывается, прежде чем удалять оригинал.",
      deleteFreeSize: (size) => `Освободится на диске: ${size}`,
      deleteSourcesTitle: "Удалить исходные куски с ПК?",
      deleteSourcesLead: "Склеенное видео уже на YouTube. Удаление исходников освободит диск, а список кусков останется в истории.",
      deleteSourcesConfirm: "Удалить исходники",
      openOnYouTube: "Открыть на YouTube",
      checkInStudio: "Проверить в Studio",
      deleteFromPc: "Удалить с ПК",
      deletedFromPc: "Удалено с ПК",
      preview: "Предпросмотр",
      studio: "Studio",
      pause: "Пауза",
      pausing: "Пауза…",
      resume: "Продолжить",
      addToQueue: "В очередь",
      fileRecording: "Файл ещё пишется",
      fileMissing: "Файл не найден",
      statusRecording: "Записывается",
      statusNew: "Новое",
      statusQueued: "В очереди",
      statusUploading: (pct) => `Загружается ${pct}%`,
      statusPaused: (pct) => (pct > 0 ? `Пауза ${pct}%` : "Пауза"),
      statusUploaded: "Загружено",
      statusError: "Ошибка",
      etaLeft: (dur) => `осталось ${dur}`,
      etaCalc: "расчёт…",
      mergedBadge: (n, dur) => (dur ? `Склейка · ${n} ч. · ${dur}` : `Склейка · ${n} ч.`),
      partsComposition: (mode) => `Состав большого видео (${mode})`,
      partOnDisk: "на диске",
      partDeleted: "удалён",
      partHidden: "скрыт",
      copyTimestamps: "Копировать таймкоды",
      timestampsCopied: "Таймкоды скопированы",
      deleteSourcesBtn: (n) => `Удалить исходники (${n})`,
      deleteSourcesLockedHint: "Удалить исходники можно после загрузки склеенного видео на YouTube.",
      allSourcesDeleted: "Все исходники уже удалены с ПК.",
      ffmpegChecking: "Проверка FFmpeg…",
      ffmpegReady: (ver) => `FFmpeg ${ver} готов`,
      ffmpegMissing: "FFmpeg не найден",
      ffmpegMissingSub: "Установи FFmpeg 9.x (winget install Gyan.FFmpeg) или укажи путь в настройках.",
      ffmpegEncoders: (list) => `Энкодеры: ${list}`,
      refreshFfmpeg: "Проверить FFmpeg",
      mergeLibraryTitle: "Доступные видео",
      mergeAddFiles: "+ Добавить файлы…",
      mergeTimelineTitle: "Порядок склейки",
      sortByDate: "По дате ↑",
      sortByName: "По имени",
      clearList: "Очистить",
      mergeEmptyTitle: "Выбери клипы слева, чтобы собрать большое видео",
      mergeEmptySub: "Перетаскивай строки для смены порядка. Одинаковые записи склеятся без перекодирования за секунды, разные — через GPU AMD AMF.",
      mergeNoLibrary: "Нет локальных файлов. Просканируй папку в Каталоге или нажми «+ Добавить файлы…».",
      mergeOutputDirLabel: "Куда сохранить",
      mergeOutputDirPlaceholder: "Выбери папку для готового видео",
      mergeFilenameLabel: "Имя файла",
      mergeFilenamePlaceholder: "например Session_2026-12-15_Full",
      mergeContainerLabel: "Формат",
      mergeModeLabel: "Движок рендера",
      modeAuto: "Авто (без перекодирования, если совместимы)",
      modeCopy: "Без перекодирования (Copy)",
      modeAv1Amf: "GPU · AMD AV1 (RX 7800 XT)",
      modeHevcAmf: "GPU · AMD HEVC (H.265)",
      modeH264Amf: "GPU · AMD H.264",
      modeCpu: "CPU · H.264 (libx264)",
      mergeQualityLabel: "Качество GPU (QVBR)",
      qualHigh: "Высокое (архив)",
      qualBalanced: "Сбалансированное (рекомендую)",
      qualCompact: "Компактное (быстрее загрузка)",
      mergeChaptersLabel: "Добавить таймкоды (главы) в файл и описание YouTube",
      mergeAutoHideLabel: "Скрыть исходные клипы из каталога после склейки",
      startMergeBtn: "Запустить склейку",
      renderingBusy: "Идёт рендер…",
      probingClips: "Анализирую потоки через ffprobe…",
      compatCopyOk: "Потоки совместимы · мгновенная склейка без перекодирования (0% потерь)",
      compatNeedsGpu: (mode, reason) => `Разные параметры · нужен GPU-рендер (${mode}): ${reason}`,
      mergeSummary: (n, dur, size, free) =>
        `${n} клипов · ${dur} · ${size}` + (free ? ` · Свободно на диске: ${free}` : ""),
      addClipBtn: "Добавить",
      addedClipBtn: "В списке",
      toastEnterFolder: "Укажи путь к папке с видео",
      toastScanned: (total, fresh) => `Найдено видео: ${total}, новых: ${fresh}`,
      toastQueued: (n) => `Отправлено в очередь: ${n}`,
      toastSignedIn: "Вход в Google выполнен",
      toastSignedOut: "Выход из аккаунта выполнен",
      toastStreams: (n) => `Потоков загрузки: ${n}`,
      toastSaved: "Настройки сохранены",
      toastPausedAll: "Очередь поставлена на паузу",
      toastResumedAll: "Очередь возобновлена",
      toastRetryingQuota: "Пробую продолжить очередь…",
      toastDeleted: (name, size) => `Удалено с ПК: ${name} (${size})`,
      toastHiddenDone: (n) => (n > 0 ? `Скрыто завершённых/удалённых видео: ${n}` : "Скрывать нечего"),
      toastVideoHidden: "Видео скрыто из основного списка",
      toastVideoRestored: "Видео возвращено в каталог",
      toastMergeStarted: (name) => `Склейка запущена: ${name}`,
      toastMergeDone: "Склейка завершена! Готовое видео появилось в каталоге.",
      toastMergeCancelled: "Запрошена отмена рендера",
      toastSourcesDeleted: (n, size) => `Удалено исходников: ${n} (${size})`,
      toastServerError: (msg) => `Не удалось подключиться к серверу: ${msg}`,
      units: ["Б", "КБ", "МБ", "ГБ", "ТБ"],
      speedUnit: "МБ/с",
      durH: "ч",
      durM: "м",
      durS: "с",
      locale: "ru-RU",
    },
  };

  const state = {
    lang: localStorage.getItem("studio_t58_lang") || localStorage.getItem("ytexporter_lang") || "en",
    langPromptShown: false,
    desktopMode: false,
    view: "catalog",
    snapshot: null,
    videos: [],
    selected: new Set(),
    expandedParts: new Set(),
    filter: "all",
    hideCompleted: true,
    search: "",
    pendingDeleteId: null,
    pendingDeleteSourcesId: null,
    editingMetaId: null,

    // Merge workspace state
    mergeSearch: "",
    mergeTimeline: [], // [{ key, video_id, path, filename, size, mtime, chapter_title, probed }]
    mergeContainer: "mkv",
    mergeProbeResult: null,
    mergeProbing: false,
    mergeProbeTimer: null,
    mergeOutputDirTouched: false,
    dragIndex: null,
    wasRendering: false,
  };

  const els = {
    authBadge: document.getElementById("authBadge"),
    authLabel: document.getElementById("authLabel"),
    authActionBtn: document.getElementById("authActionBtn"),
    mergeNavDot: document.getElementById("mergeNavDot"),
    totalSpeed: document.getElementById("totalSpeed"),
    quotaValue: document.getElementById("quotaValue"),
    quotaReset: document.getElementById("quotaReset"),
    secretsBanner: document.getElementById("secretsBanner"),
    quotaBanner: document.getElementById("quotaBanner"),
    quotaBannerTitle: document.getElementById("quotaBannerTitle"),
    quotaBannerText: document.getElementById("quotaBannerText"),
    resumeQuotaBtn: document.getElementById("resumeQuotaBtn"),
    activeMergeSection: document.getElementById("activeMergeSection"),
    activeMergeModeBadge: document.getElementById("activeMergeModeBadge"),
    activeMergeCard: document.getElementById("activeMergeCard"),
    cancelMergeBtn: document.getElementById("cancelMergeBtn"),
    activeSection: document.getElementById("activeSection"),
    activeCountBadge: document.getElementById("activeCountBadge"),
    activeList: document.getElementById("activeList"),
    pauseAllBtn: document.getElementById("pauseAllBtn"),
    resumeAllBtn: document.getElementById("resumeAllBtn"),
    catalogView: document.getElementById("catalogView"),
    mergeView: document.getElementById("mergeView"),
    studioView: document.getElementById("studioView"),
    folderInput: document.getElementById("folderInput"),
    recursiveCheckbox: document.getElementById("recursiveCheckbox"),
    pickFolderBtn: document.getElementById("pickFolderBtn"),
    scanBtn: document.getElementById("scanBtn"),
    statUploadedBytes: document.getElementById("statUploadedBytes"),
    statFreedBytes: document.getElementById("statFreedBytes"),
    hideCompletedCheckbox: document.getElementById("hideCompletedCheckbox"),
    hideCompletedBtn: document.getElementById("hideCompletedBtn"),
    videoList: document.getElementById("videoList"),
    searchInput: document.getElementById("searchInput"),
    selectNewBtn: document.getElementById("selectNewBtn"),
    clearSelectionBtn: document.getElementById("clearSelectionBtn"),
    selectionSummary: document.getElementById("selectionSummary"),
    sendToMergeBtn: document.getElementById("sendToMergeBtn"),
    enqueueSelectedBtn: document.getElementById("enqueueSelectedBtn"),
    eventsList: document.getElementById("eventsList"),
    eventsCount: document.getElementById("eventsCount"),

    // Merge view elements
    ffmpegDot: document.getElementById("ffmpegDot"),
    ffmpegStatusTitle: document.getElementById("ffmpegStatusTitle"),
    ffmpegStatusSub: document.getElementById("ffmpegStatusSub"),
    refreshFfmpegBtn: document.getElementById("refreshFfmpegBtn"),
    mergeLibraryCount: document.getElementById("mergeLibraryCount"),
    mergeAddFilesBtn: document.getElementById("mergeAddFilesBtn"),
    mergeSearchInput: document.getElementById("mergeSearchInput"),
    mergeSourceList: document.getElementById("mergeSourceList"),
    mergeTimelineCount: document.getElementById("mergeTimelineCount"),
    mergeSortDateBtn: document.getElementById("mergeSortDateBtn"),
    mergeSortNameBtn: document.getElementById("mergeSortNameBtn"),
    mergeClearBtn: document.getElementById("mergeClearBtn"),
    mergeCompatBar: document.getElementById("mergeCompatBar"),
    mergeWarnings: document.getElementById("mergeWarnings"),
    mergeTimelineList: document.getElementById("mergeTimelineList"),
    mergeOutputDirInput: document.getElementById("mergeOutputDirInput"),
    pickMergeDirBtn: document.getElementById("pickMergeDirBtn"),
    mergeFilenameInput: document.getElementById("mergeFilenameInput"),
    mergeModeSelect: document.getElementById("mergeModeSelect"),
    mergeQualityField: document.getElementById("mergeQualityField"),
    mergeQualitySelect: document.getElementById("mergeQualitySelect"),
    mergeChaptersCheckbox: document.getElementById("mergeChaptersCheckbox"),
    mergeAutoHideCheckbox: document.getElementById("mergeAutoHideCheckbox"),
    mergeSummaryMetrics: document.getElementById("mergeSummaryMetrics"),
    startMergeBtn: document.getElementById("startMergeBtn"),

    // Modals
    settingsBtn: document.getElementById("settingsBtn"),
    settingsModal: document.getElementById("settingsModal"),
    langModal: document.getElementById("langModal"),
    privacySelect: document.getElementById("privacySelect"),
    chunkSelect: document.getElementById("chunkSelect"),
    defaultDescInput: document.getElementById("defaultDescInput"),
    defaultTagsInput: document.getElementById("defaultTagsInput"),
    ffmpegPathInput: document.getElementById("ffmpegPathInput"),
    kinopoiskKeyInput: document.getElementById("kinopoiskKeyInput"),
    coversDirInput: document.getElementById("coversDirInput"),
    settingsFfmpegHint: document.getElementById("settingsFfmpegHint"),
    saveSettingsBtn: document.getElementById("saveSettingsBtn"),
    logoutBtn: document.getElementById("logoutBtn"),
    metaModal: document.getElementById("metaModal"),
    metaTitleInput: document.getElementById("metaTitleInput"),
    metaDescInput: document.getElementById("metaDescInput"),
    metaTagsInput: document.getElementById("metaTagsInput"),
    saveMetaBtn: document.getElementById("saveMetaBtn"),
    deleteModal: document.getElementById("deleteModal"),
    deleteFilename: document.getElementById("deleteFilename"),
    deletePath: document.getElementById("deletePath"),
    deleteSize: document.getElementById("deleteSize"),
    deletePreviewLink: document.getElementById("deletePreviewLink"),
    deleteStudioLink: document.getElementById("deleteStudioLink"),
    confirmDeleteBtn: document.getElementById("confirmDeleteBtn"),
    deleteSourcesModal: document.getElementById("deleteSourcesModal"),
    deleteSourcesList: document.getElementById("deleteSourcesList"),
    confirmDeleteSourcesBtn: document.getElementById("confirmDeleteSourcesBtn"),
    toastContainer: document.getElementById("toastContainer"),
  };

  function dict() {
    return I18N[state.lang] || I18N.en;
  }

  function t(key, ...args) {
    const val = dict()[key];
    return typeof val === "function" ? val(...args) : val ?? key;
  }

  function applyStaticTranslations() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      const val = dict()[key];
      if (typeof val === "string") el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      const val = dict()[key];
      if (typeof val === "string") el.placeholder = val;
    });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.dataset.i18nTitle;
      const val = dict()[key];
      if (typeof val === "string") el.title = val;
    });
    document.querySelectorAll(".seg-lang").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
  }

  const bridgeListeners = {
    lang: [],
    view: [],
    videos: [],
    config: [],
  };

  async function setLanguage(lang, persist = true) {
    if (lang !== "en" && lang !== "ru") return;
    state.lang = lang;
    localStorage.setItem("studio_t58_lang", lang);
    applyStaticTranslations();
    if (state.snapshot) applySnapshot(state.snapshot);
    renderVideoList();
    renderMergeWorkspace();
    bridgeListeners.lang.forEach((fn) => {
      try { fn(lang); } catch (_) {}
    });
    els.langModal.classList.add("hidden");
    if (persist) {
      try {
        await api("/api/config", {
          method: "POST",
          body: JSON.stringify({ language: lang }),
        });
      } catch (_) {}
    }
  }

  function setView(view) {
    const allowed = ["catalog", "merge", "studio"];
    state.view = allowed.includes(view) ? view : "catalog";
    document.querySelectorAll(".view-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.view);
    });
    els.catalogView.classList.toggle("hidden", state.view !== "catalog");
    els.mergeView.classList.toggle("hidden", state.view !== "merge");
    if (els.studioView) {
      els.studioView.classList.toggle("hidden", state.view !== "studio");
    }
    if (state.snapshot?.auth) {
      const showSecretsWarn = !state.snapshot.auth.has_secrets && state.view !== "studio";
      els.secretsBanner.classList.toggle("hidden", !showSecretsWarn);
    }
    if (state.view === "merge") {
      renderMergeWorkspace();
    }
    bridgeListeners.view.forEach((fn) => {
      try { fn(state.view); } catch (_) {}
    });
  }

  function formatBytes(bytes) {
    const units = dict().units;
    if (!bytes || bytes <= 0) return `0 ${units[0]}`;
    let val = bytes;
    let i = 0;
    while (val >= 1024 && i < units.length - 1) {
      val /= 1024;
      i += 1;
    }
    return `${val >= 100 ? val.toFixed(0) : val >= 10 ? val.toFixed(1) : val.toFixed(2)} ${units[i]}`;
  }

  function formatSpeed(bps) {
    const unit = dict().speedUnit;
    if (!bps || bps < 1024) return `0 ${unit}`;
    const mbps = bps / (1024 * 1024);
    return `${mbps >= 100 ? mbps.toFixed(0) : mbps.toFixed(1)} ${unit}`;
  }

  function formatDuration(sec) {
    if (sec === null || sec === undefined || sec < 0 || Number.isNaN(sec)) return "—";
    const d = dict();
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = Math.floor(sec % 60);
    if (h > 0) return `${h}${d.durH} ${m}${d.durM}`;
    if (m > 0) return `${m}${d.durM} ${s}${d.durS}`;
    return `${s}${d.durS}`;
  }

  function formatTimestamp(sec, forceHours = false) {
    const total = Math.max(0, Math.round(sec || 0));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    if (h > 0 || forceHours) {
      return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function formatDate(unixSec) {
    if (!unixSec) return "";
    const d = new Date(unixSec * 1000);
    return d.toLocaleDateString(dict().locale, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function toast(message, isError = false) {
    const el = document.createElement("div");
    el.className = `toast${isError ? " error" : ""}`;
    el.textContent = message;
    els.toastContainer.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 4200);
  }

  async function api(url, options = {}) {
    const resp = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
    let data = {};
    try {
      data = await resp.json();
    } catch (_) {}
    if (!resp.ok) {
      throw new Error(data.detail || `HTTP ${resp.status}`);
    }
    return data;
  }

  function isSelectable(v) {
    if (v.is_recording) return false;
    if (!v.exists_on_disk) return false;
    return v.status === "new" || v.status === "paused" || v.status === "error";
  }

  function isCompletedOrGone(v) {
    return v.status === "uploaded" || Boolean(v.local_deleted) || !v.exists_on_disk;
  }

  function applySnapshot(snap) {
    const prevActive = state.snapshot?.live?.active_count ?? 0;
    const prevUploaded = state.snapshot?.stats?.counts?.uploaded ?? 0;
    const prevRendering = Boolean(state.snapshot?.merge?.is_rendering);
    state.snapshot = snap;
    state.desktopMode = Boolean(snap.desktop_mode);

    const cfg = snap.config || {};
    if (cfg.language && (cfg.language === "en" || cfg.language === "ru")) {
      if (state.lang !== cfg.language) {
        state.lang = cfg.language;
        localStorage.setItem("studio_t58_lang", cfg.language);
        applyStaticTranslations();
        bridgeListeners.lang.forEach((fn) => {
          try { fn(cfg.language); } catch (_) {}
        });
      }
    } else if (!state.langPromptShown && !localStorage.getItem("studio_t58_lang") && !localStorage.getItem("ytexporter_lang")) {
      state.langPromptShown = true;
      els.langModal.classList.remove("hidden");
    }
    bridgeListeners.config.forEach((fn) => {
      try { fn(cfg); } catch (_) {}
    });

    // Auth
    const auth = snap.auth || {};
    els.secretsBanner.classList.toggle("hidden", Boolean(auth.has_secrets) || state.view === "studio");
    if (auth.authenticated) {
      els.authBadge.classList.add("ok");
      els.authLabel.textContent = auth.channel?.title || t("authConnected");
      els.authActionBtn.classList.add("hidden");
      els.logoutBtn.classList.remove("hidden");
    } else {
      els.authBadge.classList.remove("ok");
      els.authLabel.textContent = auth.error || t("authSignedOut");
      els.authActionBtn.classList.toggle("hidden", !auth.has_secrets);
      els.logoutBtn.classList.add("hidden");
    }

    // Config sync
    if (document.activeElement !== els.folderInput && !els.folderInput.value && cfg.watch_folder) {
      els.folderInput.value = cfg.watch_folder;
    }
    els.recursiveCheckbox.checked = Boolean(cfg.recursive_scan);

    if (typeof cfg.hide_completed === "boolean") {
      state.hideCompleted = cfg.hide_completed;
      els.hideCompletedCheckbox.checked = cfg.hide_completed;
    }

    if (!state.mergeOutputDirTouched && document.activeElement !== els.mergeOutputDirInput) {
      const targetOut = cfg.merge_output_dir || cfg.watch_folder || "";
      if (targetOut && !els.mergeOutputDirInput.value) {
        els.mergeOutputDirInput.value = targetOut;
      }
    }
    if (cfg.merge_container && !state.mergeTimeline.length) {
      setMergeContainerUI(cfg.merge_container, false);
    }

    document.querySelectorAll(".seg-btn[data-threads]").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.threads) === cfg.max_concurrent);
    });

    // Quota & speed
    const live = snap.live || {};
    els.totalSpeed.textContent = formatSpeed(live.total_speed_bps);

    const quota = snap.quota || {};
    els.quotaValue.textContent = `${quota.uploads_today ?? 0} / ${quota.max_uploads_per_day ?? 6}`;
    els.quotaReset.textContent = quota.seconds_to_reset ? `· ${formatDuration(quota.seconds_to_reset)}` : "";

    if (live.quota_paused_seconds) {
      els.quotaBanner.classList.remove("hidden");
      if (live.quota_pause_kind === "channel_limit") {
        els.quotaBannerTitle.textContent = t("channelLimitTitle");
        els.quotaBannerText.textContent = t("channelLimitResumeIn", formatDuration(live.quota_paused_seconds));
      } else {
        els.quotaBannerTitle.textContent = t("quotaExhaustedTitle");
        els.quotaBannerText.textContent = t("quotaResumeIn", formatDuration(live.quota_paused_seconds));
      }
    } else {
      els.quotaBanner.classList.add("hidden");
    }

    // Stats (always global including hidden)
    const stats = snap.stats || {};
    els.statUploadedBytes.textContent = formatBytes(stats.uploaded_bytes || 0);
    els.statFreedBytes.textContent = formatBytes(stats.freed_bytes || 0);

    // Active uploads & merge render & events
    renderActiveUploads(live);
    renderActiveMerge(snap.merge || {});
    renderFfmpegStatus(snap.merge?.ffmpeg || {});
    renderEvents(snap.events || []);

    const currActive = live.active_count ?? 0;
    const currUploaded = stats.counts?.uploaded ?? 0;
    const currRendering = Boolean(snap.merge?.is_rendering);

    if (prevRendering && !currRendering) {
      toast(t("toastMergeDone"));
      refreshVideos();
    } else if (currActive !== prevActive || currUploaded !== prevUploaded) {
      refreshVideos();
    } else if (live.active && live.active.length > 0) {
      const byId = new Map(live.active.map((a) => [a.id, a]));
      let touched = false;
      for (const v of state.videos) {
        const a = byId.get(v.id);
        if (a) {
          v.status = "uploading";
          v.bytes_uploaded = a.bytes_uploaded;
          touched = true;
        }
      }
      if (touched) renderVideoList();
    }
    updateMergeButtonState();
  }

  function renderActiveMerge(mergeLive) {
    const active = mergeLive?.active || null;
    els.mergeNavDot.classList.toggle("hidden", !active);
    els.activeMergeSection.classList.toggle("hidden", !active);
    if (!active) return;

    const modeLabel = String(active.effective_mode || "copy").toUpperCase();
    els.activeMergeModeBadge.textContent = modeLabel;
    els.cancelMergeBtn.disabled = Boolean(active.cancelling);
    els.cancelMergeBtn.textContent = active.cancelling ? t("cancellingRender") : t("cancelRender");

    const eta =
      active.eta_seconds !== null && active.eta_seconds !== undefined
        ? t("etaLeft", formatDuration(active.eta_seconds))
        : t("etaCalc");
    const fpsPart = active.fps > 0 ? `<span>${active.fps} fps</span>` : "";
    const speedPart = active.speed ? `<span>${escapeHtml(active.speed)}</span>` : "";
    const sizePart = active.output_size > 0 ? `<span>${formatBytes(active.output_size)}</span>` : "";

    els.activeMergeCard.innerHTML = `
      <div class="active-card-top">
        <div class="active-name" title="${escapeHtml(active.output_path)}">${escapeHtml(active.output_filename)}</div>
        <div class="active-metrics tabular">
          ${sizePart}
          ${fpsPart}
          ${speedPart}
          <span>${escapeHtml(eta)}</span>
          <span class="active-percent">${Number(active.percent || 0).toFixed(1)}%</span>
        </div>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width: ${Math.min(100, Number(active.percent || 0))}%"></div>
      </div>
    `;
  }

  function renderFfmpegStatus(ffmpeg) {
    if (!ffmpeg || !ffmpeg.available) {
      els.ffmpegDot.className = "engine-dot warn";
      els.ffmpegStatusTitle.textContent = t("ffmpegMissing");
      els.ffmpegStatusSub.textContent = t("ffmpegMissingSub");
      if (els.settingsFfmpegHint) els.settingsFfmpegHint.textContent = t("ffmpegMissingSub");
      return;
    }
    els.ffmpegDot.className = "engine-dot ok";
    els.ffmpegStatusTitle.textContent = t("ffmpegReady", ffmpeg.version || "");
    const encList = (ffmpeg.encoders || []).join(", ") || "copy";
    const sub = t("ffmpegEncoders", encList);
    els.ffmpegStatusSub.textContent = sub;
    if (els.settingsFfmpegHint) {
      els.settingsFfmpegHint.textContent = `${t("ffmpegReady", ffmpeg.version || "")} · ${sub}`;
    }
  }

  function renderActiveUploads(live) {
    const active = live.active || [];
    const show = active.length > 0 || live.global_paused;
    els.activeSection.classList.toggle("hidden", !show);
    els.activeCountBadge.textContent = String(active.length);
    els.pauseAllBtn.classList.toggle("hidden", Boolean(live.global_paused));
    els.resumeAllBtn.classList.toggle("hidden", !live.global_paused);

    if (active.length === 0) {
      els.activeList.innerHTML = live.global_paused
        ? `<div class="empty-sub" style="text-align:left;margin:0">${escapeHtml(t("queuePausedHint"))}</div>`
        : "";
      return;
    }

    els.activeList.innerHTML = active
      .map((item) => {
        const eta = item.eta_seconds !== null ? t("etaLeft", formatDuration(item.eta_seconds)) : t("etaCalc");
        return `
          <div class="active-card">
            <div class="active-card-top">
              <div class="active-name" title="${escapeHtml(item.filename)}">${escapeHtml(item.filename)}</div>
              <div class="active-metrics tabular">
                <span>${formatBytes(item.bytes_uploaded)} / ${formatBytes(item.total_size)}</span>
                <span>${formatSpeed(item.speed_bps)}</span>
                <span>${escapeHtml(eta)}</span>
                <span class="active-percent">${item.percent.toFixed(1)}%</span>
                <button class="btn btn-secondary btn-xs" data-pause-id="${item.id}" type="button" ${item.pausing ? "disabled" : ""}>
                  ${escapeHtml(item.pausing ? t("pausing") : t("pause"))}
                </button>
              </div>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width: ${Math.min(100, item.percent)}%"></div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderEvents(events) {
    els.eventsCount.textContent = String(events.length);
    if (!events.length) {
      els.eventsList.innerHTML = `<div class="event-item">${escapeHtml(t("noEvents"))}</div>`;
      return;
    }
    els.eventsList.innerHTML = events
      .map((ev) => {
        const tm = new Date(ev.ts).toLocaleTimeString(dict().locale, {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        });
        return `
          <div class="event-item level-${escapeHtml(ev.level)}">
            <span class="event-ts tabular">${tm}</span>
            <span>${escapeHtml(ev.message)}</span>
          </div>
        `;
      })
      .join("");
  }

  function filteredVideos() {
    const q = state.search.trim().toLowerCase();
    return state.videos.filter((v) => {
      if (q && !v.filename.toLowerCase().includes(q) && !v.title.toLowerCase().includes(q)) {
        return false;
      }
      if (state.filter === "hidden") return Boolean(v.hidden);
      if (v.hidden) return false;

      if (state.filter === "new") return v.status === "new" && v.exists_on_disk;
      if (state.filter === "working") {
        return v.status === "queued" || v.status === "uploading" || v.status === "paused";
      }
      if (state.filter === "uploaded") return v.status === "uploaded";
      if (state.filter === "error") return v.status === "error";

      // Default "all" / "Active" tab respects hideCompleted toggle
      if (state.hideCompleted && isCompletedOrGone(v)) {
        return false;
      }
      return true;
    });
  }

  function updateCounts() {
    const visible = state.videos.filter((v) => !v.hidden);
    const activeCount = state.hideCompleted
      ? visible.filter((v) => !isCompletedOrGone(v)).length
      : visible.length;
    const counts = {
      all: activeCount,
      new: visible.filter((v) => v.status === "new" && v.exists_on_disk).length,
      working: visible.filter((v) => ["queued", "uploading", "paused"].includes(v.status)).length,
      uploaded: visible.filter((v) => v.status === "uploaded").length,
      error: visible.filter((v) => v.status === "error").length,
      hidden: state.videos.filter((v) => v.hidden).length,
    };
    document.querySelectorAll("[data-count]").forEach((el) => {
      const key = el.dataset.count;
      el.textContent = String(counts[key] ?? 0);
    });
    const allLabel = document.querySelector('.tab[data-filter="all"] [data-i18n]');
    if (allLabel) {
      allLabel.textContent = state.hideCompleted ? t("tabActive") : t("tabAll");
    }
    const archivable = visible.filter((v) => v.status === "uploaded" || v.local_deleted).length;
    els.hideCompletedBtn.classList.toggle("hidden", archivable === 0);
  }

  function updateSelectionBar() {
    const validIds = new Set(state.videos.filter((v) => !v.hidden && isSelectable(v)).map((v) => v.id));
    for (const id of [...state.selected]) {
      if (!validIds.has(id)) state.selected.delete(id);
    }

    const selectedVideos = state.videos.filter((v) => state.selected.has(v.id));
    const count = selectedVideos.length;
    const totalBytes = selectedVideos.reduce((acc, v) => acc + (v.size || 0), 0);

    if (count === 0) {
      els.selectionSummary.textContent = t("nothingSelected");
      els.enqueueSelectedBtn.textContent = t("uploadSelected");
      els.enqueueSelectedBtn.disabled = true;
      els.clearSelectionBtn.classList.add("hidden");
      els.sendToMergeBtn.classList.add("hidden");
    } else {
      els.selectionSummary.textContent = t("selectedCount", count, formatBytes(totalBytes));
      els.enqueueSelectedBtn.textContent = t("uploadSelectedCount", count);
      els.enqueueSelectedBtn.disabled = false;
      els.clearSelectionBtn.classList.remove("hidden");
      els.sendToMergeBtn.classList.toggle("hidden", count < 2);
    }
  }

  function statusBadgeHtml(v) {
    if (v.is_recording) {
      return `<span class="status-badge status-recording">${escapeHtml(t("statusRecording"))}</span>`;
    }
    const pct = v.size > 0 ? Math.min(100, Math.round((v.bytes_uploaded / v.size) * 100)) : 0;
    switch (v.status) {
      case "new":
        return `<span class="status-badge status-new">${escapeHtml(t("statusNew"))}</span>`;
      case "queued":
        return `<span class="status-badge status-queued">${escapeHtml(t("statusQueued"))}</span>`;
      case "uploading":
        return `<span class="status-badge status-uploading tabular">${escapeHtml(t("statusUploading", pct))}</span>`;
      case "paused":
        return `<span class="status-badge status-paused tabular">${escapeHtml(t("statusPaused", pct))}</span>`;
      case "uploaded":
        return `<span class="status-badge status-uploaded">${escapeHtml(t("statusUploaded"))}</span>`;
      case "error":
        return `<span class="status-badge status-error">${escapeHtml(t("statusError"))}</span>`;
      default:
        return `<span class="status-badge">${escapeHtml(v.status)}</span>`;
    }
  }

  function rowActionsHtml(v) {
    if (v.hidden) {
      return `<button class="btn btn-secondary btn-xs" data-unhide-id="${v.id}" type="button">${escapeHtml(t("unhideBtn"))}</button>`;
    }
    if (v.is_recording) {
      return `<span class="deleted-tag">${escapeHtml(t("fileRecording"))}</span>`;
    }
    const hideBtn = `<button class="btn btn-ghost btn-xs" data-hide-id="${v.id}" type="button" title="${escapeHtml(t("hideBtn"))}">${escapeHtml(t("hideBtn"))}</button>`;

    if (v.status === "uploaded" && v.youtube_id) {
      const watchUrl = `https://youtu.be/${encodeURIComponent(v.youtube_id)}`;
      const studioUrl = `https://studio.youtube.com/video/${encodeURIComponent(v.youtube_id)}/edit`;
      const deletePart =
        v.exists_on_disk && !v.local_deleted
          ? `<button class="btn btn-danger btn-xs" data-delete-id="${v.id}" type="button">${escapeHtml(t("deleteFromPc"))}</button>`
          : `<span class="deleted-tag">${escapeHtml(t("deletedFromPc"))}</span>`;
      return `
        <a class="btn btn-secondary btn-xs" data-external-link href="${watchUrl}" target="_blank" rel="noopener">${escapeHtml(t("preview"))}</a>
        <a class="btn btn-ghost btn-xs" data-external-link href="${studioUrl}" target="_blank" rel="noopener">${escapeHtml(t("studio"))}</a>
        ${deletePart}
        ${hideBtn}
      `;
    }
    if (v.status === "uploading" || v.status === "queued") {
      return `<button class="btn btn-secondary btn-xs" data-pause-id="${v.id}" type="button">${escapeHtml(t("pause"))}</button>`;
    }
    if (!v.exists_on_disk) {
      return `<span class="deleted-tag">${escapeHtml(t("fileMissing"))}</span>${hideBtn}`;
    }
    const label = v.bytes_uploaded > 0 ? t("resume") : t("addToQueue");
    return `
      <button class="btn btn-ghost btn-xs" data-edit-id="${v.id}" type="button">${escapeHtml(t("editMeta"))}</button>
      <button class="btn btn-secondary btn-xs" data-queue-id="${v.id}" type="button">${escapeHtml(label)}</button>
      ${hideBtn}
    `;
  }

  function renderPartsDrawerHtml(v) {
    const info = v.merge_info;
    if (!info || !Array.isArray(info.parts) || !info.parts.length) return "";

    const parts = info.parts;
    const totalDur = Math.max(
      1,
      Number(info.total_duration_sec || v.duration_sec || 0) ||
        parts.reduce((acc, p) => acc + Number(p.duration_sec || 0), 0)
    );
    const forceHours = totalDur >= 3600;
    const modeLabel = String(info.effective_mode || info.mode || "copy").toUpperCase();

    const segs = parts
      .map((p, idx) => {
        const pct = Math.max(2, (Number(p.duration_sec || 0) / totalDur) * 100);
        const tip = `#${idx + 1} ${p.source_filename} (${formatDuration(p.duration_sec)})`;
        return `<div class="parts-timeline-seg" style="width:${pct.toFixed(2)}%" title="${escapeHtml(tip)}"></div>`;
      })
      .join("");

    const rows = parts
      .map((p, idx) => {
        const ts = formatTimestamp(idx === 0 ? 0 : p.start_offset_sec, forceHours);
        const stateLabel = !p.exists_on_disk
          ? t("partDeleted")
          : p.source_hidden
            ? t("partHidden")
            : t("partOnDisk");
        return `
          <div class="part-row">
            <span class="part-idx tabular">#${idx + 1}</span>
            <span class="part-ts tabular">${escapeHtml(ts)}</span>
            <span class="part-name" title="${escapeHtml(p.source_path)}">${escapeHtml(p.source_filename)}</span>
            <span class="part-meta tabular">${escapeHtml(formatDuration(p.duration_sec))}</span>
            <span class="part-meta tabular">${escapeHtml(formatBytes(p.source_size))}</span>
            <span class="part-state">${escapeHtml(stateLabel)}</span>
          </div>
        `;
      })
      .join("");

    const remainingSources = parts.filter((p) => p.exists_on_disk);
    let sourceCleanupHtml = "";
    if (remainingSources.length === 0) {
      sourceCleanupHtml = `<span class="part-state">${escapeHtml(t("allSourcesDeleted"))}</span>`;
    } else if (v.status === "uploaded") {
      sourceCleanupHtml = `<button class="btn btn-danger btn-xs" data-delete-sources-id="${v.id}" type="button">${escapeHtml(t("deleteSourcesBtn", remainingSources.length))}</button>`;
    } else {
      sourceCleanupHtml = `<span class="part-state">${escapeHtml(t("deleteSourcesLockedHint"))}</span>`;
    }

    return `
      <div class="parts-drawer">
        <div class="parts-drawer-head">
          <strong>${escapeHtml(t("partsComposition", modeLabel))}</strong>
          <span class="tabular">${parts.length} · ${escapeHtml(formatDuration(totalDur))}</span>
        </div>
        <div class="parts-timeline-bar">${segs}</div>
        <div class="parts-list">${rows}</div>
        <div class="parts-drawer-foot">
          <button class="btn btn-ghost btn-xs" data-copy-chapters-id="${v.id}" type="button">${escapeHtml(t("copyTimestamps"))}</button>
          ${sourceCleanupHtml}
        </div>
      </div>
    `;
  }

  function renderVideoList() {
    updateCounts();
    updateSelectionBar();

    const list = filteredVideos();
    if (!list.length) {
      els.videoList.innerHTML = `
        <div class="empty-state">
          <p class="empty-title">${escapeHtml(state.videos.length ? t("emptyFilterTitle") : t("emptyInitialTitle"))}</p>
          <p class="empty-sub">${escapeHtml(state.videos.length ? t("emptyFilterSub") : t("emptyInitialSub"))}</p>
        </div>
      `;
      return;
    }

    els.videoList.innerHTML = list
      .map((v) => {
        const selectable = !v.hidden && isSelectable(v);
        const checked = state.selected.has(v.id);
        const subParts = [formatDate(v.mtime)];
        if (v.duration_sec) subParts.push(formatDuration(v.duration_sec));
        if (v.rel_path && v.rel_path !== v.filename) {
          subParts.push(v.rel_path);
        }
        if (v.tags) {
          subParts.push(`#${v.tags.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 4).join(" #")}`);
        }

        const hasMergeParts = Boolean(v.merge_info?.parts?.length);
        const expanded = hasMergeParts && state.expandedParts.has(v.id);
        const mergeBadge = hasMergeParts
          ? `<button class="merge-pill-btn tabular" data-toggle-parts="${v.id}" type="button">${escapeHtml(
              t("mergedBadge", v.merge_info.parts.length, formatDuration(v.merge_info.total_duration_sec || v.duration_sec))
            )} ${expanded ? "▴" : "▾"}</button>`
          : "";

        return `
          <div class="video-row-wrap">
            <div class="video-row${checked ? " is-selected" : ""}">
              <div>
                <input
                  class="row-checkbox"
                  type="checkbox"
                  data-select-id="${v.id}"
                  ${checked ? "checked" : ""}
                  ${selectable ? "" : "disabled"}
                />
              </div>
              <div class="video-main">
                <div class="video-title-line">
                  <div class="video-title" title="${escapeHtml(v.path)}">${escapeHtml(v.filename)}</div>
                  ${mergeBadge}
                </div>
                <div class="video-sub">${escapeHtml(subParts.filter(Boolean).join(" · "))}</div>
                ${v.error ? `<div class="video-error">${escapeHtml(v.error)}</div>` : ""}
              </div>
              <div class="video-size tabular">${formatBytes(v.size)}</div>
              <div>${statusBadgeHtml(v)}</div>
              <div class="video-actions">${rowActionsHtml(v)}</div>
            </div>
            ${expanded ? renderPartsDrawerHtml(v) : ""}
          </div>
        `;
      })
      .join("");
  }

  async function refreshVideos() {
    try {
      const data = await api("/api/videos");
      state.videos = data.videos || [];
      renderVideoList();
      if (state.view === "merge") {
        renderMergeSourceList();
      }
      bridgeListeners.videos.forEach((fn) => {
        try { fn(state.videos); } catch (_) {}
      });
    } catch (err) {
      toast(err.message, true);
    }
  }

  async function runScan() {
    const folder = els.folderInput.value.trim();
    if (!folder) {
      toast(t("toastEnterFolder"), true);
      els.folderInput.focus();
      return;
    }
    els.scanBtn.disabled = true;
    els.scanBtn.textContent = t("scanning");
    try {
      const data = await api("/api/scan", {
        method: "POST",
        body: JSON.stringify({
          folder,
          recursive: els.recursiveCheckbox.checked,
        }),
      });
      els.folderInput.value = data.folder;
      if (!state.mergeOutputDirTouched && !els.mergeOutputDirInput.value) {
        els.mergeOutputDirInput.value = data.folder;
      }
      state.videos = data.videos || [];
      state.selected.clear();
      renderVideoList();
      renderMergeSourceList();
      const newCount = state.videos.filter((v) => !v.hidden && v.status === "new" && v.exists_on_disk).length;
      toast(t("toastScanned", state.videos.length, newCount));
    } catch (err) {
      toast(err.message, true);
    } finally {
      els.scanBtn.disabled = false;
      els.scanBtn.textContent = t("scan");
    }
  }

  async function enqueueIds(ids) {
    if (!ids.length) return;
    try {
      const res = await api("/api/queue", {
        method: "POST",
        body: JSON.stringify({ video_ids: ids }),
      });
      for (const id of ids) state.selected.delete(id);
      toast(t("toastQueued", res.queued));
      await refreshVideos();
    } catch (err) {
      toast(err.message, true);
    }
  }

  // --- MERGE WORKSPACE ---

  function setMergeContainerUI(container, reprobe = true) {
    state.mergeContainer = container === "mp4" ? "mp4" : "mkv";
    document.querySelectorAll("[data-container]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.container === state.mergeContainer);
    });
    if (reprobe && state.mergeTimeline.length > 0) {
      scheduleMergeProbe();
    }
  }

  function updateQualityFieldVisibility() {
    const mode = els.mergeModeSelect.value;
    els.mergeQualityField.classList.toggle("hidden", mode === "copy");
  }

  function updateMergeButtonState() {
    const ffmpegOk = Boolean(state.snapshot?.merge?.ffmpeg?.available);
    const rendering = Boolean(state.snapshot?.merge?.is_rendering);
    const hasEnough = state.mergeTimeline.length >= 2;
    els.startMergeBtn.disabled = !ffmpegOk || rendering || !hasEnough || state.mergeProbing;
    els.startMergeBtn.textContent = rendering ? t("renderingBusy") : t("startMergeBtn");
  }

  function suggestOutputFilename() {
    if (els.mergeFilenameInput.value.trim()) return;
    if (!state.mergeTimeline.length) return;
    const first = state.mergeTimeline[0].filename.replace(/\.[^.]+$/, "");
    const clean = first.slice(0, 48).trim();
    els.mergeFilenameInput.value = `${clean}_merged`;
  }

  function addVideoToMergeTimeline(video) {
    const key = video.path;
    if (state.mergeTimeline.some((it) => it.key === key)) return;
    const stem = video.filename.replace(/\.[^.]+$/, "");
    state.mergeTimeline.push({
      key,
      video_id: video.id ?? null,
      path: video.path,
      filename: video.filename,
      size: video.size || 0,
      mtime: video.mtime || 0,
      chapter_title: stem,
      probed: video.media_info || null,
    });
    suggestOutputFilename();
    renderMergeWorkspace();
    scheduleMergeProbe();
  }

  function removeFromMergeTimeline(index) {
    state.mergeTimeline.splice(index, 1);
    if (!state.mergeTimeline.length) {
      state.mergeProbeResult = null;
    }
    renderMergeWorkspace();
    if (state.mergeTimeline.length) {
      scheduleMergeProbe();
    }
  }

  function moveTimelineItem(fromIdx, toIdx) {
    if (fromIdx === toIdx || toIdx < 0 || toIdx >= state.mergeTimeline.length) return;
    const [moved] = state.mergeTimeline.splice(fromIdx, 1);
    state.mergeTimeline.splice(toIdx, 0, moved);
    renderMergeTimeline();
    scheduleMergeProbe();
  }

  function scheduleMergeProbe() {
    if (state.mergeProbeTimer) clearTimeout(state.mergeProbeTimer);
    if (!state.mergeTimeline.length) {
      state.mergeProbeResult = null;
      renderMergeAnalysis();
      updateMergeButtonState();
      return;
    }
    state.mergeProbing = true;
    renderMergeAnalysis();
    updateMergeButtonState();
    state.mergeProbeTimer = setTimeout(runMergeProbe, 180);
  }

  async function runMergeProbe() {
    if (!state.mergeTimeline.length) {
      state.mergeProbing = false;
      state.mergeProbeResult = null;
      renderMergeAnalysis();
      updateMergeButtonState();
      return;
    }
    const snapshotKeys = state.mergeTimeline.map((x) => x.key).join("|");
    try {
      const res = await api("/api/merge/probe", {
        method: "POST",
        body: JSON.stringify({
          items: state.mergeTimeline.map((it) => ({
            video_id: it.video_id,
            path: it.path,
            chapter_title: it.chapter_title,
          })),
          container: state.mergeContainer,
          output_dir: els.mergeOutputDirInput.value.trim(),
        }),
      });
      if (state.mergeTimeline.map((x) => x.key).join("|") !== snapshotKeys) {
        return;
      }
      state.mergeProbeResult = res;
      if (Array.isArray(res.clips)) {
        res.clips.forEach((clip, idx) => {
          if (state.mergeTimeline[idx]) {
            state.mergeTimeline[idx].probed = clip;
            state.mergeTimeline[idx].size = clip.source_size || state.mergeTimeline[idx].size;
          }
        });
      }
    } catch (err) {
      state.mergeProbeResult = { error: err.message };
    } finally {
      state.mergeProbing = false;
      renderMergeTimeline();
      renderMergeAnalysis();
      updateMergeButtonState();
    }
  }

  function renderMergeSourceList() {
    const q = state.mergeSearch.trim().toLowerCase();
    const candidates = state.videos.filter((v) => {
      if (!v.exists_on_disk || v.is_recording) return false;
      if (q && !v.filename.toLowerCase().includes(q) && !v.title.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });

    els.mergeLibraryCount.textContent = String(candidates.length);
    if (!candidates.length) {
      els.mergeSourceList.innerHTML = `
        <div class="empty-state compact-empty">
          <p class="empty-sub">${escapeHtml(t("mergeNoLibrary"))}</p>
        </div>
      `;
      return;
    }

    const inKeys = new Set(state.mergeTimeline.map((x) => x.key));
    els.mergeSourceList.innerHTML = candidates
      .map((v) => {
        const added = inKeys.has(v.path);
        const metaParts = [formatBytes(v.size), formatDate(v.mtime)];
        if (v.duration_sec) metaParts.push(formatDuration(v.duration_sec));
        if (v.media_info?.width && v.media_info?.height) {
          metaParts.push(`${v.media_info.width}×${v.media_info.height}`);
        }
        return `
          <div class="merge-source-item${added ? " in-timeline" : ""}" data-merge-add-vid="${v.id}">
            <div class="merge-source-main">
              <div class="merge-source-name" title="${escapeHtml(v.path)}">${escapeHtml(v.filename)}</div>
              <div class="merge-source-sub tabular">${escapeHtml(metaParts.filter(Boolean).join(" · "))}</div>
            </div>
            <button class="btn ${added ? "btn-ghost" : "btn-secondary"} btn-xs" type="button" ${added ? "disabled" : ""}>
              ${escapeHtml(added ? t("addedClipBtn") : t("addClipBtn"))}
            </button>
          </div>
        `;
      })
      .join("");
  }

  function renderMergeTimeline() {
    els.mergeTimelineCount.textContent = String(state.mergeTimeline.length);
    if (!state.mergeTimeline.length) {
      els.mergeTimelineList.innerHTML = `
        <div class="empty-state compact-empty">
          <p class="empty-title">${escapeHtml(t("mergeEmptyTitle"))}</p>
          <p class="empty-sub">${escapeHtml(t("mergeEmptySub"))}</p>
        </div>
      `;
      return;
    }

    const totalDur = state.mergeProbeResult?.analysis?.total_duration_sec || 0;
    const forceHours = totalDur >= 3600;
    let runningOffset = 0;

    els.mergeTimelineList.innerHTML = state.mergeTimeline
      .map((item, idx) => {
        const p = item.probed;
        const offset = p?.start_offset_sec ?? runningOffset;
        const dur = p?.duration_sec || 0;
        runningOffset += dur;
        const ts = formatTimestamp(idx === 0 ? 0 : offset, forceHours);
        const meta = [item.filename, formatBytes(item.size)];
        if (dur) meta.push(formatDuration(dur));
        if (p?.width && p?.height) meta.push(`${p.width}×${p.height}`);
        if (p?.fps) meta.push(`${Math.round(p.fps)}fps`);
        if (p?.video_codec) meta.push(p.video_codec.toUpperCase());

        return `
          <div class="merge-timeline-item" draggable="true" data-tl-index="${idx}">
            <span class="drag-handle" title="Drag">⋮⋮</span>
            <span class="part-ts tabular">${escapeHtml(ts)}</span>
            <div class="timeline-item-main">
              <input
                class="timeline-chapter-input"
                type="text"
                value="${escapeHtml(item.chapter_title)}"
                data-chapter-index="${idx}"
                aria-label="Chapter title"
              />
              <div class="timeline-item-meta tabular" title="${escapeHtml(item.path)}">${escapeHtml(meta.filter(Boolean).join(" · "))}</div>
            </div>
            <div class="timeline-item-actions">
              <button class="btn btn-ghost btn-xs" data-tl-up="${idx}" type="button" ${idx === 0 ? "disabled" : ""}>↑</button>
              <button class="btn btn-ghost btn-xs" data-tl-down="${idx}" type="button" ${idx === state.mergeTimeline.length - 1 ? "disabled" : ""}>↓</button>
              <button class="btn btn-ghost btn-xs" data-tl-remove="${idx}" type="button">&times;</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderMergeAnalysis() {
    if (!state.mergeTimeline.length) {
      els.mergeCompatBar.classList.add("hidden");
      els.mergeWarnings.classList.add("hidden");
      els.mergeSummaryMetrics.textContent = "";
      return;
    }

    if (state.mergeProbing) {
      els.mergeCompatBar.className = "merge-compat-bar";
      els.mergeCompatBar.textContent = t("probingClips");
      els.mergeWarnings.classList.add("hidden");
      return;
    }

    const res = state.mergeProbeResult;
    if (!res) return;
    if (res.error) {
      els.mergeCompatBar.classList.add("hidden");
      els.mergeWarnings.className = "merge-warnings";
      els.mergeWarnings.textContent = res.error;
      return;
    }

    const a = res.analysis;
    els.mergeCompatBar.className = `merge-compat-bar${a.can_stream_copy ? " is-copy" : ""}`;
    if (a.can_stream_copy) {
      els.mergeCompatBar.innerHTML = `<strong>${escapeHtml(t("compatCopyOk"))}</strong>`;
    } else {
      const reason = (a.copy_blockers || []).join("; ");
      els.mergeCompatBar.innerHTML = `<strong>${escapeHtml(
        t("compatNeedsGpu", String(a.recommended_mode || "AMF").toUpperCase(), reason)
      )}</strong>`;
    }

    if (a.warnings && a.warnings.length) {
      els.mergeWarnings.className = "merge-warnings";
      els.mergeWarnings.innerHTML = a.warnings.map((w) => `<div>• ${escapeHtml(w)}</div>`).join("");
    } else {
      els.mergeWarnings.classList.add("hidden");
    }

    const freeStr = a.free_disk_bytes ? formatBytes(a.free_disk_bytes) : "";
    els.mergeSummaryMetrics.textContent = t(
      "mergeSummary",
      state.mergeTimeline.length,
      formatDuration(a.total_duration_sec),
      formatBytes(a.total_size_bytes),
      freeStr
    );
  }

  function renderMergeWorkspace() {
    renderMergeSourceList();
    renderMergeTimeline();
    renderMergeAnalysis();
    updateQualityFieldVisibility();
    updateMergeButtonState();
  }

  // --- MODALS ---

  function openDeleteModal(videoId) {
    const v = state.videos.find((item) => item.id === videoId);
    if (!v) return;
    state.pendingDeleteId = videoId;
    els.deleteFilename.textContent = v.filename;
    els.deletePath.textContent = v.path;
    els.deleteSize.textContent = t("deleteFreeSize", formatBytes(v.size));
    els.deletePreviewLink.href = `https://youtu.be/${encodeURIComponent(v.youtube_id || "")}`;
    els.deleteStudioLink.href = `https://studio.youtube.com/video/${encodeURIComponent(v.youtube_id || "")}/edit`;
    els.deleteModal.classList.remove("hidden");
  }

  function openDeleteSourcesModal(videoId) {
    const v = state.videos.find((item) => item.id === videoId);
    if (!v || !v.merge_info?.parts) return;
    const remaining = v.merge_info.parts.filter((p) => p.exists_on_disk);
    if (!remaining.length) return;
    state.pendingDeleteSourcesId = videoId;
    const totalFree = remaining.reduce((acc, p) => acc + (p.source_size || 0), 0);
    els.deleteSourcesList.innerHTML = `
      <div class="delete-filename">${escapeHtml(v.filename)}</div>
      <div class="delete-path">${remaining.map((p) => escapeHtml(p.source_filename)).join("<br/>")}</div>
      <div class="delete-size tabular">${escapeHtml(t("deleteFreeSize", formatBytes(totalFree)))}</div>
    `;
    els.deleteSourcesModal.classList.remove("hidden");
  }

  function openMetaModal(videoId) {
    const v = state.videos.find((item) => item.id === videoId);
    if (!v) return;
    state.editingMetaId = videoId;
    els.metaTitleInput.value = v.title || "";
    els.metaDescInput.value = v.description || "";
    els.metaTagsInput.value = v.tags || "";
    els.metaModal.classList.remove("hidden");
  }

  function closeModal(id) {
    document.getElementById(id)?.classList.add("hidden");
    if (id === "deleteModal") state.pendingDeleteId = null;
    if (id === "deleteSourcesModal") state.pendingDeleteSourcesId = null;
    if (id === "metaModal") state.editingMetaId = null;
  }

  // --- EVENT BINDINGS ---

  document.querySelectorAll(".view-tab").forEach((btn) => {
    btn.addEventListener("click", () => setView(btn.dataset.view));
  });

  document.querySelectorAll("[data-pick-lang]").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.pickLang, true));
  });

  document.querySelectorAll(".seg-lang").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang, true));
  });

  els.scanBtn.addEventListener("click", runScan);
  els.folderInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") runScan();
  });

  els.pickFolderBtn.addEventListener("click", async () => {
    try {
      const res = await api("/api/pick-folder", {
        method: "POST",
        body: JSON.stringify({ initial_dir: els.folderInput.value.trim() || null }),
      });
      if (res.folder) {
        els.folderInput.value = res.folder;
        await runScan();
      }
    } catch (err) {
      toast(err.message, true);
    }
  });

  els.authActionBtn.addEventListener("click", async () => {
    els.authActionBtn.disabled = true;
    els.authActionBtn.textContent = t("openingBrowser");
    try {
      await api("/api/auth/login", { method: "POST" });
      toast(t("toastSignedIn"));
      applySnapshot(await api("/api/state"));
    } catch (err) {
      toast(err.message, true);
    } finally {
      els.authActionBtn.disabled = false;
      els.authActionBtn.textContent = t("signInGoogle");
    }
  });

  els.logoutBtn.addEventListener("click", async () => {
    try {
      await api("/api/auth/logout", { method: "POST" });
      closeModal("settingsModal");
      toast(t("toastSignedOut"));
      applySnapshot(await api("/api/state"));
    } catch (err) {
      toast(err.message, true);
    }
  });

  document.querySelectorAll(".seg-btn[data-threads]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const threads = Number(btn.dataset.threads);
      try {
        await api("/api/config", {
          method: "POST",
          body: JSON.stringify({ max_concurrent: threads }),
        });
        toast(t("toastStreams", threads));
      } catch (err) {
        toast(err.message, true);
      }
    });
  });

  els.hideCompletedCheckbox.addEventListener("change", async () => {
    state.hideCompleted = els.hideCompletedCheckbox.checked;
    renderVideoList();
    try {
      await api("/api/config", {
        method: "POST",
        body: JSON.stringify({ hide_completed: state.hideCompleted }),
      });
    } catch (_) {}
  });

  els.hideCompletedBtn.addEventListener("click", async () => {
    try {
      const res = await api("/api/videos/hide-completed", { method: "POST" });
      toast(t("toastHiddenDone", res.hidden_count || 0));
      await refreshVideos();
    } catch (err) {
      toast(err.message, true);
    }
  });

  function openSettingsModal() {
    const cfg = state.snapshot?.config || {};
    els.privacySelect.value = cfg.privacy_status || "private";
    els.chunkSelect.value = String(cfg.chunk_size_mb || 32);
    els.defaultDescInput.value = cfg.default_description || "";
    els.defaultTagsInput.value = cfg.default_tags || "";
    els.ffmpegPathInput.value = cfg.ffmpeg_path || "";
    if (els.kinopoiskKeyInput) els.kinopoiskKeyInput.value = cfg.kinopoisk_api_key || "";
    if (els.coversDirInput) els.coversDirInput.value = cfg.covers_output_dir || "";
    renderFfmpegStatus(state.snapshot?.merge?.ffmpeg || {});
    els.settingsModal.classList.remove("hidden");
  }

  els.settingsBtn.addEventListener("click", openSettingsModal);

  els.saveSettingsBtn.addEventListener("click", async () => {
    try {
      await api("/api/config", {
        method: "POST",
        body: JSON.stringify({
          privacy_status: els.privacySelect.value,
          chunk_size_mb: Number(els.chunkSelect.value),
          default_description: els.defaultDescInput.value,
          default_tags: els.defaultTagsInput.value,
          ffmpeg_path: els.ffmpegPathInput.value.trim(),
          kinopoisk_api_key: els.kinopoiskKeyInput ? els.kinopoiskKeyInput.value.trim() : undefined,
          covers_output_dir: els.coversDirInput ? els.coversDirInput.value.trim() : undefined,
        }),
      });
      closeModal("settingsModal");
      toast(t("toastSaved"));
      applySnapshot(await api("/api/state"));
    } catch (err) {
      toast(err.message, true);
    }
  });

  els.saveMetaBtn.addEventListener("click", async () => {
    const id = state.editingMetaId;
    if (!id) return;
    els.saveMetaBtn.disabled = true;
    try {
      await api(`/api/videos/${id}/metadata`, {
        method: "POST",
        body: JSON.stringify({
          title: els.metaTitleInput.value,
          description: els.metaDescInput.value,
          tags: els.metaTagsInput.value,
        }),
      });
      closeModal("metaModal");
      toast(t("toastMetaSaved"));
      await refreshVideos();
    } catch (err) {
      toast(err.message, true);
    } finally {
      els.saveMetaBtn.disabled = false;
    }
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => closeModal(el.dataset.closeModal));
  });

  els.pauseAllBtn.addEventListener("click", async () => {
    await api("/api/pause-all", { method: "POST" });
    toast(t("toastPausedAll"));
  });

  els.resumeAllBtn.addEventListener("click", async () => {
    await api("/api/resume-all", { method: "POST" });
    toast(t("toastResumedAll"));
  });

  els.resumeQuotaBtn.addEventListener("click", async () => {
    await api("/api/resume-all", { method: "POST" });
    toast(t("toastRetryingQuota"));
  });

  els.cancelMergeBtn.addEventListener("click", async () => {
    try {
      await api("/api/merge/cancel", { method: "POST" });
      toast(t("toastMergeCancelled"));
    } catch (err) {
      toast(err.message, true);
    }
  });

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
      tab.classList.add("active");
      state.filter = tab.dataset.filter;
      renderVideoList();
    });
  });

  els.searchInput.addEventListener("input", () => {
    state.search = els.searchInput.value;
    renderVideoList();
  });

  els.selectNewBtn.addEventListener("click", () => {
    for (const v of filteredVideos()) {
      if (v.status === "new" && isSelectable(v)) {
        state.selected.add(v.id);
      }
    }
    renderVideoList();
  });

  els.clearSelectionBtn.addEventListener("click", () => {
    state.selected.clear();
    renderVideoList();
  });

  els.enqueueSelectedBtn.addEventListener("click", () => {
    enqueueIds([...state.selected]);
  });

  els.sendToMergeBtn.addEventListener("click", () => {
    const picked = state.videos
      .filter((v) => state.selected.has(v.id) && v.exists_on_disk)
      .sort((a, b) => (a.mtime || 0) - (b.mtime || 0));
    for (const v of picked) addVideoToMergeTimeline(v);
    state.selected.clear();
    renderVideoList();
    setView("merge");
  });

  // Merge controls event bindings
  els.refreshFfmpegBtn.addEventListener("click", async () => {
    try {
      const res = await api("/api/merge/status?refresh=true");
      renderFfmpegStatus(res.ffmpeg);
      if (state.snapshot) state.snapshot.merge = res;
      updateMergeButtonState();
    } catch (err) {
      toast(err.message, true);
    }
  });

  els.mergeSearchInput.addEventListener("input", () => {
    state.mergeSearch = els.mergeSearchInput.value;
    renderMergeSourceList();
  });

  els.mergeAddFilesBtn.addEventListener("click", async () => {
    try {
      const res = await api("/api/pick-files", {
        method: "POST",
        body: JSON.stringify({ initial_dir: els.folderInput.value.trim() || null }),
      });
      for (const p of res.files || []) {
        const parts = p.split(/[/\\]/);
        const filename = parts[parts.length - 1] || p;
        const existing = state.videos.find((v) => v.path === p);
        addVideoToMergeTimeline(
          existing || { id: null, path: p, filename, size: 0, mtime: 0 }
        );
      }
    } catch (err) {
      toast(err.message, true);
    }
  });

  els.mergeSourceList.addEventListener("click", (e) => {
    const row = e.target.closest("[data-merge-add-vid]");
    if (!row) return;
    const vid = Number(row.dataset.mergeAddVid);
    const v = state.videos.find((item) => item.id === vid);
    if (v) addVideoToMergeTimeline(v);
  });

  els.mergeSortDateBtn.addEventListener("click", () => {
    state.mergeTimeline.sort((a, b) => (a.mtime || 0) - (b.mtime || 0));
    renderMergeTimeline();
    scheduleMergeProbe();
  });

  els.mergeSortNameBtn.addEventListener("click", () => {
    state.mergeTimeline.sort((a, b) => a.filename.localeCompare(b.filename));
    renderMergeTimeline();
    scheduleMergeProbe();
  });

  els.mergeClearBtn.addEventListener("click", () => {
    state.mergeTimeline = [];
    state.mergeProbeResult = null;
    els.mergeFilenameInput.value = "";
    renderMergeWorkspace();
  });

  els.mergeTimelineList.addEventListener("input", (e) => {
    const inp = e.target.closest("[data-chapter-index]");
    if (!inp) return;
    const idx = Number(inp.dataset.chapterIndex);
    if (state.mergeTimeline[idx]) {
      state.mergeTimeline[idx].chapter_title = inp.value;
    }
  });

  els.mergeTimelineList.addEventListener("click", (e) => {
    const up = e.target.closest("[data-tl-up]");
    if (up) {
      const idx = Number(up.dataset.tlUp);
      moveTimelineItem(idx, idx - 1);
      return;
    }
    const down = e.target.closest("[data-tl-down]");
    if (down) {
      const idx = Number(down.dataset.tlDown);
      moveTimelineItem(idx, idx + 1);
      return;
    }
    const rem = e.target.closest("[data-tl-remove]");
    if (rem) {
      removeFromMergeTimeline(Number(rem.dataset.tlRemove));
    }
  });

  // Drag & drop reordering on timeline
  els.mergeTimelineList.addEventListener("dragstart", (e) => {
    const item = e.target.closest(".merge-timeline-item");
    if (!item) return;
    state.dragIndex = Number(item.dataset.tlIndex);
    item.classList.add("dragging");
    e.dataTransfer.effectAllowed = "move";
  });

  els.mergeTimelineList.addEventListener("dragover", (e) => {
    const item = e.target.closest(".merge-timeline-item");
    if (!item) return;
    e.preventDefault();
    els.mergeTimelineList.querySelectorAll(".drag-over").forEach((el) => el.classList.remove("drag-over"));
    item.classList.add("drag-over");
  });

  els.mergeTimelineList.addEventListener("drop", (e) => {
    e.preventDefault();
    const item = e.target.closest(".merge-timeline-item");
    els.mergeTimelineList.querySelectorAll(".drag-over, .dragging").forEach((el) => {
      el.classList.remove("drag-over", "dragging");
    });
    if (!item || state.dragIndex === null) return;
    const targetIdx = Number(item.dataset.tlIndex);
    moveTimelineItem(state.dragIndex, targetIdx);
    state.dragIndex = null;
  });

  els.mergeTimelineList.addEventListener("dragend", () => {
    state.dragIndex = null;
    els.mergeTimelineList.querySelectorAll(".drag-over, .dragging").forEach((el) => {
      el.classList.remove("drag-over", "dragging");
    });
  });

  document.querySelectorAll("[data-container]").forEach((btn) => {
    btn.addEventListener("click", () => setMergeContainerUI(btn.dataset.container, true));
  });

  els.mergeModeSelect.addEventListener("change", updateQualityFieldVisibility);

  els.mergeOutputDirInput.addEventListener("input", () => {
    state.mergeOutputDirTouched = true;
  });

  els.pickMergeDirBtn.addEventListener("click", async () => {
    try {
      const res = await api("/api/pick-folder", {
        method: "POST",
        body: JSON.stringify({
          initial_dir: els.mergeOutputDirInput.value.trim() || els.folderInput.value.trim() || null,
        }),
      });
      if (res.folder) {
        state.mergeOutputDirTouched = true;
        els.mergeOutputDirInput.value = res.folder;
        if (state.mergeTimeline.length) scheduleMergeProbe();
      }
    } catch (err) {
      toast(err.message, true);
    }
  });

  els.startMergeBtn.addEventListener("click", async () => {
    if (state.mergeTimeline.length < 2) return;
    els.startMergeBtn.disabled = true;
    try {
      const job = await api("/api/merge/start", {
        method: "POST",
        body: JSON.stringify({
          items: state.mergeTimeline.map((it) => ({
            video_id: it.video_id,
            path: it.path,
            chapter_title: it.chapter_title,
          })),
          output_dir: els.mergeOutputDirInput.value.trim(),
          output_name: els.mergeFilenameInput.value.trim(),
          title: els.mergeFilenameInput.value.trim(),
          mode: els.mergeModeSelect.value,
          container: state.mergeContainer,
          quality: els.mergeQualitySelect.value,
          add_chapters: els.mergeChaptersCheckbox.checked,
          auto_hide_sources: els.mergeAutoHideCheckbox.checked,
        }),
      });
      toast(t("toastMergeStarted", job.output_filename));
      state.mergeTimeline = [];
      state.mergeProbeResult = null;
      els.mergeFilenameInput.value = "";
      renderMergeWorkspace();
    } catch (err) {
      toast(err.message, true);
      updateMergeButtonState();
    }
  });

  // Catalog delegated events
  els.videoList.addEventListener("change", (e) => {
    const cb = e.target.closest("[data-select-id]");
    if (!cb) return;
    const id = Number(cb.dataset.selectId);
    if (cb.checked) state.selected.add(id);
    else state.selected.delete(id);
    renderVideoList();
  });

  document.addEventListener("click", async (e) => {
    // External links open in system browser when running in pywebview desktop window
    const extLink = e.target.closest("a[data-external-link]");
    if (extLink && state.desktopMode) {
      e.preventDefault();
      try {
        await api("/api/open-external", {
          method: "POST",
          body: JSON.stringify({ url: extLink.href }),
        });
      } catch (err) {
        toast(err.message, true);
      }
      return;
    }

    const toggleParts = e.target.closest("[data-toggle-parts]");
    if (toggleParts) {
      const id = Number(toggleParts.dataset.toggleParts);
      if (state.expandedParts.has(id)) state.expandedParts.delete(id);
      else state.expandedParts.add(id);
      renderVideoList();
      return;
    }

    const copyChapters = e.target.closest("[data-copy-chapters-id]");
    if (copyChapters) {
      const id = Number(copyChapters.dataset.copyChaptersId);
      const v = state.videos.find((x) => x.id === id);
      if (v?.merge_info?.parts?.length) {
        const total = v.merge_info.total_duration_sec || v.duration_sec || 0;
        const fh = total >= 3600;
        const text = v.merge_info.parts
          .map((p, i) => {
            const ts = formatTimestamp(i === 0 ? 0 : p.start_offset_sec, fh);
            const label = p.chapter_title || p.source_filename.replace(/\.[^.]+$/, "");
            return `${ts} ${label}`;
          })
          .join("\n");
        try {
          await navigator.clipboard.writeText(text);
          toast(t("timestampsCopied"));
        } catch (_) {
          toast(text);
        }
      }
      return;
    }

    const delSourcesBtn = e.target.closest("[data-delete-sources-id]");
    if (delSourcesBtn) {
      openDeleteSourcesModal(Number(delSourcesBtn.dataset.deleteSourcesId));
      return;
    }

    const hideBtn = e.target.closest("[data-hide-id]");
    if (hideBtn) {
      const id = Number(hideBtn.dataset.hideId);
      try {
        await api(`/api/videos/${id}/hide`, {
          method: "POST",
          body: JSON.stringify({ hidden: true }),
        });
        state.selected.delete(id);
        toast(t("toastVideoHidden"));
        await refreshVideos();
      } catch (err) {
        toast(err.message, true);
      }
      return;
    }

    const unhideBtn = e.target.closest("[data-unhide-id]");
    if (unhideBtn) {
      const id = Number(unhideBtn.dataset.unhideId);
      try {
        await api(`/api/videos/${id}/hide`, {
          method: "POST",
          body: JSON.stringify({ hidden: false }),
        });
        toast(t("toastVideoRestored"));
        await refreshVideos();
      } catch (err) {
        toast(err.message, true);
      }
      return;
    }

    const queueBtn = e.target.closest("[data-queue-id]");
    if (queueBtn) {
      await enqueueIds([Number(queueBtn.dataset.queueId)]);
      return;
    }
    const pauseBtn = e.target.closest("[data-pause-id]");
    if (pauseBtn) {
      const id = Number(pauseBtn.dataset.pauseId);
      try {
        await api(`/api/videos/${id}/pause`, { method: "POST" });
        await refreshVideos();
      } catch (err) {
        toast(err.message, true);
      }
      return;
    }
    const editBtn = e.target.closest("[data-edit-id]");
    if (editBtn) {
      openMetaModal(Number(editBtn.dataset.editId));
      return;
    }
    const delBtn = e.target.closest("[data-delete-id]");
    if (delBtn) {
      openDeleteModal(Number(delBtn.dataset.deleteId));
    }
  });

  els.confirmDeleteBtn.addEventListener("click", async () => {
    const id = state.pendingDeleteId;
    if (!id) return;
    els.confirmDeleteBtn.disabled = true;
    try {
      const res = await api(`/api/videos/${id}/delete-local`, { method: "POST" });
      closeModal("deleteModal");
      toast(t("toastDeleted", res.filename, formatBytes(res.freed_bytes)));
      await refreshVideos();
    } catch (err) {
      toast(err.message, true);
    } finally {
      els.confirmDeleteBtn.disabled = false;
    }
  });

  els.confirmDeleteSourcesBtn.addEventListener("click", async () => {
    const id = state.pendingDeleteSourcesId;
    if (!id) return;
    els.confirmDeleteSourcesBtn.disabled = true;
    try {
      const res = await api(`/api/videos/${id}/delete-sources`, { method: "POST" });
      closeModal("deleteSourcesModal");
      toast(t("toastSourcesDeleted", res.deleted_count, formatBytes(res.freed_bytes)));
      await refreshVideos();
    } catch (err) {
      toast(err.message, true);
    } finally {
      els.confirmDeleteSourcesBtn.disabled = false;
    }
  });

  function connectSSE() {
    const es = new EventSource("/api/events");
    es.onmessage = (event) => {
      try {
        applySnapshot(JSON.parse(event.data));
      } catch (_) {}
    };
    es.onerror = () => {
      es.close();
      setTimeout(connectSSE, 2500);
    };
  }

  async function init() {
    applyStaticTranslations();
    try {
      const snap = await api("/api/state");
      const cfg = snap.config || {};
      setMergeContainerUI(cfg.merge_container || "mkv", false);
      els.mergeModeSelect.value = cfg.merge_mode || "auto";
      els.mergeQualitySelect.value = cfg.merge_quality || "balanced";
      els.mergeChaptersCheckbox.checked = cfg.merge_chapters !== false;
      els.mergeAutoHideCheckbox.checked = cfg.merge_auto_hide_sources !== false;
      if (cfg.merge_output_dir || cfg.watch_folder) {
        els.mergeOutputDirInput.value = cfg.merge_output_dir || cfg.watch_folder;
      }
      updateQualityFieldVisibility();

      applySnapshot(snap);
      await refreshVideos();
      connectSSE();
    } catch (err) {
      toast(t("toastServerError", err.message), true);
    }
  }

  window.STUDIO_T58 = {
    api,
    toast,
    t,
    escapeHtml,
    formatBytes,
    getLang: () => state.lang,
    getVideos: () => state.videos,
    getConfig: () => state.snapshot?.config || {},
    refreshVideos,
    openSettings: openSettingsModal,
    setView,
    onLangChange: (fn) => bridgeListeners.lang.push(fn),
    onViewChange: (fn) => bridgeListeners.view.push(fn),
    onVideosChange: (fn) => bridgeListeners.videos.push(fn),
    onConfigChange: (fn) => bridgeListeners.config.push(fn),
  };

  init();
})();
