// WIDEi Films v2: the "generated" look.
// Pictures on this site arrive the way a generated image does: out of noise, in steps, from coarse
// blocks down to the finished frame. The pictures themselves are real stills; only the arrival is
// borrowed. Plain 2D canvas (no WebGL, no pixel read-back), so it also works opened from disk.
window.WIDEI_GEN = (function () {
  // The motion is the design, so it plays whatever the system's "reduce motion" setting says (owner's
  // ruling 2026-12-02: Windows with animation effects off was showing a still, list-only site).
  var still = false;

  // One sheet of soft, near-grey noise, reused everywhere at a moving offset.
  var N = 256, noise = document.createElement("canvas");
  noise.width = noise.height = N;
  (function () {
    var c = noise.getContext("2d"), d = c.createImageData(N, N);
    for (var i = 0; i < d.data.length; i += 4) {
      var v = Math.random() * 255;
      d.data[i] = v + (Math.random() - .5) * 60; d.data[i + 1] = v + (Math.random() - .5) * 60; d.data[i + 2] = v + (Math.random() - .5) * 60; d.data[i + 3] = 255;
    }
    c.putImageData(d, 0, 0);
  })();
  var tmp = document.createElement("canvas"), tx = tmp.getContext("2d");

  // Put a picture into a W x H box. mode "cover" or "contain"; py = vertical anchor (0 top, 1 bottom).
  function place(c, src, W, H, o) {
    var sw = src.naturalWidth || src.width, sh = src.naturalHeight || src.height; if (!sw) return;
    var s = (o.mode === "contain" ? Math.min : Math.max)(W / sw, H / sh) * (o.zoom || 1), w = sw * s, h = sh * s;
    c.drawImage(src, (W - w) / 2, (H - h) * (o.py == null ? .5 : o.py), w, h);
  }

  // Draw src at a noise level: 1 = nothing but coarse noise, 0 = the finished picture.
  // The noise pattern changes about twelve times a second, not every frame, so it steps instead of boiling.
  function draw(ctx, src, W, H, lvl, o) {
    o = o || {};
    if (lvl < .01) {
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
      ctx.fillStyle = o.bg || "#000"; ctx.fillRect(0, 0, W, H);
      if (src) place(ctx, src, W, H, o);
      return;
    }
    var block = Math.max(1, Math.round(Math.pow(lvl, 1.35) * (o.max || 56)));
    var w = Math.max(2, Math.ceil(W / block)), h = Math.max(2, Math.ceil(H / block));
    tmp.width = w; tmp.height = h;
    tx.imageSmoothingEnabled = true; tx.fillStyle = o.bg || "#000"; tx.fillRect(0, 0, w, h);
    if (src) place(tx, src, w, h, o);
    var seed = Math.floor(performance.now() / 85) + (o.seed || 0), nw = Math.min(w, N), nh = Math.min(h, N);
    tx.globalAlpha = Math.min(1, lvl * 1.08);
    tx.drawImage(noise, (seed * 73) % (N - nw + 1), (seed * 151) % (N - nh + 1), nw, nh, 0, 0, w, h);
    tx.globalAlpha = 1;
    if (o.dim) { tx.fillStyle = "rgba(0,0,0," + o.dim + ")"; tx.fillRect(0, 0, w, h); }
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(tmp, 0, 0, w, h, 0, 0, W, H);
  }

  var DOWN = [1, .86, .73, .61, .5, .4, .31, .23, .16, .1, .055, .02, 0];   // noise to picture
  var REROLL = [.42, .3, .2, .12, .05, 0];                                   // a quick second pass on hover

  // Step a canvas through a list of levels. Returns a function that stops it.
  function run(canvas, src, levels, ms, o, done) {
    var i = 0, ctx = canvas.getContext("2d"), t;
    (function step() {
      draw(ctx, src, canvas.width, canvas.height, levels[i], o);
      if (o && o.onstep) o.onstep(i + 1, levels.length);
      if (++i < levels.length) t = setTimeout(step, ms); else if (done) done();
    })();
    return function () { clearTimeout(t); };
  }

  // Cover an <img> with a canvas that starts as noise and resolves into it when it scrolls into view.
  // The image stays in the page underneath (for sharpness and for anyone without canvas).
  var seen = "IntersectionObserver" in window && new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { seen.unobserve(e.target); reveal(e.target); } });
  }, { threshold: .25 });
  function fit(img) {
    var c = img._gen;
    c.width = Math.max(2, img.offsetWidth); c.height = Math.max(2, img.offsetHeight);
    c.style.cssText = "position:absolute;pointer-events:none;transition:opacity .25s;left:" + img.offsetLeft + "px;top:" + img.offsetTop + "px;width:" + img.offsetWidth + "px;height:" + img.offsetHeight + "px";
    return { mode: getComputedStyle(img).objectFit === "contain" ? "contain" : "cover", bg: "#000" };
  }
  function reveal(img, levels) {
    var go = function () {
      var o = fit(img); img._gen.style.opacity = 1;
      if (img._stop) img._stop();
      img._stop = run(img._gen, img, levels || DOWN, levels ? 45 : 60, o, function () { img._gen.style.opacity = 0; });
    };
    if (img.complete && img.naturalWidth) go(); else img.addEventListener("load", go, { once: true });
  }
  function attach(root) {
    if (still || !seen) return;
    (root || document).querySelectorAll("img[data-gen]").forEach(function (img) {
      if (img._gen) return;
      img._gen = document.createElement("canvas");
      img.parentNode.insertBefore(img._gen, img.nextSibling);
      var o = fit(img);
      draw(img._gen.getContext("2d"), null, img._gen.width, img._gen.height, 1, { bg: "#000", dim: .45 });
      seen.observe(img);
    });
  }
  // Hovering a picture gives it a quick second pass.
  document.addEventListener("pointerover", function (e) {
    if (still || e.pointerType === "touch") return;
    var host = e.target.closest && e.target.closest("[data-reroll]");
    if (!host || host.contains(e.relatedTarget)) return;
    var img = host.querySelector("img[data-gen]");
    if (img && img._gen && img.complete && img.naturalWidth) reveal(img, REROLL);
  });

  // Text that arrives word by word, the way a model writes, with a caret that leaves when it is done.
  function stream(el, text, ms) {
    if (el._stream) clearInterval(el._stream);
    if (still) { el.textContent = text; return; }
    var words = String(text).split(" "), i = 0;
    el.textContent = "";
    var caret = document.createElement("i"); caret.className = "caret"; el.appendChild(caret);
    el._stream = setInterval(function () {
      el.insertBefore(document.createTextNode((i ? " " : "") + words[i]), caret);
      if (++i >= words.length) { clearInterval(el._stream); el._stream = 0; setTimeout(function () { if (caret.parentNode === el) el.removeChild(caret); }, 600); }
    }, ms || 70);
  }

  return { still: still, draw: draw, run: run, attach: attach, reveal: reveal, stream: stream, DOWN: DOWN };
})();
