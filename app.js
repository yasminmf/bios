(function () {
  const els = {
    imageInput: document.getElementById("imageInput"),
    sourceCanvas: document.getElementById("sourceCanvas"),
    asciiCanvas: document.getElementById("asciiCanvas"),
    compareCanvas: document.getElementById("compareCanvas"),
    asciiText: document.getElementById("asciiText"),
    asciiFrame: document.getElementById("asciiFrame"),
    hud: document.getElementById("hud"),
    previewZone: document.querySelector(".preview-zone"),
    webcamVideo: document.getElementById("webcamVideo"),
    fullscreenSourceCanvas: document.getElementById("fullscreenSourceCanvas"),
    fileMeta: document.getElementById("fileMeta"),
    renderStats: document.getElementById("renderStats"),
    imageModeButton: document.getElementById("imageModeButton"),
    videoModeButton: document.getElementById("videoModeButton"),
    density: document.getElementById("density"),
    glyphScale: document.getElementById("glyphScale"),
    fontFamily: document.getElementById("fontFamily"),
    charSpacing: document.getElementById("charSpacing"),
    lineHeight: document.getElementById("lineHeight"),
    contrast: document.getElementById("contrast"),
    brightness: document.getElementById("brightness"),
    gamma: document.getElementById("gamma"),
    sharpness: document.getElementById("sharpness"),
    edgeBoost: document.getElementById("edgeBoost"),
    dither: document.getElementById("dither"),
    applyRetroman: document.getElementById("applyRetroman"),
    ditherAlgorithm: document.getElementById("ditherAlgorithm"),
    retroNoise: document.getElementById("retroNoise"),
    edgeDetect: document.getElementById("edgeDetect"),
    colorMode: document.getElementById("colorMode"),
    invertTone: document.getElementById("invertTone"),
    overlayOriginal: document.getElementById("overlayOriginal"),
    overlayOpacity: document.getElementById("overlayOpacity"),
    overlayBlur: document.getElementById("overlayBlur"),
    foregroundColor: document.getElementById("foregroundColor"),
    backgroundColor: document.getElementById("backgroundColor"),
    shadowColor: document.getElementById("shadowColor"),
    midColor: document.getElementById("midColor"),
    highlightColor: document.getElementById("highlightColor"),
    charset: document.getElementById("charset"),
    charsetPresetSelect: document.getElementById("charsetPresetSelect"),
    charMap: document.getElementById("charMap"),
    stylePresets: document.getElementById("stylePresets"),
    exportScale: document.getElementById("exportScale"),
    dpi: document.getElementById("dpi"),
    jpegQuality: document.getElementById("jpegQuality"),
    transparentPng: document.getElementById("transparentPng"),
    showTextPreview: document.getElementById("showTextPreview"),
    matrixMode: document.getElementById("matrixMode"),
    binaryRain: document.getElementById("binaryRain"),
    glitchJitter: document.getElementById("glitchJitter"),
    glitchScan: document.getElementById("glitchScan"),
    crtOverlay: document.getElementById("crtOverlay"),
    posterMode: document.getElementById("posterMode"),
    glitchTimeline: document.getElementById("glitchTimeline"),
    compareAmount: document.getElementById("compareAmount"),
    cameraSelect: document.getElementById("cameraSelect"),
    cameraFacing: document.getElementById("cameraFacing"),
    refreshCameras: document.getElementById("refreshCameras"),
    cameraStatus: document.getElementById("cameraStatus"),
    videoDuration: document.getElementById("videoDuration"),
    videoDetail: document.getElementById("videoDetail"),
    binaryCharset: document.getElementById("binaryCharset"),
    classicCharset: document.getElementById("classicCharset"),
    renderButton: document.getElementById("renderButton"),
    startWebcam: document.getElementById("startWebcam"),
    stopWebcam: document.getElementById("stopWebcam"),
    capturePhoto: document.getElementById("capturePhoto"),
    recordVideo: document.getElementById("recordVideo"),
    fullscreenButton: document.getElementById("fullscreenButton"),
    downloadPng: document.getElementById("downloadPng"),
    downloadJpeg: document.getElementById("downloadJpeg"),
    copyText: document.getElementById("copyText"),
    gallery: document.getElementById("gallery"),
    log: document.getElementById("log")
  };

  const sourceCtx = els.sourceCanvas.getContext("2d", { willReadFrequently: true });
  const compareCtx = els.compareCanvas.getContext("2d");
  const fullscreenSourceCtx = els.fullscreenSourceCanvas.getContext("2d", { willReadFrequently: true });
  const previewCtx = els.asciiCanvas.getContext("2d");
  const hiddenCanvas = document.createElement("canvas");
  const hiddenCtx = hiddenCanvas.getContext("2d", { willReadFrequently: true });
  const rainCanvas = document.createElement("canvas");
  const rainCtx = rainCanvas.getContext("2d");

  const chars = [
    " ", ".", ":", "-", "=", "+", "*", "#", "%", "@",
    "░", "▒", "▓", "█", "▄", "▀", "■", "□", "◆", "◇",
    "●", "○", "◉", "◌", "◦", "▪", "▫", "▲", "▼", "◄",
    "►", "╬", "╫", "╪", "╋", "┼", "═", "║", "╔", "╗",
    "╚", "╝", "/", "\\", "|", "_", "^", "~", "$", "&"
  ];

  const palettes = {
    terminal: ["#051205", "#17723d", "#39ff73", "#c9ffd8"],
    amber: ["#120900", "#805100", "#ffbf48", "#fff1b8"]
  };

  const classicCharset = "@%#*+=-:. ";
  const binaryCharset = "11010010 ";
  const charsetPresets = {
    classic: classicCharset,
    blocks: "█▓▒░ ",
    simple: "@#*:. ",
    binary: binaryCharset,
    minimal: "#x:. ",
    retro: "█▀▄■· ",
    symbols: "◆◇●○■□*+ ",
    braille: "⣿⣷⣶⣤⣀⠉ ",
    hex: "FEDCBA9876543210 ",
    code: "{}[]<>/\\|+=-_. ",
    dense: "MWN$@#8%&*+=-:. ",
    dots: "●◉○◌◦·. "
  };
  const stylePresets = {
    terminal: { charset: classicCharset, colorMode: "mono", fg: "#39ff73", bg: "#061606", shadow: "#061606", mid: "#39ff73", high: "#d8ffe2", contrast: 24, brightness: 0, gamma: 95, sharpness: 45, edge: 55, dither: 28, rain: false, jitter: false, scan: false },
    matrix: { charset: "11010010 ", colorMode: "gradient", fg: "#39ff73", bg: "#010701", shadow: "#051205", mid: "#1cff5b", high: "#e6fff0", contrast: 38, brightness: -4, gamma: 88, sharpness: 52, edge: 70, dither: 34, rain: true, jitter: false, scan: true },
    amber: { charset: classicCharset, colorMode: "gradient", fg: "#ffbf48", bg: "#120900", shadow: "#281400", mid: "#ffad33", high: "#fff1b8", contrast: 30, brightness: 2, gamma: 96, sharpness: 42, edge: 52, dither: 22, rain: false, jitter: false, scan: true },
    cyberpunk: { charset: charsetPresets.code, colorMode: "gradient", fg: "#2df8ff", bg: "#090414", shadow: "#260046", mid: "#2df8ff", high: "#ff2f87", contrast: 42, brightness: 0, gamma: 90, sharpness: 62, edge: 82, dither: 26, algo: "bayer", retroNoise: 10, rain: false, jitter: true, scan: true },
    retroman: { charset: charsetPresets.retro, colorMode: "gradient", fg: "#d9f769", bg: "#182008", shadow: "#0e1304", mid: "#7fbf3f", high: "#f5ffd6", contrast: 18, brightness: 4, gamma: 102, sharpness: 24, edge: 40, dither: 72, algo: "atkinson", retroNoise: 58, rain: false, jitter: false, scan: false },
    xerox: { charset: "█▓▒░:. ", colorMode: "invert", fg: "#000000", bg: "#f2f2e8", shadow: "#111111", mid: "#777777", high: "#eeeeee", contrast: 78, brightness: 10, gamma: 115, sharpness: 80, edge: 128, dither: 52, rain: false, jitter: false, scan: false },
    bsod: { charset: charsetPresets.code, colorMode: "gradient", fg: "#ffffff", bg: "#000084", shadow: "#00115a", mid: "#4cc9ff", high: "#ffffff", contrast: 34, brightness: 2, gamma: 96, sharpness: 50, edge: 60, dither: 18, algo: "bayer", retroNoise: 0, rain: false, jitter: false, scan: true },
    binaryGhost: { charset: binaryCharset, colorMode: "gradient", fg: "#d8ffe2", bg: "#020503", shadow: "#001b0a", mid: "#35f56d", high: "#ffffff", contrast: 28, brightness: 8, gamma: 82, sharpness: 70, edge: 94, dither: 46, algo: "blue", retroNoise: 22, rain: true, jitter: true, scan: false }
  };

  let image = null;
  let fileName = "ascii-art";
  let lastCells = [];
  let lastText = "";
  let renderTimer = 0;
  let webcamStream = null;
  let liveMode = false;
  let liveFrame = 0;
  let animationId = 0;
  let lastLiveAt = 0;
  let mediaRecorder = null;
  let recordChunks = [];
  let recordTimer = 0;
  let cameras = [];
  let permissionProbeStream = null;
  let rainColumns = [];
  let glyphCache = new Map();
  let lastTextFrame = 0;

  function boot() {
    buildCharMap();
    bindControls();
    drawEmptyPreview();
    updateOutputs();
  }

  function bindControls() {
    [
      els.density,
      els.glyphScale,
      els.fontFamily,
      els.charSpacing,
      els.lineHeight,
      els.contrast,
      els.brightness,
      els.gamma,
      els.sharpness,
      els.edgeBoost,
      els.dither,
      els.ditherAlgorithm,
      els.retroNoise,
      els.edgeDetect,
      els.colorMode,
      els.invertTone,
      els.overlayOriginal,
      els.overlayOpacity,
      els.overlayBlur,
      els.foregroundColor,
      els.backgroundColor,
      els.shadowColor,
      els.midColor,
      els.highlightColor,
      els.charset,
      els.exportScale,
      els.dpi,
      els.jpegQuality,
      els.transparentPng,
      els.matrixMode,
      els.binaryRain,
      els.glitchJitter,
      els.glitchScan,
      els.crtOverlay,
      els.posterMode,
      els.glitchTimeline,
      els.compareAmount,
      els.videoDuration,
      els.videoDetail
    ].forEach((el) => {
      el.addEventListener("input", () => {
        if (el !== els.videoDuration && el !== els.videoDetail) glyphCache.clear();
        updateOutputs();
        scheduleRender();
      });
    });

    els.charset.addEventListener("input", () => {
      els.charsetPresetSelect.value = "custom";
    });

    els.showTextPreview.addEventListener("change", () => {
      els.asciiFrame.classList.toggle("show-text", els.showTextPreview.checked);
    });

    els.binaryCharset.addEventListener("click", () => {
      els.charset.value = binaryCharset;
      els.charsetPresetSelect.value = "binary";
      updateOutputs();
      scheduleRender();
      writeLog("Conjunto binario 0/1 aplicado.");
    });
    els.classicCharset.addEventListener("click", () => {
      els.charset.value = classicCharset;
      els.charsetPresetSelect.value = "classic";
      updateOutputs();
      scheduleRender();
      writeLog("Conjunto ASCII classico aplicado.");
    });
    els.charsetPresetSelect.addEventListener("change", () => {
      applyCharsetPreset(els.charsetPresetSelect.value);
    });
    document.querySelectorAll(".charset-preset").forEach((button) => {
      button.addEventListener("click", () => {
        const preset = button.dataset.charset;
        els.charset.value = charsetPresets[preset] || classicCharset;
        els.charsetPresetSelect.value = preset;
        updateOutputs();
        scheduleRender();
        writeLog(`Preset de caracteres aplicado: ${button.textContent}.`);
      });
    });
    els.stylePresets.addEventListener("click", (event) => {
      const button = event.target.closest("[data-preset]");
      if (!button) return;
      applyStylePreset(button.dataset.preset);
    });
    els.applyRetroman.addEventListener("click", () => applyStylePreset("retroman"));
    els.renderButton.addEventListener("click", () => renderAscii());
    els.imageModeButton.addEventListener("click", () => setSourceMode("image"));
    els.videoModeButton.addEventListener("click", () => setSourceMode("video"));
    els.startWebcam.addEventListener("click", startWebcam);
    els.stopWebcam.addEventListener("click", stopWebcam);
    els.refreshCameras.addEventListener("click", () => refreshCameras(true));
    els.cameraSelect.addEventListener("change", () => {
      if (liveMode) startWebcam();
    });
    els.cameraFacing.addEventListener("change", () => {
      if (liveMode) startWebcam();
    });
    els.capturePhoto.addEventListener("click", capturePhoto);
    els.recordVideo.addEventListener("click", recordVideo);
    els.fullscreenButton.addEventListener("click", toggleFullscreen);
    els.downloadPng.addEventListener("click", () => exportImage("png"));
    els.downloadJpeg.addEventListener("click", () => exportImage("jpeg"));
    els.copyText.addEventListener("click", copyAscii);
    document.addEventListener("fullscreenchange", () => {
      els.fullscreenButton.textContent = document.fullscreenElement ? "SAIR TELA CHEIA" : "TELA CHEIA";
    });
    document.addEventListener("webkitfullscreenchange", () => {
      const active = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      els.fullscreenButton.textContent = active ? "SAIR TELA CHEIA" : "TELA CHEIA";
    });

    els.imageInput.addEventListener("change", handleImage);
    if (navigator.mediaDevices && navigator.mediaDevices.addEventListener) {
      navigator.mediaDevices.addEventListener("devicechange", () => refreshCameras(false));
    }
    refreshCameras(false);
  }

  function buildCharMap() {
    chars.forEach((char) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = char === " " ? "SP" : char;
      button.title = char === " " ? "Espaço" : `Adicionar ${char}`;
      button.addEventListener("click", () => {
        els.charset.value += char;
        els.charsetPresetSelect.value = "custom";
        updateOutputs();
        scheduleRender();
      });
      els.charMap.appendChild(button);
    });
  }

  function updateOutputs() {
    document.getElementById("densityValue").textContent = els.density.value;
    document.getElementById("glyphScaleValue").textContent = els.glyphScale.value;
    document.getElementById("charSpacingValue").textContent = (Number(els.charSpacing.value) / 100).toFixed(2);
    document.getElementById("lineHeightValue").textContent = (Number(els.lineHeight.value) / 100).toFixed(2);
    document.getElementById("contrastValue").textContent = els.contrast.value;
    document.getElementById("brightnessValue").textContent = els.brightness.value;
    document.getElementById("gammaValue").textContent = (Number(els.gamma.value) / 100).toFixed(2);
    document.getElementById("sharpnessValue").textContent = els.sharpness.value;
    document.getElementById("edgeBoostValue").textContent = els.edgeBoost.value;
    document.getElementById("ditherValue").textContent = els.dither.value;
    document.getElementById("retroNoiseValue").textContent = els.retroNoise.value;
    document.getElementById("exportScaleValue").textContent = `${els.exportScale.value}x`;
    document.getElementById("dpiValue").textContent = els.dpi.value;
    document.getElementById("jpegQualityValue").textContent = els.jpegQuality.value;
    document.getElementById("videoDurationValue").textContent = `${els.videoDuration.value}s`;
    document.getElementById("videoDetailValue").textContent = els.videoDetail.value;
    document.getElementById("compareAmountValue").textContent = `${els.compareAmount.value}%`;
    els.asciiFrame.classList.toggle("crt-off", !els.crtOverlay.checked);
    document.getElementById("overlayOpacityValue").textContent = `${els.overlayOpacity.value}%`;
    document.getElementById("overlayBlurValue").textContent = `${els.overlayBlur.value}px`;
    const compareWidth = els.overlayOriginal.checked ? "100%" : `${els.compareAmount.value}%`;
    els.compareCanvas.style.width = compareWidth;
    els.compareCanvas.style.opacity = String(Number(els.overlayOpacity.value) / 100);
    els.compareCanvas.style.filter = `blur(${els.overlayBlur.value}px)`;
    els.compareCanvas.classList.toggle("overlay-active", els.overlayOriginal.checked);
  }

  function applyStylePreset(name) {
    const preset = stylePresets[name];
    if (!preset) return;
    els.charset.value = preset.charset;
    els.charsetPresetSelect.value = preset.charset === binaryCharset ? "binary" : "custom";
    els.colorMode.value = preset.colorMode;
    els.foregroundColor.value = preset.fg;
    els.backgroundColor.value = preset.bg;
    els.shadowColor.value = preset.shadow;
    els.midColor.value = preset.mid;
    els.highlightColor.value = preset.high;
    els.contrast.value = preset.contrast;
    els.brightness.value = preset.brightness;
    els.gamma.value = preset.gamma;
    els.sharpness.value = preset.sharpness;
    els.edgeBoost.value = preset.edge;
    els.dither.value = preset.dither;
    els.ditherAlgorithm.value = preset.algo || "bayer";
    els.retroNoise.value = preset.retroNoise ?? 0;
    els.binaryRain.checked = preset.rain;
    els.glitchJitter.checked = preset.jitter;
    els.glitchScan.checked = preset.scan;
    glyphCache.clear();
    updateOutputs();
    scheduleRender();
    writeLog(`Preset carregado: ${name.toUpperCase()}.`);
  }

  function applyCharsetPreset(name) {
    if (name === "custom") return;
    els.charset.value = charsetPresets[name] || classicCharset;
    updateOutputs();
    scheduleRender();
    writeLog(`Preset de caracteres carregado: ${name.toUpperCase()}.`);
  }

  function setSourceMode(mode) {
    const isVideo = mode === "video";
    setSourceModeButtons(mode);
    if (isVideo) {
      startWebcam();
    } else if (liveMode) {
      stopWebcam();
    }
  }

  function setSourceModeButtons(mode) {
    const isVideo = mode === "video";
    els.imageModeButton.classList.toggle("is-active", !isVideo);
    els.videoModeButton.classList.toggle("is-active", isVideo);
  }

  function handleImage(event) {
    const file = event.target.files[0];
    if (!file) return;
    if (!/^image\//.test(file.type)) {
      writeLog("Formato recusado. Selecione um arquivo de imagem.");
      return;
    }

    fileName = file.name.replace(/\.[^.]+$/, "") || "ascii-art";
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        liveMode = false;
        setSourceModeButtons("image");
        image = img;
        drawSourcePreview(img);
        els.fileMeta.textContent = `${file.name} | ${img.naturalWidth}x${img.naturalHeight}px | ${(file.size / 1024).toFixed(1)} KB`;
        writeLog("Imagem carregada. Renderização ASCII iniciada.");
        renderAscii();
      };
      img.onerror = () => writeLog("Falha ao ler a imagem.");
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function drawSourcePreview(img) {
    const maxW = els.sourceCanvas.width;
    const maxH = els.sourceCanvas.height;
    sourceCtx.clearRect(0, 0, maxW, maxH);
    sourceCtx.fillStyle = "#000";
    sourceCtx.fillRect(0, 0, maxW, maxH);
    const scale = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight);
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));
    const x = Math.floor((maxW - w) / 2);
    const y = Math.floor((maxH - h) / 2);
    sourceCtx.imageSmoothingEnabled = true;
    sourceCtx.drawImage(img, x, y, w, h);
    drawFullscreenSource(img, false);
    drawCompareSource(img, false);
  }

  function drawEmptyPreview() {
    els.asciiCanvas.width = 880;
    els.asciiCanvas.height = 540;
    previewCtx.fillStyle = "#020503";
    previewCtx.fillRect(0, 0, els.asciiCanvas.width, els.asciiCanvas.height);
    previewCtx.fillStyle = "#39ff73";
    previewCtx.font = "18px 'Courier New', monospace";
    previewCtx.fillText("INSERT IMAGE TO BEGIN ASCII CONVERSION", 34, 58);
  }

  function scheduleRender() {
    clearTimeout(renderTimer);
    renderTimer = window.setTimeout(renderAscii, 90);
  }

  function getSettings(scaleOverride, livePreview) {
    const glyphSize = Number(els.glyphScale.value) * (scaleOverride || 1);
    const baseColumns = Number(els.density.value);
    const liveColumns = Math.min(baseColumns, Number(els.videoDetail.value));
    return {
      columns: livePreview ? clamp(liveColumns, 36, Number(els.videoDetail.value)) : baseColumns,
      glyphSize,
      fontFamily: els.fontFamily.value,
      charSpacing: Number(els.charSpacing.value) / 100,
      lineHeight: Number(els.lineHeight.value) / 100,
      charAspect: 1.92,
      contrast: Number(els.contrast.value),
      brightness: Number(els.brightness.value),
      gamma: Number(els.gamma.value) / 100,
      sharpness: Number(els.sharpness.value) / 100,
      edgeBoost: els.edgeDetect.checked ? Number(els.edgeBoost.value) / 100 : 0,
      dither: Number(els.dither.value) / 100,
      ditherAlgorithm: els.ditherAlgorithm.value,
      retroNoise: Number(els.retroNoise.value) / 100,
      colorMode: els.colorMode.value,
      invertTone: els.invertTone.checked,
      overlayOriginal: els.overlayOriginal.checked,
      overlayOpacity: Number(els.overlayOpacity.value) / 100,
      overlayBlur: Number(els.overlayBlur.value),
      foreground: els.foregroundColor.value,
      background: els.backgroundColor.value,
      shadow: els.shadowColor.value,
      mid: els.midColor.value,
      highlight: els.highlightColor.value,
      charset: sanitizeCharset(els.charset.value),
      binaryRain: els.binaryRain.checked,
      glitchJitter: els.glitchJitter.checked,
      glitchScan: els.glitchScan.checked,
      crtOverlay: els.crtOverlay.checked,
      posterMode: els.posterMode.checked,
      glitchTimeline: els.glitchTimeline.checked,
      transparent: els.transparentPng.checked,
      quality: Number(els.jpegQuality.value) / 100
    };
  }

  function sanitizeCharset(value) {
    const cleaned = Array.from(value.replace(/\n/g, "")).filter((char, index, arr) => {
      return arr.indexOf(char) === index;
    });
    return cleaned.length ? cleaned.join("") : "@%#*+=-:. ";
  }

  function renderAscii() {
    if (liveMode) {
      renderLiveFrame();
      return;
    }

    if (!image) {
      drawEmptyPreview();
      return;
    }

    const settings = getSettings(1);
    const result = computeCells(settings, image, false, true);
    lastCells = result.cells;
    lastText = result.text;
    syncAsciiTextStyle(settings);
    els.asciiText.textContent = result.text;
    drawAsciiToCanvas(els.asciiCanvas, previewCtx, result, settings, 1, "png-preview");
    animateCompile(els.asciiCanvas);
    drawCompareSource(image, false);
    updateHud(result, settings, "STILL");
    els.renderStats.textContent = `${result.columns} x ${result.rows} cells`;
    writeLog(`Render concluido: ${result.columns} colunas, ${result.rows} linhas, ${settings.charset.length} simbolos.`);
  }

  function computeCells(settings, source, dynamic, buildText) {
    const sourceW = source.videoWidth || source.naturalWidth || source.width;
    const sourceH = source.videoHeight || source.naturalHeight || source.height;
    const columns = clamp(settings.columns, 8, 420);
    const rows = Math.max(1, Math.round((sourceH / sourceW) * columns / settings.charAspect));

    hiddenCanvas.width = columns;
    hiddenCanvas.height = rows;
    hiddenCtx.clearRect(0, 0, columns, rows);
    hiddenCtx.imageSmoothingEnabled = true;
    if (source === els.webcamVideo) {
      hiddenCtx.save();
      hiddenCtx.translate(columns, 0);
      hiddenCtx.scale(-1, 1);
      hiddenCtx.drawImage(source, 0, 0, columns, rows);
      hiddenCtx.restore();
    } else {
      hiddenCtx.drawImage(source, 0, 0, columns, rows);
    }

    const pixels = hiddenCtx.getImageData(0, 0, columns, rows).data;
    const lumas = new Float32Array(columns * rows);
    const edgeMap = new Float32Array(columns * rows);
    for (let p = 0, i = 0; i < pixels.length; i += 4, p += 1) {
      lumas[p] = (0.2126 * pixels[i] + 0.7152 * pixels[i + 1] + 0.0722 * pixels[i + 2]) / 255;
    }
    buildEdgeMap(lumas, edgeMap, columns, rows);

    const charset = settings.charset;
    const adjustedLumas = new Float32Array(columns * rows);
    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < columns; x += 1) {
        const p = y * columns + x;
        let lum = enhanceLuminance(lumas, edgeMap, columns, rows, x, y, settings);
        adjustedLumas[p] = adjustLum(lum, settings);
      }
    }
    const ditheredLumas = applyDitherMap(adjustedLumas, columns, rows, settings, charset.length);

    const cells = [];
    const lines = [];

    for (let y = 0; y < rows; y += 1) {
      let line = "";
      for (let x = 0; x < columns; x += 1) {
        const i = (y * columns + x) * 4;
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        const a = pixels[i + 3] / 255;
        const p = y * columns + x;
        const lum = ditheredLumas[p];
        const inverted = settings.colorMode === "invert" || settings.invertTone;
        const tone = inverted ? lum : 1 - lum;
        const index = clamp(Math.round(tone * (charset.length - 1)), 0, charset.length - 1);
        const char = dynamic ? dynamicChar(charset, index, x, y) : charset[index];
        const color = getCellColor(r, g, b, lum, settings);
        cells.push({ char, color, alpha: a, x, y });
        if (buildText) line += char;
      }
      if (buildText) lines.push(line);
    }

    return { cells, text: buildText ? lines.join("\n") : "", columns, rows };
  }

  function buildEdgeMap(lumas, edgeMap, width, height) {
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        const left = sampleLuma(lumas, width, height, x - 1, y);
        const right = sampleLuma(lumas, width, height, x + 1, y);
        const top = sampleLuma(lumas, width, height, x, y - 1);
        const bottom = sampleLuma(lumas, width, height, x, y + 1);
        edgeMap[y * width + x] = clamp(Math.abs(right - left) + Math.abs(bottom - top), 0, 1);
      }
    }
  }

  function enhanceLuminance(lumas, edgeMap, width, height, x, y, settings) {
    const center = sampleLuma(lumas, width, height, x, y);
    const blur = (
      sampleLuma(lumas, width, height, x - 1, y) +
      sampleLuma(lumas, width, height, x + 1, y) +
      sampleLuma(lumas, width, height, x, y - 1) +
      sampleLuma(lumas, width, height, x, y + 1)
    ) / 4;
    const sharpened = center + (center - blur) * settings.sharpness;
    const edge = edgeMap[y * width + x] * settings.edgeBoost;
    return clamp(sharpened + (center < 0.5 ? -edge : edge) * 0.32, 0, 1);
  }

  function sampleLuma(lumas, width, height, x, y) {
    const sx = clamp(x, 0, width - 1);
    const sy = clamp(y, 0, height - 1);
    return lumas[sy * width + sx];
  }

  function applyDither(lum, x, y, amount) {
    if (!amount) return lum;
    const matrix = [
      [0, 8, 2, 10],
      [12, 4, 14, 6],
      [3, 11, 1, 9],
      [15, 7, 13, 5]
    ];
    const threshold = (matrix[y & 3][x & 3] / 15 - 0.5) * 0.16 * amount;
    return clamp(lum + threshold, 0, 1);
  }

  function applyDitherMap(sourceLumas, width, height, settings, levels) {
    const amount = settings.dither;
    if (!amount) return sourceLumas;
    const mode = settings.ditherAlgorithm || "bayer";
    if (mode === "floyd") return diffuseDither(sourceLumas, width, height, levels, amount, "floyd");
    if (mode === "atkinson") return diffuseDither(sourceLumas, width, height, levels, amount, "atkinson");
    if (mode === "blue") return thresholdDither(sourceLumas, width, height, levels, amount, true);
    return thresholdDither(sourceLumas, width, height, levels, amount, false);
  }

  function thresholdDither(sourceLumas, width, height, levels, amount, blueNoise) {
    const result = new Float32Array(sourceLumas.length);
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        const p = y * width + x;
        const threshold = blueNoise ? pseudoBlueNoise(x, y) : bayerThreshold(x, y);
        const shifted = clamp(sourceLumas[p] + threshold * 0.18 * amount, 0, 1);
        result[p] = mix(sourceLumas[p], quantizeTone(shifted, levels), 0.7 + amount * 0.3);
      }
    }
    return result;
  }

  function diffuseDither(sourceLumas, width, height, levels, amount, algorithm) {
    const result = new Float32Array(sourceLumas);
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        const p = y * width + x;
        const original = result[p];
        const quantized = mix(original, quantizeTone(original, levels), amount);
        const error = original - quantized;
        result[p] = clamp(quantized, 0, 1);
        if (algorithm === "floyd") {
          spreadError(result, width, height, x + 1, y, error * 7 / 16);
          spreadError(result, width, height, x - 1, y + 1, error * 3 / 16);
          spreadError(result, width, height, x, y + 1, error * 5 / 16);
          spreadError(result, width, height, x + 1, y + 1, error * 1 / 16);
        } else {
          spreadError(result, width, height, x + 1, y, error / 8);
          spreadError(result, width, height, x + 2, y, error / 8);
          spreadError(result, width, height, x - 1, y + 1, error / 8);
          spreadError(result, width, height, x, y + 1, error / 8);
          spreadError(result, width, height, x + 1, y + 1, error / 8);
          spreadError(result, width, height, x, y + 2, error / 8);
        }
      }
    }
    return result;
  }

  function spreadError(buffer, width, height, x, y, amount) {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const p = y * width + x;
    buffer[p] = clamp(buffer[p] + amount, 0, 1);
  }

  function quantizeTone(value, levels) {
    const steps = clamp(Math.max(2, levels), 2, 32) - 1;
    return Math.round(clamp(value, 0, 1) * steps) / steps;
  }

  function bayerThreshold(x, y) {
    const matrix = [
      [0, 8, 2, 10],
      [12, 4, 14, 6],
      [3, 11, 1, 9],
      [15, 7, 13, 5]
    ];
    return matrix[y & 3][x & 3] / 15 - 0.5;
  }

  function pseudoBlueNoise(x, y) {
    const noise = Math.sin((x * 12.9898) + (y * 78.233)) * 43758.5453;
    return (noise - Math.floor(noise)) - 0.5;
  }

  async function startWebcam() {
    if (webcamStream) stopWebcam();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      writeLog("Este navegador nao liberou acesso a webcam. Tente abrir via localhost.");
      return;
    }

    try {
      if (!cameras.length) await refreshCameras(true);
      const selectedCamera = els.cameraSelect.value;
      const selectedLabel = els.cameraSelect.selectedOptions[0]
        ? els.cameraSelect.selectedOptions[0].textContent
        : "camera padrao";
      webcamStream = await navigator.mediaDevices.getUserMedia({
        video: buildVideoConstraints(selectedCamera),
        audio: false
      });
      els.webcamVideo.srcObject = webcamStream;
      await els.webcamVideo.play();
      await refreshCameras(false);
      liveMode = true;
      setSourceModeButtons("video");
      fileName = "webcam-ascii";
      writeLog(`Webcam ativa: ${selectedLabel}. ASCII em tempo real iniciado.`);
      loopLive(0);
    } catch (error) {
      writeLog("Nao consegui abrir a webcam. Verifique permissao do navegador ou use http://localhost.");
    }
  }

  function buildVideoConstraints(deviceId) {
    const video = {
      width: { ideal: 1280 },
      height: { ideal: 720 },
      frameRate: { ideal: 30, max: 30 }
    };
    if (deviceId) {
      video.deviceId = { exact: deviceId };
    } else {
      video.facingMode = els.cameraFacing.value || "user";
    }
    return video;
  }

  async function refreshCameras(askPermission) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) {
      setCameraStatus("API de dispositivos indisponivel neste navegador.");
      return;
    }

    const previous = els.cameraSelect.value;
    try {
      if (askPermission) {
        permissionProbeStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        permissionProbeStream.getTracks().forEach((track) => track.stop());
        permissionProbeStream = null;
      }

      const devices = await navigator.mediaDevices.enumerateDevices();
      cameras = devices.filter((device) => device.kind === "videoinput");
      renderCameraOptions(previous);
      const named = cameras.filter((device) => device.label).length;
      if (!cameras.length) {
        setCameraStatus("Nenhuma camera encontrada pelo navegador.");
      } else if (named) {
        setCameraStatus(`${cameras.length} camera(s) encontrada(s).`);
      } else {
        setCameraStatus(`${cameras.length} camera(s) encontrada(s). Clique BUSCAR CAMERAS para liberar os nomes.`);
      }
    } catch (error) {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        cameras = devices.filter((device) => device.kind === "videoinput");
        renderCameraOptions(previous);
      } catch (listError) {
        cameras = [];
        renderCameraOptions(previous);
      }
      setCameraStatus("Permissao negada ou camera ocupada por outro aplicativo.");
    }
  }

  function renderCameraOptions(previousValue) {
    els.cameraSelect.innerHTML = "";
    if (!cameras.length) {
      const option = document.createElement("option");
      option.value = "";
      option.textContent = "Nenhuma camera detectada";
      els.cameraSelect.appendChild(option);
      return;
    }

    cameras.forEach((camera, index) => {
      const option = document.createElement("option");
      option.value = camera.deviceId;
      option.textContent = camera.label || `Camera ${index + 1}`;
      els.cameraSelect.appendChild(option);
    });

    if (previousValue && cameras.some((camera) => camera.deviceId === previousValue)) {
      els.cameraSelect.value = previousValue;
    }
  }

  function setCameraStatus(message) {
    els.cameraStatus.textContent = message;
  }

  function stopWebcam() {
    if (mediaRecorder && mediaRecorder.state === "recording") mediaRecorder.stop();
    liveMode = false;
    cancelAnimationFrame(animationId);
    if (webcamStream) {
      webcamStream.getTracks().forEach((track) => track.stop());
      webcamStream = null;
    }
    els.webcamVideo.srcObject = null;
    document.body.classList.remove("recording");
    if (image) setSourceModeButtons("image");
    writeLog("Webcam desligada.");
  }

  function loopLive(timestamp) {
    if (!liveMode || !els.webcamVideo.videoWidth) {
      animationId = requestAnimationFrame(loopLive);
      return;
    }
    if (timestamp - lastLiveAt > 33) {
      lastLiveAt = timestamp;
      renderLiveFrame();
    }
    animationId = requestAnimationFrame(loopLive);
  }

  function renderLiveFrame() {
    if (!els.webcamVideo.videoWidth) return;
    liveFrame += 1;
    const settings = getSettings(1, true);
    const shouldBuildText = els.showTextPreview.checked || liveFrame - lastTextFrame >= 18;
    const result = computeCells(settings, els.webcamVideo, els.matrixMode.checked, shouldBuildText);
    lastCells = result.cells;
    if (shouldBuildText) {
      lastText = result.text;
      lastTextFrame = liveFrame;
      syncAsciiTextStyle(settings);
      if (els.showTextPreview.checked) els.asciiText.textContent = result.text;
    }
    drawVideoSourcePreview();
    drawAsciiToCanvas(els.asciiCanvas, previewCtx, result, settings, 1, "png-preview");
    drawCompareSource(els.webcamVideo, true);
    updateHud(result, settings, "LIVE");
    els.renderStats.textContent = `${result.columns} x ${result.rows} live`;
  }

  function animateCompile(canvas) {
    if (liveMode || !canvas.height) return;
    canvas.style.clipPath = "inset(0 0 100% 0)";
    const start = performance.now();
    const duration = 520;
    function step(now) {
      const progress = clamp((now - start) / duration, 0, 1);
      canvas.style.clipPath = `inset(0 0 ${(1 - progress) * 100}% 0)`;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function updateHud(result, settings, mode) {
    if (!els.crtOverlay.checked) return;
    const fps = liveMode ? "30FPS" : "STATIC";
    els.hud.textContent = `${mode} ${fps} | ${result.columns}x${result.rows} | ${settings.charset.length} GLYPHS | ${settings.colorMode.toUpperCase()} | DPI ${els.dpi.value}`;
  }

  function syncAsciiTextStyle(settings) {
    els.asciiText.style.fontFamily = settings.fontFamily;
    els.asciiText.style.lineHeight = String(settings.lineHeight);
    els.asciiText.style.letterSpacing = `${((settings.charSpacing - 1) * settings.glyphSize * 0.12).toFixed(2)}px`;
  }

  function drawVideoSourcePreview() {
    const video = els.webcamVideo;
    const maxW = els.sourceCanvas.width;
    const maxH = els.sourceCanvas.height;
    sourceCtx.clearRect(0, 0, maxW, maxH);
    sourceCtx.fillStyle = "#000";
    sourceCtx.fillRect(0, 0, maxW, maxH);
    const scale = Math.min(maxW / video.videoWidth, maxH / video.videoHeight);
    const w = Math.max(1, Math.round(video.videoWidth * scale));
    const h = Math.max(1, Math.round(video.videoHeight * scale));
    const x = Math.floor((maxW - w) / 2);
    const y = Math.floor((maxH - h) / 2);
    sourceCtx.save();
    sourceCtx.translate(x + w, y);
    sourceCtx.scale(-1, 1);
    sourceCtx.drawImage(video, 0, 0, w, h);
    sourceCtx.restore();
    drawFullscreenSource(video, true);
    drawCompareSource(video, true);
    els.fileMeta.textContent = `WEBCAM LIVE | ${video.videoWidth}x${video.videoHeight}px`;
  }

  function drawCompareSource(source, mirrored) {
    const sourceW = source.videoWidth || source.naturalWidth || source.width;
    const sourceH = source.videoHeight || source.naturalHeight || source.height;
    if (!sourceW || !sourceH || !els.asciiCanvas.width || !els.asciiCanvas.height) return;
    els.compareCanvas.width = els.asciiCanvas.width;
    els.compareCanvas.height = els.asciiCanvas.height;
    compareCtx.clearRect(0, 0, els.compareCanvas.width, els.compareCanvas.height);
    compareCtx.fillStyle = "#000";
    compareCtx.fillRect(0, 0, els.compareCanvas.width, els.compareCanvas.height);
    const scale = Math.min(els.compareCanvas.width / sourceW, els.compareCanvas.height / sourceH);
    const w = Math.round(sourceW * scale);
    const h = Math.round(sourceH * scale);
    const x = Math.floor((els.compareCanvas.width - w) / 2);
    const y = Math.floor((els.compareCanvas.height - h) / 2);
    if (mirrored) {
      compareCtx.save();
      compareCtx.translate(x + w, y);
      compareCtx.scale(-1, 1);
      compareCtx.drawImage(source, 0, 0, w, h);
      compareCtx.restore();
    } else {
      compareCtx.drawImage(source, x, y, w, h);
    }
  }

  function drawFullscreenSource(source, mirrored) {
    const sourceW = source.videoWidth || source.naturalWidth || source.width;
    const sourceH = source.videoHeight || source.naturalHeight || source.height;
    if (!sourceW || !sourceH) return;
    const canvas = els.fullscreenSourceCanvas;
    const ctx = fullscreenSourceCtx;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const scale = Math.min(canvas.width / sourceW, canvas.height / sourceH);
    const w = Math.max(1, Math.round(sourceW * scale));
    const h = Math.max(1, Math.round(sourceH * scale));
    const x = Math.floor((canvas.width - w) / 2);
    const y = Math.floor((canvas.height - h) / 2);
    if (mirrored) {
      ctx.save();
      ctx.translate(x + w, y);
      ctx.scale(-1, 1);
      ctx.drawImage(source, 0, 0, w, h);
      ctx.restore();
    } else {
      ctx.drawImage(source, x, y, w, h);
    }
  }

  function dynamicChar(charset, index, x, y) {
    const drift = Math.sin((liveFrame * 0.29) + x * 0.37 + y * 0.71) * 2;
    const flicker = Math.random() < 0.18 ? Math.floor(Math.random() * 5) - 2 : 0;
    return charset[clamp(Math.round(index + drift + flicker), 0, charset.length - 1)];
  }

  function capturePhoto() {
    if (!lastCells.length) {
      writeLog("Nada para capturar ainda. Abra a webcam ou renderize uma imagem.");
      return;
    }

    const hasLiveSource = liveMode && els.webcamVideo.videoWidth;
    const source = hasLiveSource ? els.webcamVideo : image;
    if (!source) {
      writeLog("Nao encontrei fonte de imagem para capturar.");
      return;
    }

    const scale = Number(els.exportScale.value);
    const settings = getSettings(scale);
    const result = computeCells(settings, source, hasLiveSource && els.matrixMode.checked, true);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    drawAsciiToCanvas(canvas, ctx, result, settings, scale, "png");
    const outputCanvas = settings.posterMode ? createPosterCanvas(canvas, settings) : canvas;
    outputCanvas.toBlob(async (blob) => {
      const patched = await patchPngDpi(blob, Number(els.dpi.value));
      downloadBlob(patched, `${fileName}-foto-ascii-${els.dpi.value}dpi.png`);
      addToGallery(patched, `${fileName} foto`, "png");
    }, "image/png");
    writeLog(`Foto ASCII capturada em ${outputCanvas.width}x${outputCanvas.height}px.`);
  }

  function recordVideo() {
    if (!els.asciiCanvas.captureStream || typeof MediaRecorder === "undefined") {
      writeLog("Este navegador nao suporta gravacao de canvas.");
      return;
    }
    if (mediaRecorder && mediaRecorder.state === "recording") {
      mediaRecorder.stop();
      return;
    }
    if (!liveMode) {
      writeLog("Abra a webcam antes de gravar video.");
      return;
    }

    recordChunks = [];
    const stream = els.asciiCanvas.captureStream(30);
    const mimeType = getRecorderMimeType();
    mediaRecorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
    mediaRecorder.ondataavailable = (event) => {
      if (event.data && event.data.size) recordChunks.push(event.data);
    };
    mediaRecorder.onstop = () => {
      clearTimeout(recordTimer);
      document.body.classList.remove("recording");
      const blob = new Blob(recordChunks, { type: mediaRecorder.mimeType || "video/webm" });
      const extension = blob.type.includes("mp4") ? "mp4" : "webm";
      downloadBlob(blob, `${fileName}-matrix-${Date.now()}.${extension}`);
      writeLog("Video ASCII salvo.");
    };

    mediaRecorder.start();
    document.body.classList.add("recording");
    const seconds = Number(els.videoDuration.value);
    recordTimer = window.setTimeout(() => {
      if (mediaRecorder && mediaRecorder.state === "recording") mediaRecorder.stop();
    }, seconds * 1000);
    writeLog(`Gravando ${seconds}s de video ASCII.`);
  }

  function getRecorderMimeType() {
    const types = [
      "video/webm;codecs=vp9",
      "video/webm;codecs=vp8",
      "video/webm",
      "video/mp4"
    ];
    return types.find((type) => MediaRecorder.isTypeSupported(type)) || "";
  }

  async function toggleFullscreen() {
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
      if (els.previewZone.requestFullscreen) {
        await els.previewZone.requestFullscreen();
      } else if (els.previewZone.webkitRequestFullscreen) {
        els.previewZone.webkitRequestFullscreen();
      }
      els.fullscreenButton.textContent = "SAIR TELA CHEIA";
    } else {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
      els.fullscreenButton.textContent = "TELA CHEIA";
    }
  }

  function adjustLum(lum, settings) {
    let value = lum + settings.brightness / 160;
    const factor = (259 * (settings.contrast + 255)) / (255 * (259 - settings.contrast));
    value = factor * (value - 0.5) + 0.5;
    value = Math.pow(clamp(value, 0, 1), settings.gamma);
    return clamp(value, 0, 1);
  }

  function getCellColor(r, g, b, lum, settings) {
    if (settings.colorMode === "source") return `rgb(${r}, ${g}, ${b})`;
    if (settings.colorMode === "gradient") return gradientColor(lum, settings);
    if (settings.colorMode === "palette") {
      const palette = palettes.terminal;
      return palette[clamp(Math.round((1 - lum) * (palette.length - 1)), 0, palette.length - 1)];
    }
    if (settings.colorMode === "invert") {
      const c = Math.round((1 - lum) * 255);
      return `rgb(${c}, ${c}, ${c})`;
    }
    return settings.foreground;
  }

  function gradientColor(lum, settings) {
    if (lum < 0.5) return mixHex(settings.shadow, settings.mid, lum * 2);
    return mixHex(settings.mid, settings.highlight, (lum - 0.5) * 2);
  }

  function mixHex(a, b, t) {
    const ca = hexToRgb(a);
    const cb = hexToRgb(b);
    return `rgb(${Math.round(ca.r + (cb.r - ca.r) * t)}, ${Math.round(ca.g + (cb.g - ca.g) * t)}, ${Math.round(ca.b + (cb.b - ca.b) * t)})`;
  }

  function hexToRgb(hex) {
    const clean = hex.replace("#", "");
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }

  function drawAsciiToCanvas(canvas, ctx, result, settings, scale, type) {
    const fontSize = settings.glyphSize;
    const cellW = Math.max(4, Math.round(fontSize * 0.62 * settings.charSpacing));
    const cellH = Math.max(6, Math.round(fontSize * settings.lineHeight));
    const width = result.columns * cellW;
    const height = result.rows * cellH;
    const useGlyphCache = shouldUseGlyphCache(settings);

    canvas.width = width;
    canvas.height = height;
    ctx.clearRect(0, 0, width, height);

    if (!(type === "png" && settings.transparent)) {
      ctx.fillStyle = settings.background;
      ctx.fillRect(0, 0, width, height);
    }

    const timelinePulse = settings.glitchTimeline && type === "png-preview";
    if (settings.binaryRain || timelinePulse) {
      drawBinaryRain(ctx, width, height, fontSize, type);
    }

    ctx.font = `${fontSize}px ${settings.fontFamily}`;
    ctx.textBaseline = "top";
    ctx.textAlign = "left";
    ctx.imageSmoothingEnabled = false;

    for (const cell of result.cells) {
      if (cell.alpha < 0.04) continue;
      const band = Math.floor(cell.y / 6);
      const timelineJitter = timelinePulse && Math.sin(liveFrame * 0.08) > 0.62;
      const jitter = (settings.glitchJitter || timelineJitter) && band % 5 === liveFrame % 5
        ? Math.round(Math.sin(liveFrame * 0.8 + cell.y) * fontSize * (timelineJitter ? 0.42 : 0.7))
        : 0;
      const drawX = cell.x * cellW + jitter;
      const drawY = cell.y * cellH - Math.round(fontSize * 0.05);
      ctx.globalAlpha = cell.alpha;
      if ((settings.glitchJitter || timelineJitter) && jitter) {
        ctx.globalAlpha = cell.alpha * 0.35;
        drawGlyph(ctx, cell.char, "#ff295d", fontSize, cellW, cellH, drawX - 2, drawY, true, settings.fontFamily);
        drawGlyph(ctx, cell.char, "#2df8ff", fontSize, cellW, cellH, drawX + 2, drawY, true, settings.fontFamily);
        ctx.globalAlpha = cell.alpha;
      }
      drawGlyph(ctx, cell.char, cell.color, fontSize, cellW, cellH, drawX, drawY, useGlyphCache, settings.fontFamily);
    }
    ctx.globalAlpha = 1;
    if (settings.glitchScan || timelinePulse) {
      drawGlitchScanlines(ctx, width, height, fontSize);
    }
    if (settings.retroNoise > 0) {
      drawRetroTexture(ctx, width, height, cellW, cellH, settings);
    }
    if (settings.crtOverlay) drawCrtOverlay(ctx, width, height);
  }

  function drawCrtOverlay(ctx, width, height) {
    ctx.save();
    ctx.globalAlpha = 0.13;
    ctx.fillStyle = "#000";
    for (let y = 0; y < height; y += 4) ctx.fillRect(0, y, width, 1);
    const gradient = ctx.createRadialGradient(width / 2, height / 2, Math.min(width, height) * 0.2, width / 2, height / 2, Math.max(width, height) * 0.72);
    gradient.addColorStop(0, "rgba(255,255,255,0)");
    gradient.addColorStop(1, "rgba(0,0,0,0.42)");
    ctx.globalAlpha = 1;
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }

  function shouldUseGlyphCache(settings) {
    return settings.colorMode !== "source" || settings.charset.length <= 4;
  }

  function drawGlyph(ctx, char, color, fontSize, cellW, cellH, x, y, useCache, fontFamily) {
    if (!useCache) {
      ctx.fillStyle = color;
      ctx.fillText(char, x, y);
      return;
    }

    const key = `${fontSize}|${cellW}|${cellH}|${color}|${fontFamily}|${char}`;
    let glyph = glyphCache.get(key);
    if (!glyph) {
      glyph = document.createElement("canvas");
      glyph.width = cellW + 6;
      glyph.height = cellH + 6;
      const glyphCtx = glyph.getContext("2d");
      glyphCtx.font = `${fontSize}px ${fontFamily}`;
      glyphCtx.textBaseline = "top";
      glyphCtx.fillStyle = color;
      glyphCtx.fillText(char, 3, 3 - Math.round(fontSize * 0.05));
      glyphCache.set(key, glyph);
      if (glyphCache.size > 700) glyphCache.clear();
    }
    ctx.drawImage(glyph, x - 3, y - 3);
  }

  function drawBinaryRain(ctx, width, height, fontSize, type) {
    const downsample = type === "png-preview" ? 0.5 : 1;
    const rainW = Math.max(1, Math.round(width * downsample));
    const rainH = Math.max(1, Math.round(height * downsample));
    const rainFont = Math.max(7, Math.round(fontSize * 0.82 * downsample));
    const columnWidth = Math.max(6, Math.round(fontSize * 0.8 * downsample));
    const count = Math.ceil(rainW / columnWidth);
    if (rainColumns.length !== count) {
      rainColumns = Array.from({ length: count }, (_, index) => ({
        speed: 1 + (index % 5) * 0.42,
        offset: Math.random() * rainH,
        length: 5 + (index % 11)
      }));
    }

    rainCanvas.width = rainW;
    rainCanvas.height = rainH;
    rainCtx.clearRect(0, 0, rainW, rainH);
    rainCtx.font = `${rainFont}px "Courier New", monospace`;
    rainCtx.textBaseline = "top";
    rainCtx.globalCompositeOperation = type === "png" ? "source-over" : "lighter";
    for (let i = 0; i < count; i += 1) {
      const column = rainColumns[i];
      const x = i * columnWidth;
      const head = (column.offset + liveFrame * column.speed * rainFont) % (rainH + rainFont * column.length);
      for (let j = 0; j < column.length; j += 1) {
        const y = head - j * rainFont;
        if (y < -rainFont || y > rainH) continue;
        rainCtx.globalAlpha = Math.max(0.05, 0.55 - j * 0.045);
        rainCtx.fillStyle = j === 0 ? "#d8ffe2" : "#28ff68";
        rainCtx.fillText((i + j + liveFrame) % 2 ? "1" : "0", x, y);
      }
    }
    rainCtx.globalAlpha = 1;
    rainCtx.globalCompositeOperation = "source-over";

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.globalCompositeOperation = type === "png" ? "source-over" : "lighter";
    ctx.drawImage(rainCanvas, 0, 0, width, height);
    ctx.restore();
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }

  function drawGlitchScanlines(ctx, width, height, fontSize) {
    ctx.save();
    const step = Math.max(4, Math.round(fontSize * 1.4));
    for (let y = 0; y < height; y += step) {
      ctx.globalAlpha = y % 3 === 0 ? 0.18 : 0.08;
      ctx.fillStyle = y % 5 === 0 ? "#39ff73" : "#000";
      ctx.fillRect(0, y + ((liveFrame + y) % 3), width, 1);
    }
    for (let i = 0; i < 5; i += 1) {
      const y = (liveFrame * 17 + i * 89) % height;
      ctx.globalAlpha = 0.08;
      ctx.fillStyle = i % 2 ? "#2df8ff" : "#ff295d";
      ctx.fillRect(0, y, width, Math.max(1, Math.round(fontSize * 0.18)));
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function drawRetroTexture(ctx, width, height, cellW, cellH, settings) {
    const strength = settings.retroNoise;
    const grainStep = Math.max(2, Math.round(Math.min(cellW, cellH) * 0.5));
    ctx.save();
    for (let y = 0; y < height; y += grainStep) {
      for (let x = 0; x < width; x += grainStep) {
        const noise = pseudoBlueNoise(x / grainStep, y / grainStep);
        const alpha = Math.max(0, noise + 0.5) * 0.18 * strength;
        if (alpha < 0.015) continue;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = noise > 0 ? settings.highlight : settings.shadow;
        ctx.fillRect(x, y, grainStep, grainStep);
      }
    }
    ctx.globalAlpha = 0.08 * strength;
    ctx.fillStyle = settings.foreground;
    for (let y = 0; y < height; y += Math.max(4, Math.round(cellH * 0.9))) {
      ctx.fillRect(0, y, width, 1);
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function exportImage(format) {
    const hasLiveSource = liveMode && els.webcamVideo.videoWidth;
    if ((!image && !hasLiveSource) || !lastCells.length) {
      writeLog("Nenhuma arte pronta para exportar.");
      return;
    }

    const scale = Number(els.exportScale.value);
    const settings = getSettings(scale);
    const source = liveMode && els.webcamVideo.videoWidth ? els.webcamVideo : image;
    const result = computeCells(settings, source, liveMode && els.matrixMode.checked, true);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    drawAsciiToCanvas(canvas, ctx, result, settings, scale, format);
    const outputCanvas = settings.posterMode ? createPosterCanvas(canvas, settings) : canvas;

    if (format === "png") {
      outputCanvas.toBlob(async (blob) => {
        const patched = await patchPngDpi(blob, Number(els.dpi.value));
        downloadBlob(patched, `${fileName}-ascii-${els.dpi.value}dpi.png`);
        addToGallery(patched, `${fileName} png`, "png");
      }, "image/png");
    } else {
      outputCanvas.toBlob(async (blob) => {
        const patched = await patchJpegDpi(blob, Number(els.dpi.value));
        downloadBlob(patched, `${fileName}-ascii-${els.dpi.value}dpi.jpg`);
        addToGallery(patched, `${fileName} jpg`, "jpg");
      }, "image/jpeg", settings.quality);
    }

    writeLog(`Exportando ${format.toUpperCase()} em ${outputCanvas.width}x${outputCanvas.height}px @ ${els.dpi.value} DPI.`);
  }

  function createPosterCanvas(sourceCanvas, settings) {
    const pad = Math.max(48, Math.round(sourceCanvas.width * 0.055));
    const header = Math.max(90, Math.round(sourceCanvas.height * 0.12));
    const poster = document.createElement("canvas");
    poster.width = sourceCanvas.width + pad * 2;
    poster.height = sourceCanvas.height + pad * 2 + header;
    const ctx = poster.getContext("2d");
    ctx.fillStyle = settings.background;
    ctx.fillRect(0, 0, poster.width, poster.height);
    ctx.strokeStyle = settings.foreground;
    ctx.lineWidth = Math.max(2, Math.round(pad * 0.08));
    ctx.strokeRect(pad * 0.5, pad * 0.5, poster.width - pad, poster.height - pad);
    ctx.fillStyle = settings.foreground;
    ctx.font = `${Math.max(24, Math.round(header * 0.28))}px "Courier New", monospace`;
    ctx.font = `${Math.max(24, Math.round(header * 0.28))}px ${settings.fontFamily}`;
    ctx.fillText("ASCII BIOS SCAN COMPLETE", pad, pad + Math.round(header * 0.32));
    ctx.font = `${Math.max(14, Math.round(header * 0.15))}px ${settings.fontFamily}`;
    ctx.fillText(`${new Date().toLocaleString("pt-BR")} | ${els.dpi.value} DPI | ${els.charset.value.length} GLYPHS`, pad, pad + Math.round(header * 0.62));
    ctx.drawImage(sourceCanvas, pad, pad + header);
    return poster;
  }

  function addToGallery(blob, label, extension) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${label.replace(/\s+/g, "-")}.${extension}`;
    link.title = label;
    const img = document.createElement("img");
    img.alt = label;
    img.src = url;
    link.appendChild(img);
    els.gallery.prepend(link);
    while (els.gallery.children.length > 9) {
      const old = els.gallery.lastElementChild;
      URL.revokeObjectURL(old.href);
      old.remove();
    }
  }

  async function patchPngDpi(blob, dpi) {
    const bytes = new Uint8Array(await blob.arrayBuffer());
    const ppm = Math.round(dpi / 0.0254);
    const chunk = createPngPhysChunk(ppm);
    const cleanBytes = removePngChunks(bytes, "pHYs");
    const insertAt = findPngInsertPoint(cleanBytes);
    const withChunk = new Uint8Array(cleanBytes.length + chunk.length);
    withChunk.set(cleanBytes.slice(0, insertAt), 0);
    withChunk.set(chunk, insertAt);
    withChunk.set(cleanBytes.slice(insertAt), insertAt + chunk.length);
    return new Blob([withChunk], { type: "image/png" });
  }

  function findPngInsertPoint(bytes) {
    let offset = 8;
    while (offset + 12 <= bytes.length) {
      const length = readUint32(bytes, offset);
      const type = readPngType(bytes, offset + 4);
      const next = offset + 12 + length;
      if (type === "IHDR") return next;
      offset = next;
    }
    return 33;
  }

  function removePngChunks(bytes, chunkType) {
    const parts = [bytes.slice(0, 8)];
    let offset = 8;
    while (offset + 12 <= bytes.length) {
      const length = readUint32(bytes, offset);
      const type = readPngType(bytes, offset + 4);
      const next = offset + 12 + length;
      if (next > bytes.length) break;
      if (type !== chunkType) parts.push(bytes.slice(offset, next));
      offset = next;
    }
    const size = parts.reduce((total, part) => total + part.length, 0);
    const merged = new Uint8Array(size);
    let writeAt = 0;
    parts.forEach((part) => {
      merged.set(part, writeAt);
      writeAt += part.length;
    });
    return merged;
  }

  function createPngPhysChunk(ppm) {
    const data = new Uint8Array(9);
    writeUint32(data, 0, ppm);
    writeUint32(data, 4, ppm);
    data[8] = 1;
    const type = new TextEncoder().encode("pHYs");
    const chunk = new Uint8Array(4 + 4 + data.length + 4);
    writeUint32(chunk, 0, data.length);
    chunk.set(type, 4);
    chunk.set(data, 8);
    const crc = crc32(chunk.slice(4, 8 + data.length));
    writeUint32(chunk, 8 + data.length, crc);
    return chunk;
  }

  async function patchJpegDpi(blob, dpi) {
    const bytes = new Uint8Array(await blob.arrayBuffer());
    if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff && bytes[3] === 0xe0) {
      bytes[13] = 1;
      bytes[14] = (dpi >> 8) & 255;
      bytes[15] = dpi & 255;
      bytes[16] = (dpi >> 8) & 255;
      bytes[17] = dpi & 255;
      return new Blob([bytes], { type: "image/jpeg" });
    }
    return blob;
  }

  function crc32(bytes) {
    let crc = -1;
    for (let i = 0; i < bytes.length; i += 1) {
      crc ^= bytes[i];
      for (let j = 0; j < 8; j += 1) {
        crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
      }
    }
    return (crc ^ -1) >>> 0;
  }

  function writeUint32(bytes, offset, value) {
    bytes[offset] = (value >>> 24) & 255;
    bytes[offset + 1] = (value >>> 16) & 255;
    bytes[offset + 2] = (value >>> 8) & 255;
    bytes[offset + 3] = value & 255;
  }

  function readUint32(bytes, offset) {
    return (
      ((bytes[offset] << 24) >>> 0) +
      (bytes[offset + 1] << 16) +
      (bytes[offset + 2] << 8) +
      bytes[offset + 3]
    );
  }

  function readPngType(bytes, offset) {
    return String.fromCharCode(bytes[offset], bytes[offset + 1], bytes[offset + 2], bytes[offset + 3]);
  }

  async function copyAscii() {
    if (!lastText) {
      writeLog("Renderize uma imagem antes de copiar.");
      return;
    }
    try {
      await navigator.clipboard.writeText(lastText);
      writeLog("Texto ASCII copiado para a area de transferencia.");
    } catch (error) {
      writeLog("Nao foi possivel copiar automaticamente. Use a visualizacao de texto.");
    }
  }

  function downloadBlob(blob, name) {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  function writeLog(message) {
    const time = new Date().toLocaleTimeString("pt-BR", { hour12: false });
    els.log.textContent = `> ${time}\n> ${message}`;
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function mix(a, b, t) {
    return a + (b - a) * clamp(t, 0, 1);
  }

  boot();
})();
