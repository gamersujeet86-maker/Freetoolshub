/* FreeToolsHub — Complete Interactive Implementation of All 25 Online Tools */
(function () {
  'use strict';

  const U = window.FTHUtils;
  const App = window.FTHApp;
  const MAX_IMAGE_BYTES = 25 * 1024 * 1024;
  const MAX_PDF_BYTES = 50 * 1024 * 1024;

  function $(id) {
    return document.getElementById(id);
  }

  function bindDropzone(dropzoneEl, inputEl, onFiles) {
    if (!dropzoneEl || !inputEl) return;
    inputEl.addEventListener('change', function () {
      if (inputEl.files && inputEl.files.length > 0) {
        onFiles(Array.from(inputEl.files));
      }
    });
    ['dragenter', 'dragover'].forEach(function (evt) {
      dropzoneEl.addEventListener(evt, function (e) {
        e.preventDefault();
        dropzoneEl.classList.add('dragover');
      });
    });
    ['dragleave', 'drop'].forEach(function (evt) {
      dropzoneEl.addEventListener(evt, function (e) {
        e.preventDefault();
        dropzoneEl.classList.remove('dragover');
      });
    });
    dropzoneEl.addEventListener('drop', function (e) {
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        onFiles(Array.from(e.dataTransfer.files));
      }
    });
  }

  function loadImageFromFile(file) {
    return new Promise(function (resolve, reject) {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = function () {
        resolve({ img: img, url: url });
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error('Could not decode this image file. It may be corrupted or unsupported by your browser.'));
      };
      img.src = url;
    });
  }

  function canvasToBlob(canvas, mime, quality) {
    return new Promise(function (resolve, reject) {
      if (!canvas.toBlob) {
        reject(new Error('Your browser does not support Canvas binary export (toBlob).'));
        return;
      }
      canvas.toBlob(
        function (blob) {
          if (!blob) reject(new Error('Image encoding failed in this browser.'));
          else resolve(blob);
        },
        mime,
        quality
      );
    });
  }

  function baseNameWithoutExt(filename) {
    return String(filename || 'file').replace(/\.[^/.]+$/, '');
  }

  function trackComplete(slug) {
    if (window.FTHSeo) window.FTHSeo.trackEvent('tool_completed', { tool: slug });
  }

  /* =====================================================================
     CATEGORY A: IMAGE TOOLS (1–5)
     ===================================================================== */

  function initImageCompressor() {
    const fileInput = $('ic-file');
    const dropzone = $('ic-dropzone');
    const qualityInput = $('ic-quality');
    const qualityVal = $('ic-quality-val');
    const formatSelect = $('ic-format');
    const compressBtn = $('ic-compress-btn');
    const downloadBtn = $('ic-download-btn');
    const alertEl = $('ic-alert');
    const resultsBox = $('ic-results');

    let currentFile = null;
    let loadedImg = null;
    let origUrl = '';
    let compressedBlob = null;
    let compressedUrl = '';

    qualityInput.addEventListener('input', function () {
      qualityVal.textContent = qualityInput.value + '%';
    });

    function handleFiles(files) {
      const file = files[0];
      const check = U.validateFile(file, ['image/jpeg', 'image/png', 'image/webp'], ['.jpg', '.jpeg', '.png', '.webp'], MAX_IMAGE_BYTES);
      if (!check.ok) {
        App.showAlert(alertEl, 'error', check.error);
        return;
      }
      App.hideAlert(alertEl);
      if (origUrl) URL.revokeObjectURL(origUrl);
      loadImageFromFile(file)
        .then(function (res) {
          currentFile = file;
          loadedImg = res.img;
          origUrl = res.url;
          $('ic-orig-preview').src = origUrl;
          $('ic-orig-size').textContent = U.formatBytes(file.size);
          $('ic-orig-dims').textContent = res.img.naturalWidth + ' × ' + res.img.naturalHeight + ' px';
          $('ic-controls').hidden = false;
          compressBtn.disabled = false;
          runCompression();
        })
        .catch(function (err) {
          App.showAlert(alertEl, 'error', err.message);
        });
    }

    function runCompression() {
      if (!currentFile || !loadedImg) {
        App.showAlert(alertEl, 'error', 'Upload a JPG, PNG, or WebP image first.');
        return;
      }
      const quality = Number(qualityInput.value) / 100;
      let targetMime = formatSelect.value;
      if (targetMime === 'auto') {
        targetMime = currentFile.type === 'image/png' ? 'image/webp' : currentFile.type || 'image/jpeg';
      }

      const canvas = document.createElement('canvas');
      canvas.width = loadedImg.naturalWidth;
      canvas.height = loadedImg.naturalHeight;
      const ctx = canvas.getContext('2d');
      if (targetMime === 'image/jpeg') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(loadedImg, 0, 0);

      canvasToBlob(canvas, targetMime, quality)
        .then(function (blob) {
          if (compressedUrl) URL.revokeObjectURL(compressedUrl);
          compressedBlob = blob;
          compressedUrl = URL.createObjectURL(blob);

          const savedBytes = currentFile.size - blob.size;
          const pct = currentFile.size > 0 ? (savedBytes / currentFile.size) * 100 : 0;

          $('ic-comp-preview').src = compressedUrl;
          $('ic-comp-size').textContent = U.formatBytes(blob.size);
          $('ic-reduction').textContent =
            savedBytes >= 0 ? pct.toFixed(1) + '% smaller' : Math.abs(pct).toFixed(1) + '% larger';
          resultsBox.hidden = false;
          downloadBtn.disabled = false;

          if (savedBytes < 0) {
            App.showAlert(
              alertEl,
              'warning',
              'The re-encoded output is larger than the original file. Lower the quality slider or switch output format to WebP or JPEG for smaller file size.'
            );
          } else {
            App.showAlert(
              alertEl,
              'success',
              'Compressed locally from ' + U.formatBytes(currentFile.size) + ' to ' + U.formatBytes(blob.size) + ' (' + pct.toFixed(1) + '% saved).'
            );
          }
          trackComplete('image-compressor');
        })
        .catch(function (err) {
          App.showAlert(alertEl, 'error', err.message);
        });
    }

    bindDropzone(dropzone, fileInput, handleFiles);
    compressBtn.addEventListener('click', runCompression);
    downloadBtn.addEventListener('click', function () {
      if (!compressedBlob || !currentFile) return;
      const ext = compressedBlob.type === 'image/webp' ? 'webp' : compressedBlob.type === 'image/png' ? 'png' : 'jpg';
      App.triggerDownload(compressedBlob, baseNameWithoutExt(currentFile.name) + '-compressed.' + ext);
    });
  }

  function initImageResizer() {
    const fileInput = $('ir-file');
    const dropzone = $('ir-dropzone');
    const widthInput = $('ir-width');
    const heightInput = $('ir-height');
    const lockRatio = $('ir-lock');
    const formatSelect = $('ir-format');
    const resizeBtn = $('ir-resize-btn');
    const downloadBtn = $('ir-download-btn');
    const alertEl = $('ir-alert');

    let currentFile = null;
    let loadedImg = null;
    let aspectRatio = 1;
    let outputBlob = null;
    let previewUrl = '';

    widthInput.addEventListener('input', function () {
      if (!lockRatio.checked || !loadedImg) return;
      const w = parseInt(widthInput.value, 10);
      if (w > 0) heightInput.value = Math.max(1, Math.round(w / aspectRatio));
    });

    heightInput.addEventListener('input', function () {
      if (!lockRatio.checked || !loadedImg) return;
      const h = parseInt(heightInput.value, 10);
      if (h > 0) widthInput.value = Math.max(1, Math.round(h * aspectRatio));
    });

    function handleFiles(files) {
      const file = files[0];
      const check = U.validateFile(file, ['image/'], ['.jpg', '.jpeg', '.png', '.webp', '.gif'], MAX_IMAGE_BYTES);
      if (!check.ok) {
        App.showAlert(alertEl, 'error', check.error);
        return;
      }
      App.hideAlert(alertEl);
      loadImageFromFile(file)
        .then(function (res) {
          currentFile = file;
          loadedImg = res.img;
          aspectRatio = res.img.naturalWidth / res.img.naturalHeight;
          widthInput.value = res.img.naturalWidth;
          heightInput.value = res.img.naturalHeight;
          $('ir-orig-info').textContent =
            'Original: ' + res.img.naturalWidth + ' × ' + res.img.naturalHeight + ' px (' + U.formatBytes(file.size) + ')';
          $('ir-controls').hidden = false;
          resizeBtn.disabled = false;
        })
        .catch(function (err) {
          App.showAlert(alertEl, 'error', err.message);
        });
    }

    function runResize() {
      if (!loadedImg || !currentFile) {
        App.showAlert(alertEl, 'error', 'Upload an image first.');
        return;
      }
      const w = parseInt(widthInput.value, 10);
      const h = parseInt(heightInput.value, 10);
      if (!Number.isInteger(w) || !Number.isInteger(h) || w < 1 || h < 1 || w > 10000 || h > 10000) {
        App.showAlert(alertEl, 'error', 'Enter valid width and height values between 1 and 10,000 pixels.');
        return;
      }
      const mime = formatSelect.value;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      if (mime === 'image/jpeg') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
      }
      ctx.drawImage(loadedImg, 0, 0, w, h);
      canvasToBlob(canvas, mime, 0.92)
        .then(function (blob) {
          if (previewUrl) URL.revokeObjectURL(previewUrl);
          outputBlob = blob;
          previewUrl = URL.createObjectURL(blob);
          $('ir-preview').src = previewUrl;
          $('ir-result-meta').textContent = w + ' × ' + h + ' px · ' + U.formatBytes(blob.size);
          $('ir-results').hidden = false;
          downloadBtn.disabled = false;
          App.showAlert(alertEl, 'success', 'Image resized to ' + w + ' × ' + h + ' px.');
          trackComplete('image-resizer');
        })
        .catch(function (err) {
          App.showAlert(alertEl, 'error', err.message);
        });
    }

    bindDropzone(dropzone, fileInput, handleFiles);
    resizeBtn.addEventListener('click', runResize);
    downloadBtn.addEventListener('click', function () {
      if (!outputBlob || !currentFile) return;
      const ext = outputBlob.type === 'image/png' ? 'png' : outputBlob.type === 'image/webp' ? 'webp' : 'jpg';
      App.triggerDownload(outputBlob, baseNameWithoutExt(currentFile.name) + '-' + widthInput.value + 'x' + heightInput.value + '.' + ext);
    });
  }

  function initJpgToPng() {
    const fileInput = $('j2p-file');
    const dropzone = $('j2p-dropzone');
    const convertBtn = $('j2p-convert-btn');
    const downloadBtn = $('j2p-download-btn');
    const alertEl = $('j2p-alert');

    let currentFile = null;
    let loadedImg = null;
    let pngBlob = null;
    let previewUrl = '';

    function handleFiles(files) {
      const file = files[0];
      const check = U.validateFile(file, ['image/jpeg'], ['.jpg', '.jpeg'], MAX_IMAGE_BYTES);
      if (!check.ok) {
        App.showAlert(alertEl, 'error', check.error);
        return;
      }
      App.hideAlert(alertEl);
      loadImageFromFile(file)
        .then(function (res) {
          currentFile = file;
          loadedImg = res.img;
          $('j2p-orig-size').textContent = U.formatBytes(file.size);
          $('j2p-dims').textContent = res.img.naturalWidth + ' × ' + res.img.naturalHeight + ' px';
          convertBtn.disabled = false;
          runConvert();
        })
        .catch(function (err) {
          App.showAlert(alertEl, 'error', err.message);
        });
    }

    function runConvert() {
      if (!loadedImg || !currentFile) return;
      const canvas = document.createElement('canvas');
      canvas.width = loadedImg.naturalWidth;
      canvas.height = loadedImg.naturalHeight;
      canvas.getContext('2d').drawImage(loadedImg, 0, 0);
      canvasToBlob(canvas, 'image/png')
        .then(function (blob) {
          if (previewUrl) URL.revokeObjectURL(previewUrl);
          pngBlob = blob;
          previewUrl = URL.createObjectURL(blob);
          $('j2p-preview').src = previewUrl;
          $('j2p-out-size').textContent = U.formatBytes(blob.size);
          $('j2p-results').hidden = false;
          downloadBtn.disabled = false;
          App.showAlert(alertEl, 'success', 'Converted JPG to lossless PNG locally.');
          trackComplete('jpg-to-png');
        })
        .catch(function (err) {
          App.showAlert(alertEl, 'error', err.message);
        });
    }

    bindDropzone(dropzone, fileInput, handleFiles);
    convertBtn.addEventListener('click', runConvert);
    downloadBtn.addEventListener('click', function () {
      if (!pngBlob || !currentFile) return;
      App.triggerDownload(pngBlob, baseNameWithoutExt(currentFile.name) + '.png');
    });
  }

  function initPngToJpg() {
    const fileInput = $('p2j-file');
    const dropzone = $('p2j-dropzone');
    const bgInput = $('p2j-bg');
    const qualityInput = $('p2j-quality');
    const qualityVal = $('p2j-quality-val');
    const convertBtn = $('p2j-convert-btn');
    const downloadBtn = $('p2j-download-btn');
    const alertEl = $('p2j-alert');

    let currentFile = null;
    let loadedImg = null;
    let jpgBlob = null;
    let previewUrl = '';

    qualityInput.addEventListener('input', function () {
      qualityVal.textContent = qualityInput.value + '%';
    });

    function handleFiles(files) {
      const file = files[0];
      const check = U.validateFile(file, ['image/png'], ['.png'], MAX_IMAGE_BYTES);
      if (!check.ok) {
        App.showAlert(alertEl, 'error', check.error);
        return;
      }
      App.hideAlert(alertEl);
      loadImageFromFile(file)
        .then(function (res) {
          currentFile = file;
          loadedImg = res.img;
          $('p2j-orig-size').textContent = U.formatBytes(file.size);
          $('p2j-controls').hidden = false;
          convertBtn.disabled = false;
          runConvert();
        })
        .catch(function (err) {
          App.showAlert(alertEl, 'error', err.message);
        });
    }

    function runConvert() {
      if (!loadedImg || !currentFile) return;
      const canvas = document.createElement('canvas');
      canvas.width = loadedImg.naturalWidth;
      canvas.height = loadedImg.naturalHeight;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = bgInput.value || '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(loadedImg, 0, 0);
      canvasToBlob(canvas, 'image/jpeg', Number(qualityInput.value) / 100)
        .then(function (blob) {
          if (previewUrl) URL.revokeObjectURL(previewUrl);
          jpgBlob = blob;
          previewUrl = URL.createObjectURL(blob);
          $('p2j-preview').src = previewUrl;
          $('p2j-out-size').textContent = U.formatBytes(blob.size);
          $('p2j-results').hidden = false;
          downloadBtn.disabled = false;
          App.showAlert(alertEl, 'success', 'Converted PNG to JPG with background ' + bgInput.value + '.');
          trackComplete('png-to-jpg');
        })
        .catch(function (err) {
          App.showAlert(alertEl, 'error', err.message);
        });
    }

    bindDropzone(dropzone, fileInput, handleFiles);
    convertBtn.addEventListener('click', runConvert);
    bgInput.addEventListener('change', function () {
      if (loadedImg) runConvert();
    });
    downloadBtn.addEventListener('click', function () {
      if (!jpgBlob || !currentFile) return;
      App.triggerDownload(jpgBlob, baseNameWithoutExt(currentFile.name) + '.jpg');
    });
  }

  function initImageCropper() {
    const fileInput = $('crop-file');
    const dropzone = $('crop-dropzone');
    const sourceCanvas = $('crop-source-canvas');
    const xInput = $('crop-x');
    const yInput = $('crop-y');
    const wInput = $('crop-w');
    const hInput = $('crop-h');
    const cropBtn = $('crop-apply-btn');
    const downloadBtn = $('crop-download-btn');
    const alertEl = $('crop-alert');

    let currentFile = null;
    let loadedImg = null;
    let croppedBlob = null;
    let previewUrl = '';

    function drawGuide() {
      if (!loadedImg) return;
      const maxW = 560;
      const scale = Math.min(1, maxW / loadedImg.naturalWidth);
      sourceCanvas.width = Math.round(loadedImg.naturalWidth * scale);
      sourceCanvas.height = Math.round(loadedImg.naturalHeight * scale);
      const ctx = sourceCanvas.getContext('2d');
      ctx.drawImage(loadedImg, 0, 0, sourceCanvas.width, sourceCanvas.height);

      const x = Math.max(0, parseInt(xInput.value, 10) || 0) * scale;
      const y = Math.max(0, parseInt(yInput.value, 10) || 0) * scale;
      const w = Math.max(1, parseInt(wInput.value, 10) || 1) * scale;
      const h = Math.max(1, parseInt(hInput.value, 10) || 1) * scale;

      ctx.fillStyle = 'rgba(25, 24, 39, 0.45)';
      ctx.fillRect(0, 0, sourceCanvas.width, sourceCanvas.height);
      ctx.clearRect(x, y, w, h);
      ctx.drawImage(
        loadedImg,
        x / scale,
        y / scale,
        w / scale,
        h / scale,
        x,
        y,
        w,
        h
      );
      ctx.strokeStyle = '#6C4CF1';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 1, y + 1, Math.max(1, w - 2), Math.max(1, h - 2));
    }

    function handleFiles(files) {
      const file = files[0];
      const check = U.validateFile(file, ['image/'], ['.jpg', '.jpeg', '.png', '.webp'], MAX_IMAGE_BYTES);
      if (!check.ok) {
        App.showAlert(alertEl, 'error', check.error);
        return;
      }
      App.hideAlert(alertEl);
      loadImageFromFile(file)
        .then(function (res) {
          currentFile = file;
          loadedImg = res.img;
          const nw = res.img.naturalWidth;
          const nh = res.img.naturalHeight;
          xInput.value = Math.round(nw * 0.1);
          yInput.value = Math.round(nh * 0.1);
          wInput.value = Math.round(nw * 0.8);
          hInput.value = Math.round(nh * 0.8);
          $('crop-natural-info').textContent = 'Image dimensions: ' + nw + ' × ' + nh + ' px';
          $('crop-workspace').hidden = false;
          cropBtn.disabled = false;
          drawGuide();
        })
        .catch(function (err) {
          App.showAlert(alertEl, 'error', err.message);
        });
    }

    [xInput, yInput, wInput, hInput].forEach(function (inp) {
      inp.addEventListener('input', drawGuide);
    });

    document.querySelectorAll('[data-crop-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!loadedImg) return;
        const nw = loadedImg.naturalWidth;
        const nh = loadedImg.naturalHeight;
        const preset = btn.getAttribute('data-crop-preset');
        let targetW = nw;
        let targetH = nh;
        if (preset === '1:1') {
          const side = Math.min(nw, nh);
          targetW = side;
          targetH = side;
        } else if (preset === '16:9') {
          if (nw / nh > 16 / 9) { targetH = nh; targetW = Math.round(nh * (16 / 9)); }
          else { targetW = nw; targetH = Math.round(nw * (9 / 16)); }
        } else if (preset === '4:3') {
          if (nw / nh > 4 / 3) { targetH = nh; targetW = Math.round(nh * (4 / 3)); }
          else { targetW = nw; targetH = Math.round(nw * (3 / 4)); }
        }
        xInput.value = Math.round((nw - targetW) / 2);
        yInput.value = Math.round((nh - targetH) / 2);
        wInput.value = targetW;
        hInput.value = targetH;
        drawGuide();
      });
    });

    function runCrop() {
      if (!loadedImg || !currentFile) return;
      const x = parseInt(xInput.value, 10);
      const y = parseInt(yInput.value, 10);
      const w = parseInt(wInput.value, 10);
      const h = parseInt(hInput.value, 10);
      if (
        !Number.isInteger(x) || !Number.isInteger(y) || !Number.isInteger(w) || !Number.isInteger(h) ||
        x < 0 || y < 0 || w < 1 || h < 1 ||
        x + w > loadedImg.naturalWidth || y + h > loadedImg.naturalHeight
      ) {
        App.showAlert(
          alertEl,
          'error',
          'Crop region must stay inside the image bounds (0 to ' + loadedImg.naturalWidth + ' px wide, 0 to ' + loadedImg.naturalHeight + ' px tall).'
        );
        return;
      }
      const outCanvas = document.createElement('canvas');
      outCanvas.width = w;
      outCanvas.height = h;
      outCanvas.getContext('2d').drawImage(loadedImg, x, y, w, h, 0, 0, w, h);
      canvasToBlob(outCanvas, 'image/png')
        .then(function (blob) {
          if (previewUrl) URL.revokeObjectURL(previewUrl);
          croppedBlob = blob;
          previewUrl = URL.createObjectURL(blob);
          $('crop-preview').src = previewUrl;
          $('crop-out-info').textContent = w + ' × ' + h + ' px · ' + U.formatBytes(blob.size);
          $('crop-results').hidden = false;
          downloadBtn.disabled = false;
          App.showAlert(alertEl, 'success', 'Cropped image ready (' + w + ' × ' + h + ' px).');
          trackComplete('image-cropper');
        })
        .catch(function (err) {
          App.showAlert(alertEl, 'error', err.message);
        });
    }

    bindDropzone(dropzone, fileInput, handleFiles);
    cropBtn.addEventListener('click', runCrop);
    downloadBtn.addEventListener('click', function () {
      if (!croppedBlob || !currentFile) return;
      App.triggerDownload(croppedBlob, baseNameWithoutExt(currentFile.name) + '-cropped.png');
    });
  }

  /* =====================================================================
     CATEGORY B: PDF TOOLS (6–10) using local pdf-lib
     ===================================================================== */

  function ensurePdfLib(alertEl) {
    if (!window.PDFLib) {
      App.showAlert(alertEl, 'error', 'PDF engine (pdf-lib) failed to load. Please refresh the page.');
      return false;
    }
    return true;
  }

  function initPdfMerger() {
    const fileInput = $('pm-file');
    const dropzone = $('pm-dropzone');
    const listEl = $('pm-list');
    const mergeBtn = $('pm-merge-btn');
    const clearBtn = $('pm-clear-btn');
    const downloadBtn = $('pm-download-btn');
    const alertEl = $('pm-alert');

    const items = [];
    let mergedBlob = null;

    function renderList() {
      listEl.innerHTML = '';
      items.forEach(function (item, idx) {
        const li = document.createElement('li');
        li.className = 'file-list-item';
        li.innerHTML =
          '<div class="file-item-meta">' +
          '<span class="file-item-name">' + (idx + 1) + '. ' + U.escapeHtml(item.file.name) + '</span>' +
          '<span class="file-item-size">' + item.pageCount + ' pages · ' + U.formatBytes(item.file.size) + '</span>' +
          '</div>' +
          '<div class="file-item-actions">' +
          '<button type="button" class="btn btn-subtle btn-sm" data-move="-1" aria-label="Move ' + U.escapeHtml(item.file.name) + ' up"' + (idx === 0 ? ' disabled' : '') + '>Up</button>' +
          '<button type="button" class="btn btn-subtle btn-sm" data-move="1" aria-label="Move ' + U.escapeHtml(item.file.name) + ' down"' + (idx === items.length - 1 ? ' disabled' : '') + '>Down</button>' +
          '<button type="button" class="btn btn-secondary btn-sm" data-remove="1" aria-label="Remove ' + U.escapeHtml(item.file.name) + '">Remove</button>' +
          '</div>';
        li.querySelector('[data-move="-1"]').addEventListener('click', function () {
          const tmp = items[idx - 1];
          items[idx - 1] = items[idx];
          items[idx] = tmp;
          renderList();
        });
        li.querySelector('[data-move="1"]').addEventListener('click', function () {
          const tmp = items[idx + 1];
          items[idx + 1] = items[idx];
          items[idx] = tmp;
          renderList();
        });
        li.querySelector('[data-remove="1"]').addEventListener('click', function () {
          items.splice(idx, 1);
          renderList();
        });
        listEl.appendChild(li);
      });
      mergeBtn.disabled = items.length < 2;
      clearBtn.disabled = items.length === 0;
    }

    async function handleFiles(files) {
      if (!ensurePdfLib(alertEl)) return;
      App.hideAlert(alertEl);
      for (let i = 0; i < files.length; i++) {
        const f = files[i];
        const check = U.validateFile(f, ['application/pdf'], ['.pdf'], MAX_PDF_BYTES);
        if (!check.ok) {
          App.showAlert(alertEl, 'error', check.error);
          continue;
        }
        try {
          const buf = await f.arrayBuffer();
          const doc = await window.PDFLib.PDFDocument.load(buf, { ignoreEncryption: false });
          items.push({ file: f, buffer: buf, pageCount: doc.getPageCount() });
        } catch (_err) {
          App.showAlert(alertEl, 'error', 'Could not read "' + f.name + '". It may be encrypted or damaged.');
        }
      }
      renderList();
    }

    mergeBtn.addEventListener('click', async function () {
      if (!ensurePdfLib(alertEl)) return;
      if (items.length < 2) {
        App.showAlert(alertEl, 'error', 'Add at least 2 PDF files to merge.');
        return;
      }
      mergeBtn.disabled = true;
      mergeBtn.textContent = 'Merging...';
      try {
        const outDoc = await window.PDFLib.PDFDocument.create();
        for (let i = 0; i < items.length; i++) {
          const src = await window.PDFLib.PDFDocument.load(items[i].buffer);
          const copied = await outDoc.copyPages(src, src.getPageIndices());
          copied.forEach(function (page) { outDoc.addPage(page); });
        }
        const bytes = await outDoc.save();
        mergedBlob = new Blob([bytes], { type: 'application/pdf' });
        $('pm-out-pages').textContent = String(outDoc.getPageCount());
        $('pm-out-size').textContent = U.formatBytes(mergedBlob.size);
        $('pm-results').hidden = false;
        downloadBtn.disabled = false;
        App.showAlert(alertEl, 'success', 'Merged ' + items.length + ' PDF files (' + outDoc.getPageCount() + ' total pages).');
        trackComplete('pdf-merger');
      } catch (err) {
        App.showAlert(alertEl, 'error', 'Failed to merge PDFs: ' + err.message);
      } finally {
        mergeBtn.textContent = 'Merge PDFs';
        mergeBtn.disabled = items.length < 2;
      }
    });

    clearBtn.addEventListener('click', function () {
      items.length = 0;
      mergedBlob = null;
      $('pm-results').hidden = true;
      downloadBtn.disabled = true;
      App.hideAlert(alertEl);
      renderList();
    });

    downloadBtn.addEventListener('click', function () {
      if (mergedBlob) App.triggerDownload(mergedBlob, 'freetoolshub-merged.pdf');
    });

    bindDropzone(dropzone, fileInput, handleFiles);
  }

  function initPdfSplitter() {
    const fileInput = $('ps-file');
    const dropzone = $('ps-dropzone');
    const rangeInput = $('ps-ranges');
    const splitBtn = $('ps-split-btn');
    const resultsList = $('ps-results-list');
    const alertEl = $('ps-alert');

    let sourceFile = null;
    let sourceBytes = null;
    let totalPages = 0;

    async function handleFiles(files) {
      if (!ensurePdfLib(alertEl)) return;
      const f = files[0];
      const check = U.validateFile(f, ['application/pdf'], ['.pdf'], MAX_PDF_BYTES);
      if (!check.ok) {
        App.showAlert(alertEl, 'error', check.error);
        return;
      }
      try {
        const buf = await f.arrayBuffer();
        const doc = await window.PDFLib.PDFDocument.load(buf);
        sourceFile = f;
        sourceBytes = buf;
        totalPages = doc.getPageCount();
        $('ps-file-info').textContent = f.name + ' · ' + totalPages + ' pages · ' + U.formatBytes(f.size);
        rangeInput.value = totalPages > 1 ? '1-' + Math.ceil(totalPages / 2) + '; ' + (Math.ceil(totalPages / 2) + 1) + '-' + totalPages : '1';
        $('ps-controls').hidden = false;
        splitBtn.disabled = false;
        App.hideAlert(alertEl);
      } catch (_err) {
        App.showAlert(alertEl, 'error', 'Could not open this PDF. Ensure it is not password-protected or corrupted.');
      }
    }

    splitBtn.addEventListener('click', async function () {
      if (!ensurePdfLib(alertEl) || !sourceBytes) return;
      const groups = rangeInput.value.split(';').map(function (g) { return g.trim(); }).filter(Boolean);
      if (groups.length === 0) {
        App.showAlert(alertEl, 'error', 'Enter one or more page ranges (separate multiple output PDFs with semicolons, e.g., 1-2; 3-4).');
        return;
      }
      const parsedGroups = [];
      for (let i = 0; i < groups.length; i++) {
        const parsed = U.parsePageRanges(groups[i], totalPages);
        if (!parsed.ok) {
          App.showAlert(alertEl, 'error', parsed.error);
          return;
        }
        parsedGroups.push({ label: groups[i], indices: parsed.indices });
      }

      splitBtn.disabled = true;
      splitBtn.textContent = 'Splitting...';
      resultsList.innerHTML = '';

      try {
        const srcDoc = await window.PDFLib.PDFDocument.load(sourceBytes);
        for (let i = 0; i < parsedGroups.length; i++) {
          const grp = parsedGroups[i];
          const newDoc = await window.PDFLib.PDFDocument.create();
          const pages = await newDoc.copyPages(srcDoc, grp.indices);
          pages.forEach(function (p) { newDoc.addPage(p); });
          const outBytes = await newDoc.save();
          const blob = new Blob([outBytes], { type: 'application/pdf' });
          const outName = baseNameWithoutExt(sourceFile.name) + '-part' + (i + 1) + '.pdf';

          const li = document.createElement('li');
          li.className = 'file-list-item';
          li.innerHTML =
            '<div class="file-item-meta">' +
            '<span class="file-item-name">' + U.escapeHtml(outName) + '</span>' +
            '<span class="file-item-size">Pages: ' + U.escapeHtml(grp.label) + ' (' + grp.indices.length + ' pages) · ' + U.formatBytes(blob.size) + '</span>' +
            '</div>' +
            '<button type="button" class="btn btn-primary btn-sm">Download</button>';
          li.querySelector('button').addEventListener('click', function () {
            App.triggerDownload(blob, outName);
          });
          resultsList.appendChild(li);
        }
        $('ps-results').hidden = false;
        App.showAlert(alertEl, 'success', 'Created ' + parsedGroups.length + ' split PDF file(s).');
        trackComplete('pdf-splitter');
      } catch (err) {
        App.showAlert(alertEl, 'error', 'Splitting failed: ' + err.message);
      } finally {
        splitBtn.disabled = false;
        splitBtn.textContent = 'Split PDF';
      }
    });

    bindDropzone(dropzone, fileInput, handleFiles);
  }

  function initPdfCompressor() {
    const fileInput = $('pc-file');
    const dropzone = $('pc-dropzone');
    const stripMeta = $('pc-strip-meta');
    const runBtn = $('pc-run-btn');
    const downloadBtn = $('pc-download-btn');
    const alertEl = $('pc-alert');

    let sourceFile = null;
    let sourceBytes = null;
    let optimizedBlob = null;

    async function handleFiles(files) {
      if (!ensurePdfLib(alertEl)) return;
      const f = files[0];
      const check = U.validateFile(f, ['application/pdf'], ['.pdf'], MAX_PDF_BYTES);
      if (!check.ok) {
        App.showAlert(alertEl, 'error', check.error);
        return;
      }
      try {
        const buf = await f.arrayBuffer();
        const doc = await window.PDFLib.PDFDocument.load(buf);
        sourceFile = f;
        sourceBytes = buf;
        $('pc-orig-size').textContent = U.formatBytes(f.size);
        $('pc-page-count').textContent = String(doc.getPageCount());
        $('pc-controls').hidden = false;
        runBtn.disabled = false;
        App.hideAlert(alertEl);
      } catch (_err) {
        App.showAlert(alertEl, 'error', 'Unable to open this PDF. Encrypted or malformed files cannot be rewritten safely.');
      }
    }

    runBtn.addEventListener('click', async function () {
      if (!ensurePdfLib(alertEl) || !sourceBytes) return;
      runBtn.disabled = true;
      runBtn.textContent = 'Optimizing...';
      try {
        const srcDoc = await window.PDFLib.PDFDocument.load(sourceBytes);
        const cleanDoc = await window.PDFLib.PDFDocument.create();
        const copied = await cleanDoc.copyPages(srcDoc, srcDoc.getPageIndices());
        copied.forEach(function (p) { cleanDoc.addPage(p); });
        if (!stripMeta.checked) {
          if (srcDoc.getTitle()) cleanDoc.setTitle(srcDoc.getTitle());
          if (srcDoc.getAuthor()) cleanDoc.setAuthor(srcDoc.getAuthor());
        } else {
          cleanDoc.setTitle('');
          cleanDoc.setAuthor('');
          cleanDoc.setProducer('');
          cleanDoc.setCreator('');
        }
        const outBytes = await cleanDoc.save({ useObjectStreams: true });
        optimizedBlob = new Blob([outBytes], { type: 'application/pdf' });

        const diff = sourceFile.size - optimizedBlob.size;
        const pct = sourceFile.size > 0 ? (diff / sourceFile.size) * 100 : 0;

        $('pc-opt-size').textContent = U.formatBytes(optimizedBlob.size);
        $('pc-diff').textContent = diff > 0 ? pct.toFixed(1) + '% smaller' : (diff === 0 ? '0% change' : Math.abs(pct).toFixed(1) + '% larger');
        $('pc-results').hidden = false;
        downloadBtn.disabled = false;

        if (diff > 0) {
          App.showAlert(
            alertEl,
            'success',
            'Lossless structural optimization saved ' + U.formatBytes(diff) + ' (' + pct.toFixed(1) + '%). Visual quality and text remain untouched.'
          );
        } else {
          App.showAlert(
            alertEl,
            'warning',
            'This PDF is already tightly packed (most of its bytes are likely embedded images or fonts). Lossless structural rewriting cannot shrink it further without downsampling images and reducing visual quality.'
          );
        }
        trackComplete('pdf-compressor');
      } catch (err) {
        App.showAlert(alertEl, 'error', 'Optimization failed: ' + err.message);
      } finally {
        runBtn.disabled = false;
        runBtn.textContent = 'Optimize PDF';
      }
    });

    downloadBtn.addEventListener('click', function () {
      if (optimizedBlob && sourceFile) {
        App.triggerDownload(optimizedBlob, baseNameWithoutExt(sourceFile.name) + '-optimized.pdf');
      }
    });

    bindDropzone(dropzone, fileInput, handleFiles);
  }

  function initPdfRotator() {
    const fileInput = $('pr-file');
    const dropzone = $('pr-dropzone');
    const scopeSelect = $('pr-scope');
    const pagesWrap = $('pr-pages-wrap');
    const pagesInput = $('pr-pages');
    const angleSelect = $('pr-angle');
    const runBtn = $('pr-run-btn');
    const downloadBtn = $('pr-download-btn');
    const alertEl = $('pr-alert');

    let sourceFile = null;
    let sourceBytes = null;
    let totalPages = 0;
    let outBlob = null;

    scopeSelect.addEventListener('change', function () {
      pagesWrap.hidden = scopeSelect.value !== 'custom';
    });

    async function handleFiles(files) {
      if (!ensurePdfLib(alertEl)) return;
      const f = files[0];
      const check = U.validateFile(f, ['application/pdf'], ['.pdf'], MAX_PDF_BYTES);
      if (!check.ok) {
        App.showAlert(alertEl, 'error', check.error);
        return;
      }
      try {
        const buf = await f.arrayBuffer();
        const doc = await window.PDFLib.PDFDocument.load(buf);
        sourceFile = f;
        sourceBytes = buf;
        totalPages = doc.getPageCount();
        $('pr-file-info').textContent = f.name + ' · ' + totalPages + ' pages · ' + U.formatBytes(f.size);
        $('pr-controls').hidden = false;
        runBtn.disabled = false;
        App.hideAlert(alertEl);
      } catch (_err) {
        App.showAlert(alertEl, 'error', 'Could not read PDF file.');
      }
    }

    runBtn.addEventListener('click', async function () {
      if (!ensurePdfLib(alertEl) || !sourceBytes) return;
      let targetIndices = [];
      if (scopeSelect.value === 'all') {
        for (let i = 0; i < totalPages; i++) targetIndices.push(i);
      } else {
        const parsed = U.parsePageRanges(pagesInput.value, totalPages);
        if (!parsed.ok) {
          App.showAlert(alertEl, 'error', parsed.error);
          return;
        }
        targetIndices = parsed.indices;
      }
      const delta = parseInt(angleSelect.value, 10);
      runBtn.disabled = true;
      try {
        const doc = await window.PDFLib.PDFDocument.load(sourceBytes);
        targetIndices.forEach(function (idx) {
          const page = doc.getPage(idx);
          const current = page.getRotation().angle || 0;
          page.setRotation(window.PDFLib.degrees((current + delta) % 360));
        });
        const bytes = await doc.save();
        outBlob = new Blob([bytes], { type: 'application/pdf' });
        $('pr-out-info').textContent = 'Rotated ' + targetIndices.length + ' page(s) by ' + delta + '° · ' + U.formatBytes(outBlob.size);
        $('pr-results').hidden = false;
        downloadBtn.disabled = false;
        App.showAlert(alertEl, 'success', 'PDF rotation complete.');
        trackComplete('pdf-rotator');
      } catch (err) {
        App.showAlert(alertEl, 'error', 'Rotation failed: ' + err.message);
      } finally {
        runBtn.disabled = false;
      }
    });

    downloadBtn.addEventListener('click', function () {
      if (outBlob && sourceFile) {
        App.triggerDownload(outBlob, baseNameWithoutExt(sourceFile.name) + '-rotated.pdf');
      }
    });

    bindDropzone(dropzone, fileInput, handleFiles);
  }

  function initPdfExtractor() {
    const fileInput = $('pe-file');
    const dropzone = $('pe-dropzone');
    const pagesInput = $('pe-pages');
    const extractBtn = $('pe-extract-btn');
    const downloadBtn = $('pe-download-btn');
    const alertEl = $('pe-alert');

    let sourceFile = null;
    let sourceBytes = null;
    let totalPages = 0;
    let outBlob = null;

    async function handleFiles(files) {
      if (!ensurePdfLib(alertEl)) return;
      const f = files[0];
      const check = U.validateFile(f, ['application/pdf'], ['.pdf'], MAX_PDF_BYTES);
      if (!check.ok) {
        App.showAlert(alertEl, 'error', check.error);
        return;
      }
      try {
        const buf = await f.arrayBuffer();
        const doc = await window.PDFLib.PDFDocument.load(buf);
        sourceFile = f;
        sourceBytes = buf;
        totalPages = doc.getPageCount();
        $('pe-file-info').textContent = f.name + ' · ' + totalPages + ' pages · ' + U.formatBytes(f.size);
        pagesInput.value = totalPages >= 2 ? '1, ' + totalPages : '1';
        $('pe-controls').hidden = false;
        extractBtn.disabled = false;
        App.hideAlert(alertEl);
      } catch (_err) {
        App.showAlert(alertEl, 'error', 'Could not open this PDF.');
      }
    }

    extractBtn.addEventListener('click', async function () {
      if (!ensurePdfLib(alertEl) || !sourceBytes) return;
      const parsed = U.parsePageRanges(pagesInput.value, totalPages);
      if (!parsed.ok) {
        App.showAlert(alertEl, 'error', parsed.error);
        return;
      }
      extractBtn.disabled = true;
      try {
        const srcDoc = await window.PDFLib.PDFDocument.load(sourceBytes);
        const newDoc = await window.PDFLib.PDFDocument.create();
        const pages = await newDoc.copyPages(srcDoc, parsed.indices);
        pages.forEach(function (p) { newDoc.addPage(p); });
        const bytes = await newDoc.save();
        outBlob = new Blob([bytes], { type: 'application/pdf' });
        $('pe-out-info').textContent = 'Extracted ' + parsed.indices.length + ' page(s) · ' + U.formatBytes(outBlob.size);
        $('pe-results').hidden = false;
        downloadBtn.disabled = false;
        App.showAlert(alertEl, 'success', 'Extracted ' + parsed.indices.length + ' selected page(s) into a new PDF.');
        trackComplete('pdf-page-extractor');
      } catch (err) {
        App.showAlert(alertEl, 'error', 'Extraction failed: ' + err.message);
      } finally {
        extractBtn.disabled = false;
      }
    });

    downloadBtn.addEventListener('click', function () {
      if (outBlob && sourceFile) {
        App.triggerDownload(outBlob, baseNameWithoutExt(sourceFile.name) + '-extracted.pdf');
      }
    });

    bindDropzone(dropzone, fileInput, handleFiles);
  }

  /* =====================================================================
     CATEGORY C: TEXT TOOLS (11–15)
     ===================================================================== */

  function initWordCounter() {
    const input = $('wc-input');
    const clearBtn = $('wc-clear');
    const sampleBtn = $('wc-sample');
    const copyBtn = $('wc-copy');

    function update() {
      const stats = U.analyzeText(input.value);
      $('wc-words').textContent = U.formatNumber(stats.words, 0);
      $('wc-chars').textContent = U.formatNumber(stats.characters, 0);
      $('wc-chars-ns').textContent = U.formatNumber(stats.charactersNoSpaces, 0);
      $('wc-sentences').textContent = U.formatNumber(stats.sentences, 0);
      $('wc-paragraphs').textContent = U.formatNumber(stats.paragraphs, 0);
      $('wc-read-time').textContent = stats.readingTimeLabel;
    }

    input.addEventListener('input', update);
    clearBtn.addEventListener('click', function () {
      input.value = '';
      update();
      input.focus();
    });
    sampleBtn.addEventListener('click', function () {
      input.value =
        'Writing clear, concise copy helps readers scan complex topics quickly. Shorter sentences improve comprehension across mobile screens.\n\nUse this word counter to check essay lengths, meta descriptions, and editorial drafts directly inside your browser.';
      update();
    });
    copyBtn.addEventListener('click', function () {
      const stats = U.analyzeText(input.value);
      const summary =
        'Words: ' + stats.words +
        ' | Characters: ' + stats.characters +
        ' | Characters (no spaces): ' + stats.charactersNoSpaces +
        ' | Sentences: ' + stats.sentences +
        ' | Paragraphs: ' + stats.paragraphs +
        ' | Reading time: ' + stats.readingTimeLabel;
      App.copyTextToClipboard(summary, copyBtn, 'Copy Stats');
    });
    update();
  }

  function initCaseConverter() {
    const input = $('cc-input');
    const output = $('cc-output');
    const alertEl = $('cc-alert');
    const copyBtn = $('cc-copy');
    const clearBtn = $('cc-clear');

    document.querySelectorAll('[data-case-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!input.value) {
          App.showAlert(alertEl, 'error', 'Enter some text first to convert its case.');
          return;
        }
        App.hideAlert(alertEl);
        output.value = U.convertCase(input.value, btn.getAttribute('data-case-mode'));
        trackComplete('case-converter');
      });
    });

    copyBtn.addEventListener('click', function () {
      if (!output.value) {
        App.showAlert(alertEl, 'error', 'Nothing to copy yet. Choose a case conversion button first.');
        return;
      }
      App.copyTextToClipboard(output.value, copyBtn, 'Copy Output');
    });

    clearBtn.addEventListener('click', function () {
      input.value = '';
      output.value = '';
      App.hideAlert(alertEl);
    });
  }

  function initTextDiffChecker() {
    const leftInput = $('td-left');
    const rightInput = $('td-right');
    const compareBtn = $('td-compare');
    const sampleBtn = $('td-sample');
    const clearBtn = $('td-clear');
    const alertEl = $('td-alert');
    const outputBox = $('td-output');

    function runDiff() {
      if (!leftInput.value && !rightInput.value) {
        App.showAlert(alertEl, 'error', 'Enter text in at least one input box to compare.');
        return;
      }
      App.hideAlert(alertEl);
      const res = U.diffTexts(leftInput.value, rightInput.value);
      $('td-added').textContent = String(res.addedCount);
      $('td-removed').textContent = String(res.removedCount);
      $('td-unchanged').textContent = String(res.unchangedCount);

      outputBox.innerHTML = res.lines
        .map(function (line) {
          const cls = line.type === 'added' ? 'diff-added' : line.type === 'removed' ? 'diff-removed' : '';
          const sign = line.type === 'added' ? '+' : line.type === 'removed' ? '−' : ' ';
          const label = line.type === 'added' ? 'Added: ' : line.type === 'removed' ? 'Removed: ' : 'Unchanged: ';
          return (
            '<div class="diff-line ' + cls + '">' +
            '<span class="diff-sign" aria-label="' + label + '">' + sign + '</span>' +
            '<span>' + U.escapeHtml(line.text || ' ') + '</span>' +
            '</div>'
          );
        })
        .join('');
      $('td-results').hidden = false;
      trackComplete('text-diff-checker');
    }

    compareBtn.addEventListener('click', runDiff);
    sampleBtn.addEventListener('click', function () {
      leftInput.value = 'FreeToolsHub v1\nCompress images locally\nExport PDF documents\nFast vanilla JavaScript';
      rightInput.value = 'FreeToolsHub v1.2\nCompress images locally in your browser\nExport PDF documents\nMerge and split PDFs\nFast vanilla JavaScript';
      runDiff();
    });
    clearBtn.addEventListener('click', function () {
      leftInput.value = '';
      rightInput.value = '';
      outputBox.innerHTML = '';
      $('td-results').hidden = true;
      App.hideAlert(alertEl);
    });
  }

  function initLoremGenerator() {
    const unitSelect = $('li-unit');
    const countInput = $('li-count');
    const classicCheck = $('li-classic');
    const genBtn = $('li-generate');
    const copyBtn = $('li-copy');
    const output = $('li-output');
    const alertEl = $('li-alert');

    function runGenerate() {
      const qty = parseInt(countInput.value, 10);
      if (!Number.isInteger(qty) || qty < 1 || qty > 200) {
        App.showAlert(alertEl, 'error', 'Enter a quantity between 1 and 200.');
        return;
      }
      App.hideAlert(alertEl);
      output.value = U.generateLoremIpsum(unitSelect.value, qty, classicCheck.checked);
      trackComplete('lorem-ipsum-generator');
    }

    genBtn.addEventListener('click', runGenerate);
    copyBtn.addEventListener('click', function () {
      App.copyTextToClipboard(output.value, copyBtn, 'Copy Text');
    });
    runGenerate();
  }

  function initTextReverser() {
    const input = $('tr-input');
    const output = $('tr-output');
    const alertEl = $('tr-alert');
    const copyBtn = $('tr-copy');
    const clearBtn = $('tr-clear');

    document.querySelectorAll('[data-reverse-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!input.value) {
          App.showAlert(alertEl, 'error', 'Enter text to reverse.');
          return;
        }
        App.hideAlert(alertEl);
        output.value = U.reverseText(input.value, btn.getAttribute('data-reverse-mode'));
        trackComplete('text-reverser');
      });
    });

    copyBtn.addEventListener('click', function () {
      if (!output.value) {
        App.showAlert(alertEl, 'error', 'Generate reversed output before copying.');
        return;
      }
      App.copyTextToClipboard(output.value, copyBtn, 'Copy Output');
    });

    clearBtn.addEventListener('click', function () {
      input.value = '';
      output.value = '';
      App.hideAlert(alertEl);
    });
  }

  /* =====================================================================
     CATEGORY D: DEVELOPER TOOLS (16–20)
     ===================================================================== */

  function initJsonFormatter() {
    const input = $('jf-input');
    const output = $('jf-output');
    const indentSelect = $('jf-indent');
    const alertEl = $('jf-alert');
    const copyBtn = $('jf-copy');

    function run(spaces) {
      const res = U.formatJson(input.value, spaces);
      if (!res.ok) {
        output.value = '';
        App.showAlert(alertEl, 'error', res.error);
        return;
      }
      output.value = res.output;
      App.showAlert(alertEl, 'success', 'Valid JSON (' + res.type + ') · ' + U.formatBytes(new TextEncoder().encode(res.output).length));
      trackComplete('json-formatter');
    }

    $('jf-format').addEventListener('click', function () { run(parseInt(indentSelect.value, 10)); });
    $('jf-minify').addEventListener('click', function () { run(0); });
    $('jf-validate').addEventListener('click', function () { run(parseInt(indentSelect.value, 10)); });
    $('jf-sample').addEventListener('click', function () {
      input.value = '{"platform":"FreeToolsHub","clientSide":true,"categories":["Image","PDF","Text","Developer","Calculators"],"toolsCount":25}';
      run(parseInt(indentSelect.value, 10));
    });
    $('jf-clear').addEventListener('click', function () {
      input.value = '';
      output.value = '';
      App.hideAlert(alertEl);
    });
    copyBtn.addEventListener('click', function () {
      if (!output.value) {
        App.showAlert(alertEl, 'error', 'Format valid JSON before copying.');
        return;
      }
      App.copyTextToClipboard(output.value, copyBtn, 'Copy Output');
    });
  }

  function initBase64Tool() {
    const input = $('b64-input');
    const output = $('b64-output');
    const alertEl = $('b64-alert');
    const copyBtn = $('b64-copy');

    $('b64-encode').addEventListener('click', function () {
      if (!input.value) {
        App.showAlert(alertEl, 'error', 'Enter plain text to encode to Base64.');
        return;
      }
      const res = U.encodeBase64(input.value);
      output.value = res.output;
      App.showAlert(alertEl, 'success', 'Encoded UTF-8 text to Base64.');
      trackComplete('base64-encoder-decoder');
    });

    $('b64-decode').addEventListener('click', function () {
      const res = U.decodeBase64(input.value);
      if (!res.ok) {
        output.value = '';
        App.showAlert(alertEl, 'error', res.error);
        return;
      }
      output.value = res.output;
      App.showAlert(alertEl, 'success', 'Decoded valid Base64 string.');
      trackComplete('base64-encoder-decoder');
    });

    $('b64-swap').addEventListener('click', function () {
      const tmp = input.value;
      input.value = output.value;
      output.value = tmp;
      App.hideAlert(alertEl);
    });

    $('b64-clear').addEventListener('click', function () {
      input.value = '';
      output.value = '';
      App.hideAlert(alertEl);
    });

    copyBtn.addEventListener('click', function () {
      if (!output.value) {
        App.showAlert(alertEl, 'error', 'No output to copy yet.');
        return;
      }
      App.copyTextToClipboard(output.value, copyBtn, 'Copy Output');
    });
  }

  function initHtmlMinifier() {
    const input = $('hm-input');
    const output = $('hm-output');
    const alertEl = $('hm-alert');
    const copyBtn = $('hm-copy');

    function runMinify() {
      const res = U.minifyHtml(input.value);
      if (!res.ok) {
        App.showAlert(alertEl, 'error', res.error);
        return;
      }
      output.value = res.output;
      $('hm-orig-size').textContent = U.formatBytes(res.originalBytes);
      $('hm-min-size').textContent = U.formatBytes(res.minifiedBytes);
      $('hm-saved').textContent = res.reductionPercent.toFixed(1) + '% (' + U.formatBytes(res.savedBytes) + ')';
      $('hm-stats').hidden = false;
      App.showAlert(alertEl, 'success', 'HTML minified while preserving preformatted, script, and style blocks.');
      trackComplete('html-minifier');
    }

    $('hm-run').addEventListener('click', runMinify);
    $('hm-sample').addEventListener('click', function () {
      input.value =
        '<!-- Header Section -->\n<header class="site-header">\n  <div class="container">\n    <h1>FreeToolsHub</h1>\n    <p>Fast, client-side utilities.</p>\n  </div>\n</header>\n<pre>  Preserved   spacing  </pre>';
      runMinify();
    });
    $('hm-clear').addEventListener('click', function () {
      input.value = '';
      output.value = '';
      $('hm-stats').hidden = true;
      App.hideAlert(alertEl);
    });
    copyBtn.addEventListener('click', function () {
      if (!output.value) {
        App.showAlert(alertEl, 'error', 'Minify HTML first before copying.');
        return;
      }
      App.copyTextToClipboard(output.value, copyBtn, 'Copy Output');
    });
  }

  function initUrlTool() {
    const input = $('url-input');
    const output = $('url-output');
    const modeSelect = $('url-mode');
    const alertEl = $('url-alert');
    const copyBtn = $('url-copy');

    $('url-encode').addEventListener('click', function () {
      const res = U.encodeUrlText(input.value, modeSelect.value);
      if (!res.ok) {
        App.showAlert(alertEl, 'error', res.error);
        return;
      }
      output.value = res.output;
      App.showAlert(alertEl, 'success', 'Encoded URL string.');
      trackComplete('url-encoder-decoder');
    });

    $('url-decode').addEventListener('click', function () {
      const res = U.decodeUrlText(input.value, modeSelect.value);
      if (!res.ok) {
        output.value = '';
        App.showAlert(alertEl, 'error', res.error);
        return;
      }
      output.value = res.output;
      App.showAlert(alertEl, 'success', 'Decoded URL string.');
      trackComplete('url-encoder-decoder');
    });

    $('url-clear').addEventListener('click', function () {
      input.value = '';
      output.value = '';
      App.hideAlert(alertEl);
    });

    copyBtn.addEventListener('click', function () {
      if (!output.value) {
        App.showAlert(alertEl, 'error', 'No output to copy.');
        return;
      }
      App.copyTextToClipboard(output.value, copyBtn, 'Copy Output');
    });
  }

  function initColorPicker() {
    const nativeInput = $('cp-native');
    const hexInput = $('cp-hex-input');
    const rRange = $('cp-r');
    const gRange = $('cp-g');
    const bRange = $('cp-b');
    const swatch = $('cp-swatch');
    const alertEl = $('cp-alert');

    function renderFromRgb(r, g, b, skipHexInput) {
      const hex = U.rgbToHex(r, g, b);
      const hsl = U.rgbToHsl(r, g, b);
      const rgbStr = 'rgb(' + r + ', ' + g + ', ' + b + ')';
      const hslStr = 'hsl(' + hsl.h + ', ' + hsl.s + '%, ' + hsl.l + '%)';

      nativeInput.value = hex;
      if (!skipHexInput) hexInput.value = hex;
      rRange.value = r;
      gRange.value = g;
      bRange.value = b;
      $('cp-r-val').textContent = r;
      $('cp-g-val').textContent = g;
      $('cp-b-val').textContent = b;

      swatch.style.backgroundColor = hex;
      $('cp-out-hex').textContent = hex;
      $('cp-out-rgb').textContent = rgbStr;
      $('cp-out-hsl').textContent = hslStr;

      const onWhite = U.contrastRatio({ r: r, g: g, b: b }, { r: 255, g: 255, b: 255 });
      const onDark = U.contrastRatio({ r: r, g: g, b: b }, { r: 25, g: 24, b: 39 });
      $('cp-contrast-white').textContent = onWhite.toFixed(2) + ':1 (' + (onWhite >= 4.5 ? 'AA Pass' : 'Below AA') + ')';
      $('cp-contrast-dark').textContent = onDark.toFixed(2) + ':1 (' + (onDark >= 4.5 ? 'AA Pass' : 'Below AA') + ')';
      App.hideAlert(alertEl);
    }

    nativeInput.addEventListener('input', function () {
      const rgb = U.hexToRgb(nativeInput.value);
      if (rgb) renderFromRgb(rgb.r, rgb.g, rgb.b, false);
    });

    hexInput.addEventListener('input', function () {
      const rgb = U.hexToRgb(hexInput.value);
      if (rgb) {
        renderFromRgb(rgb.r, rgb.g, rgb.b, true);
      } else if (hexInput.value.trim().length >= 4) {
        App.showAlert(alertEl, 'error', 'Enter a valid 3-digit or 6-digit HEX color (for example #6C4CF1).');
      }
    });

    [rRange, gRange, bRange].forEach(function (slider) {
      slider.addEventListener('input', function () {
        renderFromRgb(parseInt(rRange.value, 10), parseInt(gRange.value, 10), parseInt(bRange.value, 10), false);
      });
    });

    document.querySelectorAll('[data-copy-target]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const targetEl = $(btn.getAttribute('data-copy-target'));
        if (targetEl) App.copyTextToClipboard(targetEl.textContent, btn, 'Copy');
      });
    });

    renderFromRgb(108, 76, 241, false);
  }

  /* =====================================================================
     CATEGORY E: CALCULATORS (21–25)
     ===================================================================== */

  function initPercentageCalculator() {
    const alertEl = $('pct-alert');

    $('pct-form-1').addEventListener('submit', function (e) {
      e.preventDefault();
      const x = parseFloat($('pct1-x').value);
      const y = parseFloat($('pct1-y').value);
      const res = U.calcPercentOf(x, y);
      if (!res.ok) return App.showAlert(alertEl, 'error', res.error);
      App.hideAlert(alertEl);
      $('pct1-out').textContent = U.formatNumber(res.result, 4);
      trackComplete('percentage-calculator');
    });

    $('pct-form-2').addEventListener('submit', function (e) {
      e.preventDefault();
      const base = parseFloat($('pct2-base').value);
      const rate = parseFloat($('pct2-rate').value);
      const res = U.calcPercentIncrease(base, rate);
      if (!res.ok) return App.showAlert(alertEl, 'error', res.error);
      App.hideAlert(alertEl);
      $('pct2-out').textContent = U.formatNumber(res.result, 4) + ' (+' + U.formatNumber(res.delta, 4) + ')';
      trackComplete('percentage-calculator');
    });

    $('pct-form-3').addEventListener('submit', function (e) {
      e.preventDefault();
      const base = parseFloat($('pct3-base').value);
      const rate = parseFloat($('pct3-rate').value);
      const res = U.calcPercentDecrease(base, rate);
      if (!res.ok) return App.showAlert(alertEl, 'error', res.error);
      App.hideAlert(alertEl);
      $('pct3-out').textContent = U.formatNumber(res.result, 4) + ' (−' + U.formatNumber(res.delta, 4) + ')';
      trackComplete('percentage-calculator');
    });

    $('pct-form-4').addEventListener('submit', function (e) {
      e.preventDefault();
      const a = parseFloat($('pct4-a').value);
      const b = parseFloat($('pct4-b').value);
      const res = U.calcPercentDifference(a, b);
      if (!res.ok) return App.showAlert(alertEl, 'error', res.error);
      App.hideAlert(alertEl);
      $('pct4-out').textContent = U.formatNumber(res.percentDiff, 2) + '% (diff: ' + U.formatNumber(res.difference, 4) + ')';
      trackComplete('percentage-calculator');
    });
  }

  function initAgeCalculator() {
    const form = $('age-form');
    const dobInput = $('age-dob');
    const asOfInput = $('age-asof');
    const alertEl = $('age-alert');

    const today = new Date();
    const isoToday =
      today.getFullYear() + '-' +
      String(today.getMonth() + 1).padStart(2, '0') + '-' +
      String(today.getDate()).padStart(2, '0');
    asOfInput.value = isoToday;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const res = U.calculateAge(dobInput.value, asOfInput.value);
      if (!res.ok) {
        $('age-results').hidden = true;
        App.showAlert(alertEl, 'error', res.error);
        return;
      }
      App.hideAlert(alertEl);
      $('age-years').textContent = String(res.years);
      $('age-months').textContent = String(res.months);
      $('age-days').textContent = String(res.days);
      $('age-total-days').textContent = U.formatNumber(res.totalDays, 0);
      $('age-total-weeks').textContent = U.formatNumber(res.totalWeeks, 0);
      $('age-next-bday').textContent = res.daysToNextBirthday + ' days';
      $('age-results').hidden = false;
      trackComplete('age-calculator');
    });
  }

  function initGstCalculator() {
    const form = $('gst-form');
    const amountInput = $('gst-amount');
    const rateInput = $('gst-rate');
    const modeSelect = $('gst-mode');
    const alertEl = $('gst-alert');

    document.querySelectorAll('[data-gst-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        rateInput.value = btn.getAttribute('data-gst-preset');
        runCalc();
      });
    });

    function runCalc() {
      const res = U.calculateGst({
        amount: amountInput.value,
        rate: rateInput.value,
        mode: modeSelect.value,
      });
      if (!res.ok) {
        $('gst-results').hidden = true;
        App.showAlert(alertEl, 'error', res.error);
        return;
      }
      App.hideAlert(alertEl);
      $('gst-net').textContent = '₹' + U.formatNumber(res.netAmount, 2, 2);
      $('gst-tax').textContent = '₹' + U.formatNumber(res.gstAmount, 2, 2);
      $('gst-cgst').textContent = '₹' + U.formatNumber(res.cgst, 2, 2) + ' (' + U.formatNumber(res.rate / 2, 2) + '%)';
      $('gst-sgst').textContent = '₹' + U.formatNumber(res.sgst, 2, 2) + ' (' + U.formatNumber(res.rate / 2, 2) + '%)';
      $('gst-total').textContent = '₹' + U.formatNumber(res.totalAmount, 2, 2);
      $('gst-results').hidden = false;
      trackComplete('gst-calculator');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      runCalc();
    });
    runCalc();
  }

  function initDiscountCalculator() {
    const form = $('disc-form');
    const priceInput = $('disc-price');
    const pctInput = $('disc-pct');
    const alertEl = $('disc-alert');

    function runCalc() {
      const res = U.calculateDiscount({
        originalPrice: priceInput.value,
        discountPercent: pctInput.value,
      });
      if (!res.ok) {
        $('disc-results').hidden = true;
        App.showAlert(alertEl, 'error', res.error);
        return;
      }
      App.hideAlert(alertEl);
      $('disc-final').textContent = U.formatNumber(res.finalPrice, 2, 2);
      $('disc-saved').textContent = U.formatNumber(res.amountSaved, 2, 2);
      $('disc-pay-pct').textContent = U.formatNumber(100 - res.discountPercent, 2) + '%';
      $('disc-results').hidden = false;
      trackComplete('discount-calculator');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      runCalc();
    });
    runCalc();
  }

  function initEmiCalculator() {
    const form = $('emi-form');
    const principalInput = $('emi-principal');
    const rateInput = $('emi-rate');
    const tenureInput = $('emi-tenure');
    const unitSelect = $('emi-unit');
    const tbody = $('emi-schedule-body');
    const alertEl = $('emi-alert');

    function runCalc() {
      const res = U.calculateEmi({
        principal: principalInput.value,
        annualRate: rateInput.value,
        tenureValue: tenureInput.value,
        tenureUnit: unitSelect.value,
      });
      if (!res.ok) {
        $('emi-results').hidden = true;
        App.showAlert(alertEl, 'error', res.error);
        return;
      }
      App.hideAlert(alertEl);
      $('emi-monthly').textContent = U.formatNumber(res.emi, 2, 2);
      $('emi-interest').textContent = U.formatNumber(res.totalInterest, 2, 2);
      $('emi-total').textContent = U.formatNumber(res.totalRepayment, 2, 2);
      $('emi-months').textContent = res.months + ' months';

      tbody.innerHTML = res.yearlySummary
        .map(function (row) {
          return (
            '<tr>' +
            '<td>Year ' + row.year + '</td>' +
            '<td>' + U.formatNumber(row.principalPaid, 2, 2) + '</td>' +
            '<td>' + U.formatNumber(row.interestPaid, 2, 2) + '</td>' +
            '<td>' + U.formatNumber(row.totalPaid, 2, 2) + '</td>' +
            '<td>' + U.formatNumber(row.endingBalance, 2, 2) + '</td>' +
            '</tr>'
          );
        })
        .join('');
      $('emi-results').hidden = false;
      trackComplete('emi-calculator');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      runCalc();
    });
    runCalc();
  }

  const INIT_MAP = {
    'image-compressor': initImageCompressor,
    'image-resizer': initImageResizer,
    'jpg-to-png': initJpgToPng,
    'png-to-jpg': initPngToJpg,
    'image-cropper': initImageCropper,
    'pdf-merger': initPdfMerger,
    'pdf-splitter': initPdfSplitter,
    'pdf-compressor': initPdfCompressor,
    'pdf-rotator': initPdfRotator,
    'pdf-page-extractor': initPdfExtractor,
    'word-counter': initWordCounter,
    'case-converter': initCaseConverter,
    'text-diff-checker': initTextDiffChecker,
    'lorem-ipsum-generator': initLoremGenerator,
    'text-reverser': initTextReverser,
    'json-formatter': initJsonFormatter,
    'base64-encoder-decoder': initBase64Tool,
    'html-minifier': initHtmlMinifier,
    'url-encoder-decoder': initUrlTool,
    'color-picker': initColorPicker,
    'percentage-calculator': initPercentageCalculator,
    'age-calculator': initAgeCalculator,
    'gst-calculator': initGstCalculator,
    'discount-calculator': initDiscountCalculator,
    'emi-calculator': initEmiCalculator,
  };

  document.addEventListener('DOMContentLoaded', function () {
    const slug = document.body && document.body.getAttribute('data-tool-slug');
    if (slug && INIT_MAP[slug]) {
      INIT_MAP[slug]();
    }
  });
})();
