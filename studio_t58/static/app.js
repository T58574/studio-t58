(() => {
  const I18N = {
    en: {
      navCatalog: "Catalog",
      navMerge: "Merge",
      navStudio: "Cover Maker",
      authChecking: "Checking account…",
      authConnected: "YouTube connected",
      authSignedOut: "Not signed in",
      signInGoogle: "Sign in with Google",
      openingBrowser: "Opening browser…",
      speedLabel: "Speed",
      speedTooltip: "Total upload speed",
      quotaLabel: "Quota",
      quotaTooltip: "YouTube API daily quota: 6 uploads, resets midnight PT",
      streamsLabel: "Streams",
      eventLogShort: "Log",
      settings: "Settings",
      secretsMissingTitle: "client_secrets.json not found",
      secretsMissingDesc: "Place your OAuth Desktop client JSON from Google Cloud Console in the project root (see README.md), then reload the page.",
      quotaExhaustedTitle: "Daily YouTube API quota reached",
      quotaExhaustedDefault: "Queue will resume automatically after quota resets at midnight Pacific Time.",
      quotaResumeIn: (dur) => `Queue will resume automatically in ${dur} (midnight Pacific Time).`,
      channelLimitTitle: "Daily channel upload limit reached",
      channelLimitResumeIn: (dur) => `YouTube enforces a rolling 24-hour upload limit on this channel (not midnight PT). Next automatic retry in ${dur}.`,
      tryNow: "Try now",
      folderPlaceholder: "Video folder path",
      chooseFolder: "Choose folder",
      chooseFolderShort: "Folder",
      scan: "Scan",
      scanning: "Scanning…",
      includeSubfolders: "Include subfolders",
      archivedTotal: "Archived:",
      freedOnDisk: "Freed:",
      activeMergeTitle: "Merging",
      cancelRender: "Cancel",
      cancelAllMerges: "Cancel queue",
      cancellingRender: "Cancelling…",
      modePlanTab: "12h batches",
      modeFilesTab: "All files",
      modePlanHint: "Packs unmerged clips into YouTube-ready batches up to 12 hours",
      modeFilesHint: "Browse, select, and manage individual recordings",
      mergeQueuedPill: (n) => `+${n} queued`,
      planSummary: (clips, dur, size, batches) =>
        `${formatClipsCount(clips, "en")} · ${dur} · ${size} → ${batches} ${batches === 1 ? "batch" : "batches"}`,
      planQuotaOk: (rem, needed) => `Daily quota left: ${rem} (enough for all ${needed})`,
      planQuotaPartial: (rem, needed) => `Daily quota left: ${rem} (fits ${rem} of ${needed} today)`,
      planQuotaNone: "Daily quota used up — uploads will wait until reset",
      planQuotaSignedOut: "YouTube not signed in — batches will be merged locally",
      planAutoUploadLabel: "Upload to YouTube after merge",
      planStartAllBtn: (n) => `Merge & upload all (${n})`,
      planStartAllMergeOnlyBtn: (n) => `Merge all (${n})`,
      planResetExcludedBtn: (n) => `Restore removed (${n})`,
      planBatchTitle: (i) => `Batch ${i}`,
      planBatchMeta: (clips, dur, size) => `${formatClipsCount(clips, "en")} · ${dur} of 12h · ${size}`,
      planBatchFast: "No re-encode",
      planBatchReencode: "Re-encode",
      planBatchMkvOnly: "MKV container",
      planBatchEditBtn: "Customize",
      planBatchStartBtn: "Merge & upload",
      planBatchStartMergeBtn: "Merge",
      planBatchRemoveClip: "Remove from batch",
      planBatchQueuedBtn: "Queued",
      planBatchRunningBtn: "Merging…",
      planSinglesTitle: "Not packed",
      planSinglesHint: "Single recordings or different formats that can be uploaded as-is",
      planUploadSingleBtn: "Upload",
      planEmptyTitle: "Nothing to pack yet",
      planEmptySub: "No unmerged recordings available for 12-hour batches.",
      planOpenFilesBtn: "Show all files",
      planProbingHint: "Reading durations in background — plan updates automatically.",
      planActiveNotice: (queued) =>
        queued > 0
          ? `Merge running (+${queued} in queue). Watch progress at the top.`
          : "Merge running. Watch progress at the top.",
      toastBatchStarted: (n) => (n === 1 ? "Batch started" : `Batches queued: ${n}`),
      mergeAutoUploadLabel: "Upload to YouTube after merge",
      activeUploads: "Uploads",
      pauseAll: "Pause all",
      resumeQueue: "Resume queue",
      queuePausedHint: "Queue is paused.",
      tabActive: "All",
      tabAll: "All",
      tabUnmerged: "Unmerged",
      tabNew: "New",
      tabMerged: "Merged",
      tabSources: "Used",
      tabWorking: "Active",
      tabUploaded: "Uploaded",
      tabErrors: "Errors",
      sortDateDesc: "Newest first",
      sortDateAsc: "Oldest first",
      sortSizeDesc: "Largest first",
      sortDurationDesc: "Longest first",
      sortNameAsc: "Name A–Z",
      layoutGrid: "Grid view",
      layoutTable: "Table view",
      onlyUnuploadedLabel: "Unuploaded",
      onlyUnuploadedHint: "Hide uploaded videos from the main list",
      groupByCompatLabel: "Groups",
      groupByCompatHint: "Group compatible clips for lossless copy",
      autoPickLabel: "Auto-pick",
      autoPickHint: "Pick oldest compatible unmerged clips up to 12h and load into Merge",
      toastAutoPickLoaded: (n, dur, copy) =>
        `Auto-picked: ${formatClipsCount(n, "en")} · ${dur}${copy ? " · Copy" : " · Re-encode"}`,
      toastAutoPickEmpty: "No unmerged clip pair under 12h found",
      probeProgress: (done, total) => `Analyzing ${done}/${total}…`,
      groupName: (n) => `Group ${n}`,
      groupShort: (n) => `G${n}`,
      groupSoloLabel: "Unique formats",
      groupSoloHint: "No exact stream-copy match in this list",
      groupUnprobedLabel: "Pending analysis",
      groupUnprobedHint: "Waiting for ffprobe metadata",
      groupSelectBtn: "Select",
      groupMergeBtn: (n) => `Merge · ${n}`,
      groupMergeUnder12hBtn: (n) => `≤12h · ${n}`,
      groupYtLimitPill: ">12h YT limit",
      groupMkvOnly: "MKV only",
      groupMergedOutputsLabel: "Merged videos",
      groupMergedOutputsHint: "Ready to open or upload",
      groupAlreadyMergedLabel: "Used in merges",
      groupAlreadyMergedHint: "Already included in a merge",
      groupDeleteMergedSourcesBtn: (n) => `Recycle Bin · ${n}`,
      mergedSourceBadge: "Used",
      mergedSourceTooltip: (name) => `In ${name} — click to inspect`,
      mergeBannerDoneTitle: (name) => `Merge ready: ${name}`,
      mergeBannerDoneSub: (n, mode, dur, size) => `${formatClipsCount(n, "en")} · ${mode} · ${dur} · ${size}`,
      mergeBannerErrorTitle: (name) => `Merge failed: ${name}`,
      mergeBannerCancelledTitle: (name) => `Merge cancelled: ${name}`,
      mergeBannerPartsBtn: "Parts",
      toastMergeFailed: (err) => `Merge failed: ${err}`,
      toastMergeCancelledDone: "Merge cancelled",
      groupFilterTooltip: "Filter by this group",
      groupFilterActiveTooltip: "Clear group filter",
      soloBadge: "Unique",
      noAudio: "No audio",
      copyMatchBadge: "No re-encode",
      copyMismatchBadge: "Re-encode",
      copyMismatchTooltip: (reason) => `Needs re-encode: ${reason}`,
      toastGroupAddedToMerge: (n) => `Added to Merge: ${n}`,
      groupVideoCount: (n) => `${n} pcs`,
      diffVideoCodec: "video codec",
      diffResolution: "resolution",
      diffPixFmt: "pixel format",
      diffFps: "FPS",
      diffAudioPresence: "audio track",
      diffAudioCodec: "audio codec",
      diffAudioRate: "audio sample rate",
      diffAudioChannels: "audio channels",
      diffMp4Codec: "codec requires MKV for stream-copy",
      deleteBtn: "Delete",
      deleteSelected: "Delete",
      deleteSelectedCount: (n) => `Delete · ${n}`,
      searchPlaceholder: "Search…",
      selectAllVisible: "Select all",
      selectAllTooltip: "Shift+click or drag to select multiple",
      selectShort: "Select",
      selectedShort: "Selected",
      clearSelection: "Clear",
      nothingSelected: "",
      selectedCount: (n, size) => `Selected ${n} · ${size}`,
      sendToMerge: "Merge",
      uploadSelected: "Upload",
      uploadSelectedCount: (n) => `Upload · ${n}`,
      uploadMenuTitle: "Upload to",
      uploadTargetNotConnected: "not connected",
      emptyInitialTitle: "Choose a folder and scan",
      emptyInitialSub: "Pick your recordings folder to load videos.",
      emptyFilterTitle: "Nothing here",
      emptyFilterSub: "Try another tab or clear search.",
      eventLog: "Event log",
      noEvents: "No events yet.",
      settingsTitle: "Settings",
      settingsTabYoutube: "YouTube & uploads",
      settingsTabMerge: "Merge & FFmpeg",
      settingsTabCovers: "Cover Maker",
      settingsTabCatalog: "Catalog & system",
      settingsAccountLabel: "Google / YouTube account",
      settingsMergeDirLabel: "Default merged output folder",
      settingsLangLabel: "Interface language",
      settingsMaintenanceTitle: "Catalog maintenance",
      settingsMaintenanceHint: "Remove stale entries for renamed or deleted unuploaded files, or rebuild video preview thumbnails.",
      pruneMissingBtn: "Clean missing entries",
      clearThumbsBtn: "Clear preview cache",
      privacyLabel: "Visibility for new uploads",
      privacyPrivate: "Private",
      privacyUnlisted: "Unlisted",
      privacyPublic: "Public",
      privacyHint: "Unverified YouTube API projects keep uploaded videos locked as private.",
      chunkLabel: "Chunk size",
      chunk16: "16 MB",
      chunk32: "32 MB · recommended",
      chunk64: "64 MB",
      chunkHint: "Progress is saved after each chunk so restarts never lose it.",
      defaultDescLabel: "Default description",
      defaultDescPlaceholder: "Used when a video has no custom description",
      defaultTagsLabel: "Default tags",
      videoTagsLabel: "Tags",
      tagsPlaceholder: "archive, gameplay, uncut (comma-separated)",
      tagsHint: "Comma-separated tags (up to 500 characters total).",
      ffmpegPathLabel: "FFmpeg path (optional)",
      ffmpegPathPlaceholder: "Auto-detect from PATH or winget",
      kpKeyLabel: "Kinopoisk Unofficial API key",
      kpKeyPlaceholder: "Paste X-API-KEY from kinopoiskapiunofficial.tech",
      kpKeyHint: "Used by Cover Maker to fetch posters, stills, director, cast, ratings, and synopsis.",
      coversDirLabel: "Default covers export folder",
      coversDirPlaceholder: "Leave empty to use ./covers",
      studioSearchPlaceholder: "Search film on Kinopoisk, e.g. Iron Man…",
      studioSearchBtn: "Find film",
      studioNewManual: "Blank cover",
      studioNoKeyHint: "Kinopoisk API key is not configured — using limited fallback search.",
      studioConfigureKey: "Add API key",
      posterLeft: "Left",
      posterRight: "Right",
      posterNone: "Full",
      studioLoadingFilm: "Loading film data & poster…",
      studioOutDirPlaceholder: "Covers output folder",
      studioDownloadBrowser: "Download",
      studioExportCover: "Export cover",
      studioDossierTitle: "Film info sheet",
      studioCopyTitle: "Copy title",
      studioCopyDesc: "Copy for YT / RuTube",
      studioDossierEmptyTitle: "Search any film above",
      studioDossierEmptySub: "Director, genres, cast, ratings, and synopsis will load automatically together with the poster and frames.",
      studioHashtagsTitle: "Hashtags for YouTube / RuTube",
      studioIncludeHashtags: "Include in description",
      studioRegenHashtags: "Regenerate",
      studioCopyHashtags: "Copy hashtags",
      studioHashtagsPlaceholder: "#IronMan #movies #cinema #moviereview",
      studioApplyLabel: "Apply description & tags to catalog video:",
      studioApplyBtn: "Apply to video",
      inspTextTitle: "Cover text",
      inspFilmTitle: "Film title",
      inspSubtitle: "Original",
      inspTopBadge: "Top label",
      inspHook: "Short description / hook",
      inspRatingTitle: "Score & details",
      inspMyRating: "My score (0–10)",
      inspYear: "Year",
      inspGenres: "Genres",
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
      metaModalTitle: "Video metadata",
      videoTitleLabel: "Title",
      videoDescLabel: "Description",
      videoDescPlaceholder: "Leave empty to use default description",
      editMeta: "Edit",
      toastMetaSaved: "Metadata saved",
      signOut: "Sign out",
      cancel: "Cancel",
      save: "Save",
      deleteModalTitle: "Move file to Recycle Bin?",
      deleteModalLead: "The local file will be moved to the Recycle Bin so you can restore it if needed.",
      deleteModalUploadedLead: "This video is already on YouTube. The local file will be moved to the Recycle Bin so you can restore it if needed.",
      deleteModalUnuploadedLead: "The file will be moved to the Recycle Bin and removed from the catalog. You can restore it from the Recycle Bin if needed.",
      deleteModalUnuploadedWarn: "This video has not been uploaded to YouTube yet.",
      deleteModalMissingTitle: "Remove entry from catalog?",
      deleteModalMissingLead: "The file is already missing on disk. Only the catalog entry will be removed.",
      deleteModalBatchTitle: (n) => `Move ${n} videos to Recycle Bin?`,
      deleteModalBatchMissingTitle: (n) => `Remove ${n} entries from catalog?`,
      deleteModalBatchLead: "Selected files will be moved to the Recycle Bin so you can restore them if needed.",
      deleteModalBatchUploadedLead: "All selected videos are already on YouTube. Their local files will be moved to the Recycle Bin.",
      deleteModalBatchMissingLead: "Selected files are already missing on disk. Only their catalog entries will be removed.",
      deleteModalBatchWarnAll: "Selected videos have not been uploaded to YouTube yet.",
      deleteModalBatchWarnSome: (u, total) => `${u} of ${total} selected videos have not been uploaded to YouTube yet.`,
      deleteBatchSummary: (n, size) => `Files: ${n} · Will free on disk: ${size}`,
      deleteBatchSummaryNoSize: (n) => `Catalog entries: ${n}`,
      deleteFreeSize: (size) => `Will free on disk: ${size}`,
      moveToTrash: "Move to Recycle Bin",
      moveToTrashCount: (n) => `Move to Recycle Bin (${n})`,
      deleteEntryConfirm: "Delete",
      deleteEntryConfirmCount: (n) => `Delete (${n})`,
      deleteSourcesTitle: "Move source clips to Recycle Bin?",
      deleteSourcesLead: "Source clips will be moved to the Recycle Bin while keeping the composition list in history.",
      deleteSourcesNotUploadedWarn: "This merged video is not uploaded to YouTube yet. Verify it plays properly before moving source clips to the Recycle Bin.",
      deleteSourcesConfirm: "Move to Recycle Bin",
      openMergedVideo: "Open",
      openInPlayer: "Open in player",
      revealInFolder: "Show in folder",
      addToMergeShort: "+ Merge",
      inMergeShort: "In merge",
      deletePartTooltip: "Move source clip to Recycle Bin",
      openOnYouTube: "Open on YouTube",
      checkInStudio: "Check in Studio",
      deleteFromPc: "Recycle Bin",
      deletedFromPc: "Deleted",
      preview: "Preview",
      studio: "Studio",
      pause: "Pause",
      pausing: "Pausing…",
      resume: "Resume",
      addToQueue: "Upload",
      fileRecording: "Recording",
      fileMissing: "Missing",
      statusRecording: "Recording",
      statusNew: "New",
      statusQueued: "Queued",
      statusUploading: (pct) => `Uploading ${pct}%`,
      statusPaused: (pct) => (pct > 0 ? `Paused ${pct}%` : "Paused"),
      statusUploaded: "Uploaded",
      statusError: "Error",
      etaLeft: (dur) => `${dur} left`,
      etaCalc: "calculating…",
      mergedBadge: (n, dur) => (dur ? `Merged · ${formatClipsCount(n, "en")} · ${dur}` : `Merged · ${formatClipsCount(n, "en")}`),
      mergedBadgeShort: (n) => `Merged · ${formatClipsCount(n, "en")}`,
      partsComposition: (mode) => `Parts · ${mode}`,
      partOnDisk: "on disk",
      partDeleted: "deleted",
      copyTimestamps: "Copy timestamps",
      timestampsCopied: "Timestamps copied",
      deleteSourcesBtn: (n, size) => `Delete sources · ${n} · ${size}`,
      deleteSourcesUnavailableHint: "Cannot delete sources: merged file is missing and not uploaded.",
      allSourcesDeleted: "All sources deleted.",
      ffmpegChecking: "Checking FFmpeg…",
      ffmpegReady: (ver) => `FFmpeg ${ver}`,
      ffmpegMissing: "FFmpeg not found",
      ffmpegMissingSub: "Install FFmpeg or set its path in Settings.",
      ffmpegEncoders: (list) => list,
      refreshFfmpegShort: "Check",
      mergeAddFiles: "+ Files…",
      mergeTimelineTitle: "Merge order",
      sortByDate: "Date ↑",
      sortByName: "Name",
      clearList: "Clear",
      mergeDrawerEmptyTitle: "No clips added",
      mergeDrawerEmptySub: "Click «+ Merge» or «Auto-pick»",
      mergeOutputDirLabel: "Output folder",
      mergeOutputDirPlaceholder: "Output folder",
      mergeFilenameLabel: "Output filename",
      mergeFilenamePlaceholder: "Filename without extension",
      mergeContainerLabel: "Container",
      mergeModeLabel: "Render engine",
      modeAuto: "Auto · copy if compatible",
      modeCopy: "Copy · no re-encode",
      modeAv1Amf: "AMD AV1 · GPU",
      modeHevcAmf: "AMD HEVC · GPU",
      modeH264Amf: "AMD H.264 · GPU",
      modeCpu: "CPU · H.264",
      mergeQualityLabel: "GPU quality",
      qualHigh: "High",
      qualBalanced: "Balanced",
      qualCompact: "Compact",
      mergeChaptersLabel: "Add chapters to file & description",
      startMergeBtn: "Start merge",
      renderingBusy: "Merging…",
      probingClips: "Checking streams…",
      compatCopyOk: "Copy · lossless",
      compatNeedsGpu: (mode, reason) => `GPU render · ${mode}: ${reason}`,
      mergeSummary: (n, dur, size, free) =>
        `${formatClipsCount(n, "en")} · ${dur} · ${size}` + (free ? ` · Free ${free}` : ""),
      toastEnterFolder: "Enter a folder path first",
      toastScanned: (total, fresh) => `Found ${total} videos, ${fresh} new`,
      toastQueued: (n) => `Queued for YouTube: ${n}`,
      toastSignedIn: "Signed in to Google",
      toastSignedOut: "Signed out",
      toastStreams: (n) => `Concurrent streams: ${n}`,
      toastSaved: "Settings saved",
      toastPausedAll: "Queue paused",
      toastResumedAll: "Queue resumed",
      toastRetryingQuota: "Trying to resume queue…",
      toastDeleted: (name, size) => `Moved to Recycle Bin: ${name} (${size})`,
      toastDeletedEntry: (name) => `Removed from catalog: ${name}`,
      toastDeletedBatch: (n, size) => (size ? `Moved ${n} videos to Recycle Bin (${size})` : `Removed ${n} entries from catalog`),
      toastDeletedPartialErrors: (n) => `Could not delete ${n} item(s)`,
      toastMergeStarted: (name) => `Render started: ${name}`,
      toastMergeDone: "Merge finished! Ready to upload in Catalog.",
      toastMergeCancelled: "Render cancellation requested",
      toastSourcesDeleted: (n, size) => `Moved ${n} source clips to Recycle Bin (${size})`,
      toastPruned: (n) => (n > 0 ? `Removed ${n} missing entries` : "No missing entries found"),
      toastThumbsCleared: (n) => `Preview cache cleared (${n} files)`,
      toastServerError: (msg) => `Failed to reach local server: ${msg}`,
      workloadScanning: "Scanning folder…",
      workloadProbing: (done, total) => `Analyzing videos: ${done} / ${total}`,
      workloadThumbs: (n) => `Generating previews: ${n}`,
      workloadBusyHint: "Background processing",
      workloadReadyText: "Catalog ready",
      workloadReadyHint: "Done",
      loadMoreMeta: (shown, total) => `Showing ${shown} of ${total}`,
      loadMoreBtn: (n) => `Load ${n} more`,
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
      navStudio: "Создание обложек",
      authChecking: "Проверка аккаунта…",
      authConnected: "YouTube подключён",
      authSignedOut: "Не авторизован",
      signInGoogle: "Войти через Google",
      openingBrowser: "Открываю браузер…",
      speedLabel: "Скорость",
      speedTooltip: "Суммарная скорость загрузок",
      quotaLabel: "Квота",
      quotaTooltip: "Дневная квота YouTube API: 6 загрузок, сброс в полночь PT",
      streamsLabel: "Потоки",
      eventLogShort: "Журнал",
      settings: "Настройки",
      secretsMissingTitle: "Не найден файл client_secrets.json",
      secretsMissingDesc: "Положи OAuth-клиент из Google Cloud Console рядом с программой (смотри инструкцию в README.md), затем обнови страницу.",
      quotaExhaustedTitle: "Дневная квота YouTube API исчерпана",
      quotaExhaustedDefault: "Очередь автоматически продолжится после сброса квоты в полночь по Pacific Time.",
      quotaResumeIn: (dur) => `Очередь автоматически продолжится через ${dur} (полночь по Pacific Time).`,
      channelLimitTitle: "Достигнут суточный лимит загрузок канала",
      channelLimitResumeIn: (dur) => `У канала действует скользящий 24-часовой лимит YouTube (не полночь PT). Следующая автопопытка через ${dur}.`,
      tryNow: "Попробовать сейчас",
      folderPlaceholder: "Путь к папке с видео",
      chooseFolder: "Выбрать папку",
      chooseFolderShort: "Папка",
      scan: "Сканировать",
      scanning: "Сканирую…",
      includeSubfolders: "С подпапками",
      archivedTotal: "В архиве:",
      freedOnDisk: "Освобождено:",
      activeMergeTitle: "Склейка",
      cancelRender: "Отмена",
      cancelAllMerges: "Отменить очередь",
      cancellingRender: "Отмена…",
      modePlanTab: "Пакеты до 12ч",
      modeFilesTab: "Все файлы",
      modePlanHint: "Собирает несклеенные записи в готовые пакеты до 12 часов",
      modeFilesHint: "Просмотр и ручная работа с отдельными файлами",
      mergeQueuedPill: (n) => `в очереди: ${n}`,
      planSummary: (clips, dur, size, batches) =>
        `${formatClipsCount(clips, "ru")} · ${dur} · ${size} → ${batches} ${pluralRu(batches, "пакет", "пакета", "пакетов")}`,
      planQuotaOk: (rem, needed) => `Квота на сегодня: ${rem} (хватит на все ${needed})`,
      planQuotaPartial: (rem, needed) => `Квота на сегодня: ${rem} (сегодня уйдёт ${rem} из ${needed})`,
      planQuotaNone: "Дневная квота кончилась — загрузка подождёт сброса",
      planQuotaSignedOut: "YouTube не подключён — пакеты сохранятся на диск",
      planAutoUploadLabel: "Сразу выгружать на YouTube",
      planStartAllBtn: (n) => `Склеить и выгрузить все (${n})`,
      planStartAllMergeOnlyBtn: (n) => `Склеить все (${n})`,
      planResetExcludedBtn: (n) => `Вернуть убранные (${n})`,
      planBatchTitle: (i) => `Пакет ${i}`,
      planBatchMeta: (clips, dur, size) => `${formatClipsCount(clips, "ru")} · ${dur} из 12ч · ${size}`,
      planBatchFast: "Без перекодировки",
      planBatchReencode: "Перекодировка",
      planBatchMkvOnly: "Формат MKV",
      planBatchEditBtn: "Изменить",
      planBatchStartBtn: "Склеить и выгрузить",
      planBatchStartMergeBtn: "Склеить",
      planBatchRemoveClip: "Убрать из пакета",
      planBatchQueuedBtn: "В очереди",
      planBatchRunningBtn: "Склеивается…",
      planSinglesTitle: "Не вошли в пакеты",
      planSinglesHint: "Одиночные файлы или другой формат — можно выгрузить отдельно",
      planUploadSingleBtn: "Выгрузить",
      planEmptyTitle: "Нечего упаковывать",
      planEmptySub: "Нет несклеенных записей для сборки пакетов до 12 часов.",
      planOpenFilesBtn: "Показать все файлы",
      planProbingHint: "Читаю длительность файлов — план обновится сам.",
      planActiveNotice: (queued) =>
        queued > 0
          ? `Идёт склейка (ещё в очереди: ${queued}). Прогресс сверху.`
          : "Идёт склейка. Прогресс сверху.",
      toastBatchStarted: (n) =>
        n === 1
          ? "Пакет запущен"
          : `Запущено ${n} ${pluralRu(n, "пакет", "пакета", "пакетов")}`,
      mergeAutoUploadLabel: "Сразу выгрузить на YouTube после склейки",
      activeUploads: "Загрузки",
      pauseAll: "Пауза всех",
      resumeQueue: "Продолжить",
      queuePausedHint: "Очередь на паузе.",
      tabActive: "Все",
      tabAll: "Все",
      tabUnmerged: "Несклеенные",
      tabNew: "Новые",
      tabMerged: "Склейки",
      tabSources: "Склеено",
      tabWorking: "В работе",
      tabUploaded: "Загружено",
      tabErrors: "Ошибки",
      sortDateDesc: "Сначала новые",
      sortDateAsc: "Сначала старые",
      sortSizeDesc: "По размеру",
      sortDurationDesc: "По длительности",
      sortNameAsc: "По имени А–Я",
      layoutGrid: "Плитка",
      layoutTable: "Таблица",
      onlyUnuploadedLabel: "Незагруженные",
      onlyUnuploadedHint: "Скрывать уже загруженные на YouTube из основного списка",
      groupByCompatLabel: "По группам",
      groupByCompatHint: "Сгруппировать видео с одинаковыми потоками для склейки без перекодировки",
      autoPickLabel: "Автовыбор",
      autoPickHint: "Подобрать самые старые совместимые несклеенные видео до 12 часов и отправить в склейку",
      toastAutoPickLoaded: (n, dur, copy) =>
        `Автовыбор: ${formatClipsCount(n, "ru")} · ${dur}${copy ? " · Copy" : " · рендер"}`,
      toastAutoPickEmpty: "Нет пары несклеенных клипов короче 12 часов",
      probeProgress: (done, total) => `Анализ ${done}/${total}…`,
      groupName: (n) => `Группа ${n}`,
      groupShort: (n) => `Г${n}`,
      groupSoloLabel: "Одиночные форматы",
      groupSoloHint: "Нет пары с идентичными потоками в этом списке",
      groupUnprobedLabel: "Ожидают анализа",
      groupUnprobedHint: "Ожидают чтения параметров через ffprobe",
      groupSelectBtn: "Выбрать",
      groupMergeBtn: (n) => `В склейку · ${n}`,
      groupMergeUnder12hBtn: (n) => `До 12 ч · ${n}`,
      groupYtLimitPill: ">12ч лимит YT",
      groupMkvOnly: "Только MKV",
      groupMergedOutputsLabel: "Готовые склейки",
      groupMergedOutputsHint: "Готовы к просмотру и выгрузке",
      groupAlreadyMergedLabel: "Склеено",
      groupAlreadyMergedHint: "Уже использованы в склейке",
      groupDeleteMergedSourcesBtn: (n) => `В Корзину · ${n}`,
      mergedSourceBadge: "В склейке",
      mergedSourceTooltip: (name) => `Уже в файле ${name}`,
      mergeBannerDoneTitle: (name) => `Склейка готова: ${name}`,
      mergeBannerDoneSub: (n, mode, dur, size) => `${formatClipsCount(n, "ru")} · ${mode} · ${dur} · ${size}`,
      mergeBannerErrorTitle: (name) => `Ошибка склейки: ${name}`,
      mergeBannerCancelledTitle: (name) => `Склейка отменена: ${name}`,
      mergeBannerPartsBtn: "Состав",
      toastMergeFailed: (err) => `Ошибка склейки: ${err}`,
      toastMergeCancelledDone: "Склейка отменена",
      groupFilterTooltip: "Фильтр по этой группе",
      groupFilterActiveTooltip: "Сбросить фильтр группы",
      soloBadge: "1 шт.",
      noAudio: "Без звука",
      copyMatchBadge: "Без перекодировки",
      copyMismatchBadge: "Перекодировка",
      copyMismatchTooltip: (reason) => `Нужна перекодировка: ${reason}`,
      toastGroupAddedToMerge: (n) => `Добавлено в склейку: ${n}`,
      groupVideoCount: (n) => `${n} шт.`,
      diffVideoCodec: "видеокодек",
      diffResolution: "разрешение",
      diffPixFmt: "формат пикселей",
      diffFps: "FPS",
      diffAudioPresence: "наличие звука",
      diffAudioCodec: "аудиокодек",
      diffAudioRate: "частота звука",
      diffAudioChannels: "каналы звука",
      diffMp4Codec: "кодек требует MKV для склейки без перекодировки",
      deleteBtn: "Удалить",
      deleteSelected: "Удалить",
      deleteSelectedCount: (n) => `Удалить · ${n}`,
      searchPlaceholder: "Поиск…",
      selectAllVisible: "Выбрать все",
      selectAllTooltip: "Shift+клик или выделение мышкой для нескольких видео",
      selectShort: "Выбор",
      selectedShort: "Выбрано",
      clearSelection: "Снять",
      nothingSelected: "",
      selectedCount: (n, size) => `Выбрано ${n} · ${size}`,
      sendToMerge: "Склеить",
      uploadSelected: "Выгрузить",
      uploadSelectedCount: (n) => `Выгрузить · ${n}`,
      uploadMenuTitle: "Куда выгрузить",
      uploadTargetNotConnected: "не подключён",
      emptyInitialTitle: "Укажи папку и сканируй",
      emptyInitialSub: "Выбери папку с записями, чтобы загрузить список.",
      emptyFilterTitle: "Пусто",
      emptyFilterSub: "Смени вкладку или очисти поиск.",
      eventLog: "Журнал событий",
      noEvents: "Событий пока нет.",
      settingsTitle: "Настройки",
      settingsTabYoutube: "YouTube и загрузки",
      settingsTabMerge: "Склейка и FFmpeg",
      settingsTabCovers: "Создание обложек",
      settingsTabCatalog: "Каталог и система",
      settingsAccountLabel: "Аккаунт Google / YouTube",
      settingsMergeDirLabel: "Папка сохранения склеек по умолчанию",
      settingsLangLabel: "Язык интерфейса",
      settingsMaintenanceTitle: "Обслуживание каталога",
      settingsMaintenanceHint: "Удалить пустые записи переименованных/удалённых файлов или пересоздать миниатюры превью.",
      pruneMissingBtn: "Очистить пустые записи",
      clearThumbsBtn: "Сбросить кэш превью",
      privacyLabel: "Доступ для новых видео",
      privacyPrivate: "Приватное",
      privacyUnlisted: "По ссылке",
      privacyPublic: "Открытое",
      privacyHint: "Без аудита YouTube API видео остаются приватными.",
      chunkLabel: "Размер чанка",
      chunk16: "16 МБ",
      chunk32: "32 МБ · рекомендуемо",
      chunk64: "64 МБ",
      chunkHint: "Прогресс сохраняется после каждого чанка.",
      defaultDescLabel: "Описание по умолчанию",
      defaultDescPlaceholder: "Используется, если у видео не задано своё описание",
      defaultTagsLabel: "Теги по умолчанию",
      videoTagsLabel: "Теги",
      tagsPlaceholder: "архив, геймплей, запись (через запятую)",
      tagsHint: "Теги через запятую (до 500 символов суммарно).",
      ffmpegPathLabel: "Путь к FFmpeg (необязательно)",
      ffmpegPathPlaceholder: "Автопоиск из PATH или winget",
      kpKeyLabel: "API-ключ Kinopoisk Unofficial",
      kpKeyPlaceholder: "Вставь X-API-KEY с kinopoiskapiunofficial.tech",
      kpKeyHint: "Нужен разделу «Создание обложек» для поиска постеров, кадров, режиссёра, актёров, рейтингов и описания.",
      coversDirLabel: "Папка сохранения обложек по умолчанию",
      coversDirPlaceholder: "По умолчанию используется ./covers",
      studioSearchPlaceholder: "Найти фильм на Кинопоиске, например: Железный человек…",
      studioSearchBtn: "Найти",
      studioNewManual: "Чистый макет",
      studioNoKeyHint: "Ключ Kinopoisk API не задан — работает базовый поиск без полного описания.",
      studioConfigureKey: "Указать ключ",
      posterLeft: "Слева",
      posterRight: "Справа",
      posterNone: "Во весь кадр",
      studioLoadingFilm: "Загружаю данные фильма и постер…",
      studioOutDirPlaceholder: "Папка для экспорта обложек",
      studioDownloadBrowser: "Скачать",
      studioExportCover: "Экспорт обложки",
      studioDossierTitle: "Карточка фильма",
      studioCopyTitle: "Копировать заголовок",
      studioCopyDesc: "Копировать для YT / RuTube",
      studioDossierEmptyTitle: "Найди любой фильм в поиске сверху",
      studioDossierEmptySub: "Режиссёр, жанр, актёры, рейтинги, описание, постер и кадры подтянутся автоматически.",
      studioHashtagsTitle: "Хештеги для YouTube / RuTube",
      studioIncludeHashtags: "Добавлять в описание",
      studioRegenHashtags: "Обновить",
      studioCopyHashtags: "Копировать хештеги",
      studioHashtagsPlaceholder: "#ЖелезныйЧеловек #IronMan #кино #фильм #обзорфильма",
      studioApplyLabel: "Применить описание и теги к видео в Каталоге:",
      studioApplyBtn: "Применить к видео",
      inspTextTitle: "Текст на обложке",
      inspFilmTitle: "Название фильма",
      inspSubtitle: "Оригинал",
      inspTopBadge: "Плашка сверху",
      inspHook: "Краткое описание / слоган",
      inspRatingTitle: "Оценка и детали",
      inspMyRating: "Моя оценка (0–10)",
      inspYear: "Год",
      inspGenres: "Жанры",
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
      metaModalTitle: "Метаданные видео",
      videoTitleLabel: "Заголовок",
      videoDescLabel: "Описание",
      videoDescPlaceholder: "Оставь пустым, чтобы взять описание по умолчанию",
      editMeta: "Инфо",
      toastMetaSaved: "Метаданные сохранены",
      signOut: "Выйти из Google",
      cancel: "Отмена",
      save: "Сохранить",
      deleteModalTitle: "Удалить файл в Корзину?",
      deleteModalLead: "Локальный файл будет перемещён в Корзину Windows — при необходимости его можно восстановить.",
      deleteModalUploadedLead: "Видео уже загружено на YouTube. Локальный файл будет перемещён в Корзину Windows — при необходимости его можно восстановить.",
      deleteModalUnuploadedLead: "Файл будет перемещён в Корзину Windows и убран из каталога. При необходимости его можно восстановить из Корзины.",
      deleteModalUnuploadedWarn: "Это видео ещё не загружено на YouTube.",
      deleteModalMissingTitle: "Удалить запись из каталога?",
      deleteModalMissingLead: "Файл уже отсутствует на диске. Будет удалена только запись из каталога.",
      deleteModalBatchTitle: (n) => `Удалить ${n} видео в Корзину?`,
      deleteModalBatchMissingTitle: (n) => `Удалить ${n} записей из каталога?`,
      deleteModalBatchLead: "Выбранные файлы будут перемещены в Корзину Windows — при необходимости их можно восстановить.",
      deleteModalBatchUploadedLead: "Все выбранные видео уже загружены на YouTube. Локальные файлы будут перемещены в Корзину Windows.",
      deleteModalBatchMissingLead: "Выбранные файлы уже отсутствуют на диске. Будут удалены только записи из каталога.",
      deleteModalBatchWarnAll: "Выбранные видео ещё не загружены на YouTube.",
      deleteModalBatchWarnSome: (u, total) => `Ещё не загружены на YouTube: ${u} из ${total} выбранных видео.`,
      deleteBatchSummary: (n, size) => `Файлов: ${n} · Освободится на диске: ${size}`,
      deleteBatchSummaryNoSize: (n) => `Записей в каталоге: ${n}`,
      deleteFreeSize: (size) => `Освободится на диске: ${size}`,
      moveToTrash: "В Корзину",
      moveToTrashCount: (n) => `В Корзину (${n})`,
      deleteEntryConfirm: "Удалить",
      deleteEntryConfirmCount: (n) => `Удалить (${n})`,
      deleteSourcesTitle: "Переместить исходники в Корзину?",
      deleteSourcesLead: "Исходные клипы уйдут в Корзину Windows, а состав склейки и таймкоды останутся в истории.",
      deleteSourcesNotUploadedWarn: "Склеенное видео ещё не загружено на YouTube. Проверь, что готовый файл открывается без ошибок. Исходники попадут в Корзину Windows.",
      deleteSourcesConfirm: "В Корзину",
      openMergedVideo: "Открыть",
      openInPlayer: "Открыть в плеере",
      revealInFolder: "Показать в папке",
      addToMergeShort: "+ Склейка",
      inMergeShort: "В склейке",
      deletePartTooltip: "Отправить исходник в Корзину",
      openOnYouTube: "Открыть на YouTube",
      checkInStudio: "Проверить в Studio",
      deleteFromPc: "В Корзину",
      deletedFromPc: "Удалено",
      preview: "Предпросмотр",
      studio: "Studio",
      pause: "Пауза",
      pausing: "Пауза…",
      resume: "Продолжить",
      addToQueue: "Выгрузить",
      fileRecording: "Записывается",
      fileMissing: "Не найден",
      statusRecording: "Записывается",
      statusNew: "Новое",
      statusQueued: "В очереди",
      statusUploading: (pct) => `Загрузка ${pct}%`,
      statusPaused: (pct) => (pct > 0 ? `Пауза ${pct}%` : "Пауза"),
      statusUploaded: "На YouTube",
      statusError: "Ошибка",
      etaLeft: (dur) => `осталось ${dur}`,
      etaCalc: "расчёт…",
      mergedBadge: (n, dur) => (dur ? `Склейка · ${formatClipsCount(n, "ru")} · ${dur}` : `Склейка · ${formatClipsCount(n, "ru")}`),
      mergedBadgeShort: (n) => `Склейка · ${formatClipsCount(n, "ru")}`,
      partsComposition: (mode) => `Состав · ${mode}`,
      partOnDisk: "на диске",
      partDeleted: "удалён",
      copyTimestamps: "Копировать таймкоды",
      timestampsCopied: "Таймкоды скопированы",
      deleteSourcesBtn: (n, size) => `Исходники в Корзину · ${n} · ${size}`,
      deleteSourcesUnavailableHint: "Склеенный файл отсутствует и не загружен.",
      allSourcesDeleted: "Все исходники удалены.",
      ffmpegChecking: "Проверка FFmpeg…",
      ffmpegReady: (ver) => `FFmpeg ${ver}`,
      ffmpegMissing: "FFmpeg не найден",
      ffmpegMissingSub: "Установи FFmpeg или укажи путь в настройках.",
      ffmpegEncoders: (list) => list,
      refreshFfmpegShort: "Проверить",
      mergeAddFiles: "+ Файлы…",
      mergeTimelineTitle: "Порядок",
      sortByDate: "По дате ↑",
      sortByName: "По имени",
      clearList: "Очистить",
      mergeDrawerEmptyTitle: "Пусто",
      mergeDrawerEmptySub: "Нажми «+ Склейка» или «Автовыбор»",
      mergeOutputDirLabel: "Куда сохранить",
      mergeOutputDirPlaceholder: "Папка сохранения",
      mergeFilenameLabel: "Имя файла",
      mergeFilenamePlaceholder: "Имя без расширения",
      mergeContainerLabel: "Формат",
      mergeModeLabel: "Движок рендера",
      modeAuto: "Авто · без перекодировки",
      modeCopy: "Copy · без перекодировки",
      modeAv1Amf: "AMD AV1 · GPU",
      modeHevcAmf: "AMD HEVC · GPU",
      modeH264Amf: "AMD H.264 · GPU",
      modeCpu: "CPU · H.264",
      mergeQualityLabel: "Качество GPU",
      qualHigh: "Высокое",
      qualBalanced: "Среднее",
      qualCompact: "Компактное",
      mergeChaptersLabel: "Таймкоды в файл и описание",
      startMergeBtn: "Запустить склейку",
      renderingBusy: "Идёт склейка…",
      probingClips: "Проверяю потоки…",
      compatCopyOk: "Copy · без потерь",
      compatNeedsGpu: (mode, reason) => `GPU-рендер · ${mode}: ${reason}`,
      mergeSummary: (n, dur, size, free) =>
        `${formatClipsCount(n, "ru")} · ${dur} · ${size}` + (free ? ` · свободно ${free}` : ""),
      toastEnterFolder: "Укажи путь к папке с видео",
      toastScanned: (total, fresh) => `Найдено ${total}, новых ${fresh}`,
      toastQueued: (n) => `В очереди выгрузки на YouTube: ${n}`,
      toastSignedIn: "Вход в Google выполнен",
      toastSignedOut: "Выход из аккаунта выполнен",
      toastStreams: (n) => `Потоков загрузки: ${n}`,
      toastSaved: "Настройки сохранены",
      toastPausedAll: "Очередь поставлена на паузу",
      toastResumedAll: "Очередь возобновлена",
      toastRetryingQuota: "Пробую продолжить очередь…",
      toastDeleted: (name, size) => `В Корзине: ${name} (${size})`,
      toastDeletedEntry: (name) => `Удалено из каталога: ${name}`,
      toastDeletedBatch: (n, size) => (size ? `Удалено в Корзину: ${n} видео (${size})` : `Удалено записей: ${n}`),
      toastDeletedPartialErrors: (n) => `Не удалось удалить часть объектов (${n})`,
      toastMergeStarted: (name) => `Склейка запущена: ${name}`,
      toastMergeDone: "Склейка завершена! Готовое видео появилось в каталоге.",
      toastMergeCancelled: "Запрошена отмена рендера",
      toastSourcesDeleted: (n, size) => `Исходников в Корзине: ${n} (${size})`,
      toastPruned: (n) => (n > 0 ? `Удалено пустых записей: ${n}` : "Пустых записей не найдено"),
      toastThumbsCleared: (n) => `Кэш превью очищен (${n} файлов)`,
      toastServerError: (msg) => `Не удалось подключиться к серверу: ${msg}`,
      workloadScanning: "Сканирование папки…",
      workloadProbing: (done, total) => `Анализ видео: ${done} / ${total}`,
      workloadThumbs: (n) => `Генерация превью: ${n}`,
      workloadBusyHint: "Фоновая обработка",
      workloadReadyText: "Каталог готов",
      workloadReadyHint: "Готово",
      loadMoreMeta: (shown, total) => `Показано ${shown} из ${total}`,
      loadMoreBtn: (n) => `Показать ещё (+${n})`,
      units: ["Б", "КБ", "МБ", "ГБ", "ТБ"],
      speedUnit: "МБ/с",
      durH: "ч",
      durM: "м",
      durS: "с",
      locale: "ru-RU",
    },
  };

  const ICONS = {
    film: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><line x1="7" y1="4" x2="7" y2="20"></line><line x1="17" y1="4" x2="17" y2="20"></line><line x1="2" y1="9" x2="7" y2="9"></line><line x1="2" y1="15" x2="7" y2="15"></line><line x1="17" y1="9" x2="22" y2="9"></line><line x1="17" y1="15" x2="22" y2="15"></line></svg>`,
    play: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>`,
    folder: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>`,
    edit: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>`,
    trash: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path></svg>`,
  };

  const COMPAT_PALETTE = [
    { accent: "#34d399", bg: "rgba(16, 185, 129, 0.14)", border: "rgba(52, 211, 153, 0.42)", text: "#7ef0c4" },
    { accent: "#38bdf8", bg: "rgba(14, 165, 233, 0.14)", border: "rgba(56, 189, 248, 0.42)", text: "#8dd9fc" },
    { accent: "#f59e0b", bg: "rgba(245, 158, 11, 0.14)", border: "rgba(245, 158, 11, 0.44)", text: "#fcd37a" },
    { accent: "#a78bfa", bg: "rgba(139, 92, 246, 0.15)", border: "rgba(167, 139, 250, 0.44)", text: "#cfc0fd" },
    { accent: "#fb7185", bg: "rgba(244, 63, 94, 0.14)", border: "rgba(251, 113, 133, 0.44)", text: "#fda4b4" },
    { accent: "#2dd4bf", bg: "rgba(20, 184, 166, 0.14)", border: "rgba(45, 212, 191, 0.42)", text: "#82ede0" },
    { accent: "#fb923c", bg: "rgba(249, 115, 22, 0.14)", border: "rgba(251, 146, 60, 0.44)", text: "#fdba84" },
    { accent: "#818cf8", bg: "rgba(99, 102, 241, 0.15)", border: "rgba(129, 140, 248, 0.44)", text: "#c1c7fc" },
  ];

  const MP4_COMPAT_VIDEO = new Set(["h264", "hevc", "av1", "mpeg4", "vp9"]);
  const MP4_COMPAT_AUDIO = new Set(["aac", "mp3", "ac3", "eac3", "alac", "opus", "flac"]);
  const PAGE_SIZE_GRID = 24;
  const PAGE_SIZE_TABLE = 48;
  const MAX_YT_MERGE_SEC = 12 * 3600 - 60;
  const MERGE_BANNER_HIDE_MS = { done: 7000, cancelled: 5000, failed: 18000 };

  const UPLOAD_TARGETS = [
    {
      id: "youtube",
      label: "YouTube",
      icon: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>`,
    },
  ];

  function pluralRu(n, one, few, many) {
    const abs = Math.abs(Math.floor(Number(n) || 0));
    const mod100 = abs % 100;
    const mod10 = abs % 10;
    if (mod100 >= 11 && mod100 <= 19) return many;
    if (mod10 === 1) return one;
    if (mod10 >= 2 && mod10 <= 4) return few;
    return many;
  }

  function formatClipsCount(n, lang) {
    if (lang === "ru") return `${n} ${pluralRu(n, "клип", "клипа", "клипов")}`;
    return `${n} ${n === 1 ? "clip" : "clips"}`;
  }

  const state = {
    lang: localStorage.getItem("studio_t58_lang") || "en",
    langPromptShown: false,
    desktopMode: false,
    view: "catalog",
    catalogMode: localStorage.getItem("studio_t58_catalog_mode") || "plan",
    planAutoUpload: localStorage.getItem("studio_t58_plan_auto_upload") !== "0",
    planExcludedIds: new Set(),
    planLastRenderKey: "",
    planCachedBatches: [],
    layout: localStorage.getItem("studio_t58_layout") || "grid",
    sort: localStorage.getItem("studio_t58_sort") || "date_desc",
    groupByCompat: localStorage.getItem("studio_t58_group_compat") === "1",
    groupFilterKey: null,
    collapsedGroups: new Set(["__already_merged__"]),
    sectionLimits: new Map(),
    renderSectionsCache: new Map(),
    renderCompatCtxCache: null,
    scrollObserver: null,
    isScanning: false,
    wasWorkloadBusy: false,
    workloadReadyTimer: null,
    lastProbeRevision: 0,
    lastHandledMergeJobId: null,
    dismissedMergeJobId: null,
    mergeBannerTimer: null,
    mergeBannerTimerJobId: null,
    mergeBannerRemainingMs: 0,
    mergeBannerStartedAt: 0,
    mergeBannerHovered: false,
    uploadMenuIds: [],
    uploadMenuAnchor: null,
    marqueeSuppressClick: false,
    lastShiftKey: false,
    lastEventsKey: "",
    searchDebounceTimer: null,
    mergeDrawerOpen: false,
    thumbNonce: 1,
    snapshot: null,
    videos: [],
    selected: new Set(),
    lastSelectedId: null,
    filter: "all",
    hideCompleted: true,
    search: "",
    pendingDeleteIds: [],
    pendingDeleteSourcesId: null,
    pendingDeleteSourcesPartIds: null,
    activePartsVideoId: null,
    editingMetaId: null,
    activeSettingsTab: "youtube",
    lastSeenErrorTs: null,
    logDrawerOpen: false,

    // Embedded merge drawer state
    mergeTimeline: [], // [{ key, video_id, path, filename, size, mtime, chapter_title, probed }]
    mergeContainer: "mkv",
    mergeProbeResult: null,
    mergeProbing: false,
    mergeProbeTimer: null,
    mergeOutputDirTouched: false,
    dragIndex: null,
  };

  const els = {
    authBadge: document.getElementById("authBadge"),
    authLabel: document.getElementById("authLabel"),
    authActionBtn: document.getElementById("authActionBtn"),
    headerMergePill: document.getElementById("headerMergePill"),
    headerMergeText: document.getElementById("headerMergeText"),
    totalSpeed: document.getElementById("totalSpeed"),
    quotaValue: document.getElementById("quotaValue"),
    quotaReset: document.getElementById("quotaReset"),
    logDrawerBtn: document.getElementById("logDrawerBtn"),
    eventsCount: document.getElementById("eventsCount"),
    eventsCountDrawer: document.getElementById("eventsCountDrawer"),
    logErrorDot: document.getElementById("logErrorDot"),
    logDrawer: document.getElementById("logDrawer"),
    eventsList: document.getElementById("eventsList"),
    secretsBanner: document.getElementById("secretsBanner"),
    quotaBanner: document.getElementById("quotaBanner"),
    quotaBannerTitle: document.getElementById("quotaBannerTitle"),
    quotaBannerText: document.getElementById("quotaBannerText"),
    resumeQuotaBtn: document.getElementById("resumeQuotaBtn"),
    activeMergeSection: document.getElementById("activeMergeSection"),
    activeMergeModeBadge: document.getElementById("activeMergeModeBadge"),
    activeMergeQueuedBadge: document.getElementById("activeMergeQueuedBadge"),
    activeMergeCard: document.getElementById("activeMergeCard"),
    cancelMergeBtn: document.getElementById("cancelMergeBtn"),
    cancelAllMergesBtn: document.getElementById("cancelAllMergesBtn"),
    lastMergeBanner: document.getElementById("lastMergeBanner"),
    activeSection: document.getElementById("activeSection"),
    activeCountBadge: document.getElementById("activeCountBadge"),
    activeList: document.getElementById("activeList"),
    pauseAllBtn: document.getElementById("pauseAllBtn"),
    resumeAllBtn: document.getElementById("resumeAllBtn"),
    catalogView: document.getElementById("catalogView"),
    studioView: document.getElementById("studioView"),
    catalogWorkspace: document.getElementById("catalogWorkspace"),
    catalogModeHint: document.getElementById("catalogModeHint"),
    planBatchCountPill: document.getElementById("planBatchCountPill"),
    filesCountPill: document.getElementById("filesCountPill"),
    planViewContainer: document.getElementById("planViewContainer"),
    filesToolbarWrap: document.getElementById("filesToolbarWrap"),
    folderInput: document.getElementById("folderInput"),
    recursiveCheckbox: document.getElementById("recursiveCheckbox"),
    pickFolderBtn: document.getElementById("pickFolderBtn"),
    scanBtn: document.getElementById("scanBtn"),
    toggleMergeDrawerBtn: document.getElementById("toggleMergeDrawerBtn"),
    mergeToggleCount: document.getElementById("mergeToggleCount"),
    statUploadedBytes: document.getElementById("statUploadedBytes"),
    statFreedBytes: document.getElementById("statFreedBytes"),
    sortSelect: document.getElementById("sortSelect"),
    hideCompletedCheckbox: document.getElementById("hideCompletedCheckbox"),
    videoList: document.getElementById("videoList"),
    searchInput: document.getElementById("searchInput"),
    selectAllVisibleBtn: document.getElementById("selectAllVisibleBtn"),
    clearSelectionBtn: document.getElementById("clearSelectionBtn"),
    selectionSummary: document.getElementById("selectionSummary"),
    activeGroupFilterChip: document.getElementById("activeGroupFilterChip"),
    probeProgressPill: document.getElementById("probeProgressPill"),
    autoSelectMergeBtn: document.getElementById("autoSelectMergeBtn"),
    groupByCompatBtn: document.getElementById("groupByCompatBtn"),
    workloadBanner: document.getElementById("workloadBanner"),
    workloadText: document.getElementById("workloadText"),
    workloadHint: document.getElementById("workloadHint"),
    workloadTrack: document.getElementById("workloadTrack"),
    workloadFill: document.getElementById("workloadFill"),

    // Floating Selection Dock
    selectionDock: document.getElementById("selectionDock"),
    dockSummary: document.getElementById("dockSummary"),
    sendToMergeBtn: document.getElementById("sendToMergeBtn"),
    dockDeleteBtn: document.getElementById("dockDeleteBtn"),
    enqueueSelectedBtn: document.getElementById("enqueueSelectedBtn"),
    dockClearBtn: document.getElementById("dockClearBtn"),

    // Embedded Merge Drawer elements
    mergeDrawer: document.getElementById("mergeDrawer"),
    closeMergeDrawerBtn: document.getElementById("closeMergeDrawerBtn"),
    ffmpegDot: document.getElementById("ffmpegDot"),
    ffmpegStatusTitle: document.getElementById("ffmpegStatusTitle"),
    ffmpegStatusSub: document.getElementById("ffmpegStatusSub"),
    refreshFfmpegBtn: document.getElementById("refreshFfmpegBtn"),
    mergeAddFilesBtn: document.getElementById("mergeAddFilesBtn"),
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
    mergeAutoUploadCheckbox: document.getElementById("mergeAutoUploadCheckbox"),
    mergeSummaryMetrics: document.getElementById("mergeSummaryMetrics"),
    startMergeBtn: document.getElementById("startMergeBtn"),

    // Settings Modal
    settingsBtn: document.getElementById("settingsBtn"),
    settingsModal: document.getElementById("settingsModal"),
    settingsAccountStatus: document.getElementById("settingsAccountStatus"),
    logoutBtn: document.getElementById("logoutBtn"),
    langModal: document.getElementById("langModal"),
    privacySelect: document.getElementById("privacySelect"),
    chunkSelect: document.getElementById("chunkSelect"),
    defaultDescInput: document.getElementById("defaultDescInput"),
    defaultTagsInput: document.getElementById("defaultTagsInput"),
    ffmpegPathInput: document.getElementById("ffmpegPathInput"),
    settingsRefreshFfmpegBtn: document.getElementById("settingsRefreshFfmpegBtn"),
    settingsFfmpegHint: document.getElementById("settingsFfmpegHint"),
    settingsMergeDirInput: document.getElementById("settingsMergeDirInput"),
    settingsPickMergeDirBtn: document.getElementById("settingsPickMergeDirBtn"),
    settingsMergeContainerSelect: document.getElementById("settingsMergeContainerSelect"),
    settingsMergeQualitySelect: document.getElementById("settingsMergeQualitySelect"),
    settingsMergeModeSelect: document.getElementById("settingsMergeModeSelect"),
    settingsMergeChaptersCheck: document.getElementById("settingsMergeChaptersCheck"),
    kinopoiskKeyInput: document.getElementById("kinopoiskKeyInput"),
    coversDirInput: document.getElementById("coversDirInput"),
    settingsPickCoversDirBtn: document.getElementById("settingsPickCoversDirBtn"),
    settingsRecursiveCheck: document.getElementById("settingsRecursiveCheck"),
    settingsHideCompletedCheck: document.getElementById("settingsHideCompletedCheck"),
    pruneMissingBtn: document.getElementById("pruneMissingBtn"),
    clearThumbsBtn: document.getElementById("clearThumbsBtn"),
    saveSettingsBtn: document.getElementById("saveSettingsBtn"),

    // Parts Modal
    partsModal: document.getElementById("partsModal"),
    partsModalTitle: document.getElementById("partsModalTitle"),
    partsModalModeBadge: document.getElementById("partsModalModeBadge"),
    partsModalBody: document.getElementById("partsModalBody"),
    partsModalFoot: document.getElementById("partsModalFoot"),

    // Meta & Delete Modals
    metaModal: document.getElementById("metaModal"),
    metaTitleInput: document.getElementById("metaTitleInput"),
    metaDescInput: document.getElementById("metaDescInput"),
    metaTagsInput: document.getElementById("metaTagsInput"),
    saveMetaBtn: document.getElementById("saveMetaBtn"),
    deleteModal: document.getElementById("deleteModal"),
    deleteTitle: document.getElementById("deleteTitle"),
    deleteLead: document.getElementById("deleteLead"),
    deleteWarnBox: document.getElementById("deleteWarnBox"),
    deleteSingleBox: document.getElementById("deleteSingleBox"),
    deleteFilename: document.getElementById("deleteFilename"),
    deletePath: document.getElementById("deletePath"),
    deleteSize: document.getElementById("deleteSize"),
    deleteBatchBox: document.getElementById("deleteBatchBox"),
    deleteBatchSummary: document.getElementById("deleteBatchSummary"),
    deletePreviewRow: document.getElementById("deletePreviewRow"),
    deletePreviewLink: document.getElementById("deletePreviewLink"),
    deleteStudioLink: document.getElementById("deleteStudioLink"),
    deleteOpenPlayerBtn: document.getElementById("deleteOpenPlayerBtn"),
    confirmDeleteBtn: document.getElementById("confirmDeleteBtn"),
    deleteSourcesModal: document.getElementById("deleteSourcesModal"),
    deleteSourcesLead: document.getElementById("deleteSourcesLead"),
    deleteSourcesWarn: document.getElementById("deleteSourcesWarn"),
    deleteSourcesList: document.getElementById("deleteSourcesList"),
    deleteSourcesOpenMergedBtn: document.getElementById("deleteSourcesOpenMergedBtn"),
    confirmDeleteSourcesBtn: document.getElementById("confirmDeleteSourcesBtn"),
    uploadMenuPopover: document.getElementById("uploadMenuPopover"),
    selectionMarquee: document.getElementById("selectionMarquee"),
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
    renderPlanView(true);
    renderMergeDrawer();
    if (state.activePartsVideoId) renderPartsModal(state.activePartsVideoId);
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

  function setMergeDrawerOpen(open) {
    state.mergeDrawerOpen = Boolean(open);
    els.mergeDrawer.classList.toggle("hidden", !state.mergeDrawerOpen);
    els.catalogWorkspace.classList.toggle("merge-open", state.mergeDrawerOpen);
    els.toggleMergeDrawerBtn.classList.toggle("is-open", state.mergeDrawerOpen);
    renderMergeDrawer();
    syncMergeStateInDom();
  }

  function setView(view) {
    if (view === "merge") {
      setView("catalog");
      setMergeDrawerOpen(true);
      return;
    }
    state.view = view === "studio" ? "studio" : "catalog";
    document.querySelectorAll(".view-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.view);
    });
    els.catalogView.classList.toggle("hidden", state.view !== "catalog");
    if (els.studioView) {
      els.studioView.classList.toggle("hidden", state.view !== "studio");
    }
    if (state.view !== "catalog") {
      els.selectionDock.classList.add("hidden");
    } else {
      updateSelectionBar();
    }
    if (state.snapshot?.auth) {
      const showSecretsWarn = !state.snapshot.auth.has_secrets && state.view !== "studio";
      els.secretsBanner.classList.toggle("hidden", !showSecretsWarn);
    }
    bridgeListeners.view.forEach((fn) => {
      try { fn(state.view); } catch (_) {}
    });
  }

  function setLayout(layout) {
    state.layout = layout === "table" ? "table" : "grid";
    localStorage.setItem("studio_t58_layout", state.layout);
    state.sectionLimits.clear();
    document.querySelectorAll("[data-layout]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.layout === state.layout);
    });
    renderVideoList();
  }

  function setSort(sort) {
    const allowed = ["date_desc", "date_asc", "size_desc", "duration_desc", "name_asc"];
    state.sort = allowed.includes(sort) ? sort : "date_desc";
    localStorage.setItem("studio_t58_sort", state.sort);
    state.sectionLimits.clear();
    if (els.sortSelect) els.sortSelect.value = state.sort;
    renderVideoList();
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

  function formatDurationBadge(sec) {
    if (!sec || sec <= 0 || Number.isNaN(sec)) return "";
    const total = Math.round(sec);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    return `${m}:${String(s).padStart(2, "0")}`;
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

  function isVisibleInCatalog(v) {
    if (v.local_deleted && v.status !== "uploaded") return false;
    return true;
  }

  function isUploadable(v) {
    if (!isVisibleInCatalog(v) || v.is_recording || !v.exists_on_disk) return false;
    return v.status === "new" || v.status === "paused" || v.status === "error";
  }

  function isSelectable(v) {
    if (!isVisibleInCatalog(v) || v.is_recording) return false;
    return v.status !== "uploading" && v.status !== "queued";
  }

  function isDeletable(v) {
    if (!isVisibleInCatalog(v) || v.is_recording) return false;
    if (v.status === "uploading" || v.status === "queued") return false;
    if (v.status === "uploaded") return Boolean(v.exists_on_disk && !v.local_deleted);
    return true;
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
      const chName = auth.channel?.title || t("authConnected");
      els.authBadge.classList.add("ok");
      els.authLabel.textContent = chName;
      els.authActionBtn.classList.add("hidden");
      els.logoutBtn.classList.remove("hidden");
      if (els.settingsAccountStatus) els.settingsAccountStatus.textContent = chName;
    } else {
      const errText = auth.error || t("authSignedOut");
      els.authBadge.classList.remove("ok");
      els.authLabel.textContent = errText;
      els.authActionBtn.classList.toggle("hidden", !auth.has_secrets);
      els.logoutBtn.classList.add("hidden");
      if (els.settingsAccountStatus) els.settingsAccountStatus.textContent = errText;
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
        els.mergeOutputDirInput.title = targetOut;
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
    renderLastMergeBanner(snap.merge || {});
    renderFfmpegStatus(snap.merge?.ffmpeg || {});
    renderProbeProgress(snap.merge?.probe || null);
    renderWorkloadBanner();
    renderEvents(snap.events || []);
    if (state.catalogMode === "plan") {
      renderPlanView(false);
    }

    const currActive = live.active_count ?? 0;
    const currUploaded = stats.counts?.uploaded ?? 0;
    const currRendering = Boolean(snap.merge?.is_rendering);
    const currProbeRev = Number(snap.merge?.probe?.revision || 0);
    const probeUpdated = currProbeRev > 0 && currProbeRev !== state.lastProbeRevision;
    if (probeUpdated) {
      state.lastProbeRevision = currProbeRev;
    }

    const lastResult = snap.merge?.last_result || null;
    const mergeFinishedNow = prevRendering && !currRendering;
    const newMergeResult =
      Boolean(lastResult) &&
      state.lastHandledMergeJobId !== null &&
      lastResult.job_id !== state.lastHandledMergeJobId;

    if (mergeFinishedNow || newMergeResult) {
      if (lastResult) {
        state.lastHandledMergeJobId = lastResult.job_id;
        if (lastResult.status === "done") {
          toast(t("toastMergeDone"));
          setCatalogFilter("unmerged", false);
        } else if (lastResult.status === "cancelled") {
          toast(t("toastMergeCancelledDone"));
        } else if (lastResult.status === "failed") {
          toast(t("toastMergeFailed", lastResult.error || ""), true);
        }
      } else if (mergeFinishedNow) {
        toast(t("toastMergeDone"));
        setCatalogFilter("unmerged", false);
      }
      refreshVideos();
    } else if (currActive !== prevActive || currUploaded !== prevUploaded || probeUpdated) {
      refreshVideos();
    } else if (live.active && live.active.length > 0) {
      const byId = new Map(live.active.map((a) => [a.id, a]));
      for (const v of state.videos) {
        const a = byId.get(v.id);
        if (a) {
          v.status = "uploading";
          v.bytes_uploaded = a.bytes_uploaded;
          patchVideoStatusInDom(v);
        }
      }
    }
    updateMergeButtonState();
  }

  function formatSpeedFactor(raw) {
    if (!raw) return "";
    const m = String(raw).trim().match(/^([0-9.eE+-]+)x?$/);
    if (!m) return String(raw).trim();
    const num = Number(m[1]);
    if (!Number.isFinite(num) || num <= 0) return "";
    if (num >= 100) return `${Math.round(num)}×`;
    if (num >= 10) return `${num.toFixed(1)}×`;
    return `${num.toFixed(2)}×`;
  }

  function renderActiveMerge(mergeLive) {
    const active = mergeLive?.active || null;
    els.headerMergePill.classList.toggle("hidden", !active);
    els.activeMergeSection.classList.toggle("hidden", !active);
    if (!active) {
      els.activeMergeCard.dataset.jobId = "";
      return;
    }

    const pct = Math.min(100, Math.max(0, Number(active.percent || 0)));
    els.headerMergeText.textContent = `${pct.toFixed(0)}%`;

    const isCopy = String(active.effective_mode || "copy").toLowerCase() === "copy";
    const modeLabel = isCopy ? t("planBatchFast") : String(active.effective_mode || "copy").toUpperCase();
    els.activeMergeModeBadge.textContent = modeLabel;
    const queuedCount = Number(mergeLive?.queued_count || 0);
    if (els.activeMergeQueuedBadge) {
      els.activeMergeQueuedBadge.textContent = queuedCount > 0 ? t("mergeQueuedPill", queuedCount) : "";
      els.activeMergeQueuedBadge.classList.toggle("hidden", queuedCount === 0);
    }
    if (els.cancelAllMergesBtn) {
      els.cancelAllMergesBtn.classList.toggle("hidden", queuedCount === 0);
      els.cancelAllMergesBtn.disabled = Boolean(active.cancelling);
    }
    els.cancelMergeBtn.disabled = Boolean(active.cancelling);
    els.cancelMergeBtn.textContent = active.cancelling ? t("cancellingRender") : t("cancelRender");

    const eta =
      active.eta_seconds !== null && active.eta_seconds !== undefined
        ? t("etaLeft", formatDuration(active.eta_seconds))
        : t("etaCalc");
    const sizeText = active.output_size > 0 ? formatBytes(active.output_size) : "";
    const rateText = isCopy
      ? (active.throughput_bps > 1024 ? formatSpeed(active.throughput_bps) : "")
      : (active.fps > 0 ? `${active.fps} fps` : "");
    const speedText = formatSpeedFactor(active.speed);

    const jobKey = String(active.job_id || active.output_filename || "");
    if (els.activeMergeCard.dataset.jobId !== jobKey) {
      els.activeMergeCard.dataset.jobId = jobKey;
      els.activeMergeCard.innerHTML = `
        <div class="active-card-top">
          <div class="active-name" data-m-name title="${escapeHtml(active.output_path)}">${escapeHtml(active.output_filename)}</div>
          <div class="active-metrics tabular">
            <span data-m-size></span>
            <span data-m-rate></span>
            <span data-m-speed></span>
            <span data-m-eta></span>
            <span class="active-percent" data-m-pct></span>
          </div>
        </div>
        <div class="progress-track">
          <div class="progress-fill" data-m-bar style="width: 0%"></div>
        </div>
      `;
    }

    const setSlot = (sel, text) => {
      const el = els.activeMergeCard.querySelector(sel);
      if (!el) return;
      el.textContent = text;
      el.classList.toggle("hidden", !text);
    };
    setSlot("[data-m-size]", sizeText);
    setSlot("[data-m-rate]", rateText);
    setSlot("[data-m-speed]", speedText);
    setSlot("[data-m-eta]", eta);
    const pctEl = els.activeMergeCard.querySelector("[data-m-pct]");
    if (pctEl) pctEl.textContent = `${pct.toFixed(1)}%`;
    const barEl = els.activeMergeCard.querySelector("[data-m-bar]");
    if (barEl) barEl.style.width = `${pct}%`;
  }

  function clearMergeBannerTimer() {
    if (state.mergeBannerTimer) {
      clearTimeout(state.mergeBannerTimer);
      state.mergeBannerTimer = null;
    }
  }

  function scheduleMergeBannerHide(jobId, durationMs) {
    clearMergeBannerTimer();
    state.mergeBannerTimerJobId = jobId;
    state.mergeBannerRemainingMs = durationMs;
    if (state.mergeBannerHovered) return;
    state.mergeBannerStartedAt = Date.now();
    state.mergeBannerTimer = setTimeout(() => {
      state.mergeBannerTimer = null;
      state.dismissedMergeJobId = jobId;
      if (els.lastMergeBanner) {
        els.lastMergeBanner.classList.add("hidden");
        els.lastMergeBanner.dataset.renderKey = "";
      }
    }, durationMs);
  }

  function dismissMergeBanner(jobId) {
    clearMergeBannerTimer();
    state.dismissedMergeJobId = jobId;
    if (els.lastMergeBanner) {
      els.lastMergeBanner.classList.add("hidden");
      els.lastMergeBanner.dataset.renderKey = "";
    }
  }

  function renderLastMergeBanner(mergeLive) {
    if (!els.lastMergeBanner) return;
    const active = mergeLive?.active || null;
    const res = mergeLive?.last_result || null;
    if (active || !res || res.job_id === state.dismissedMergeJobId) {
      clearMergeBannerTimer();
      els.lastMergeBanner.classList.add("hidden");
      return;
    }

    const status = res.status || "done";
    const statusClass =
      status === "done" ? "is-done" : status === "failed" ? "is-error" : "is-cancelled";

    let title = "";
    let sub = "";
    let actions = "";
    if (status === "done") {
      title = t("mergeBannerDoneTitle", res.output_filename || "");
      sub = t(
        "mergeBannerDoneSub",
        res.parts_count || 0,
        String(res.effective_mode || "copy").toUpperCase(),
        formatDuration(res.duration_sec),
        formatBytes(res.output_size)
      );
      const vid = res.output_video_id;
      if (vid) {
        actions = `
          <button class="btn btn-secondary btn-xs" data-open-id="${vid}" type="button">${escapeHtml(t("openMergedVideo"))}</button>
          <button class="btn btn-ghost btn-xs" data-open-parts="${vid}" type="button">${escapeHtml(t("mergeBannerPartsBtn"))}</button>
        `;
      }
    } else if (status === "failed") {
      title = t("mergeBannerErrorTitle", res.output_filename || "");
      sub = res.error || "";
    } else {
      title = t("mergeBannerCancelledTitle", res.output_filename || "");
      sub = "";
    }

    const autoHideMs = MERGE_BANNER_HIDE_MS[status] || 7000;
    const renderKey = `${res.job_id}:${status}:${state.lang}`;
    if (els.lastMergeBanner.dataset.renderKey !== renderKey) {
      els.lastMergeBanner.dataset.renderKey = renderKey;
      els.lastMergeBanner.className = `panel merge-result-banner ${statusClass}`;
      els.lastMergeBanner.style.setProperty("--banner-hide-ms", `${autoHideMs}ms`);
      els.lastMergeBanner.innerHTML = `
        <div class="merge-result-info">
          <span class="merge-result-dot"></span>
          <div class="merge-result-text">
            <div class="merge-result-title" title="${escapeHtml(title)}">${escapeHtml(title)}</div>
            ${sub ? `<div class="merge-result-sub tabular" title="${escapeHtml(sub)}">${escapeHtml(sub)}</div>` : ""}
          </div>
        </div>
        <div class="merge-result-actions">
          ${actions}
          <button class="icon-close" type="button" data-dismiss-merge-banner="${res.job_id}" aria-label="Dismiss">&times;</button>
        </div>
        <span class="merge-result-timer" aria-hidden="true"></span>
      `;
      scheduleMergeBannerHide(res.job_id, autoHideMs);
    } else {
      els.lastMergeBanner.classList.remove("hidden");
    }
  }

  function shortFfmpegVersion(ver) {
    const raw = String(ver || "").trim();
    if (!raw) return "";
    return raw.split(/[-\s]/)[0] || raw;
  }

  function renderFfmpegStatus(ffmpeg) {
    if (!ffmpeg || !ffmpeg.available) {
      els.ffmpegDot.className = "engine-dot warn";
      els.ffmpegStatusTitle.textContent = t("ffmpegMissing");
      els.ffmpegStatusTitle.title = "";
      els.ffmpegStatusSub.textContent = t("ffmpegMissingSub");
      if (els.settingsFfmpegHint) els.settingsFfmpegHint.textContent = t("ffmpegMissingSub");
      return;
    }
    const shortVer = shortFfmpegVersion(ffmpeg.version);
    els.ffmpegDot.className = "engine-dot ok";
    els.ffmpegStatusTitle.textContent = t("ffmpegReady", shortVer);
    els.ffmpegStatusTitle.title = ffmpeg.version || "";
    const encList = (ffmpeg.encoders || []).join(", ") || "copy";
    const sub = t("ffmpegEncoders", encList);
    els.ffmpegStatusSub.textContent = sub;
    if (els.settingsFfmpegHint) {
      els.settingsFfmpegHint.textContent = `${t("ffmpegReady", ffmpeg.version || "")} · ${sub}`;
    }
  }

  function renderProbeProgress(probe) {
    if (!els.probeProgressPill) return;
    if (probe && probe.running && probe.total > 0) {
      els.probeProgressPill.textContent = t("probeProgress", probe.done || 0, probe.total);
      els.probeProgressPill.classList.remove("hidden");
    } else {
      els.probeProgressPill.classList.add("hidden");
    }
  }

  function renderWorkloadBanner() {
    if (!els.workloadBanner) return;
    const probe = state.snapshot?.merge?.probe || null;
    const thumbs = state.snapshot?.thumbs || null;
    const probing = Boolean(probe && probe.running && probe.total > 0);
    const thumbCount = Number(thumbs?.active || 0) + Number(thumbs?.queued || 0);
    const busy = state.isScanning || probing || thumbCount > 0;

    if (busy) {
      if (state.workloadReadyTimer) {
        clearTimeout(state.workloadReadyTimer);
        state.workloadReadyTimer = null;
      }
      state.wasWorkloadBusy = true;
      const parts = [];
      if (state.isScanning) parts.push(t("workloadScanning"));
      if (probing) parts.push(t("workloadProbing", probe.done || 0, probe.total));
      if (thumbCount > 0) parts.push(t("workloadThumbs", thumbCount));

      els.workloadBanner.classList.remove("hidden", "is-ready");
      els.workloadText.textContent = parts.join(" · ");
      els.workloadHint.textContent = t("workloadBusyHint");

      if (probing && probe.total > 0) {
        const pct = Math.min(100, Math.round(((probe.done || 0) / probe.total) * 100));
        els.workloadTrack.classList.remove("hidden");
        els.workloadFill.style.width = `${pct}%`;
      } else {
        els.workloadTrack.classList.add("hidden");
      }
      return;
    }

    if (state.wasWorkloadBusy) {
      state.wasWorkloadBusy = false;
      els.workloadBanner.classList.remove("hidden");
      els.workloadBanner.classList.add("is-ready");
      els.workloadText.textContent = t("workloadReadyText");
      els.workloadHint.textContent = t("workloadReadyHint");
      els.workloadTrack.classList.add("hidden");
      if (state.workloadReadyTimer) clearTimeout(state.workloadReadyTimer);
      state.workloadReadyTimer = setTimeout(() => {
        state.workloadReadyTimer = null;
        if (!state.wasWorkloadBusy && els.workloadBanner) {
          els.workloadBanner.classList.add("hidden");
          els.workloadBanner.classList.remove("is-ready");
        }
      }, 3200);
    } else if (!state.workloadReadyTimer) {
      els.workloadBanner.classList.add("hidden");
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
      const pausedKey = live.global_paused ? `paused:${state.lang}` : "empty";
      if (els.activeList.dataset.listKey !== pausedKey) {
        els.activeList.dataset.listKey = pausedKey;
        els.activeList.innerHTML = live.global_paused
          ? `<div class="empty-sub" style="text-align:left;margin:0">${escapeHtml(t("queuePausedHint"))}</div>`
          : "";
      }
      return;
    }

    const idsKey = active.map((a) => a.id).join(",");
    if (els.activeList.dataset.listKey !== idsKey) {
      els.activeList.dataset.listKey = idsKey;
      els.activeList.innerHTML = active
        .map(
          (item) => `
            <div class="active-card" data-upload-id="${item.id}">
              <div class="active-card-top">
                <div class="active-name" title="${escapeHtml(item.filename)}">${escapeHtml(item.filename)}</div>
                <div class="active-metrics tabular">
                  <span data-u-bytes></span>
                  <span data-u-speed></span>
                  <span data-u-eta></span>
                  <span class="active-percent" data-u-pct></span>
                  <button class="btn btn-secondary btn-xs" data-pause-id="${item.id}" type="button"></button>
                </div>
              </div>
              <div class="progress-track">
                <div class="progress-fill" data-u-bar style="width: 0%"></div>
              </div>
            </div>
          `
        )
        .join("");
    }

    for (const item of active) {
      const card = els.activeList.querySelector(`.active-card[data-upload-id="${item.id}"]`);
      if (!card) continue;
      const eta = item.eta_seconds !== null ? t("etaLeft", formatDuration(item.eta_seconds)) : t("etaCalc");
      const bytesEl = card.querySelector("[data-u-bytes]");
      if (bytesEl) bytesEl.textContent = `${formatBytes(item.bytes_uploaded)} / ${formatBytes(item.total_size)}`;
      const spdEl = card.querySelector("[data-u-speed]");
      if (spdEl) spdEl.textContent = formatSpeed(item.speed_bps);
      const etaEl = card.querySelector("[data-u-eta]");
      if (etaEl) etaEl.textContent = eta;
      const pctEl = card.querySelector("[data-u-pct]");
      if (pctEl) pctEl.textContent = `${item.percent.toFixed(1)}%`;
      const pauseEl = card.querySelector(`[data-pause-id="${item.id}"]`);
      if (pauseEl) {
        pauseEl.disabled = Boolean(item.pausing);
        pauseEl.textContent = item.pausing ? t("pausing") : t("pause");
      }
      const barEl = card.querySelector("[data-u-bar]");
      if (barEl) barEl.style.width = `${Math.min(100, item.percent)}%`;
    }
  }

  function renderEvents(events) {
    const countStr = String(events.length);
    els.eventsCount.textContent = countStr;
    if (els.eventsCountDrawer) els.eventsCountDrawer.textContent = countStr;

    const latestErr = events.find((ev) => ev.level === "error");
    if (latestErr && latestErr.ts !== state.lastSeenErrorTs && !state.logDrawerOpen) {
      els.logErrorDot.classList.remove("hidden");
    } else if (!latestErr) {
      els.logErrorDot.classList.add("hidden");
    }

    const key = `${state.lang}:${events.length}:${events[0]?.ts || ""}:${events[0]?.message || ""}`;
    if (key === state.lastEventsKey) return;
    state.lastEventsKey = key;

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

  function patchVideoStatusInDom(v) {
    const node = els.videoList.querySelector(`[data-video-id="${v.id}"]`);
    if (!node) return;
    const slot = node.querySelector("[data-status-slot]");
    if (!slot) return;
    const pct = v.size > 0 ? Math.min(100, Math.round((v.bytes_uploaded / v.size) * 100)) : 0;
    const badgeKey = `${v.status}:${pct}:${v.is_recording ? 1 : 0}:${state.lang}`;
    if (slot.dataset.badgeKey === badgeKey) return;
    slot.dataset.badgeKey = badgeKey;
    slot.innerHTML = statusBadgeHtml(v);
  }

  function syncMergeStateInDom() {
    const mergeKeys = new Set(state.mergeTimeline.map((x) => x.key));
    const refMedia = getMergeReferenceMedia();
    const byId = new Map(state.videos.map((v) => [v.id, v]));
    const isTable = state.layout === "table";

    els.videoList.querySelectorAll("[data-video-id]").forEach((node) => {
      const vid = Number(node.dataset.videoId);
      const v = byId.get(vid);
      if (!v) return;
      const inMerge = mergeKeys.has(v.path);
      const matchInfo = refMedia && !inMerge ? compareMediaForCopy(v.media_info || null, refMedia, state.mergeContainer) : null;

      node.classList.toggle("in-merge", !isTable && inMerge);
      node.classList.remove("is-copy-match", "is-copy-mismatch");

      const pillSlot = node.querySelector("[data-copy-pill-slot]");
      if (pillSlot) {
        const nextPill = renderCopyMatchPillHtml(matchInfo, inMerge);
        if (pillSlot.innerHTML !== nextPill) pillSlot.innerHTML = nextPill;
      }

      const actionsSlot = node.querySelector("[data-actions-slot]");
      if (actionsSlot) {
        const actionsKey = `${state.mergeDrawerOpen ? 1 : 0}:${inMerge ? 1 : 0}:${v.status}:${v.exists_on_disk ? 1 : 0}:${v.local_deleted ? 1 : 0}:${v.is_recording ? 1 : 0}:${state.lang}`;
        if (actionsSlot.dataset.actionsKey !== actionsKey) {
          actionsSlot.dataset.actionsKey = actionsKey;
          actionsSlot.innerHTML = isTable ? rowActionsHtml(v, inMerge) : cardActionsHtml(v, inMerge);
        }
      }
    });
  }

  function syncSelectionDom() {
    updateSelectionBar();
    els.videoList.querySelectorAll("[data-video-id]").forEach((node) => {
      const vid = Number(node.dataset.videoId);
      const isSel = state.selected.has(vid);
      node.classList.toggle("is-selected", isSel);
      const cb = node.querySelector(`[data-select-id="${vid}"]`);
      if (cb) cb.checked = isSel;
      const selBtn = node.querySelector(`[data-select-btn="${vid}"]`);
      if (selBtn) {
        selBtn.classList.toggle("is-checked", isSel);
        selBtn.setAttribute("aria-pressed", isSel ? "true" : "false");
        const innerCb = selBtn.querySelector(".card-checkbox");
        if (innerCb) innerCb.checked = isSel;
        const lbl = selBtn.querySelector(".thumb-select-label");
        if (lbl) lbl.textContent = isSel ? t("selectedShort") : t("selectShort");
      }
    });
  }

  function setCatalogFilter(filter, rerender = true) {
    state.filter = filter || "all";
    state.lastSelectedId = null;
    state.sectionLimits.clear();
    document.querySelectorAll(".tab[data-filter]").forEach((item) => {
      item.classList.toggle("active", item.dataset.filter === state.filter);
    });
    if (rerender) renderVideoList();
  }

  function baseFilteredVideos() {
    const q = state.search.trim().toLowerCase();
    return state.videos.filter((v) => {
      if (!isVisibleInCatalog(v)) return false;
      if (q && !v.filename.toLowerCase().includes(q) && !(v.title || "").toLowerCase().includes(q)) {
        return false;
      }

      if (state.filter === "unmerged") {
        if (isMergedOutput(v) || isAlreadyMergedSource(v)) return false;
        if (state.hideCompleted && isCompletedOrGone(v)) return false;
        return true;
      }
      if (state.filter === "merged") return isMergedOutput(v);
      if (state.filter === "sources") return isAlreadyMergedSource(v);
      if (state.filter === "working") {
        return v.status === "queued" || v.status === "uploading" || v.status === "paused";
      }
      if (state.filter === "uploaded") return v.status === "uploaded";
      if (state.filter === "error") return v.status === "error";

      // Default "all" tab respects unuploaded-only toggle
      if (state.hideCompleted && isCompletedOrGone(v)) {
        return false;
      }
      return true;
    });
  }

  function formatFpsShort(fps) {
    const n = Number(fps || 0);
    if (!n || n <= 0) return "";
    const rounded = Math.round(n);
    if (Math.abs(n - rounded) < 0.08) return String(rounded);
    return n.toFixed(2).replace(/\.?0+$/, "");
  }

  function formatSampleRateShort(hz) {
    const n = Number(hz || 0);
    if (!n || n <= 0) return "";
    if (n % 1000 === 0) return `${n / 1000}kHz`;
    return `${(n / 1000).toFixed(1)}kHz`;
  }

  function computeRawCompatKey(v) {
    if (v?.compat?.key) return v.compat.key;
    const mi = v?.media_info;
    if (!mi) return null;
    const vc = String(mi.video_codec || "").trim().toLowerCase();
    const w = Number(mi.width || 0);
    const h = Number(mi.height || 0);
    if (!vc || w <= 0 || h <= 0) return null;
    const pf = String(mi.pix_fmt || "").trim().toLowerCase();
    const fps = Number(mi.fps || 0);
    const fpsBucket = fps > 0 ? Math.round(fps) : 0;
    const hasAudio = Boolean(mi.has_audio);
    const ac = hasAudio ? String(mi.audio_codec || "").trim().toLowerCase() : "";
    const ar = hasAudio ? Number(mi.audio_sample_rate || 0) : 0;
    const ch = hasAudio ? Number(mi.audio_channels || 0) : 0;
    const audioPart = hasAudio ? `${ac}:${ar}:${ch}` : "noaudio";
    return `${vc}|${w}x${h}|${pf}|${fpsBucket}|${audioPart}`;
  }

  function isMediaMp4CopyOk(mi, compat) {
    if (typeof compat?.mp4_copy_ok === "boolean") return compat.mp4_copy_ok;
    if (!mi) return true;
    const vc = String(mi.video_codec || "").trim().toLowerCase();
    const hasAudio = Boolean(mi.has_audio);
    const ac = hasAudio ? String(mi.audio_codec || "").trim().toLowerCase() : "";
    return MP4_COMPAT_VIDEO.has(vc) && (!hasAudio || !ac || MP4_COMPAT_AUDIO.has(ac));
  }

  function isMergedOutput(v) {
    return Boolean(v?.merge_info?.parts?.length);
  }

  function isAlreadyMergedSource(v) {
    return Boolean(v?.merged_into && !isMergedOutput(v));
  }

  function buildCompatContext(videos) {
    const rawBuckets = new Map();
    for (const v of videos) {
      // Finished merged videos and already-merged sources do not belong in unmerged compat groups
      if (isMergedOutput(v) || isAlreadyMergedSource(v)) continue;
      const rawKey = computeRawCompatKey(v);
      if (!rawKey) continue;
      if (!rawBuckets.has(rawKey)) rawBuckets.set(rawKey, []);
      rawBuckets.get(rawKey).push(v);
    }

    // Sub-split any bucket whose FPS spread exceeds analyze_merge_compatibility's 0.6 fps threshold
    const refinedBuckets = new Map();
    for (const [rawKey, items] of rawBuckets.entries()) {
      const fpsVals = items.map((x) => Number(x.media_info?.fps || 0)).filter((f) => f > 0);
      const spread = fpsVals.length > 1 ? Math.max(...fpsVals) - Math.min(...fpsVals) : 0;
      if (spread > 0.6) {
        for (const v of items) {
          const fps = Number(v.media_info?.fps || 0);
          const sub = fps > 0 ? Math.round(fps * 2) / 2 : 0;
          const subKey = `${rawKey}@f${sub}`;
          if (!refinedBuckets.has(subKey)) refinedBuckets.set(subKey, []);
          refinedBuckets.get(subKey).push(v);
        }
      } else {
        refinedBuckets.set(rawKey, items);
      }
    }

    const multiEntries = [];
    const soloKeys = new Set();
    for (const [key, items] of refinedBuckets.entries()) {
      if (items.length >= 2) {
        const totalSize = items.reduce((acc, x) => acc + (x.size || 0), 0);
        multiEntries.push({ key, items, totalSize });
      } else {
        soloKeys.add(key);
      }
    }

    multiEntries.sort((a, b) => {
      if (b.items.length !== a.items.length) return b.items.length - a.items.length;
      if (b.totalSize !== a.totalSize) return b.totalSize - a.totalSize;
      return a.key.localeCompare(b.key);
    });

    const groupsByKey = new Map();
    const videoKeyById = new Map();

    multiEntries.forEach((entry, idx) => {
      const sample = entry.items[0];
      const grp = {
        key: entry.key,
        index: idx + 1,
        count: entry.items.length,
        isMulti: true,
        isSolo: false,
        palette: COMPAT_PALETTE[idx % COMPAT_PALETTE.length],
        sampleMedia: sample.media_info || null,
        mp4CopyOk: isMediaMp4CopyOk(sample.media_info, sample.compat),
      };
      groupsByKey.set(entry.key, grp);
      for (const v of entry.items) {
        videoKeyById.set(v.id, entry.key);
      }
    });

    for (const key of soloKeys) {
      const items = refinedBuckets.get(key) || [];
      const sample = items[0];
      const grp = {
        key,
        index: 0,
        count: items.length,
        isMulti: false,
        isSolo: true,
        palette: null,
        sampleMedia: sample?.media_info || null,
        mp4CopyOk: isMediaMp4CopyOk(sample?.media_info, sample?.compat),
      };
      groupsByKey.set(key, grp);
      for (const v of items) {
        videoKeyById.set(v.id, key);
      }
    }

    return { groupsByKey, videoKeyById, orderedMultiKeys: multiEntries.map((e) => e.key) };
  }

  function compatStyleAttr(palette) {
    if (!palette) return "";
    return ` style="--grp-accent:${palette.accent};--grp-bg:${palette.bg};--grp-border:${palette.border};--grp-text:${palette.text}"`;
  }

  function formatTechSpecs(mi, compact = false) {
    if (!mi) return "";
    const parts = [];
    if (mi.width && mi.height) parts.push(`${mi.width}×${mi.height}`);
    const fpsStr = formatFpsShort(mi.fps);
    if (fpsStr) parts.push(`${fpsStr} fps`);
    if (mi.video_codec) parts.push(String(mi.video_codec).toUpperCase());
    if (mi.has_audio) {
      const audioBits = [];
      if (mi.audio_codec) audioBits.push(String(mi.audio_codec).toUpperCase());
      const sr = formatSampleRateShort(mi.audio_sample_rate);
      if (sr) audioBits.push(sr);
      if (!compact && mi.audio_channels) audioBits.push(`${mi.audio_channels}ch`);
      if (audioBits.length) parts.push(audioBits.join(" "));
    } else if (mi.video_codec) {
      parts.push(t("noAudio"));
    }
    return parts.join(" · ");
  }

  function formatTechTooltip(v) {
    const mi = v?.media_info;
    if (!mi) return "";
    const lines = [];
    if (mi.width && mi.height) {
      const fpsExact = mi.fps ? ` @ ${Number(mi.fps).toFixed(2).replace(/\.?0+$/, "")} fps` : "";
      lines.push(`${mi.width}×${mi.height}${fpsExact}`);
    }
    if (mi.video_codec) {
      const pf = mi.pix_fmt ? ` (${mi.pix_fmt})` : "";
      lines.push(`Video: ${String(mi.video_codec).toUpperCase()}${pf}`);
    }
    if (mi.has_audio) {
      const bits = [
        mi.audio_codec ? String(mi.audio_codec).toUpperCase() : "Audio",
        mi.audio_sample_rate ? `${mi.audio_sample_rate} Hz` : "",
        mi.audio_channels ? `${mi.audio_channels} ch` : "",
      ].filter(Boolean);
      lines.push(`Audio: ${bits.join(" · ")}`);
    } else {
      lines.push(t("noAudio"));
    }
    if (v.duration_sec) {
      lines.push(formatDuration(v.duration_sec));
    }
    return lines.join(" | ");
  }

  function getMergeReferenceMedia() {
    if (!state.mergeTimeline.length) return null;
    for (const item of state.mergeTimeline) {
      let mi = item.probed;
      if ((!mi || !mi.video_codec) && item.video_id !== null) {
        const found = state.videos.find((v) => v.id === item.video_id);
        if (found?.media_info) mi = found.media_info;
      }
      if (mi && mi.video_codec && mi.width > 0 && mi.height > 0) {
        return mi;
      }
    }
    return null;
  }

  function compareMediaForCopy(mi, ref, container) {
    if (!mi || !ref || !mi.video_codec || !mi.width || !mi.height) {
      return { status: "unknown", reasons: [] };
    }
    const reasons = [];
    const vcA = String(mi.video_codec || "").toLowerCase();
    const vcB = String(ref.video_codec || "").toLowerCase();
    if (vcA !== vcB) reasons.push(t("diffVideoCodec"));
    if (Number(mi.width) !== Number(ref.width) || Number(mi.height) !== Number(ref.height)) {
      reasons.push(t("diffResolution"));
    }
    const pfA = String(mi.pix_fmt || "").toLowerCase();
    const pfB = String(ref.pix_fmt || "").toLowerCase();
    if (pfA !== pfB) reasons.push(t("diffPixFmt"));
    const fpsA = Number(mi.fps || 0);
    const fpsB = Number(ref.fps || 0);
    if (fpsA > 0 && fpsB > 0 && Math.abs(fpsA - fpsB) > 0.6) {
      reasons.push(t("diffFps"));
    }
    const hasA = Boolean(mi.has_audio);
    const hasB = Boolean(ref.has_audio);
    if (hasA !== hasB) {
      reasons.push(t("diffAudioPresence"));
    } else if (hasA && hasB) {
      if (String(mi.audio_codec || "").toLowerCase() !== String(ref.audio_codec || "").toLowerCase()) {
        reasons.push(t("diffAudioCodec"));
      }
      if (Number(mi.audio_sample_rate || 0) !== Number(ref.audio_sample_rate || 0)) {
        reasons.push(t("diffAudioRate"));
      }
      if (Number(mi.audio_channels || 0) !== Number(ref.audio_channels || 0)) {
        reasons.push(t("diffAudioChannels"));
      }
    }
    if (container === "mp4" && !isMediaMp4CopyOk(mi, null)) {
      reasons.push(t("diffMp4Codec"));
    }
    return { status: reasons.length === 0 ? "match" : "mismatch", reasons };
  }

  function sortVideosList(input) {
    const list = [...input];
    switch (state.sort) {
      case "date_asc":
        list.sort((a, b) => (a.mtime || 0) - (b.mtime || 0));
        break;
      case "size_desc":
        list.sort((a, b) => (b.size || 0) - (a.size || 0));
        break;
      case "duration_desc":
        list.sort((a, b) => (b.duration_sec || 0) - (a.duration_sec || 0));
        break;
      case "name_asc":
        list.sort((a, b) => (a.filename || "").localeCompare(b.filename || "", undefined, { numeric: true, sensitivity: "base" }));
        break;
      case "date_desc":
      default:
        list.sort((a, b) => (b.mtime || 0) - (a.mtime || 0));
        break;
    }
    return list;
  }

  function filteredVideos(compatCtx = null) {
    const base = baseFilteredVideos();
    if (!state.groupFilterKey) return base;
    const ctx = compatCtx || buildCompatContext(base);
    if (!ctx.groupsByKey.has(state.groupFilterKey)) {
      state.groupFilterKey = null;
      return base;
    }
    return base.filter((v) => ctx.videoKeyById.get(v.id) === state.groupFilterKey);
  }

  function sortedFilteredVideos(compatCtx = null) {
    return sortVideosList(filteredVideos(compatCtx));
  }

  function buildGroupedSections(sortedList, compatCtx) {
    const mergedOutputs = [];
    const alreadyMergedSources = [];
    const multiMap = new Map();
    const soloItems = [];
    const unprobedItems = [];

    for (const v of sortedList) {
      if (isMergedOutput(v)) {
        mergedOutputs.push(v);
        continue;
      }
      if (isAlreadyMergedSource(v)) {
        alreadyMergedSources.push(v);
        continue;
      }
      const key = compatCtx.videoKeyById.get(v.id);
      if (!key) {
        unprobedItems.push(v);
        continue;
      }
      const grp = compatCtx.groupsByKey.get(key);
      if (grp?.isMulti) {
        if (!multiMap.has(key)) multiMap.set(key, []);
        multiMap.get(key).push(v);
      } else {
        soloItems.push(v);
      }
    }

    const sections = [];
    if (mergedOutputs.length) {
      sections.push({
        kind: "merged_outputs",
        id: "__merged_outputs__",
        grp: null,
        items: mergedOutputs,
      });
    }
    for (const key of compatCtx.orderedMultiKeys) {
      const items = multiMap.get(key);
      if (!items || !items.length) continue;
      const grp = compatCtx.groupsByKey.get(key);
      sections.push({
        kind: "multi",
        id: key,
        grp,
        items,
      });
    }
    if (soloItems.length) {
      sections.push({
        kind: "solo",
        id: "__solo__",
        grp: null,
        items: soloItems,
      });
    }
    if (unprobedItems.length) {
      sections.push({
        kind: "unprobed",
        id: "__unprobed__",
        grp: null,
        items: unprobedItems,
      });
    }
    if (alreadyMergedSources.length) {
      sections.push({
        kind: "already_merged",
        id: "__already_merged__",
        grp: null,
        items: alreadyMergedSources,
      });
    }
    return sections;
  }

  function displayedVideos() {
    const base = baseFilteredVideos();
    const ctx = buildCompatContext(base);
    const sorted = sortedFilteredVideos(ctx);
    if (!state.groupByCompat || state.groupFilterKey) return sorted;
    const sections = buildGroupedSections(sorted, ctx);
    const out = [];
    for (const sec of sections) {
      if (!state.collapsedGroups.has(sec.id)) {
        out.push(...sec.items);
      }
    }
    return out;
  }

  function updateCounts() {
    const visible = state.videos.filter((v) => isVisibleInCatalog(v));
    const allCount = state.hideCompleted
      ? visible.filter((v) => !isCompletedOrGone(v)).length
      : visible.length;
    const unmergedCount = visible.filter((v) => {
      if (isMergedOutput(v) || isAlreadyMergedSource(v)) return false;
      if (state.hideCompleted && isCompletedOrGone(v)) return false;
      return true;
    }).length;
    const counts = {
      all: allCount,
      unmerged: unmergedCount,
      merged: visible.filter((v) => isMergedOutput(v)).length,
      sources: visible.filter((v) => isAlreadyMergedSource(v)).length,
      working: visible.filter((v) => ["queued", "uploading", "paused"].includes(v.status)).length,
      uploaded: visible.filter((v) => v.status === "uploaded").length,
      error: visible.filter((v) => v.status === "error").length,
    };
    document.querySelectorAll("[data-count]").forEach((el) => {
      const key = el.dataset.count;
      el.textContent = String(counts[key] ?? 0);
    });
    // Hide secondary status tabs (working, error) when empty unless currently selected
    for (const key of ["working", "error"]) {
      const tabEl = document.querySelector(`.tab[data-filter="${key}"]`);
      if (tabEl) {
        tabEl.classList.toggle("hidden", counts[key] === 0 && state.filter !== key);
      }
    }
    const allLabel = document.querySelector('.tab[data-filter="all"] [data-i18n]');
    if (allLabel) {
      allLabel.textContent = t("tabAll");
    }
  }

  function updateSelectionBar() {
    const validIds = new Set(state.videos.filter((v) => isSelectable(v)).map((v) => v.id));
    for (const id of [...state.selected]) {
      if (!validIds.has(id)) state.selected.delete(id);
    }

    const selectedVideos = state.videos.filter((v) => state.selected.has(v.id));
    const count = selectedVideos.length;
    const totalBytes = selectedVideos.reduce((acc, v) => acc + (v.size || 0), 0);
    const uploadableCount = selectedVideos.filter((v) => isUploadable(v)).length;
    const deletableCount = selectedVideos.filter((v) => isDeletable(v)).length;
    const mergeableCount = selectedVideos.filter((v) => v.exists_on_disk && !v.is_recording).length;

    if (count === 0) {
      els.selectionSummary.textContent = "";
      els.selectionSummary.classList.add("hidden");
      els.clearSelectionBtn.classList.add("hidden");
      els.selectionDock.classList.add("hidden");
      els.enqueueSelectedBtn.textContent = t("uploadSelected");
      els.enqueueSelectedBtn.disabled = true;
      els.dockDeleteBtn.textContent = t("deleteSelected");
      els.dockDeleteBtn.disabled = true;
      els.sendToMergeBtn.classList.add("hidden");
    } else {
      const summary = t("selectedCount", count, formatBytes(totalBytes));
      els.selectionSummary.textContent = summary;
      els.selectionSummary.classList.remove("hidden");
      els.clearSelectionBtn.classList.remove("hidden");

      els.dockSummary.textContent = summary;
      els.enqueueSelectedBtn.textContent =
        uploadableCount > 0 ? `${t("uploadSelectedCount", uploadableCount)} ▾` : `${t("uploadSelected")} ▾`;
      els.enqueueSelectedBtn.disabled = uploadableCount === 0;
      els.dockDeleteBtn.textContent =
        deletableCount > 0 ? t("deleteSelectedCount", deletableCount) : t("deleteSelected");
      els.dockDeleteBtn.disabled = deletableCount === 0;
      els.sendToMergeBtn.classList.toggle("hidden", mergeableCount < 2);
      els.selectionDock.classList.toggle("hidden", state.view !== "catalog");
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

  function thumbUrlFor(v) {
    return `/api/videos/${v.id}/thumb?v=${state.thumbNonce}_${Math.round(v.mtime || 0)}`;
  }

  function cardActionsHtml(v, inMerge) {
    if (v.is_recording) {
      return `<span class="deleted-tag">${escapeHtml(t("fileRecording"))}</span>`;
    }

    const mergeBtn =
      state.mergeDrawerOpen && v.exists_on_disk
        ? `<button class="btn ${inMerge ? "btn-amber" : "btn-secondary"} btn-xs" data-toggle-merge-vid="${v.id}" type="button">${escapeHtml(
            inMerge ? t("inMergeShort") : t("addToMergeShort")
          )}</button>`
        : "";

    const deleteBtn = `<button class="btn btn-ghost-danger btn-icon" data-delete-id="${v.id}" type="button" title="${escapeHtml(t("deleteFromPc"))}" aria-label="${escapeHtml(t("deleteBtn"))}">${ICONS.trash}</button>`;

    if (v.status === "uploaded" && v.youtube_id) {
      const watchUrl = `https://youtu.be/${encodeURIComponent(v.youtube_id)}`;
      const studioUrl = `https://studio.youtube.com/video/${encodeURIComponent(v.youtube_id)}/edit`;
      const deletePart =
        v.exists_on_disk && !v.local_deleted
          ? `<button class="btn btn-danger btn-icon" data-delete-id="${v.id}" type="button" title="${escapeHtml(t("deleteFromPc"))}" aria-label="${escapeHtml(t("deleteBtn"))}">${ICONS.trash}</button>`
          : `<span class="deleted-tag">${escapeHtml(t("deletedFromPc"))}</span>`;
      return `
        <div class="card-action-group">
          <a class="btn btn-secondary btn-xs" data-external-link href="${watchUrl}" target="_blank" rel="noopener">${escapeHtml(t("preview"))}</a>
          <a class="btn btn-ghost btn-xs" data-external-link href="${studioUrl}" target="_blank" rel="noopener">${escapeHtml(t("studio"))}</a>
          ${mergeBtn}
        </div>
        <div class="card-action-group">
          ${deletePart}
        </div>
      `;
    }

    if (v.status === "uploading" || v.status === "queued") {
      return `
        <div class="card-action-group">
          <button class="btn btn-secondary btn-xs" data-pause-id="${v.id}" type="button">${escapeHtml(t("pause"))}</button>
        </div>
      `;
    }

    if (!v.exists_on_disk) {
      return `
        <span class="deleted-tag">${escapeHtml(t("fileMissing"))}</span>
        <div class="card-action-group">${deleteBtn}</div>
      `;
    }

    const uploadBtn =
      v.bytes_uploaded > 0
        ? `<button class="btn btn-secondary btn-xs" data-queue-id="${v.id}" type="button">${escapeHtml(t("resume"))}</button>`
        : `<button class="btn btn-secondary btn-xs" data-upload-menu-id="${v.id}" type="button" aria-haspopup="menu">${escapeHtml(t("addToQueue"))} <span class="btn-caret" aria-hidden="true">▾</span></button>`;
    return `
      <div class="card-action-group">
        ${uploadBtn}
        ${mergeBtn}
      </div>
      <div class="card-action-group">
        ${deleteBtn}
      </div>
    `;
  }

  function rowActionsHtml(v, inMerge) {
    const revealBtn = v.exists_on_disk
      ? `<button class="btn btn-ghost btn-icon" data-reveal-id="${v.id}" type="button" title="${escapeHtml(t("revealInFolder"))}">${ICONS.folder}</button>`
      : "";

    if (v.is_recording) {
      return `<span class="deleted-tag">${escapeHtml(t("fileRecording"))}</span>`;
    }

    const mergeBtn =
      state.mergeDrawerOpen && v.exists_on_disk
        ? `<button class="btn ${inMerge ? "btn-amber" : "btn-secondary"} btn-xs" data-toggle-merge-vid="${v.id}" type="button">${escapeHtml(
            inMerge ? t("inMergeShort") : t("addToMergeShort")
          )}</button>`
        : "";
    const deleteBtn = `<button class="btn btn-ghost-danger btn-icon" data-delete-id="${v.id}" type="button" title="${escapeHtml(t("deleteFromPc"))}" aria-label="${escapeHtml(t("deleteBtn"))}">${ICONS.trash}</button>`;

    if (v.status === "uploaded" && v.youtube_id) {
      const watchUrl = `https://youtu.be/${encodeURIComponent(v.youtube_id)}`;
      const deletePart =
        v.exists_on_disk && !v.local_deleted
          ? `<button class="btn btn-danger btn-icon" data-delete-id="${v.id}" type="button" title="${escapeHtml(t("deleteFromPc"))}" aria-label="${escapeHtml(t("deleteBtn"))}">${ICONS.trash}</button>`
          : `<span class="deleted-tag">${escapeHtml(t("deletedFromPc"))}</span>`;
      return `
        ${revealBtn}
        ${mergeBtn}
        <a class="btn btn-secondary btn-xs" data-external-link href="${watchUrl}" target="_blank" rel="noopener">${escapeHtml(t("preview"))}</a>
        ${deletePart}
      `;
    }
    if (v.status === "uploading" || v.status === "queued") {
      return `${revealBtn}<button class="btn btn-secondary btn-xs" data-pause-id="${v.id}" type="button">${escapeHtml(t("pause"))}</button>`;
    }
    if (!v.exists_on_disk) {
      return `<span class="deleted-tag">${escapeHtml(t("fileMissing"))}</span>${deleteBtn}`;
    }
    const uploadBtn =
      v.bytes_uploaded > 0
        ? `<button class="btn btn-secondary btn-xs" data-queue-id="${v.id}" type="button">${escapeHtml(t("resume"))}</button>`
        : `<button class="btn btn-secondary btn-xs" data-upload-menu-id="${v.id}" type="button" aria-haspopup="menu">${escapeHtml(t("addToQueue"))} <span class="btn-caret" aria-hidden="true">▾</span></button>`;
    return `
      ${revealBtn}
      <button class="btn btn-ghost btn-icon" data-edit-id="${v.id}" type="button" title="${escapeHtml(t("editMeta"))}">${ICONS.edit}</button>
      ${mergeBtn}
      ${uploadBtn}
      ${deleteBtn}
    `;
  }

  function renderCompatChipHtml(grp, isFiltered) {
    if (!grp) return "";
    if (grp.isMulti) {
      const tip = isFiltered ? t("groupFilterActiveTooltip") : t("groupFilterTooltip");
      return `<button class="compat-chip tabular" type="button" data-filter-group="${escapeHtml(grp.key)}" title="${escapeHtml(tip)}"><span class="compat-dot"></span><span>${escapeHtml(t("groupShort", grp.index))}</span></button>`;
    }
    return `<span class="compat-chip is-solo" title="${escapeHtml(t("groupSoloHint"))}">${escapeHtml(t("soloBadge"))}</span>`;
  }

  function renderCopyMatchPillHtml(matchInfo, inMerge) {
    if (!matchInfo || inMerge || matchInfo.status === "unknown") return "";
    if (matchInfo.status === "match") {
      return `<span class="copy-match-pill">${escapeHtml(t("copyMatchBadge"))}</span>`;
    }
    const tip = t("copyMismatchTooltip", matchInfo.reasons.join(", "));
    return `<span class="copy-mismatch-pill" title="${escapeHtml(tip)}">${escapeHtml(t("copyMismatchBadge"))}</span>`;
  }

  function renderMergedSourcePillHtml(v) {
    if (!isAlreadyMergedSource(v)) return "";
    const outName = v.merged_into.output_filename || "";
    const outId = v.merged_into.output_video_id;
    const tip = t("mergedSourceTooltip", outName);
    if (outId) {
      return `<button class="merged-source-pill" type="button" data-open-parts="${outId}" title="${escapeHtml(tip)}">${escapeHtml(t("mergedSourceBadge"))}</button>`;
    }
    return `<span class="merged-source-pill" title="${escapeHtml(tip)}">${escapeHtml(t("mergedSourceBadge"))}</span>`;
  }

  function renderGridCardHtml(v, mergeKeys, compatCtx, refMedia) {
    const selectable = isSelectable(v);
    const checked = state.selected.has(v.id);
    const inMerge = mergeKeys.has(v.path);
    const canOpen = Boolean(v.exists_on_disk && !v.local_deleted);
    const hasMergeParts = isMergedOutput(v);
    const alreadyMerged = isAlreadyMergedSource(v);
    const durBadge = formatDurationBadge(v.duration_sec || v.merge_info?.total_duration_sec);
    const mi = v.media_info || null;
    const resBadge = mi?.width && mi?.height ? `${mi.height}p` : "";
    const fpsShort = formatFpsShort(mi?.fps);
    const fpsBadge = fpsShort ? `${fpsShort}fps` : "";

    const grpKey = compatCtx?.videoKeyById.get(v.id) || null;
    const grp = grpKey ? compatCtx.groupsByKey.get(grpKey) : null;
    const matchInfo = refMedia && !inMerge ? compareMediaForCopy(mi, refMedia, state.mergeContainer) : null;

    const cardClasses = ["video-card"];
    if (checked) cardClasses.push("is-selected");
    if (inMerge) cardClasses.push("in-merge");
    if (alreadyMerged) cardClasses.push("is-merged-source");

    const techTip = formatTechTooltip(v);
    const mergedSourcePill = renderMergedSourcePillHtml(v);
    const inMergePill = inMerge ? `<span class="in-merge-pill">${escapeHtml(t("inMergeShort"))}</span>` : "";
    const showTechRow = Boolean(mergedSourcePill || inMergePill);

    const metaBits = [formatDate(v.mtime)];
    if (v.rel_path && v.rel_path !== v.filename) {
      const folderPart = v.rel_path.replace(/[/\\][^/\\]+$/, "");
      if (folderPart && folderPart !== v.rel_path) metaBits.push(folderPart);
    }

    const canEdit = canOpen && v.status !== "uploaded" && v.status !== "uploading" && v.status !== "queued";

    return `
      <article class="${cardClasses.join(" ")}" data-video-id="${v.id}">
        <div class="video-thumb-wrap">
          <button
            class="video-thumb-btn${canOpen ? " has-thumb" : ""}"
            type="button"
            data-open-id="${v.id}"
            title="${escapeHtml(canOpen ? t("openInPlayer") : t("fileMissing"))}"
            ${canOpen ? "" : "disabled"}
          >
            <div class="video-thumb-fallback">
              ${ICONS.film}
              <span>${escapeHtml(canOpen ? (resBadge || "VIDEO") : t("fileMissing"))}</span>
            </div>
            ${
              canOpen
                ? `<img class="video-thumb-img" style="position:relative;z-index:1" loading="lazy" alt="" src="${thumbUrlFor(v)}" onerror="this.classList.add('is-broken');this.closest('.video-thumb-btn')?.classList.add('is-broken')" />`
                : ""
            }
            <div class="video-thumb-play" style="z-index:2">
              <span class="video-thumb-play-circle">${ICONS.play}</span>
            </div>
          </button>

          <div class="thumb-overlay-tl">
            <button
              class="thumb-select-btn${checked ? " is-checked" : ""}"
              type="button"
              data-select-btn="${v.id}"
              aria-pressed="${checked ? "true" : "false"}"
              title="${escapeHtml(t("selectAllTooltip"))}"
              ${selectable ? "" : "disabled"}
            >
              <input
                class="card-checkbox"
                type="checkbox"
                tabindex="-1"
                aria-hidden="true"
                ${checked ? "checked" : ""}
                ${selectable ? "" : "disabled"}
              />
              <span class="thumb-select-label">${escapeHtml(checked ? t("selectedShort") : t("selectShort"))}</span>
            </button>
            <span data-status-slot>${statusBadgeHtml(v)}</span>
          </div>

          <div class="thumb-overlay-tr">
            ${
              canOpen
                ? `<button class="thumb-icon-btn" data-reveal-id="${v.id}" type="button" title="${escapeHtml(t("revealInFolder"))}">${ICONS.folder}</button>`
                : ""
            }
            ${
              canEdit
                ? `<button class="thumb-icon-btn" data-edit-id="${v.id}" type="button" title="${escapeHtml(t("editMeta"))}">${ICONS.edit}</button>`
                : ""
            }
          </div>

          ${
            hasMergeParts
              ? `<div class="thumb-overlay-bl">
                  <button class="merge-pill-btn tabular" data-open-parts="${v.id}" type="button">${escapeHtml(
                    t("mergedBadgeShort", v.merge_info.parts.length)
                  )}</button>
                </div>`
              : ""
          }

          ${
            durBadge || resBadge || fpsBadge
              ? `<div class="thumb-overlay-br tabular">
                  ${resBadge ? `<span class="thumb-pill">${escapeHtml(resBadge)}</span>` : ""}
                  ${fpsBadge ? `<span class="thumb-pill">${escapeHtml(fpsBadge)}</span>` : ""}
                  ${durBadge ? `<span class="thumb-pill">${escapeHtml(durBadge)}</span>` : ""}
                </div>`
              : ""
          }
        </div>

        <div class="video-card-body">
          <div class="video-card-title" title="${escapeHtml(v.path)}">${escapeHtml(v.filename)}</div>
          <div class="video-card-meta tabular" title="${escapeHtml(techTip)}">
            <span class="video-card-size">${escapeHtml(formatBytes(v.size))}</span>
            <span>${escapeHtml(metaBits.filter(Boolean).join(" · "))}</span>
          </div>
          ${
            showTechRow
              ? `<div class="video-tech-row tabular">
                  ${mergedSourcePill}
                  ${inMergePill}
                </div>`
              : ""
          }
          ${v.error ? `<div class="video-error">${escapeHtml(v.error)}</div>` : ""}
        </div>

        <div class="video-card-foot">
          <div class="video-card-actions" data-actions-slot>${cardActionsHtml(v, inMerge)}</div>
        </div>
      </article>
    `;
  }

  function renderTableRowHtml(v, mergeKeys, compatCtx, refMedia) {
    const selectable = isSelectable(v);
    const checked = state.selected.has(v.id);
    const inMerge = mergeKeys.has(v.path);
    const canOpen = Boolean(v.exists_on_disk && !v.local_deleted);
    const hasMergeParts = isMergedOutput(v);
    const alreadyMerged = isAlreadyMergedSource(v);
    const durBadge = formatDurationBadge(v.duration_sec || v.merge_info?.total_duration_sec);
    const mi = v.media_info || null;

    const grpKey = compatCtx?.videoKeyById.get(v.id) || null;
    const grp = grpKey ? compatCtx.groupsByKey.get(grpKey) : null;
    const matchInfo = refMedia && !inMerge ? compareMediaForCopy(mi, refMedia, state.mergeContainer) : null;

    const rowClasses = ["video-row"];
    if (checked) rowClasses.push("is-selected");
    if (alreadyMerged) rowClasses.push("is-merged-source");

    const techSpecs = formatTechSpecs(mi, false);
    const techTip = formatTechTooltip(v);
    const mergedSourcePill = renderMergedSourcePillHtml(v);
    const inMergePill = inMerge ? `<span class="in-merge-pill">${escapeHtml(t("inMergeShort"))}</span>` : "";

    const subParts = [];
    if (techSpecs) subParts.push(techSpecs);
    if (v.duration_sec) subParts.push(formatDuration(v.duration_sec));
    subParts.push(formatDate(v.mtime));
    if (v.rel_path && v.rel_path !== v.filename) subParts.push(v.rel_path);
    if (v.tags) {
      subParts.push(`#${v.tags.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 3).join(" #")}`);
    }

    const mergeBadge = hasMergeParts
      ? `<button class="merge-pill-btn tabular" data-open-parts="${v.id}" type="button">${escapeHtml(
          t("mergedBadgeShort", v.merge_info.parts.length)
        )}</button>`
      : "";

    return `
      <div class="${rowClasses.join(" ")}" data-video-id="${v.id}">
        <div>
          <input
            class="row-checkbox"
            type="checkbox"
            data-select-id="${v.id}"
            ${checked ? "checked" : ""}
            ${selectable ? "" : "disabled"}
          />
        </div>
        <div class="row-thumb-box">
          <button
            class="video-thumb-btn${canOpen ? " has-thumb" : ""}"
            type="button"
            data-open-id="${v.id}"
            title="${escapeHtml(canOpen ? t("openInPlayer") : t("fileMissing"))}"
            ${canOpen ? "" : "disabled"}
          >
            <div class="video-thumb-fallback" style="font-size:10px">${ICONS.play}</div>
            ${
              canOpen
                ? `<img class="video-thumb-img" style="position:relative;z-index:1" loading="lazy" alt="" src="${thumbUrlFor(v)}" onerror="this.classList.add('is-broken');this.closest('.video-thumb-btn')?.classList.add('is-broken')" />`
                : ""
            }
          </button>
          ${durBadge ? `<span class="row-thumb-dur tabular">${escapeHtml(durBadge)}</span>` : ""}
        </div>
        <div class="video-main">
          <div class="video-title-line">
            <div class="video-title" title="${escapeHtml(v.path)}">${escapeHtml(v.filename)}</div>
            ${mergeBadge}
          </div>
          <div class="video-sub tabular">
            ${mergedSourcePill}
            ${inMergePill}
            <span class="video-sub-text" title="${escapeHtml(techTip || subParts.filter(Boolean).join(" · "))}">${escapeHtml(subParts.filter(Boolean).join(" · "))}</span>
          </div>
          ${v.error ? `<div class="video-error">${escapeHtml(v.error)}</div>` : ""}
        </div>
        <div class="video-size tabular">${formatBytes(v.size)}</div>
        <div class="video-status-cell" data-status-slot>${statusBadgeHtml(v)}</div>
        <div class="video-actions" data-actions-slot>${rowActionsHtml(v, inMerge)}</div>
      </div>
    `;
  }

  function renderCompatGroupSpecsHtml(grp, exceedsYtLimit) {
    const mi = grp?.sampleMedia;
    if (!mi) return "";
    const pills = [];
    if (mi.width && mi.height) pills.push(`<span class="spec-pill tabular">${escapeHtml(`${mi.width}×${mi.height}`)}</span>`);
    const fpsStr = formatFpsShort(mi.fps);
    if (fpsStr) pills.push(`<span class="spec-pill tabular">${escapeHtml(`${fpsStr} fps`)}</span>`);
    if (mi.video_codec) {
      const pf = mi.pix_fmt ? ` · ${mi.pix_fmt}` : "";
      pills.push(`<span class="spec-pill">${escapeHtml(`${String(mi.video_codec).toUpperCase()}${pf}`)}</span>`);
    }
    if (mi.has_audio) {
      const abits = [
        mi.audio_codec ? String(mi.audio_codec).toUpperCase() : "Audio",
        formatSampleRateShort(mi.audio_sample_rate),
        mi.audio_channels ? `${mi.audio_channels}ch` : "",
      ].filter(Boolean);
      if (abits.length) pills.push(`<span class="spec-pill tabular">${escapeHtml(abits.join(" "))}</span>`);
    } else {
      pills.push(`<span class="spec-pill">${escapeHtml(t("noAudio"))}</span>`);
    }
    if (!grp.mp4CopyOk) {
      pills.push(`<span class="spec-pill spec-pill-warn">${escapeHtml(t("groupMkvOnly"))}</span>`);
    }
    if (exceedsYtLimit) {
      pills.push(`<span class="spec-pill spec-pill-warn">${escapeHtml(t("groupYtLimitPill"))}</span>`);
    }
    return `<div class="compat-group-specs">${pills.join("")}</div>`;
  }

  function pickUnder12hBatch(items, limitSec = MAX_YT_MERGE_SEC) {
    const chronological = [...items]
      .filter((v) => v.exists_on_disk && !v.is_recording)
      .sort((a, b) => (a.mtime || 0) - (b.mtime || 0));
    const batch = [];
    let acc = 0;
    for (const v of chronological) {
      const d = Number(v.duration_sec || 0);
      if (d > limitSec) {
        if (batch.length >= 2) break;
        continue;
      }
      if (batch.length >= 2 && acc + d > limitSec) break;
      if (batch.length === 1 && acc + d > limitSec) {
        // First pair exceeds 12h; stop to keep chronological order
        break;
      }
      batch.push(v);
      acc += d;
    }
    return batch;
  }

  function autoSelectForMerge() {
    const candidates = state.videos
      .filter(
        (v) =>
          isVisibleInCatalog(v) &&
          v.exists_on_disk &&
          !v.is_recording &&
          !isMergedOutput(v) &&
          !isAlreadyMergedSource(v) &&
          v.status !== "uploaded" &&
          v.status !== "uploading" &&
          v.status !== "queued"
      )
      .sort((a, b) => (a.mtime || 0) - (b.mtime || 0));

    if (candidates.length < 2) {
      toast(t("toastAutoPickEmpty"), true);
      return;
    }

    const compatCtx = buildCompatContext(candidates);
    const seenGroups = new Set();
    let bestBatch = [];
    let bestIsCopy = false;
    let bestMp4Ok = true;

    // 1. Prefer the fullest compatible lossless batch within 12h (Best-Fit Decreasing)
    for (const v of candidates) {
      const gKey = compatCtx.videoKeyById.get(v.id);
      if (!gKey || seenGroups.has(gKey)) continue;
      seenGroups.add(gKey);
      const grp = compatCtx.groupsByKey.get(gKey);
      if (!grp || !grp.isMulti) continue;
      const groupItems = candidates.filter((x) => compatCtx.videoKeyById.get(x.id) === gKey && Number(x.duration_sec || 0) > 0);
      const bins = packBestFitDecreasing(groupItems, MAX_YT_MERGE_SEC).filter((b) => b.items.length >= 2);
      if (!bins.length) continue;
      bins.sort((a, b) => b.totalDur - a.totalDur);
      const candidateBatch = [...bins[0].items].sort((a, b) => (a.mtime || 0) - (b.mtime || 0));
      const candidateDur = candidateBatch.reduce((acc, x) => acc + Number(x.duration_sec || 0), 0);
      if (candidateBatch.length >= 2 && candidateDur <= MAX_YT_MERGE_SEC) {
        const bestDur = bestBatch.reduce((acc, x) => acc + Number(x.duration_sec || 0), 0);
        if (!bestIsCopy || candidateDur > bestDur) {
          bestBatch = candidateBatch;
          bestIsCopy = true;
          bestMp4Ok = grp.mp4CopyOk;
        }
      }
    }

    // 2. Fallback: oldest unmerged clips up to 12h (will trigger GPU re-encode notice)
    if (bestBatch.length < 2) {
      const fallback = pickUnder12hBatch(candidates, MAX_YT_MERGE_SEC);
      const durSum = fallback.reduce((acc, x) => acc + Number(x.duration_sec || 0), 0);
      if (fallback.length >= 2 && durSum <= MAX_YT_MERGE_SEC) {
        bestBatch = fallback;
        bestIsCopy = false;
        bestMp4Ok = true;
      }
    }

    if (bestBatch.length < 2) {
      toast(t("toastAutoPickEmpty"), true);
      return;
    }

    state.mergeTimeline = [];
    state.mergeProbeResult = null;
    els.mergeFilenameInput.value = "";
    if (!bestMp4Ok && state.mergeContainer === "mp4") {
      setMergeContainerUI("mkv", false);
    }

    for (const video of bestBatch) {
      const stem = video.filename.replace(/\.[^.]+$/, "");
      state.mergeTimeline.push({
        key: video.path,
        video_id: video.id ?? null,
        path: video.path,
        filename: video.filename,
        size: video.size || 0,
        mtime: video.mtime || 0,
        chapter_title: stem,
        probed: video.media_info || null,
      });
    }

    const totalDur = bestBatch.reduce((acc, x) => acc + Number(x.duration_sec || 0), 0);
    if (state.filter !== "all" && state.filter !== "unmerged") {
      setCatalogFilter("unmerged", true);
    }
    suggestOutputFilename();
    setMergeDrawerOpen(true);
    scheduleMergeProbe();
    toast(t("toastAutoPickLoaded", bestBatch.length, formatDuration(totalDur), bestIsCopy));
  }

  function pageChunkSize() {
    return state.layout === "table" ? PAGE_SIZE_TABLE : PAGE_SIZE_GRID;
  }

  function getSectionLimit(secId) {
    return Math.max(pageChunkSize(), state.sectionLimits.get(secId) || pageChunkSize());
  }

  function renderLoadMoreSentinelHtml(secId, shown, total) {
    if (shown >= total) return "";
    const remaining = total - shown;
    const nextBatch = Math.min(pageChunkSize(), remaining);
    return `
      <div class="load-more-sentinel" data-load-more-section="${escapeHtml(secId)}">
        <span class="load-more-meta tabular">${escapeHtml(t("loadMoreMeta", shown, total))}</span>
        <button class="btn btn-secondary btn-xs" type="button" data-load-more-btn="${escapeHtml(secId)}">${escapeHtml(t("loadMoreBtn", nextBatch))}</button>
      </div>
    `;
  }

  function ensureScrollObserver() {
    if (state.scrollObserver || typeof IntersectionObserver === "undefined") return state.scrollObserver;
    state.scrollObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const secId = entry.target.dataset.loadMoreSection;
          if (secId) appendMoreInSection(secId);
        }
      },
      { root: null, rootMargin: "700px 0px", threshold: 0 }
    );
    return state.scrollObserver;
  }

  function observeLoadMoreSentinels() {
    const obs = ensureScrollObserver();
    if (!obs) return;
    obs.disconnect();
    els.videoList.querySelectorAll(".load-more-sentinel").forEach((el) => obs.observe(el));
  }

  function appendMoreInSection(secId) {
    const items = state.renderSectionsCache.get(secId);
    if (!items || !items.length) return;
    const currentLimit = getSectionLimit(secId);
    if (currentLimit >= items.length) return;

    const sentinel = els.videoList.querySelector(`.load-more-sentinel[data-load-more-section="${CSS.escape(secId)}"]`);
    if (!sentinel) return;

    const nextLimit = Math.min(items.length, currentLimit + pageChunkSize());
    state.sectionLimits.set(secId, nextLimit);

    const slice = items.slice(currentLimit, nextLimit);
    const mergeKeys = new Set(state.mergeTimeline.map((x) => x.key));
    const refMedia = getMergeReferenceMedia();
    const compatCtx = state.renderCompatCtxCache;
    const chunkHtml =
      state.layout === "table"
        ? slice.map((v) => renderTableRowHtml(v, mergeKeys, compatCtx, refMedia)).join("")
        : slice.map((v) => renderGridCardHtml(v, mergeKeys, compatCtx, refMedia)).join("");

    sentinel.insertAdjacentHTML("beforebegin", chunkHtml);

    if (nextLimit >= items.length) {
      state.scrollObserver?.unobserve(sentinel);
      sentinel.remove();
    } else {
      const remaining = items.length - nextLimit;
      const nextBatch = Math.min(pageChunkSize(), remaining);
      const metaEl = sentinel.querySelector(".load-more-meta");
      if (metaEl) metaEl.textContent = t("loadMoreMeta", nextLimit, items.length);
      const btnEl = sentinel.querySelector("[data-load-more-btn]");
      if (btnEl) btnEl.textContent = t("loadMoreBtn", nextBatch);
    }
  }

  function renderCompatGroupBodyHtml(sec, mergeKeys, compatCtx, refMedia) {
    const limit = getSectionLimit(sec.id);
    const visibleItems = sec.items.slice(0, limit);
    const sentinelHtml = renderLoadMoreSentinelHtml(sec.id, visibleItems.length, sec.items.length);
    return `
      <div class="compat-group-body">
        <div class="${state.layout === "table" ? "video-table" : "video-grid"}">
          ${
            state.layout === "table"
              ? visibleItems.map((v) => renderTableRowHtml(v, mergeKeys, compatCtx, refMedia)).join("")
              : visibleItems.map((v) => renderGridCardHtml(v, mergeKeys, compatCtx, refMedia)).join("")
          }
          ${sentinelHtml}
        </div>
      </div>
    `;
  }

  function renderCompatGroupHtml(sec, mergeKeys, compatCtx, refMedia) {
    const collapsed = state.collapsedGroups.has(sec.id);
    const isMulti = sec.kind === "multi";
    const isMergedOutputs = sec.kind === "merged_outputs";
    const isAlreadyMerged = sec.kind === "already_merged";
    const totalSize = sec.items.reduce((acc, v) => acc + (v.size || 0), 0);
    const totalDur = sec.items.reduce((acc, v) => acc + Number(v.duration_sec || 0), 0);
    const selectableCount = sec.items.filter((v) => isSelectable(v)).length;
    const mergeableItems = sec.items.filter((v) => v.exists_on_disk && !v.is_recording);
    const mergeableCount = mergeableItems.length;
    const deletableCount = sec.items.filter((v) => isDeletable(v)).length;
    const exceedsYtLimit = isMulti && totalDur > 12 * 3600;
    const under12hBatch = exceedsYtLimit ? pickUnder12hBatch(mergeableItems) : [];

    let title = "";
    let subHint = "";
    if (isMulti) {
      title = t("groupName", sec.grp.index);
    } else if (isMergedOutputs) {
      title = t("groupMergedOutputsLabel");
      subHint = `<span class="spec-pill">${escapeHtml(t("groupMergedOutputsHint"))}</span>`;
    } else if (isAlreadyMerged) {
      title = t("groupAlreadyMergedLabel");
      subHint = `<span class="spec-pill">${escapeHtml(t("groupAlreadyMergedHint"))}</span>`;
    } else if (sec.kind === "solo") {
      title = t("groupSoloLabel");
      subHint = `<span class="spec-pill">${escapeHtml(t("groupSoloHint"))}</span>`;
    } else {
      title = t("groupUnprobedLabel");
      subHint = `<span class="spec-pill">${escapeHtml(t("groupUnprobedHint"))}</span>`;
    }

    const statBits = [];
    if (totalDur > 0) statBits.push(formatDuration(totalDur));
    statBits.push(formatBytes(totalSize));

    const groupClasses = ["compat-group"];
    if (isMergedOutputs) groupClasses.push("is-merged-outputs-group");
    else if (!isMulti) groupClasses.push("is-muted-group");
    if (collapsed) groupClasses.push("is-collapsed");

    const bodyHtml = collapsed ? "" : renderCompatGroupBodyHtml(sec, mergeKeys, compatCtx, refMedia);

    return `
      <section class="${groupClasses.join(" ")}" data-group-section="${escapeHtml(sec.id)}"${compatStyleAttr(sec.grp?.palette)}>
        <div class="compat-group-head">
          <div class="compat-group-left">
            <button class="compat-group-toggle" type="button" data-toggle-group-collapse="${escapeHtml(sec.id)}">
              <span class="compat-group-chevron" aria-hidden="true">▾</span>
              ${isMulti || isMergedOutputs ? `<span class="compat-dot"></span>` : ""}
              <span>${escapeHtml(title)}</span>
              <span class="count-pill tabular">${sec.items.length}</span>
            </button>
            ${isMulti ? renderCompatGroupSpecsHtml(sec.grp, exceedsYtLimit) : subHint}
          </div>
          <div class="compat-group-right">
            <span class="compat-group-stats tabular">${escapeHtml(statBits.join(" · "))}</span>
            ${
              selectableCount > 0
                ? `<button class="btn btn-ghost btn-xs" type="button" data-select-group="${escapeHtml(sec.id)}">${escapeHtml(t("groupSelectBtn"))}</button>`
                : ""
            }
            ${
              isAlreadyMerged && deletableCount > 0
                ? `<button class="btn btn-ghost-danger btn-xs" type="button" data-delete-group-sources>${ICONS.trash}<span>${escapeHtml(t("groupDeleteMergedSourcesBtn", deletableCount))}</span></button>`
                : ""
            }
            ${
              isMulti && exceedsYtLimit && under12hBatch.length >= 2 && under12hBatch.length < mergeableCount
                ? `<button class="btn btn-amber btn-xs" type="button" data-merge-group-limit="${escapeHtml(sec.id)}">${escapeHtml(t("groupMergeUnder12hBtn", under12hBatch.length))}</button>`
                : ""
            }
            ${
              isMulti && mergeableCount >= 2
                ? `<button class="btn btn-secondary btn-xs" type="button" data-merge-group="${escapeHtml(sec.id)}">${escapeHtml(t("groupMergeBtn", mergeableCount))}</button>`
                : ""
            }
          </div>
        </div>
        ${bodyHtml}
      </section>
    `;
  }

  function toggleGroupCollapseInPlace(secId) {
    const sectionEl = els.videoList.querySelector(`.compat-group[data-group-section="${CSS.escape(secId)}"]`);
    if (!sectionEl) {
      if (state.collapsedGroups.has(secId)) state.collapsedGroups.delete(secId);
      else state.collapsedGroups.add(secId);
      renderVideoList();
      return;
    }

    if (state.collapsedGroups.has(secId)) {
      state.collapsedGroups.delete(secId);
      sectionEl.classList.remove("is-collapsed");
      const base = baseFilteredVideos();
      const compatCtx = buildCompatContext(base);
      const list = sortedFilteredVideos(compatCtx);
      const sections = buildGroupedSections(list, compatCtx);
      const sec = sections.find((s) => s.id === secId);
      if (sec) {
        state.renderCompatCtxCache = compatCtx;
        state.renderSectionsCache.set(secId, sec.items);
        const mergeKeys = new Set(state.mergeTimeline.map((x) => x.key));
        const refMedia = getMergeReferenceMedia();
        sectionEl.querySelector(".compat-group-body")?.remove();
        sectionEl.insertAdjacentHTML("beforeend", renderCompatGroupBodyHtml(sec, mergeKeys, compatCtx, refMedia));
        observeLoadMoreSentinels();
      }
    } else {
      state.collapsedGroups.add(secId);
      sectionEl.classList.add("is-collapsed");
      sectionEl.querySelector(".compat-group-body")?.remove();
      observeLoadMoreSentinels();
    }
  }

  function renderGroupFilterChip(compatCtx) {
    if (!els.activeGroupFilterChip) return;
    if (!state.groupFilterKey) {
      els.activeGroupFilterChip.classList.add("hidden");
      els.activeGroupFilterChip.innerHTML = "";
      els.activeGroupFilterChip.removeAttribute("style");
      return;
    }
    const grp = compatCtx.groupsByKey.get(state.groupFilterKey);
    if (!grp) {
      state.groupFilterKey = null;
      els.activeGroupFilterChip.classList.add("hidden");
      els.activeGroupFilterChip.innerHTML = "";
      els.activeGroupFilterChip.removeAttribute("style");
      return;
    }
    if (grp.palette) {
      els.activeGroupFilterChip.style.setProperty("--grp-accent", grp.palette.accent);
      els.activeGroupFilterChip.style.setProperty("--grp-bg", grp.palette.bg);
      els.activeGroupFilterChip.style.setProperty("--grp-border", grp.palette.border);
      els.activeGroupFilterChip.style.setProperty("--grp-text", grp.palette.text);
    }
    const label = grp.isMulti ? `${t("groupName", grp.index)} (${grp.count})` : t("groupSoloLabel");
    els.activeGroupFilterChip.innerHTML = `
      <span class="compat-dot"></span>
      <span>${escapeHtml(label)}</span>
      <button class="group-filter-clear" type="button" data-clear-group-filter aria-label="Clear filter">&times;</button>
    `;
    els.activeGroupFilterChip.classList.remove("hidden");
  }

  // --- 12h BATCH PLAN (Option A: zero mental math) ---

  function formatCompactDurForFile(sec) {
    const s = Math.max(0, Math.round(Number(sec || 0)));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    if (h > 0) return `${h}h${String(m).padStart(2, "0")}m`;
    return `${Math.max(1, m)}m`;
  }

  function formatIsoDateShort(mtime) {
    const d = mtime ? new Date(Number(mtime) * 1000) : new Date();
    const y = d.getFullYear();
    const mo = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${mo}-${day}`;
  }

  function getActiveMergeVideoIds() {
    const ids = new Set();
    const m = state.snapshot?.merge;
    if (!m) return ids;
    const addFrom = (entry) => {
      if (!entry || !Array.isArray(entry.source_video_ids)) return;
      for (const id of entry.source_video_ids) {
        if (id !== null && id !== undefined) ids.add(Number(id));
      }
    };
    addFrom(m.active);
    if (Array.isArray(m.queued)) {
      for (const q of m.queued) addFrom(q);
    }
    return ids;
  }

  function getPlanEligibleVideos() {
    const busyIds = getActiveMergeVideoIds();
    return state.videos.filter(
      (v) =>
        !v.hidden &&
        v.exists_on_disk &&
        !v.local_deleted &&
        !v.is_recording &&
        !busyIds.has(Number(v.id)) &&
        !isMergedOutput(v) &&
        !isAlreadyMergedSource(v) &&
        v.status !== "uploaded" &&
        v.status !== "uploading" &&
        v.status !== "queued"
    );
  }

  function packBestFitDecreasing(items, limitSec = MAX_YT_MERGE_SEC) {
    const sorted = [...items].sort((a, b) => Number(b.duration_sec || 0) - Number(a.duration_sec || 0));
    const bins = [];
    for (const v of sorted) {
      const dur = Math.max(0, Number(v.duration_sec || 0));
      if (dur > limitSec) {
        bins.push({ items: [v], totalDur: dur });
        continue;
      }
      let bestIdx = -1;
      let bestSum = -1;
      for (let i = 0; i < bins.length; i++) {
        if (bins[i].totalDur + dur <= limitSec && bins[i].totalDur > bestSum) {
          bestSum = bins[i].totalDur;
          bestIdx = i;
        }
      }
      if (bestIdx !== -1) {
        bins[bestIdx].items.push(v);
        bins[bestIdx].totalDur += dur;
      } else {
        bins.push({ items: [v], totalDur: dur });
      }
    }
    return bins;
  }

  function compute12hPlan() {
    const allEligible = getPlanEligibleVideos();
    const activeEligible = allEligible.filter((v) => !state.planExcludedIds.has(v.id));
    const excludedCount = allEligible.length - activeEligible.length;

    const compatCtx = buildCompatContext(activeEligible);
    const buckets = new Map();
    const noDuration = [];

    for (const v of activeEligible) {
      const dur = Number(v.duration_sec || 0);
      if (dur <= 0) {
        noDuration.push(v);
        continue;
      }
      const key = compatCtx.videoKeyById.get(v.id) || `__unknown_${v.id}`;
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(v);
    }

    const batches = [];
    const singles = [...noDuration];

    for (const [compatKey, groupItems] of buckets.entries()) {
      const grp = compatCtx.groupsByKey.get(compatKey) || null;
      const isKnownCopy = Boolean(grp && !compatKey.startsWith("__unknown_"));
      const mp4Ok = grp ? Boolean(grp.mp4CopyOk) : true;
      const bins = packBestFitDecreasing(groupItems, MAX_YT_MERGE_SEC);
      for (const bin of bins) {
        if (bin.items.length >= 2) {
          const ordered = [...bin.items].sort((a, b) => (a.mtime || 0) - (b.mtime || 0));
          const totalDur = ordered.reduce((acc, x) => acc + Number(x.duration_sec || 0), 0);
          const totalSize = ordered.reduce((acc, x) => acc + Number(x.size || 0), 0);
          const firstDate = formatIsoDateShort(ordered[0].mtime);
          const idList = ordered.map((x) => x.id).join("_");
          batches.push({
            key: `b_${idList}`,
            items: ordered,
            totalDur,
            totalSize,
            canCopy: isKnownCopy,
            container: mp4Ok ? state.mergeContainer : "mkv",
            mp4Ok,
            firstDate,
          });
        } else {
          singles.push(bin.items[0]);
        }
      }
    }

    // Show fullest batches first so the user gets max duration per YouTube upload immediately
    batches.sort((a, b) => b.totalDur - a.totalDur || a.firstDate.localeCompare(b.firstDate));
    batches.forEach((b, idx) => {
      b.index = idx + 1;
      b.outputName = `${b.firstDate}_pack${b.index}_${b.items.length}clips_${formatCompactDurForFile(b.totalDur)}`;
      b.title = `${b.firstDate} · ${formatClipsCount(b.items.length, state.lang)} (${formatDuration(b.totalDur)})`;
    });

    singles.sort((a, b) => (a.mtime || 0) - (b.mtime || 0));

    return {
      batches,
      singles,
      excludedCount,
      totalClips: batches.reduce((acc, b) => acc + b.items.length, 0),
      totalDur: batches.reduce((acc, b) => acc + b.totalDur, 0),
      totalSize: batches.reduce((acc, b) => acc + b.totalSize, 0),
      pendingProbeCount: noDuration.length,
    };
  }

  function updateCatalogModeUI() {
    const isPlan = state.catalogMode === "plan";
    document.querySelectorAll("[data-catalog-mode]").forEach((btn) => {
      const active = btn.dataset.catalogMode === state.catalogMode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    if (els.planViewContainer) els.planViewContainer.classList.toggle("hidden", !isPlan);
    if (els.filesToolbarWrap) els.filesToolbarWrap.classList.toggle("hidden", isPlan);
    if (els.catalogModeHint) {
      els.catalogModeHint.textContent = isPlan ? t("modePlanHint") : t("modeFilesHint");
    }
    if (isPlan && els.selectionDock) {
      els.selectionDock.classList.add("hidden");
    }
  }

  function setCatalogMode(mode, persist = true) {
    const next = mode === "files" ? "files" : "plan";
    state.catalogMode = next;
    if (persist) localStorage.setItem("studio_t58_catalog_mode", next);
    if (next === "plan" && state.mergeDrawerOpen) {
      setMergeDrawerOpen(false);
    }
    updateCatalogModeUI();
    if (next === "plan") {
      renderPlanView(true);
    } else {
      updateSelectionBar();
      renderVideoList();
    }
  }

  function buildBatchStartPayload(batch, autoUpload) {
    const cfg = state.snapshot?.config || {};
    const outDir = (els.mergeOutputDirInput?.value || cfg.merge_output_dir || cfg.watch_folder || "").trim();
    return {
      items: batch.items.map((v) => ({
        video_id: v.id,
        path: v.path,
        chapter_title: v.filename.replace(/\.[^.]+$/, ""),
      })),
      output_dir: outDir,
      output_name: batch.outputName,
      title: batch.title,
      mode: batch.canCopy ? "auto" : (cfg.merge_mode || "auto"),
      container: batch.mp4Ok ? (cfg.merge_container || state.mergeContainer || "mkv") : "mkv",
      quality: cfg.merge_quality || els.mergeQualitySelect?.value || "balanced",
      add_chapters: cfg.merge_chapters !== false,
      auto_hide_sources: true,
      auto_upload: Boolean(autoUpload),
      privacy_status: cfg.privacy_status || null,
      queue_if_busy: true,
    };
  }

  function renderPlanView(force = false) {
    if (!els.planViewContainer) return;
    const plan = compute12hPlan();
    state.planCachedBatches = plan.batches;

    if (els.planBatchCountPill) {
      els.planBatchCountPill.textContent = String(plan.batches.length);
    }
    if (els.filesCountPill) {
      const visibleCount = state.videos.filter((v) => isVisibleInCatalog(v)).length;
      els.filesCountPill.textContent = String(visibleCount);
    }
    if (state.catalogMode !== "plan") return;

    const authOk = Boolean(state.snapshot?.auth?.authenticated);
    const ffmpegOk = Boolean(state.snapshot?.merge?.ffmpeg?.available);
    const isRendering = Boolean(state.snapshot?.merge?.is_rendering);
    const queuedCount = Number(state.snapshot?.merge?.queued_count || 0);
    const quota = state.snapshot?.quota || {};
    const quotaRemaining = Math.max(0, Number(quota.remaining ?? (Number(quota.limit || 6) - Number(quota.used || 0))));
    const probeRunning = Boolean(state.snapshot?.merge?.probe?.running);

    const renderKey = JSON.stringify({
      lang: state.lang,
      authOk,
      ffmpegOk,
      isRendering,
      queuedCount,
      busyMergeIds: [...getActiveMergeVideoIds()].sort((a, b) => a - b),
      quotaRemaining,
      probeRunning,
      autoUpload: state.planAutoUpload,
      excluded: plan.excludedCount,
      pendingProbe: plan.pendingProbeCount,
      batches: plan.batches.map((b) => [b.key, b.totalDur, b.canCopy, b.mp4Ok]),
      singles: plan.singles.map((s) => [s.id, s.duration_sec, s.size]),
    });
    if (!force && state.planLastRenderKey === renderKey) return;
    state.planLastRenderKey = renderKey;

    if (!plan.batches.length && !plan.singles.length) {
      const emptyTitle = state.videos.length ? t("planEmptyTitle") : t("emptyInitialTitle");
      const emptySub = state.videos.length ? t("planEmptySub") : t("emptyInitialSub");
      els.planViewContainer.innerHTML = `
        <div class="empty-state plan-empty">
          <p class="empty-title">${escapeHtml(emptyTitle)}</p>
          <p class="empty-sub">${escapeHtml(emptySub)}</p>
          <div class="plan-empty-actions">
            ${plan.excludedCount > 0 ? `<button class="btn btn-secondary btn-sm" type="button" data-plan-reset-excluded>${escapeHtml(t("planResetExcludedBtn", plan.excludedCount))}</button>` : ""}
            <button class="btn btn-secondary btn-sm" type="button" data-plan-open-files>${escapeHtml(t("planOpenFilesBtn"))}</button>
          </div>
        </div>
      `;
      return;
    }

    const willUpload = authOk && state.planAutoUpload;
    let quotaLine = "";
    let quotaTone = "";
    if (!authOk) {
      quotaLine = t("planQuotaSignedOut");
      quotaTone = "muted";
    } else if (plan.batches.length > 0) {
      if (quotaRemaining <= 0) {
        quotaLine = t("planQuotaNone");
        quotaTone = "warn";
      } else if (quotaRemaining >= plan.batches.length) {
        quotaLine = t("planQuotaOk", quotaRemaining, plan.batches.length);
        quotaTone = "neutral";
      } else {
        quotaLine = t("planQuotaPartial", quotaRemaining, plan.batches.length);
        quotaTone = "warn";
      }
    }

    const startAllLabel = willUpload
      ? t("planStartAllBtn", plan.batches.length)
      : t("planStartAllMergeOnlyBtn", plan.batches.length);

    const summaryHtml = plan.batches.length > 0 ? `
      <div class="plan-summary-bar">
        <div class="plan-summary-info">
          <div class="plan-summary-main tabular">${escapeHtml(t("planSummary", plan.totalClips, formatDuration(plan.totalDur), formatBytes(plan.totalSize), plan.batches.length))}</div>
          <div class="plan-summary-sub">
            ${quotaLine ? `<span class="plan-quota-note ${quotaTone}">${escapeHtml(quotaLine)}</span>` : ""}
            ${plan.pendingProbeCount > 0 ? `<span class="plan-quota-note muted">${escapeHtml(t("planProbingHint"))}</span>` : ""}
            ${isRendering ? `<span class="plan-quota-note muted">${escapeHtml(t("planActiveNotice", queuedCount))}</span>` : ""}
          </div>
        </div>
        <div class="plan-summary-actions">
          ${authOk ? `
            <label class="checkbox-inline compact-toggle">
              <input type="checkbox" class="ui-check" data-plan-auto-upload ${state.planAutoUpload ? "checked" : ""} />
              <span>${escapeHtml(t("planAutoUploadLabel"))}</span>
            </label>
          ` : ""}
          ${plan.excludedCount > 0 ? `<button class="btn btn-ghost btn-sm" type="button" data-plan-reset-excluded>${escapeHtml(t("planResetExcludedBtn", plan.excludedCount))}</button>` : ""}
          <button class="btn btn-primary btn-sm" type="button" data-plan-start-all ${!ffmpegOk ? "disabled" : ""}>${escapeHtml(startAllLabel)}</button>
        </div>
      </div>
    ` : (plan.excludedCount > 0 ? `
      <div class="plan-summary-bar">
        <div class="plan-summary-info">
          <div class="plan-summary-sub">
            <span class="plan-quota-note muted">${escapeHtml(t("planEmptySub"))}</span>
          </div>
        </div>
        <div class="plan-summary-actions">
          <button class="btn btn-secondary btn-sm" type="button" data-plan-reset-excluded>${escapeHtml(t("planResetExcludedBtn", plan.excludedCount))}</button>
        </div>
      </div>
    ` : "");

    const batchesHtml = plan.batches.map((batch) => {
      const fillPct =
        batch.totalDur >= MAX_YT_MERGE_SEC
          ? 100
          : Math.min(99, Math.round((batch.totalDur / MAX_YT_MERGE_SEC) * 100));
      const modePill = batch.canCopy
        ? `<span class="plan-mode-tag">${escapeHtml(t("planBatchFast"))}</span>`
        : `<span class="plan-mode-tag is-warn">${escapeHtml(t("planBatchReencode"))}</span>`;
      const containerTag = !batch.mp4Ok
        ? `<span class="plan-mode-tag">${escapeHtml(t("planBatchMkvOnly"))}</span>`
        : "";
      const startBtnText = willUpload ? t("planBatchStartBtn") : t("planBatchStartMergeBtn");
      const clipsHtml = batch.items.map((v) => `
        <div class="plan-clip-row">
          <button class="plan-clip-thumb" type="button" data-open-id="${v.id}" title="${escapeHtml(t("openInPlayer"))}">
            <img loading="lazy" alt="" src="${thumbUrlFor(v)}" onerror="this.style.visibility='hidden'" />
            <span class="plan-clip-dur tabular">${escapeHtml(formatDurationBadge(v.duration_sec))}</span>
          </button>
          <div class="plan-clip-meta">
            <div class="plan-clip-name" title="${escapeHtml(v.path)}">${escapeHtml(v.filename)}</div>
            <div class="plan-clip-sub tabular">${escapeHtml(formatBytes(v.size))} · ${escapeHtml(formatDate(v.mtime))}</div>
          </div>
          <button class="plan-clip-remove" type="button" data-plan-exclude="${v.id}" title="${escapeHtml(t("planBatchRemoveClip"))}" aria-label="${escapeHtml(t("planBatchRemoveClip"))}">&times;</button>
        </div>
      `).join("");

      return `
        <section class="plan-batch-card" data-plan-batch-idx="${batch.index - 1}">
          <div class="plan-batch-head">
            <div class="plan-batch-title-group">
              <div class="plan-batch-title-row">
                <h3 class="plan-batch-title">${escapeHtml(t("planBatchTitle", batch.index))}</h3>
                <span class="plan-batch-meta tabular">${escapeHtml(t("planBatchMeta", batch.items.length, formatDuration(batch.totalDur), formatBytes(batch.totalSize)))}</span>
                ${modePill}
                ${containerTag}
              </div>
              <div class="plan-fill-row">
                <div class="plan-fill-track">
                  <div class="plan-fill-bar" style="width: ${fillPct}%"></div>
                </div>
                <span class="plan-fill-pct tabular">${fillPct}%</span>
              </div>
            </div>
            <div class="plan-batch-actions">
              <button class="btn btn-secondary btn-sm" type="button" data-plan-edit="${batch.index - 1}">${escapeHtml(t("planBatchEditBtn"))}</button>
              <button class="btn btn-primary btn-sm" type="button" data-plan-start-one="${batch.index - 1}" ${!ffmpegOk ? "disabled" : ""}>${escapeHtml(startBtnText)}</button>
            </div>
          </div>
          <div class="plan-clips-grid">
            ${clipsHtml}
          </div>
        </section>
      `;
    }).join("");

    const singlesHtml = plan.singles.length > 0 ? `
      <section class="plan-singles-section">
        <div class="plan-singles-head">
          <h4>${escapeHtml(t("planSinglesTitle"))} <span class="count-pill tabular">${plan.singles.length}</span></h4>
          <span class="plan-singles-hint">${escapeHtml(t("planSinglesHint"))}</span>
        </div>
        <div class="plan-clips-grid">
          ${plan.singles.map((v) => `
            <div class="plan-clip-row is-single">
              <button class="plan-clip-thumb" type="button" data-open-id="${v.id}" title="${escapeHtml(t("openInPlayer"))}">
                <img loading="lazy" alt="" src="${thumbUrlFor(v)}" onerror="this.style.visibility='hidden'" />
                ${v.duration_sec ? `<span class="plan-clip-dur tabular">${escapeHtml(formatDurationBadge(v.duration_sec))}</span>` : ""}
              </button>
              <div class="plan-clip-meta">
                <div class="plan-clip-name" title="${escapeHtml(v.path)}">${escapeHtml(v.filename)}</div>
                <div class="plan-clip-sub tabular">${escapeHtml(formatBytes(v.size))} · ${escapeHtml(formatDate(v.mtime))}</div>
              </div>
              <button class="btn btn-secondary btn-xs" type="button" data-upload-menu-id="${v.id}">${escapeHtml(t("planUploadSingleBtn"))}</button>
            </div>
          `).join("")}
        </div>
      </section>
    ` : "";

    els.planViewContainer.innerHTML = `${summaryHtml}<div class="plan-batches-list">${batchesHtml}</div>${singlesHtml}`;
  }

  function openPlanBatchInDrawer(batchIdx) {
    const batch = state.planCachedBatches[batchIdx];
    if (!batch) return;
    state.mergeTimeline = batch.items.map((video) => ({
      key: video.path,
      video_id: video.id ?? null,
      path: video.path,
      filename: video.filename,
      size: video.size || 0,
      mtime: video.mtime || 0,
      chapter_title: video.filename.replace(/\.[^.]+$/, ""),
      probed: video.media_info || null,
    }));
    state.mergeProbeResult = null;
    els.mergeFilenameInput.value = batch.outputName;
    if (!batch.mp4Ok && state.mergeContainer === "mp4") {
      setMergeContainerUI("mkv", false);
    }
    if (els.mergeAutoUploadCheckbox) {
      els.mergeAutoUploadCheckbox.checked = state.planAutoUpload;
    }
    setCatalogMode("files", false);
    setMergeDrawerOpen(true);
    scheduleMergeProbe();
  }

  async function startSinglePlanBatch(batchIdx, btn) {
    const batch = state.planCachedBatches[batchIdx];
    if (!batch) return;
    if (btn) btn.disabled = true;
    const authOk = Boolean(state.snapshot?.auth?.authenticated);
    const autoUpload = authOk && state.planAutoUpload;
    try {
      const payload = buildBatchStartPayload(batch, autoUpload);
      const job = await api("/api/merge/start", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      toast(t("toastMergeStarted", job.output_filename));
      applySnapshot(await api("/api/state"));
      renderPlanView(true);
    } catch (err) {
      toast(err.message, true);
      if (btn) btn.disabled = false;
    }
  }

  async function startAllPlanBatches(btn) {
    if (!state.planCachedBatches.length) return;
    if (btn) btn.disabled = true;
    const authOk = Boolean(state.snapshot?.auth?.authenticated);
    const autoUpload = authOk && state.planAutoUpload;
    try {
      const res = await api("/api/merge/batch-start", {
        method: "POST",
        body: JSON.stringify({
          batches: state.planCachedBatches.map((b) => buildBatchStartPayload(b, autoUpload)),
        }),
      });
      const count = Array.isArray(res.started) ? res.started.length : 0;
      if (count > 0) toast(t("toastBatchStarted", count));
      if (Array.isArray(res.errors) && res.errors.length > 0) {
        toast(res.errors.join("; "), true);
      }
      applySnapshot(await api("/api/state"));
      renderPlanView(true);
    } catch (err) {
      toast(err.message, true);
      if (btn) btn.disabled = false;
    }
  }

  function renderVideoList() {
    updateCounts();
    updateSelectionBar();
    renderPlanView(true);

    if (els.groupByCompatBtn) {
      els.groupByCompatBtn.classList.toggle("is-active", state.groupByCompat);
    }

    const base = baseFilteredVideos();
    const compatCtx = buildCompatContext(base);
    const list = sortedFilteredVideos(compatCtx);
    renderGroupFilterChip(compatCtx);

    if (!list.length) {
      els.videoList.className = state.layout === "table" ? "video-table" : "video-grid";
      els.videoList.innerHTML = `
        <div class="empty-state">
          <p class="empty-title">${escapeHtml(state.videos.length ? t("emptyFilterTitle") : t("emptyInitialTitle"))}</p>
          <p class="empty-sub">${escapeHtml(state.videos.length ? t("emptyFilterSub") : t("emptyInitialSub"))}</p>
        </div>
      `;
      return;
    }

    const mergeKeys = new Set(state.mergeTimeline.map((x) => x.key));
    const refMedia = getMergeReferenceMedia();
    state.renderCompatCtxCache = compatCtx;
    state.renderSectionsCache.clear();

    if (state.groupByCompat && !state.groupFilterKey) {
      const sections = buildGroupedSections(list, compatCtx);
      for (const sec of sections) {
        state.renderSectionsCache.set(sec.id, sec.items);
      }
      els.videoList.className = "video-groups-wrap";
      els.videoList.innerHTML = sections
        .map((sec) => renderCompatGroupHtml(sec, mergeKeys, compatCtx, refMedia))
        .join("");
      observeLoadMoreSentinels();
      return;
    }

    state.renderSectionsCache.set("__flat__", list);
    const flatLimit = getSectionLimit("__flat__");
    const visibleList = list.slice(0, flatLimit);
    const sentinelHtml = renderLoadMoreSentinelHtml("__flat__", visibleList.length, list.length);
    els.videoList.className = state.layout === "table" ? "video-table" : "video-grid";
    els.videoList.innerHTML =
      (state.layout === "table"
        ? visibleList.map((v) => renderTableRowHtml(v, mergeKeys, compatCtx, refMedia)).join("")
        : visibleList.map((v) => renderGridCardHtml(v, mergeKeys, compatCtx, refMedia)).join("")) +
      sentinelHtml;
    observeLoadMoreSentinels();
  }

  function selectGroupSection(sectionId) {
    const base = baseFilteredVideos();
    const compatCtx = buildCompatContext(base);
    const list = sortedFilteredVideos(compatCtx);
    const sections = buildGroupedSections(list, compatCtx);
    const sec = sections.find((s) => s.id === sectionId);
    if (!sec) return;
    for (const v of sec.items) {
      if (isSelectable(v)) state.selected.add(v.id);
    }
    syncSelectionDom();
  }

  function mergeCompatGroup(groupKey, maxDurationSec = null) {
    const base = baseFilteredVideos();
    const compatCtx = buildCompatContext(base);
    const grp = compatCtx.groupsByKey.get(groupKey);
    if (!grp) return;
    let targets = base
      .filter((v) => compatCtx.videoKeyById.get(v.id) === groupKey && v.exists_on_disk && !v.is_recording)
      .sort((a, b) => (a.mtime || 0) - (b.mtime || 0));
    if (maxDurationSec && maxDurationSec > 0) {
      targets = pickUnder12hBatch(targets, maxDurationSec);
    }
    if (targets.length < 2) return;

    // When loading a duration-capped batch (<=12h) or incompatible group, start a clean timeline
    if (maxDurationSec && maxDurationSec > 0) {
      state.mergeTimeline = [];
      state.mergeProbeResult = null;
      els.mergeFilenameInput.value = "";
    } else {
      const refMedia = getMergeReferenceMedia();
      if (refMedia && targets[0].media_info) {
        const check = compareMediaForCopy(targets[0].media_info, refMedia, "mkv");
        if (check.status === "mismatch") {
          state.mergeTimeline = [];
          state.mergeProbeResult = null;
          els.mergeFilenameInput.value = "";
        }
      }
    }

    if (!grp.mp4CopyOk && state.mergeContainer === "mp4") {
      setMergeContainerUI("mkv", false);
    }

    let added = 0;
    for (const video of targets) {
      if (state.mergeTimeline.some((it) => it.key === video.path)) continue;
      const stem = video.filename.replace(/\.[^.]+$/, "");
      state.mergeTimeline.push({
        key: video.path,
        video_id: video.id ?? null,
        path: video.path,
        filename: video.filename,
        size: video.size || 0,
        mtime: video.mtime || 0,
        chapter_title: stem,
        probed: video.media_info || null,
      });
      added += 1;
    }

    suggestOutputFilename();
    setMergeDrawerOpen(true);
    scheduleMergeProbe();
    toast(t("toastGroupAddedToMerge", added || targets.length));
  }

  async function refreshVideos() {
    try {
      const data = await api("/api/videos");
      state.videos = data.videos || [];
      renderVideoList();
      if (state.activePartsVideoId) {
        renderPartsModal(state.activePartsVideoId);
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
    state.isScanning = true;
    renderWorkloadBanner();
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
        els.mergeOutputDirInput.title = data.folder;
      }
      state.videos = data.videos || [];
      state.selected.clear();
      state.lastSelectedId = null;
      state.sectionLimits.clear();
      renderVideoList();
      const newCount = state.videos.filter((v) => isVisibleInCatalog(v) && v.status === "new" && v.exists_on_disk).length;
      toast(t("toastScanned", state.videos.length, newCount));
    } catch (err) {
      toast(err.message, true);
    } finally {
      state.isScanning = false;
      renderWorkloadBanner();
      els.scanBtn.disabled = false;
      els.scanBtn.textContent = t("scan");
    }
  }

  async function enqueueIds(ids, target = "youtube") {
    if (!ids.length) return;
    if (target !== "youtube") return;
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

  function closeUploadMenu() {
    if (!els.uploadMenuPopover) return;
    els.uploadMenuPopover.classList.add("hidden");
    els.uploadMenuPopover.innerHTML = "";
    state.uploadMenuIds = [];
    state.uploadMenuAnchor = null;
  }

  function openUploadMenu(anchorEl, ids) {
    if (!els.uploadMenuPopover || !anchorEl || !ids.length) return;
    if (state.uploadMenuAnchor === anchorEl && !els.uploadMenuPopover.classList.contains("hidden")) {
      closeUploadMenu();
      return;
    }
    state.uploadMenuIds = [...ids];
    state.uploadMenuAnchor = anchorEl;
    const isYtAuthed = Boolean(state.snapshot?.auth?.authenticated);
    const itemsHtml = UPLOAD_TARGETS.map((tgt) => {
      const sub = tgt.id === "youtube" && !isYtAuthed ? t("uploadTargetNotConnected") : "";
      return `
        <button class="upload-menu-item" type="button" role="menuitem" data-upload-target="${escapeHtml(tgt.id)}">
          <span class="upload-menu-icon is-${escapeHtml(tgt.id)}">${tgt.icon}</span>
          <span class="upload-menu-label">${escapeHtml(tgt.label)}</span>
          ${sub ? `<span class="upload-menu-sub">${escapeHtml(sub)}</span>` : ""}
        </button>
      `;
    }).join("");

    els.uploadMenuPopover.innerHTML = `
      <div class="upload-menu-title">${escapeHtml(t("uploadMenuTitle"))}</div>
      ${itemsHtml}
    `;
    els.uploadMenuPopover.classList.remove("hidden");

    const rect = anchorEl.getBoundingClientRect();
    const popRect = els.uploadMenuPopover.getBoundingClientRect();
    const margin = 8;
    let left = rect.left;
    if (left + popRect.width > window.innerWidth - margin) {
      left = Math.max(margin, rect.right - popRect.width);
    }
    let top = rect.bottom + 6;
    if (top + popRect.height > window.innerHeight - margin) {
      top = Math.max(margin, rect.top - popRect.height - 6);
    }
    els.uploadMenuPopover.style.left = `${Math.round(left)}px`;
    els.uploadMenuPopover.style.top = `${Math.round(top)}px`;
  }

  // --- EMBEDDED MERGE DRAWER ---

  function setMergeContainerUI(container, reprobe = true) {
    state.mergeContainer = container === "mp4" ? "mp4" : "mkv";
    document.querySelectorAll("[data-container]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.container === state.mergeContainer);
    });
    if (reprobe && state.mergeTimeline.length > 0) {
      syncMergeStateInDom();
      scheduleMergeProbe();
    }
  }

  function updateQualityFieldVisibility() {
    const mode = els.mergeModeSelect.value;
    const autoWillCopy = mode === "auto" && state.mergeProbeResult?.analysis?.can_stream_copy === true;
    els.mergeQualityField.classList.toggle("hidden", mode === "copy" || autoWillCopy);
  }

  function updateMergeToggleBadge() {
    const n = state.mergeTimeline.length;
    els.mergeToggleCount.textContent = String(n);
    els.mergeToggleCount.classList.toggle("hidden", n === 0);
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
    renderMergeDrawer();
    syncMergeStateInDom();
    scheduleMergeProbe();
  }

  function toggleVideoInMergeTimeline(video) {
    const idx = state.mergeTimeline.findIndex((it) => it.key === video.path);
    if (idx !== -1) {
      removeFromMergeTimeline(idx);
    } else {
      addVideoToMergeTimeline(video);
    }
  }

  function removeFromMergeTimeline(index) {
    state.mergeTimeline.splice(index, 1);
    if (!state.mergeTimeline.length) {
      state.mergeProbeResult = null;
    }
    renderMergeDrawer();
    syncMergeStateInDom();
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
      syncMergeStateInDom();
      updateMergeButtonState();
    }
  }

  function renderMergeTimeline() {
    els.mergeTimelineCount.textContent = String(state.mergeTimeline.length);
    updateMergeToggleBadge();

    if (!state.mergeTimeline.length) {
      els.mergeTimelineList.innerHTML = `
        <div class="empty-state compact-empty">
          <p class="empty-title">${escapeHtml(t("mergeDrawerEmptyTitle"))}</p>
          <p class="empty-sub">${escapeHtml(t("mergeDrawerEmptySub"))}</p>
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
        const meta = [formatBytes(item.size)];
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
    updateQualityFieldVisibility();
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

  function renderMergeDrawer() {
    renderMergeTimeline();
    renderMergeAnalysis();
    updateQualityFieldVisibility();
    updateMergeButtonState();
  }

  // --- MERGE PARTS INSPECTOR MODAL ---

  function renderPartsModal(videoId) {
    const v = state.videos.find((item) => item.id === videoId);
    if (!v || !v.merge_info?.parts?.length) {
      closeModal("partsModal");
      return;
    }

    const info = v.merge_info;
    const parts = info.parts;
    const totalDur = Math.max(
      1,
      Number(info.total_duration_sec || v.duration_sec || 0) ||
        parts.reduce((acc, p) => acc + Number(p.duration_sec || 0), 0)
    );
    const forceHours = totalDur >= 3600;
    const modeLabel = String(info.effective_mode || info.mode || "copy").toUpperCase();
    const canDeleteSources = v.status === "uploaded" || Boolean(v.exists_on_disk);

    els.partsModalTitle.textContent = v.filename;
    els.partsModalModeBadge.textContent = `${modeLabel} · ${parts.length} · ${formatDuration(totalDur)}`;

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
        const stateLabel = !p.exists_on_disk ? t("partDeleted") : t("partOnDisk");
        const trashBtn =
          p.exists_on_disk && canDeleteSources
            ? `<button class="btn btn-ghost btn-icon" data-delete-single-part="${v.id}:${p.id}" type="button" title="${escapeHtml(t("deletePartTooltip"))}">${ICONS.trash}</button>`
            : "";

        return `
          <div class="part-row">
            <span class="part-idx tabular">#${idx + 1}</span>
            <span class="part-ts tabular">${escapeHtml(ts)}</span>
            <span class="part-name" title="${escapeHtml(p.source_path)}">${escapeHtml(p.source_filename)}</span>
            <span class="part-meta tabular">${escapeHtml(formatDuration(p.duration_sec))}</span>
            <span class="part-meta tabular">${escapeHtml(formatBytes(p.source_size))}</span>
            <div class="part-row-right">
              <span class="part-state">${escapeHtml(stateLabel)}</span>
              ${trashBtn}
            </div>
          </div>
        `;
      })
      .join("");

    els.partsModalBody.innerHTML = `
      <div class="parts-timeline-bar">${segs}</div>
      <div class="parts-list">${rows}</div>
    `;

    const remainingSources = parts.filter((p) => p.exists_on_disk);
    const totalRemainingBytes = remainingSources.reduce((acc, p) => acc + (p.source_size || 0), 0);

    let rightHtml = "";
    if (remainingSources.length === 0) {
      rightHtml = `<span class="part-state">${escapeHtml(t("allSourcesDeleted"))}</span>`;
    } else if (canDeleteSources) {
      rightHtml = `<button class="btn btn-danger btn-sm" data-delete-sources-id="${v.id}" type="button">${escapeHtml(
        t("deleteSourcesBtn", remainingSources.length, formatBytes(totalRemainingBytes))
      )}</button>`;
    } else {
      rightHtml = `<span class="part-state">${escapeHtml(t("deleteSourcesUnavailableHint"))}</span>`;
    }

    const openMergedBtn = v.exists_on_disk
      ? `<button class="btn btn-secondary btn-sm" data-open-id="${v.id}" type="button">${escapeHtml(t("openMergedVideo"))}</button>`
      : "";

    els.partsModalFoot.innerHTML = `
      <div class="modal-foot-right">
        ${openMergedBtn}
        <button class="btn btn-ghost btn-sm" data-copy-chapters-id="${v.id}" type="button">${escapeHtml(t("copyTimestamps"))}</button>
      </div>
      <div class="modal-foot-right">
        ${rightHtml}
      </div>
    `;
  }

  function openPartsModal(videoId) {
    state.activePartsVideoId = videoId;
    renderPartsModal(videoId);
    els.partsModal.classList.remove("hidden");
  }

  // --- MODALS & DRAWERS ---

  function setSettingsTab(tab) {
    const allowed = ["youtube", "merge", "covers", "catalog"];
    state.activeSettingsTab = allowed.includes(tab) ? tab : "youtube";
    document.querySelectorAll("[data-settings-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.settingsTab === state.activeSettingsTab);
    });
    document.querySelectorAll("[data-settings-pane]").forEach((pane) => {
      pane.classList.toggle("hidden", pane.dataset.settingsPane !== state.activeSettingsTab);
    });
  }

  function openSettingsModal(initialTab = "youtube") {
    const cfg = state.snapshot?.config || {};
    els.privacySelect.value = cfg.privacy_status || "private";
    els.chunkSelect.value = String(cfg.chunk_size_mb || 32);
    els.defaultDescInput.value = cfg.default_description || "";
    els.defaultTagsInput.value = cfg.default_tags || "";

    els.ffmpegPathInput.value = cfg.ffmpeg_path || "";
    els.settingsMergeDirInput.value = cfg.merge_output_dir || "";
    els.settingsMergeContainerSelect.value = cfg.merge_container || "mkv";
    els.settingsMergeQualitySelect.value = cfg.merge_quality || "balanced";
    els.settingsMergeModeSelect.value = cfg.merge_mode || "auto";
    els.settingsMergeChaptersCheck.checked = cfg.merge_chapters !== false;

    if (els.kinopoiskKeyInput) els.kinopoiskKeyInput.value = cfg.kinopoisk_api_key || "";
    if (els.coversDirInput) els.coversDirInput.value = cfg.covers_output_dir || "";

    els.settingsRecursiveCheck.checked = cfg.recursive_scan !== false;
    els.settingsHideCompletedCheck.checked = cfg.hide_completed !== false;

    renderFfmpegStatus(state.snapshot?.merge?.ffmpeg || {});
    setSettingsTab(typeof initialTab === "string" ? initialTab : "youtube");
    els.settingsModal.classList.remove("hidden");
  }

  function openLogDrawer() {
    state.logDrawerOpen = true;
    const latestErr = (state.snapshot?.events || []).find((ev) => ev.level === "error");
    if (latestErr) state.lastSeenErrorTs = latestErr.ts;
    els.logErrorDot.classList.add("hidden");
    els.logDrawer.classList.remove("hidden");
  }

  function openDeleteModal(videoIds) {
    const rawIds = Array.isArray(videoIds) ? videoIds : [videoIds];
    const idSet = new Set(rawIds.map((id) => Number(id)));
    const targets = state.videos.filter((item) => idSet.has(item.id) && isDeletable(item));
    if (!targets.length) return;

    state.pendingDeleteIds = targets.map((v) => v.id);

    if (targets.length === 1) {
      const v = targets[0];
      const isUploaded = v.status === "uploaded";
      const onDisk = Boolean(v.exists_on_disk && !v.local_deleted);

      els.deleteSingleBox.classList.remove("hidden");
      els.deleteBatchBox.classList.add("hidden");
      els.deleteBatchSummary.classList.add("hidden");

      els.deleteFilename.textContent = v.filename;
      els.deletePath.textContent = v.path;
      els.deleteSize.textContent = onDisk ? t("deleteFreeSize", formatBytes(v.size)) : "";
      els.deleteSize.classList.toggle("hidden", !onDisk);

      if (!onDisk) {
        els.deleteTitle.textContent = t("deleteModalMissingTitle");
        els.deleteLead.textContent = t("deleteModalMissingLead");
        els.deleteWarnBox.classList.add("hidden");
        els.deletePreviewRow.classList.add("hidden");
        els.confirmDeleteBtn.textContent = t("deleteEntryConfirm");
      } else if (isUploaded) {
        els.deleteTitle.textContent = t("deleteModalTitle");
        els.deleteLead.textContent = t("deleteModalUploadedLead");
        els.deleteWarnBox.classList.add("hidden");
        els.deletePreviewRow.classList.remove("hidden");
        els.deletePreviewLink.classList.toggle("hidden", !v.youtube_id);
        els.deleteStudioLink.classList.toggle("hidden", !v.youtube_id);
        els.deleteOpenPlayerBtn.classList.add("hidden");
        els.deletePreviewLink.href = `https://youtu.be/${encodeURIComponent(v.youtube_id || "")}`;
        els.deleteStudioLink.href = `https://studio.youtube.com/video/${encodeURIComponent(v.youtube_id || "")}/edit`;
        els.confirmDeleteBtn.textContent = t("moveToTrash");
      } else {
        els.deleteTitle.textContent = t("deleteModalTitle");
        els.deleteLead.textContent = t("deleteModalUnuploadedLead");
        els.deleteWarnBox.textContent = t("deleteModalUnuploadedWarn");
        els.deleteWarnBox.classList.remove("hidden");
        els.deletePreviewRow.classList.remove("hidden");
        els.deletePreviewLink.classList.add("hidden");
        els.deleteStudioLink.classList.add("hidden");
        els.deleteOpenPlayerBtn.classList.remove("hidden");
        els.confirmDeleteBtn.textContent = t("moveToTrash");
      }
    } else {
      const onDiskItems = targets.filter((v) => v.exists_on_disk && !v.local_deleted);
      const unuploadedCount = targets.filter((v) => v.status !== "uploaded").length;
      const totalBytes = onDiskItems.reduce((acc, v) => acc + (v.size || 0), 0);
      const anyOnDisk = onDiskItems.length > 0;

      els.deleteSingleBox.classList.add("hidden");
      els.deleteBatchBox.classList.remove("hidden");
      els.deleteBatchSummary.classList.remove("hidden");
      els.deletePreviewRow.classList.add("hidden");

      els.deleteTitle.textContent = anyOnDisk
        ? t("deleteModalBatchTitle", targets.length)
        : t("deleteModalBatchMissingTitle", targets.length);

      if (!anyOnDisk) {
        els.deleteLead.textContent = t("deleteModalBatchMissingLead");
      } else if (unuploadedCount === 0) {
        els.deleteLead.textContent = t("deleteModalBatchUploadedLead");
      } else {
        els.deleteLead.textContent = t("deleteModalBatchLead");
      }

      if (anyOnDisk && unuploadedCount > 0) {
        els.deleteWarnBox.textContent =
          unuploadedCount === targets.length
            ? t("deleteModalBatchWarnAll")
            : t("deleteModalBatchWarnSome", unuploadedCount, targets.length);
        els.deleteWarnBox.classList.remove("hidden");
      } else {
        els.deleteWarnBox.classList.add("hidden");
      }

      els.deleteBatchBox.innerHTML = `<div class="delete-batch-list">${targets
        .map((v) => {
          const onDisk = Boolean(v.exists_on_disk && !v.local_deleted);
          const sizeStr = onDisk ? formatBytes(v.size) : t("fileMissing");
          const tag = v.status === "uploaded" ? t("statusUploaded") : "";
          return `
            <div class="delete-batch-item">
              <span class="delete-batch-name" title="${escapeHtml(v.path)}">${escapeHtml(v.filename)}</span>
              <span class="delete-batch-meta tabular">
                ${tag ? `<span>${escapeHtml(tag)}</span>` : ""}
                <span>${escapeHtml(sizeStr)}</span>
              </span>
            </div>
          `;
        })
        .join("")}</div>`;

      els.deleteBatchSummary.textContent = anyOnDisk
        ? t("deleteBatchSummary", targets.length, formatBytes(totalBytes))
        : t("deleteBatchSummaryNoSize", targets.length);

      els.confirmDeleteBtn.textContent = anyOnDisk
        ? t("moveToTrashCount", targets.length)
        : t("deleteEntryConfirmCount", targets.length);
    }

    els.deleteModal.classList.remove("hidden");
  }

  function openDeleteSourcesModal(videoId, partIds = null) {
    const v = state.videos.find((item) => item.id === videoId);
    if (!v || !v.merge_info?.parts) return;
    const allowedSet = Array.isArray(partIds) && partIds.length ? new Set(partIds) : null;
    const remaining = v.merge_info.parts.filter(
      (p) => p.exists_on_disk && (!allowedSet || allowedSet.has(p.id))
    );
    if (!remaining.length) return;

    state.pendingDeleteSourcesId = videoId;
    state.pendingDeleteSourcesPartIds = allowedSet ? [...allowedSet] : null;

    const totalFree = remaining.reduce((acc, p) => acc + (p.source_size || 0), 0);
    if (v.status !== "uploaded") {
      els.deleteSourcesWarn.textContent = t("deleteSourcesNotUploadedWarn");
      els.deleteSourcesWarn.classList.remove("hidden");
    } else {
      els.deleteSourcesWarn.classList.add("hidden");
    }

    els.deleteSourcesList.innerHTML = `
      <div class="delete-filename">${escapeHtml(v.filename)}</div>
      <div class="delete-path">${remaining.map((p) => escapeHtml(p.source_filename)).join("<br/>")}</div>
      <div class="delete-size tabular">${escapeHtml(t("deleteFreeSize", formatBytes(totalFree)))}</div>
    `;
    els.deleteSourcesOpenMergedBtn.classList.toggle("hidden", !v.exists_on_disk);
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
    if (id === "deleteModal") state.pendingDeleteIds = [];
    if (id === "deleteSourcesModal") {
      state.pendingDeleteSourcesId = null;
      state.pendingDeleteSourcesPartIds = null;
    }
    if (id === "partsModal") state.activePartsVideoId = null;
    if (id === "metaModal") state.editingMetaId = null;
    if (id === "logDrawer") state.logDrawerOpen = false;
  }

  async function openVideoInPlayer(videoId) {
    try {
      await api(`/api/videos/${videoId}/open`, { method: "POST" });
    } catch (err) {
      toast(err.message, true);
    }
  }

  async function revealVideoInFolder(videoId) {
    try {
      await api(`/api/videos/${videoId}/reveal`, { method: "POST" });
    } catch (err) {
      toast(err.message, true);
    }
  }

  // --- EVENT BINDINGS ---

  document.querySelectorAll(".view-tab").forEach((btn) => {
    btn.addEventListener("click", () => setView(btn.dataset.view));
  });

  document.querySelectorAll("[data-layout]").forEach((btn) => {
    btn.addEventListener("click", () => setLayout(btn.dataset.layout));
  });

  els.sortSelect.addEventListener("change", () => setSort(els.sortSelect.value));

  els.toggleMergeDrawerBtn.addEventListener("click", () => {
    const nextOpen = !state.mergeDrawerOpen;
    if (nextOpen && state.catalogMode === "plan") {
      setCatalogMode("files", false);
    }
    setMergeDrawerOpen(nextOpen);
  });

  els.closeMergeDrawerBtn.addEventListener("click", () => {
    setMergeDrawerOpen(false);
  });

  els.headerMergePill.addEventListener("click", () => {
    setView("catalog");
    els.activeMergeSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  els.logDrawerBtn.addEventListener("click", openLogDrawer);

  document.querySelectorAll("[data-pick-lang]").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.pickLang, true));
  });

  document.querySelectorAll(".seg-lang").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang, true));
  });

  document.querySelectorAll("[data-settings-tab]").forEach((btn) => {
    btn.addEventListener("click", () => setSettingsTab(btn.dataset.settingsTab));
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

  if (els.groupByCompatBtn) {
    els.groupByCompatBtn.addEventListener("click", () => {
      state.groupByCompat = !state.groupByCompat;
      localStorage.setItem("studio_t58_group_compat", state.groupByCompat ? "1" : "0");
      if (state.groupByCompat) {
        state.groupFilterKey = null;
      }
      renderVideoList();
    });
  }

  if (els.autoSelectMergeBtn) {
    els.autoSelectMergeBtn.addEventListener("click", autoSelectForMerge);
  }

  if (els.lastMergeBanner) {
    els.lastMergeBanner.addEventListener("mouseenter", () => {
      state.mergeBannerHovered = true;
      if (state.mergeBannerTimer) {
        const elapsed = Date.now() - state.mergeBannerStartedAt;
        state.mergeBannerRemainingMs = Math.max(1200, state.mergeBannerRemainingMs - elapsed);
        clearMergeBannerTimer();
      }
      els.lastMergeBanner.classList.add("is-paused");
    });
    els.lastMergeBanner.addEventListener("mouseleave", () => {
      state.mergeBannerHovered = false;
      els.lastMergeBanner.classList.remove("is-paused");
      if (state.mergeBannerTimerJobId !== null && state.mergeBannerTimerJobId !== state.dismissedMergeJobId) {
        scheduleMergeBannerHide(state.mergeBannerTimerJobId, Math.max(1200, state.mergeBannerRemainingMs));
      }
    });
  }

  els.settingsBtn.addEventListener("click", () => openSettingsModal("youtube"));

  els.settingsPickMergeDirBtn.addEventListener("click", async () => {
    try {
      const res = await api("/api/pick-folder", {
        method: "POST",
        body: JSON.stringify({ initial_dir: els.settingsMergeDirInput.value.trim() || null }),
      });
      if (res.folder) els.settingsMergeDirInput.value = res.folder;
    } catch (err) {
      toast(err.message, true);
    }
  });

  els.settingsPickCoversDirBtn.addEventListener("click", async () => {
    try {
      const res = await api("/api/pick-folder", {
        method: "POST",
        body: JSON.stringify({ initial_dir: els.coversDirInput.value.trim() || null }),
      });
      if (res.folder) els.coversDirInput.value = res.folder;
    } catch (err) {
      toast(err.message, true);
    }
  });

  async function recheckFfmpeg() {
    try {
      const res = await api("/api/merge/status?refresh=true");
      renderFfmpegStatus(res.ffmpeg);
      if (state.snapshot) state.snapshot.merge = res;
      updateMergeButtonState();
    } catch (err) {
      toast(err.message, true);
    }
  }

  els.refreshFfmpegBtn.addEventListener("click", recheckFfmpeg);
  els.settingsRefreshFfmpegBtn.addEventListener("click", recheckFfmpeg);

  els.pruneMissingBtn.addEventListener("click", async () => {
    els.pruneMissingBtn.disabled = true;
    try {
      const res = await api("/api/videos/prune-missing", { method: "POST" });
      toast(t("toastPruned", res.pruned || 0));
      await refreshVideos();
    } catch (err) {
      toast(err.message, true);
    } finally {
      els.pruneMissingBtn.disabled = false;
    }
  });

  els.clearThumbsBtn.addEventListener("click", async () => {
    els.clearThumbsBtn.disabled = true;
    try {
      const res = await api("/api/cache/clear-thumbs", { method: "POST" });
      state.thumbNonce += 1;
      toast(t("toastThumbsCleared", res.cleared || 0));
      renderVideoList();
    } catch (err) {
      toast(err.message, true);
    } finally {
      els.clearThumbsBtn.disabled = false;
    }
  });

  els.saveSettingsBtn.addEventListener("click", async () => {
    try {
      const payload = {
        privacy_status: els.privacySelect.value,
        chunk_size_mb: Number(els.chunkSelect.value),
        default_description: els.defaultDescInput.value,
        default_tags: els.defaultTagsInput.value,
        ffmpeg_path: els.ffmpegPathInput.value.trim(),
        merge_output_dir: els.settingsMergeDirInput.value.trim(),
        merge_container: els.settingsMergeContainerSelect.value,
        merge_quality: els.settingsMergeQualitySelect.value,
        merge_mode: els.settingsMergeModeSelect.value,
        merge_chapters: els.settingsMergeChaptersCheck.checked,
        kinopoisk_api_key: els.kinopoiskKeyInput ? els.kinopoiskKeyInput.value.trim() : undefined,
        covers_output_dir: els.coversDirInput ? els.coversDirInput.value.trim() : undefined,
        recursive_scan: els.settingsRecursiveCheck.checked,
        hide_completed: els.settingsHideCompletedCheck.checked,
      };
      await api("/api/config", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      // Sync drawer & catalog quick controls with newly saved defaults
      state.hideCompleted = payload.hide_completed;
      els.hideCompletedCheckbox.checked = payload.hide_completed;
      els.recursiveCheckbox.checked = payload.recursive_scan;
      if (!state.mergeOutputDirTouched && payload.merge_output_dir) {
        els.mergeOutputDirInput.value = payload.merge_output_dir;
        els.mergeOutputDirInput.title = payload.merge_output_dir;
      }
      if (!state.mergeTimeline.length) {
        setMergeContainerUI(payload.merge_container, false);
        els.mergeModeSelect.value = payload.merge_mode;
        els.mergeQualitySelect.value = payload.merge_quality;
        els.mergeChaptersCheckbox.checked = payload.merge_chapters;
        updateQualityFieldVisibility();
      }

      closeModal("settingsModal");
      toast(t("toastSaved"));
      applySnapshot(await api("/api/state"));
      renderVideoList();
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

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (els.uploadMenuPopover && !els.uploadMenuPopover.classList.contains("hidden")) {
      closeUploadMenu();
      return;
    }
    const modals = ["deleteSourcesModal", "deleteModal", "metaModal", "partsModal", "settingsModal", "logDrawer"];
    for (const id of modals) {
      const node = document.getElementById(id);
      if (node && !node.classList.contains("hidden")) {
        closeModal(id);
        return;
      }
    }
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

  if (els.cancelAllMergesBtn) {
    els.cancelAllMergesBtn.addEventListener("click", async () => {
      try {
        await api("/api/merge/cancel?clear_queue=true", { method: "POST" });
        toast(t("toastMergeCancelled"));
      } catch (err) {
        toast(err.message, true);
      }
    });
  }

  document.querySelectorAll("[data-catalog-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setCatalogMode(btn.dataset.catalogMode, true);
    });
  });

  if (els.planViewContainer) {
    els.planViewContainer.addEventListener("change", (e) => {
      const cb = e.target.closest("[data-plan-auto-upload]");
      if (cb) {
        state.planAutoUpload = Boolean(cb.checked);
        localStorage.setItem("studio_t58_plan_auto_upload", state.planAutoUpload ? "1" : "0");
        if (els.mergeAutoUploadCheckbox) els.mergeAutoUploadCheckbox.checked = state.planAutoUpload;
        renderPlanView(true);
      }
    });

    els.planViewContainer.addEventListener("click", (e) => {
      const openBtn = e.target.closest("[data-open-id]");
      if (openBtn) {
        api(`/api/videos/${Number(openBtn.dataset.openId)}/open`, { method: "POST" }).catch((err) => toast(err.message, true));
        return;
      }
      const uploadMenuBtn = e.target.closest("[data-upload-menu-id]");
      if (uploadMenuBtn) {
        const vid = Number(uploadMenuBtn.dataset.uploadMenuId);
        if (typeof openUploadMenu === "function") openUploadMenu(uploadMenuBtn, [vid]);
        return;
      }
      const exclBtn = e.target.closest("[data-plan-exclude]");
      if (exclBtn) {
        state.planExcludedIds.add(Number(exclBtn.dataset.planExclude));
        renderPlanView(true);
        return;
      }
      if (e.target.closest("[data-plan-reset-excluded]")) {
        state.planExcludedIds.clear();
        renderPlanView(true);
        return;
      }
      if (e.target.closest("[data-plan-open-files]")) {
        setCatalogMode("files", true);
        return;
      }
      const editBtn = e.target.closest("[data-plan-edit]");
      if (editBtn) {
        openPlanBatchInDrawer(Number(editBtn.dataset.planEdit));
        return;
      }
      const oneBtn = e.target.closest("[data-plan-start-one]");
      if (oneBtn) {
        startSinglePlanBatch(Number(oneBtn.dataset.planStartOne), oneBtn);
        return;
      }
      const allBtn = e.target.closest("[data-plan-start-all]");
      if (allBtn) {
        startAllPlanBatches(allBtn);
      }
    });
  }

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      setCatalogFilter(tab.dataset.filter, true);
    });
  });

  els.searchInput.addEventListener("input", () => {
    state.search = els.searchInput.value;
    if (state.searchDebounceTimer) clearTimeout(state.searchDebounceTimer);
    state.searchDebounceTimer = setTimeout(() => {
      state.searchDebounceTimer = null;
      state.sectionLimits.clear();
      renderVideoList();
    }, 130);
  });

  els.selectAllVisibleBtn.addEventListener("click", () => {
    for (const v of sortedFilteredVideos()) {
      if (isSelectable(v)) {
        state.selected.add(v.id);
      }
    }
    syncSelectionDom();
  });

  function clearSelection() {
    state.selected.clear();
    state.lastSelectedId = null;
    syncSelectionDom();
  }

  els.clearSelectionBtn.addEventListener("click", clearSelection);
  els.dockClearBtn.addEventListener("click", clearSelection);

  els.enqueueSelectedBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const ids = state.videos
      .filter((v) => state.selected.has(v.id) && isUploadable(v))
      .map((v) => v.id);
    if (!ids.length) return;
    openUploadMenu(els.enqueueSelectedBtn, ids);
  });

  els.dockDeleteBtn.addEventListener("click", () => {
    const ids = state.videos
      .filter((v) => state.selected.has(v.id) && isDeletable(v))
      .map((v) => v.id);
    if (!ids.length) return;
    openDeleteModal(ids);
  });

  els.sendToMergeBtn.addEventListener("click", () => {
    const picked = state.videos
      .filter((v) => state.selected.has(v.id) && v.exists_on_disk && !v.is_recording)
      .sort((a, b) => (a.mtime || 0) - (b.mtime || 0));
    for (const v of picked) addVideoToMergeTimeline(v);
    state.selected.clear();
    state.lastSelectedId = null;
    syncSelectionDom();
    setMergeDrawerOpen(true);
  });

  // Merge Drawer controls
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

  els.mergeSortDateBtn.addEventListener("click", () => {
    state.mergeTimeline.sort((a, b) => (a.mtime || 0) - (b.mtime || 0));
    renderMergeTimeline();
    scheduleMergeProbe();
  });

  els.mergeSortNameBtn.addEventListener("click", () => {
    state.mergeTimeline.sort((a, b) => a.filename.localeCompare(b.filename, undefined, { numeric: true }));
    renderMergeTimeline();
    scheduleMergeProbe();
  });

  els.mergeClearBtn.addEventListener("click", () => {
    state.mergeTimeline = [];
    state.mergeProbeResult = null;
    els.mergeFilenameInput.value = "";
    renderMergeDrawer();
    syncMergeStateInDom();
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
    els.mergeOutputDirInput.title = els.mergeOutputDirInput.value;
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
        els.mergeOutputDirInput.title = res.folder;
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
          auto_hide_sources: true,
          auto_upload: Boolean(els.mergeAutoUploadCheckbox?.checked && state.snapshot?.auth?.authenticated),
          privacy_status: state.snapshot?.config?.privacy_status || null,
        }),
      });
      toast(t("toastMergeStarted", job.output_filename));
      state.mergeTimeline = [];
      state.mergeProbeResult = null;
      els.mergeFilenameInput.value = "";
      renderMergeDrawer();
      syncMergeStateInDom();
    } catch (err) {
      toast(err.message, true);
      updateMergeButtonState();
    }
  });

  // Shift+click range selection & checkbox/button toggle in catalog
  function applySelectionToggle(id, nextChecked, useRange) {
    const visibleList = displayedVideos();
    if (useRange && state.lastSelectedId !== null && state.lastSelectedId !== id) {
      const a = visibleList.findIndex((v) => v.id === state.lastSelectedId);
      const b = visibleList.findIndex((v) => v.id === id);
      if (a !== -1 && b !== -1) {
        const [start, end] = a < b ? [a, b] : [b, a];
        for (let i = start; i <= end; i++) {
          const item = visibleList[i];
          if (isSelectable(item)) {
            if (nextChecked) state.selected.add(item.id);
            else state.selected.delete(item.id);
          }
        }
      } else {
        if (nextChecked) state.selected.add(id);
        else state.selected.delete(id);
      }
    } else {
      if (nextChecked) state.selected.add(id);
      else state.selected.delete(id);
    }
    state.lastSelectedId = id;
    syncSelectionDom();
  }

  els.videoList.addEventListener("mousedown", (e) => {
    state.lastShiftKey = Boolean(e.shiftKey);
    if (e.shiftKey && e.target.closest("[data-select-btn], [data-select-id]")) {
      e.preventDefault();
    }
  });

  els.videoList.addEventListener("click", (e) => {
    if (state.marqueeSuppressClick) {
      state.marqueeSuppressClick = false;
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    const selBtn = e.target.closest("[data-select-btn]");
    if (selBtn && !selBtn.disabled) {
      e.preventDefault();
      const id = Number(selBtn.dataset.selectBtn);
      const nextChecked = !state.selected.has(id);
      applySelectionToggle(id, nextChecked, Boolean(e.shiftKey || state.lastShiftKey));
      state.lastShiftKey = false;
      return;
    }
    const cb = e.target.closest("[data-select-id]");
    if (!cb || cb.disabled) return;
    const id = Number(cb.dataset.selectId);
    const checked = cb.checked;
    applySelectionToggle(id, checked, Boolean(e.shiftKey || state.lastShiftKey));
    state.lastShiftKey = false;
  });

  // Rubber-band marquee drag selection across catalog cards/rows
  (() => {
    let dragging = false;
    let activated = false;
    let startX = 0;
    let startY = 0;
    let currX = 0;
    let currY = 0;
    let additive = false;
    let baseSelected = new Set();
    let lastHitKey = "";
    let autoScrollRaf = null;
    const DRAG_THRESHOLD = 6;

    function updateMarquee() {
      const left = Math.min(startX, currX);
      const top = Math.min(startY, currY);
      const width = Math.abs(currX - startX);
      const height = Math.abs(currY - startY);

      const m = els.selectionMarquee;
      if (m) {
        m.style.left = `${left}px`;
        m.style.top = `${top}px`;
        m.style.width = `${width}px`;
        m.style.height = `${height}px`;
      }

      const right = left + width;
      const bottom = top + height;
      const hitIds = [];
      const nodes = els.videoList.querySelectorAll("[data-video-id]");
      for (const node of nodes) {
        const r = node.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        if (r.right >= left && r.left <= right && r.bottom >= top && r.top <= bottom) {
          const vid = Number(node.dataset.videoId);
          const v = state.videos.find((x) => x.id === vid);
          if (v && isSelectable(v)) hitIds.push(vid);
        }
      }

      const hitKey = hitIds.join(",");
      if (hitKey === lastHitKey) return;
      lastHitKey = hitKey;

      state.selected = additive ? new Set(baseSelected) : new Set();
      for (const vid of hitIds) {
        state.selected.add(vid);
      }
      if (hitIds.length) {
        state.lastSelectedId = hitIds[hitIds.length - 1];
      }
      syncSelectionDom();
    }

    function stopAutoScroll() {
      if (autoScrollRaf !== null) {
        cancelAnimationFrame(autoScrollRaf);
        autoScrollRaf = null;
      }
    }

    function stepAutoScroll() {
      if (!activated) {
        autoScrollRaf = null;
        return;
      }
      const edge = 64;
      let delta = 0;
      if (currY < edge) delta = -Math.ceil((edge - currY) / 4);
      else if (currY > window.innerHeight - edge) delta = Math.ceil((currY - (window.innerHeight - edge)) / 4);
      if (delta !== 0) {
        window.scrollBy(0, delta);
        startY -= delta;
        updateMarquee();
      }
      autoScrollRaf = requestAnimationFrame(stepAutoScroll);
    }

    function onMouseMove(e) {
      if (!dragging) return;
      currX = e.clientX;
      currY = e.clientY;
      if (!activated) {
        if (Math.hypot(currX - startX, currY - startY) < DRAG_THRESHOLD) return;
        activated = true;
        document.body.classList.add("is-marquee-selecting");
        els.selectionMarquee?.classList.remove("hidden");
        closeUploadMenu();
        autoScrollRaf = requestAnimationFrame(stepAutoScroll);
      }
      updateMarquee();
    }

    function onMouseUp() {
      if (!dragging) return;
      dragging = false;
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      stopAutoScroll();
      if (activated) {
        activated = false;
        state.marqueeSuppressClick = true;
        setTimeout(() => { state.marqueeSuppressClick = false; }, 0);
        document.body.classList.remove("is-marquee-selecting");
        els.selectionMarquee?.classList.add("hidden");
      }
    }

    els.videoList.addEventListener("mousedown", (e) => {
      if (e.button !== 0 || state.view !== "catalog") return;
      if (e.target.closest("button, a, input, label, select, textarea, .video-thumb-btn, .compat-group-head, .load-more-sentinel")) {
        return;
      }
      dragging = true;
      activated = false;
      startX = e.clientX;
      startY = e.clientY;
      currX = e.clientX;
      currY = e.clientY;
      additive = Boolean(e.shiftKey || e.ctrlKey || e.metaKey);
      baseSelected = new Set(state.selected);
      lastHitKey = "";
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseup", onMouseUp);
    });
  })();

  // Global delegated click actions
  document.addEventListener("click", async (e) => {
    const uploadTargetBtn = e.target.closest("[data-upload-target]");
    if (uploadTargetBtn) {
      const target = uploadTargetBtn.dataset.uploadTarget;
      const ids = [...state.uploadMenuIds];
      closeUploadMenu();
      await enqueueIds(ids, target);
      return;
    }

    const uploadMenuBtn = e.target.closest("[data-upload-menu-id]");
    if (uploadMenuBtn) {
      e.stopPropagation();
      openUploadMenu(uploadMenuBtn, [Number(uploadMenuBtn.dataset.uploadMenuId)]);
      return;
    }

    if (
      els.uploadMenuPopover &&
      !els.uploadMenuPopover.classList.contains("hidden") &&
      !e.target.closest("#uploadMenuPopover") &&
      !e.target.closest("#enqueueSelectedBtn")
    ) {
      closeUploadMenu();
    }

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

    const loadMoreBtn = e.target.closest("[data-load-more-btn]");
    if (loadMoreBtn) {
      appendMoreInSection(loadMoreBtn.dataset.loadMoreBtn);
      return;
    }

    const filterGroupBtn = e.target.closest("[data-filter-group]");
    if (filterGroupBtn) {
      const key = filterGroupBtn.dataset.filterGroup;
      state.groupFilterKey = state.groupFilterKey === key ? null : key;
      state.lastSelectedId = null;
      state.sectionLimits.clear();
      renderVideoList();
      return;
    }

    const clearGroupBtn = e.target.closest("[data-clear-group-filter]");
    if (clearGroupBtn) {
      state.groupFilterKey = null;
      state.lastSelectedId = null;
      state.sectionLimits.clear();
      renderVideoList();
      return;
    }

    const toggleCollapseBtn = e.target.closest("[data-toggle-group-collapse]");
    if (toggleCollapseBtn) {
      toggleGroupCollapseInPlace(toggleCollapseBtn.dataset.toggleGroupCollapse);
      return;
    }

    const selectGroupBtn = e.target.closest("[data-select-group]");
    if (selectGroupBtn) {
      selectGroupSection(selectGroupBtn.dataset.selectGroup);
      return;
    }

    const mergeGroupLimitBtn = e.target.closest("[data-merge-group-limit]");
    if (mergeGroupLimitBtn) {
      mergeCompatGroup(mergeGroupLimitBtn.dataset.mergeGroupLimit, 11.5 * 3600);
      return;
    }

    const mergeGroupBtn = e.target.closest("[data-merge-group]");
    if (mergeGroupBtn) {
      mergeCompatGroup(mergeGroupBtn.dataset.mergeGroup);
      return;
    }

    const delGroupSourcesBtn = e.target.closest("[data-delete-group-sources]");
    if (delGroupSourcesBtn) {
      const ids = baseFilteredVideos()
        .filter((v) => isAlreadyMergedSource(v) && isDeletable(v))
        .map((v) => v.id);
      if (ids.length) openDeleteModal(ids);
      return;
    }

    const dismissMergeBannerBtn = e.target.closest("[data-dismiss-merge-banner]");
    if (dismissMergeBannerBtn) {
      dismissMergeBanner(Number(dismissMergeBannerBtn.dataset.dismissMergeBanner));
      return;
    }

    const openBtn = e.target.closest("[data-open-id]");
    if (openBtn && !openBtn.disabled) {
      await openVideoInPlayer(Number(openBtn.dataset.openId));
      return;
    }

    const revealBtn = e.target.closest("[data-reveal-id]");
    if (revealBtn) {
      await revealVideoInFolder(Number(revealBtn.dataset.revealId));
      return;
    }

    const toggleMergeVid = e.target.closest("[data-toggle-merge-vid]");
    if (toggleMergeVid) {
      const vid = Number(toggleMergeVid.dataset.toggleMergeVid);
      const v = state.videos.find((x) => x.id === vid);
      if (v) toggleVideoInMergeTimeline(v);
      return;
    }

    const openPartsBtn = e.target.closest("[data-open-parts]");
    if (openPartsBtn) {
      openPartsModal(Number(openPartsBtn.dataset.openParts));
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

    const delSinglePart = e.target.closest("[data-delete-single-part]");
    if (delSinglePart) {
      const [vidStr, pidStr] = String(delSinglePart.dataset.deleteSinglePart).split(":");
      openDeleteSourcesModal(Number(vidStr), [Number(pidStr)]);
      return;
    }

    const delSourcesBtn = e.target.closest("[data-delete-sources-id]");
    if (delSourcesBtn) {
      openDeleteSourcesModal(Number(delSourcesBtn.dataset.deleteSourcesId), null);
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

  els.deleteOpenPlayerBtn.addEventListener("click", () => {
    if (state.pendingDeleteIds.length === 1) {
      openVideoInPlayer(state.pendingDeleteIds[0]);
    }
  });

  els.deleteSourcesOpenMergedBtn.addEventListener("click", () => {
    if (state.pendingDeleteSourcesId) {
      openVideoInPlayer(state.pendingDeleteSourcesId);
    }
  });

  function pruneDeletedFromClientState(deletedIds) {
    const idSet = new Set(deletedIds.map((id) => Number(id)));
    for (const id of idSet) {
      state.selected.delete(id);
    }
    if (state.lastSelectedId !== null && idSet.has(state.lastSelectedId)) {
      state.lastSelectedId = null;
    }
    const prevLen = state.mergeTimeline.length;
    state.mergeTimeline = state.mergeTimeline.filter(
      (item) => item.video_id === null || !idSet.has(Number(item.video_id))
    );
    if (state.mergeTimeline.length !== prevLen) {
      if (!state.mergeTimeline.length) state.mergeProbeResult = null;
      renderMergeDrawer();
      if (state.mergeTimeline.length) scheduleMergeProbe();
    }
  }

  els.confirmDeleteBtn.addEventListener("click", async () => {
    const ids = [...state.pendingDeleteIds];
    if (!ids.length) return;
    els.confirmDeleteBtn.disabled = true;
    try {
      if (ids.length === 1) {
        const res = await api(`/api/videos/${ids[0]}/delete-local`, { method: "POST" });
        closeModal("deleteModal");
        pruneDeletedFromClientState([ids[0]]);
        if (res.existed) {
          toast(t("toastDeleted", res.filename, formatBytes(res.freed_bytes)));
        } else {
          toast(t("toastDeletedEntry", res.filename));
        }
      } else {
        const res = await api("/api/videos/delete-batch", {
          method: "POST",
          body: JSON.stringify({ video_ids: ids }),
        });
        closeModal("deleteModal");
        const deletedIds = res.deleted_ids || [];
        if (deletedIds.length) {
          pruneDeletedFromClientState(deletedIds);
          const sizeStr = res.freed_bytes > 0 ? formatBytes(res.freed_bytes) : "";
          toast(t("toastDeletedBatch", res.deleted_count || deletedIds.length, sizeStr));
        }
        if (res.errors && res.errors.length) {
          toast(`${t("toastDeletedPartialErrors", res.errors.length)}: ${res.errors[0]}`, true);
        }
      }
      await refreshVideos();
    } catch (err) {
      toast(err.message, true);
    } finally {
      els.confirmDeleteBtn.disabled = false;
    }
  });

  els.confirmDeleteSourcesBtn.addEventListener("click", async () => {
    const id = state.pendingDeleteSourcesId;
    const partIds = state.pendingDeleteSourcesPartIds;
    if (!id) return;
    els.confirmDeleteSourcesBtn.disabled = true;
    try {
      const res = await api(`/api/videos/${id}/delete-sources`, {
        method: "POST",
        body: JSON.stringify({ part_ids: partIds }),
      });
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
    document.querySelectorAll("[data-layout]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.layout === state.layout);
    });
    if (els.sortSelect) els.sortSelect.value = state.sort;

    try {
      const snap = await api("/api/state");
      const cfg = snap.config || {};
      setMergeContainerUI(cfg.merge_container || "mkv", false);
      els.mergeModeSelect.value = cfg.merge_mode || "auto";
      els.mergeQualitySelect.value = cfg.merge_quality || "balanced";
      els.mergeChaptersCheckbox.checked = cfg.merge_chapters !== false;
      if (els.mergeAutoUploadCheckbox) {
        els.mergeAutoUploadCheckbox.checked = state.planAutoUpload;
      }
      updateCatalogModeUI();
      if (cfg.merge_output_dir || cfg.watch_folder) {
        const outDir = cfg.merge_output_dir || cfg.watch_folder;
        els.mergeOutputDirInput.value = outDir;
        els.mergeOutputDirInput.title = outDir;
      }
      updateQualityFieldVisibility();

      state.lastProbeRevision = Number(snap.merge?.probe?.revision || 0);
      state.lastHandledMergeJobId = snap.merge?.last_result?.job_id ?? 0;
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
