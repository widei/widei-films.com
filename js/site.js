// WIDEi Films v2 page script (home, work, about).
// Facts:  window.WIDEI_PROJECTS / WIDEI_PRESS  (js/projects.js, js/press.js, generated from data/)
// Words:  window.WIDEI_COPY                    (js/copy.js)
// Images: window.WIDEI_ART                     (js/art.js: id -> [w,h] of img/projects/<id>.jpg)
(function () {
  var P = window.WIDEI_PROJECTS || [], PR = window.WIDEI_PRESS || { features: [], coverage: [] };
  var C = window.WIDEI_COPY, ART = window.WIDEI_ART || {}, G = window.WIDEI_GEN;
  var still = G.still;   // always false: the motion plays whatever the system setting (see gen.js)
  var $ = function (id) { return document.getElementById(id); };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function byId(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; return null; }
  function who(p) { return (p.client || "").split(/[\/,]/)[0].trim(); }
  // What a commissioner would hire us for, read from the credit's role (same rule as the current site).
  function service(p) {
    var r = (p.role || "").toLowerCase();
    if (p.category === "post-finishing" || /grade|online|finish|post-production|time-slice/.test(r) && !/^editor/.test(r)) return "finishing";
    if (/edit/.test(r)) return "edit";
    return "production";
  }
  function art(p) {
    var d = ART[p.id]; if (!d) return null;
    // src: the full image (pop-up, opening frame); small: the 560px poster copy in img/projects/s/
    return { src: "img/projects/" + p.id + ".jpg", small: "img/projects/s/" + p.id + ".jpg", portrait: d[1] > d[0] * 1.15, whole: Math.abs(d[0] / d[1] - 2 / 3) > .03 };
  }
  var LOGOS = window.WIDEI_LOGOS || {};
  function logoHTML(name, slug) {
    return LOGOS[slug] ? '<span class="logo' + ((window.WIDEI_LOGOS_KEEP || []).indexOf(slug) > -1 ? " own" : "") + '"><img src="' + LOGOS[slug] + '" alt="' + esc(name) + '" loading="lazy"></span>' : '<span class="logo word">' + esc(name) + "</span>";
  }
  // A credit's year as [from, to]: 2012 -> [2012, 2012], "2003-2006" -> [2003, 2006]; null when undated.
  function years(v) { var m = String(v == null ? "" : v).match(/\d{4}/g); return m ? [+m[0], +(m[1] || m[0])] : null; }
  // An era's label always comes from its own years, so the two can never disagree.
  function eraLabel(c) { return c.from === c.to ? String(c.from) : c.from + "–" + c.to; }
  // An era's text: a blank line ("\n\n") in copy.js starts a new paragraph.
  function paras(t) { return t.split("\n\n").map(function (s) { return "<p>" + esc(s) + "</p>"; }).join(""); }
  // An era's photo, the same on the home timeline and on About. With a set behind it, the photo opens every picture of the set in the viewer.
  function eraFig(i) {
    var im = C.chapters[i].image, img = '<img src="' + im.src + '" alt="' + esc(im.cap) + '" loading="lazy">';
    if (im.set) {   // one item is an article to read; several are photos
      var many = im.set.length > 1;
      img = '<button type="button" class="eraset" data-set="' + i + '" aria-label="' + (many ? "See all " + im.set.length + " photos" : "Read " + esc(im.cap)) + '">' + img + "<em>" + (many ? im.set.length + " photos" : "Read") + "</em></button>";
    }
    return "<figure>" + img + "<figcaption>" + esc(im.cap) + "</figcaption></figure>";
  }
  // a credit with no client (e.g. our own film) reads as the role alone, never "Director for "
  function line(p) { var w = who(p); if (!w) return p.role === "WIDEi Films" ? "A WIDEi Films production" : p.role; return p.role === "WIDEi Films" ? "WIDEi Films, " + w : p.role + " " + C.sheet.roleFor + " " + w; }

  // Plain strings in the HTML come from the copy file: <p data-c="contact.text">.
  document.querySelectorAll("[data-c]").forEach(function (el) {
    var v = el.dataset.c.split(".").reduce(function (o, k) { return o && o[k]; }, C);
    if (v == null) throw new Error("copy.js has no entry for " + el.dataset.c);
    el.textContent = v;
  });

  // ------------------------------------------------------------------ HEADER MENU (small screens)
  // Under 721px the nav becomes a full-screen menu behind a Menu button. Without this script (or the button) the
  // three links just sit in the header row. Esc closes, Tab stays inside, focus returns to the button, and the
  // page behind does not scroll while it is open.
  (function () {
    var bar = document.querySelector("header.top"), btn = bar && bar.querySelector(".menu-btn"), nav = bar && bar.querySelector("nav");
    if (!btn || !nav) return;
    var small = window.matchMedia("(max-width: 720px)");
    bar.classList.add("has-menu");
    function set(open) {
      bar.classList.toggle("menu-on", open); document.documentElement.classList.toggle("menu-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false"); btn.textContent = open ? C.menu.close : C.menu.open;
    }
    function isOpen() { return bar.classList.contains("menu-on"); }
    set(false);
    btn.addEventListener("click", function () { set(!isOpen()); if (isOpen()) nav.querySelector("a").focus(); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", function (e) {
      if (!isOpen()) return;
      if (e.key === "Escape") { set(false); btn.focus(); return; }
      if (e.key !== "Tab") return;
      var ring = [btn].concat([].slice.call(nav.querySelectorAll("a"))), i = ring.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); ring[ring.length - 1].focus(); }
      else if (!e.shiftKey && (i === -1 || i === ring.length - 1)) { e.preventDefault(); ring[0].focus(); }
    });
    var widened = function () { if (!small.matches && isOpen()) set(false); };
    if (small.addEventListener) small.addEventListener("change", widened); else small.addListener(widened);
  })();
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // ------------------------------------------------------------------ poster (home wall, work wall)
  function posterHTML(p) {
    var a = art(p), inner;
    if (a && a.portrait) inner = '<img data-gen' + (a.whole ? ' class="whole"' : "") + ' src="' + a.small + '" alt="' + esc(p.title) + '" loading="lazy">';
    else inner = '<div class="sheet1' + (a ? "" : " bare") + '">' + (a ? '<img data-gen src="' + a.small + '" alt="' + esc(p.title) + '" loading="lazy">' : "") +
      "<div><b" + (p.title.length > 26 ? ' class="long"' : "") + ">" + esc(p.title) + '</b><span class="bill">' + esc(p.role === "WIDEi Films" ? "A WIDEi Films production" : p.role + " WIDEi Films") + "<br>" + esc(p.client) + "</span></div></div>";
    return '<button type="button" class="poster" data-reroll data-id="' + p.id + '"><span class="card">' + inner + '</span><span class="cap">' +
      esc(p.title) + "<span>" + esc(line(p)) + "</span></span></button>";
  }
  // Posters lean towards the cursor, with light moving across the sheet.
  document.addEventListener("pointermove", function (e) {
    if (still || e.pointerType === "touch") return;
    var el = e.target.closest && e.target.closest(".poster"); if (!el) return;
    var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", ((x - .5) * 10).toFixed(2) + "deg");
    el.style.setProperty("--rx", ((.5 - y) * 8).toFixed(2) + "deg");
    el.style.setProperty("--gx", (x * 100).toFixed(0) + "%");
    el.style.setProperty("--gy", (y * 100).toFixed(0) + "%");
  });
  document.addEventListener("pointerout", function (e) {
    var el = e.target.closest && e.target.closest(".poster");
    if (el && !el.contains(e.relatedTarget)) { el.style.removeProperty("--rx"); el.style.removeProperty("--ry"); }
  });

  // ------------------------------------------------------------------ project sheet
  var sheet = $("sheet");
  function openSheet(p, from) {
    var a = art(p), k = service(p);
    var press = PR.features.filter(function (f) { return f.url && f.project_ids.indexOf(p.id) > -1; })
      .map(function (f) { return { title: f.title, outlet: f.outlet, url: f.url }; })
      .concat(PR.coverage.filter(function (c) { return c.project_id === p.id; }));
    var fill = function () {
      sheet.querySelector(".art").innerHTML = a ? '<img data-gen src="' + a.src + '" alt="' + esc(p.title) + '">' : '<p class="none">' + esc(p.title) + "</p>";
      sheet.querySelector(".body").innerHTML =
        "<h2>" + esc(p.title) + "</h2>" +
        '<p class="bill" data-k="' + k + '"><i class="chip"></i>' + esc(line(p)) + "</p>" +
        '<p class="facts">' + [p.client, p.format, p.year].filter(Boolean).map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</p>" +
        '<p class="log">' + esc(C.loglines[p.id] || p.logline || "") + "</p>" +
        // awards and festival selections, from the credit's own "awards" list in data/projects.json
        (p.awards && p.awards.length ? "<h3>" + esc(C.sheet.awards) + '</h3><ul class="awards">' +
          p.awards.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul>" : "") +
        (press.length ? "<h3>" + esc(C.sheet.press) + "</h3><ul>" + press.map(function (c) {
          return '<li><a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.title) + "</a><span>" + esc(c.outlet) + "</span></li>"; }).join("") + "</ul>" : "");
      sheet.showModal();
      sheet.querySelector(".body").scrollTop = 0;
      G.attach(sheet);      // the picture resolves inside the sheet
    };
    fill();
  }
  if (sheet) {
    sheet.addEventListener("click", function (e) { if (e.target === sheet || e.target.closest(".x")) sheet.close(); });
    document.addEventListener("click", function (e) {
      var el = e.target.closest && e.target.closest("[data-id]"); if (!el) return;
      var p = byId(el.dataset.id); if (p) openSheet(p, el);
    });
  }

  // ================================================================== HOME: the brief
  // The visitor completes one sentence ("I'm making a true-crime series for Netflix") and the page
  // builds itself around it: the credits that match resolve out of noise, the broadcasters we cut
  // them for appear, and the enquiry email is written for them. Nothing here is generated: it is a
  // filter over the real credit list, presented the way a generator presents its answer.
  var briefEl = $("brief");
  if (briefEl) {
    var B = C.brief, pick = { g: "", f: "", b: "" };
    var genreOf = {};   // credit id -> every genre it is listed under (a credit can be in several)
    Object.keys(B.genreOf).forEach(function (g) { B.genreOf[g].forEach(function (id) { (genreOf[id] = genreOf[id] || []).push(g); }); });
    var isSeries = function (p) { return /\d\s*x\s*\d|series/i.test(p.format || ""); };
    // an episode we cut from a series ("50'", "55' (EP3)") is a single film and part of a series: it fits both
    var both = function (p) { return B.formatBoth.indexOf(p.id) > -1; };
    var fits = function (p, g, f, b) {
      return (!g || (genreOf[p.id] || []).indexOf(g) > -1) && (!f || both(p) || (f === "series") === isSeries(p)) &&(!b || (p.client || "").indexOf(b) > -1);
    };
    // Newest first: the hand-kept "recent" list, then the order of the credit list itself.
    var rank = {}; P.forEach(function (p, i) { rank[p.id] = 1000 + i; }); B.recent.forEach(function (id, i) { rank[id] = i; });
    var newest = P.slice().sort(function (a, b) { return rank[a.id] - rank[b.id]; });
    var find = function () {      // exact match first; if nothing, drop the broadcaster, then the format
      var tries = [[pick.g, pick.f, pick.b], [pick.g, pick.f, ""], [pick.g, "", ""], ["", "", ""]];
      for (var i = 0; i < tries.length; i++) {
        var t = tries[i], list = newest.filter(function (p) { return fits(p, t[0], t[1], t[2]); });
        if (list.length) return { list: list, exact: i === 0 };
      }
    };
    var opt = function (set, key) { for (var i = 0; i < set.length; i++) if (set[i].key === key) return set[i]; return set[0]; };
    var sets = { g: B.genres, f: B.formats, b: [{ key: "", say: B.anyBroadcaster }].concat(B.broadcasters) };
    var sentence = $("sentence"), answer = $("answer"), menu = $("menu");
    var plain = function () { return B.lead + " " + opt(sets.g, pick.g).say + " " + opt(sets.f, pick.f).say + " " + B.forWord + " " + opt(sets.b, pick.b).say + "."; };
    var token = function (t) { return '<button type="button" class="tok" data-t="' + t + '" aria-haspopup="listbox">' + esc(opt(sets[t], pick[t]).say) + "</button>"; };
    // The output frame: the top matches, one at a time, each resolving out of noise and held a few seconds.
    var out = $("out"), octx = out.getContext("2d"), outcap = $("outcap"), outList = [], outAt = 0, stopOut = null, outWait = 0, OUT_UP = [.12, .3, .52, .76, .95];
    var showOut = function () {
      clearTimeout(outWait); if (stopOut) stopOut();
      var p = outList[outAt]; if (!p || !out.clientWidth) return;
      out.width = out.clientWidth; out.height = out.clientHeight; out.parentNode.dataset.id = p.id;
      var im = new Image(), o = { mode: art(p).portrait ? "cover" : "contain", bg: "#000", max: 40 };
      var cap = function (i, t) { outcap.innerHTML = "<b>" + esc(p.title) + "</b>" + esc(line(p)) + '<i class="step">' + (i < t ? esc(B.step.replace("{n}", i).replace("{t}", t)) : "&nbsp;") + "</i>"; };
      o.onstep = cap;
      im.onload = function () {
        if (G.still) { G.draw(octx, im, out.width, out.height, 0, o); cap(1, 1); return; }
        stopOut = G.run(out, im, G.DOWN, 70, o, function () {
          if (outList.length > 1) outWait = setTimeout(function () {
            o.onstep = null; stopOut = G.run(out, im, OUT_UP, 60, o, function () { outAt = (outAt + 1) % outList.length; showOut(); });
          }, 4200);
        });
      };
      im.src = "img/projects/" + p.id + ".jpg";
    };
    var generate = function (first) {
      var r = find(), list = r.list, any = !pick.g && !pick.f && !pick.b;
      sentence.innerHTML = esc(B.lead) + " " + token("g") + " " + token("f") + " " + esc(B.forWord) + " " + token("b") + ".";
      var names = list.slice(0, 3).map(function (p) { return p.title; });
      var said = names.length > 1 ? names.slice(0, -1).join(", ") + " and " + names[names.length - 1] : names[0];
      // Untouched sentence: no answer line; how it works shows only while the cursor is on the sentence.
      briefEl.classList.toggle("any", any);
      var text = any ? "" : (!r.exact ? B.near : list.length === 1 ? B.one : B.many).replace("{n}", list.length).replace("{names}", said);
      G.stream(answer, text, first ? 45 : 32);
      // up to ten posters: credits with a picture first, newest first inside each group
      var withArt = list.filter(function (p) { return ART[p.id]; }), without = list.filter(function (p) { return !ART[p.id]; });
      var show = withArt.concat(without).slice(0, 10);
      $("posters").innerHTML = show.map(posterHTML).join("");
      G.attach($("posters"));
      var rest = list.length - show.length;
      $("more").textContent = rest > 0 ? B.more.replace("{n}", rest) : C.selected.all + " (" + P.length + ")";
      $("send").textContent = B.send;
      $("send").href = "mailto:taimur@widei-films.com?subject=" + encodeURIComponent(B.mailSubject) + "&body=" + encodeURIComponent(B.mailBody.replace("{sentence}", any ? "" : plain()));
      outList = withArt.slice(0, 6); outAt = 0; showOut();
    };
    // choosing a word in the sentence
    var closeMenu = function () { menu.hidden = true; };
    sentence.addEventListener("click", function (e) {
      var b = e.target.closest(".tok"); if (!b) return;
      var t = b.dataset.t, r = b.getBoundingClientRect(), host = briefEl.getBoundingClientRect();
      menu.innerHTML = sets[t].map(function (o) {
        return '<button type="button" role="option" data-t="' + t + '" data-k="' + esc(o.key) + '" aria-selected="' + (o.key === pick[t]) + '">' + esc(o.name || o.say) + "</button>";
      }).join("");
      menu.hidden = false;
      menu.style.left = Math.max(12, Math.min(r.left - host.left, host.width - menu.offsetWidth - 12)) + "px";
      menu.style.top = (r.bottom - host.top + 8) + "px";
      menu.querySelector("[aria-selected=true]").focus();
      e.stopPropagation();
    });
    menu.addEventListener("click", function (e) {
      var o = e.target.closest("button"); if (!o) return;
      pick[o.dataset.t] = o.dataset.k; closeMenu(); generate();
      sentence.querySelector('[data-t="' + o.dataset.t + '"]').focus();
    });
    document.addEventListener("click", function (e) { if (!menu.hidden && !menu.contains(e.target)) closeMenu(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
    window.addEventListener("resize", showOut);
    generate(true);
  }

  // ================================================================== HOME: timeline, laurels, strips
  if ($("tl")) {
    // ---- timeline, drawn to scale like an edit timeline: one column per YEAR (1990 to now), era bands
    //      on top, a ruler, then three tracks. Every credit with a year sits on its year (long runs are
    //      long clips); the hand-picked clips and milestones come from copy.js chapters. The era under the
    //      playhead fills the panel below (photo, headline, paragraph). The page's vertical scroll is never
    //      taken over: drag, swipe, the overview strip, the arrow keys or Earlier / Later move it sideways.
    var tlx = $("tlx"), tlin = $("tlin"), tlph = $("tlph"), tlmap = $("tlmap"), tlera = $("tlera");
    var T = C.timeline, CH = C.chapters, Y0 = CH[0].from, Y1 = CH[CH.length - 1].to, NY = Y1 - Y0 + 1;
    var ROW = 28, LANEPAD = 7;   // keep in step with --row in site.css
    var clips = [], placed = {};
    var add = function (lane, label, p, span, era) {
      clips.push({ lane: lane, label: label, p: p, s: span[0], e: span[1], era: era });
    };
    // hand-picked clips first: [lane, label, project id or null, optional year or "from-to"]
    CH.forEach(function (c, i) {
      c.clips.forEach(function (k) {
        var p = k[2] && byId(k[2]);
        var span = k[3] != null ? years(k[3]) : (p && years(p.year)) || [c.from, c.from];
        if (p && k[0] < 2) placed[p.id] = 1;
        add(k[0], k[1], p, span, i);
      });
    });
    // then every other dated credit, on the track its role belongs to
    P.forEach(function (p) {
      var span = years(p.year); if (!span || placed[p.id] || span[0] < Y0 || (T.skip || []).indexOf(p.id) > -1) return;
      add(service(p) === "production" ? 1 : 0, p.title, p, span, eraOf(span[0]));
    });
    function eraOf(y) { var n = 0; CH.forEach(function (c, i) { if (c.from <= y) n = i; }); return n; }
    clips.sort(function (a, b) { return a.s - b.s || (b.e - b.s) - (a.e - a.s) || a.lane - b.lane; });
    // pack each track into rows: a clip takes the first row that is free from its start year
    var rows = [[], [], []];
    clips.forEach(function (k) {
      var r = rows[k.lane], n = 0;
      while (r[n] != null && r[n] >= k.s) n++;
      r[n] = Math.min(k.e, Y1); k.row = n;
    });
    var laneH = rows.map(function (r) { return Math.max(1, r.length) * ROW + LANEPAD * 2; });
    var laneTop = [0, laneH[0], laneH[0] + laneH[1]];
    var LANE = ["e", "p", "f"], PLAY = '<svg viewBox="0 0 8 10" aria-hidden="true"><path d="M0 0 8 5 0 10z"/></svg>';

    var at = function (s, w) { return "--s:" + (s - Y0) + ";--w:" + w; };
    var html = '<div class="tl-eras">' + CH.map(function (c, i) {
      return '<button type="button" class="tl-era" data-era="' + i + '" style="' + at(c.from, c.to - c.from + 1) + '"><small>' + esc(eraLabel(c)) + "</small>" + esc(c.head) + "</button>";
    }).join("") + "</div>";
    html += '<div class="tl-ruler">';
    for (var y = Y0; y <= Y1; y++) html += '<span style="' + at(y, 1) + '">' + y + "</span>";
    html += "</div>";
    html += '<div class="tl-tracks" style="height:' + (laneTop[2] + laneH[2]) + 'px">' + [0, 1, 2].map(function (l) {
      return '<div class="tl-lane ' + LANE[l] + '" style="top:' + laneTop[l] + "px;height:" + laneH[l] + 'px"><b>' + esc(T.lanes[l]) + "</b></div>";
    }).join("");
    // one list of clips in date order, so Tab and screen readers go through the years in sequence
    html += clips.map(function (k) {
      var w = Math.min(k.e, Y1) - k.s + 1, when = k.s === k.e ? k.s : k.s + "–" + k.e;
      var style = at(k.s, w) + ";top:" + (laneTop[k.lane] + LANEPAD + k.row * ROW) + "px";
      var cls = "tclip " + LANE[k.lane];
      if (k.p) {
        var sub = (k.p.role === "WIDEi Films" ? "WIDEi Films" : k.p.role) + ", " + who(k.p);
        return '<button type="button" class="' + cls + '" data-id="' + k.p.id + '" style="' + style + '" title="' + esc(k.label + " (" + when + "), " + sub) + '" aria-label="' +
          esc(k.label + ", " + sub + ", " + when) + '"><span class="lbl">' + PLAY + "<span>" + esc(k.label) + "</span></span></button>";
      }
      // a milestone (a band, a company founded, a press piece) opens its era in the panel
      return '<button type="button" class="' + cls + ' mile" data-era="' + k.era + '" style="' + style + '" title="' + esc(k.label + " (" + when + ")") + '" aria-label="' +
        esc(k.label + ", " + when + ". " + T.toEra) + '"><span class="lbl"><span>' + esc(k.label) + "</span></span></button>";
    }).join("") + "</div>";
    tlin.innerHTML = html;
    tlin.style.setProperty("--years", NY);

    // the overview strip: the whole career at once, a window for what the timeline shows, click to jump
    tlmap.innerHTML = '<div class="map-in">' + clips.map(function (k) {
      return '<i class="' + LANE[k.lane] + '" style="left:' + ((k.s - Y0) / NY * 100).toFixed(3) + "%;width:" + ((Math.min(k.e, Y1) - k.s + 1) / NY * 100).toFixed(3) + "%;top:" + (k.lane * 7) + 'px"></i>';
    }).join("") + CH.map(function (c) { return '<em style="left:' + ((c.from - Y0) / NY * 100).toFixed(3) + '%"></em>'; }).join("") +
      '<span class="win" id="tlwin"></span></div><p>' + [1990, 2000, 2010, 2020].map(function (d) {
        return '<span style="left:' + ((d - Y0) / NY * 100).toFixed(3) + '%">' + d + "</span>"; }).join("") + "</p>";
    var win = $("tlwin"), mapIn = tlmap.querySelector(".map-in");

    var yr = function () { return tlin.querySelector(".tl-ruler span").offsetWidth; };   // px per year at this breakpoint
    var lead = function () { return tlin.querySelector(".tl-ruler span").offsetLeft; };   // width of the sticky track headers (0 on phones)
    var eraEls = tlin.querySelectorAll(".tl-era"), ticks = tlin.querySelectorAll(".tl-ruler span"), live = -1;
    // room after the last year, so the last era can come under the playhead too
    var size = function () { tlin.style.setProperty("--tail", Math.max(0, tlx.clientWidth - lead() - yr() * (Y1 - CH[CH.length - 1].from + 1)) + "px"); };
    var goYear = function (y, smooth) { tlx.scrollTo({ left: (y - Y0) * yr(), behavior: smooth ? "smooth" : "auto" }); };
    var goEra = function (i) { goYear(CH[Math.max(0, Math.min(CH.length - 1, i))].from, true); };
    var panel = function (i) {
      var c = CH[i], n = clips.filter(function (k) { return k.era === i && k.p; }).length, pic;
      if (c.image) pic = eraFig(i);
      else {
        // no photo of the era: the newest credit from these years that has a picture stands in for one
        // (a chapter's notPic lists credits that must never stand in for its era, e.g. Prince Naseem for 2000-2001)
        var k = clips.filter(function (k) { return k.era === i && k.p && art(k.p) && (c.notPic || []).indexOf(k.p.id) < 0; }).pop();
        pic = k ? '<figure><button type="button" data-id="' + k.p.id + '"><img src="' + art(k.p).small + '" alt="' + esc(k.p.title) + '" loading="lazy"></button><figcaption>' + esc(k.p.title) + "</figcaption></figure>" : '<figure class="none"><figcaption>' + esc(T.nopic) + "</figcaption></figure>";
      }
      tlera.querySelector(".era-pic").innerHTML = pic;
      tlera.querySelector(".era-txt").innerHTML = "<p class=\"era-when\">" + esc(eraLabel(c)) + (n ? "<span>" + n + " " + esc(n === 1 ? T.credit : T.credits) + "</span>" : "") + "</p><h3>" + esc(c.head) + "</h3>" + paras(c.text);
      tlera.querySelector(".era-n").textContent = (i + 1) + " / " + CH.length;
      tlera.querySelector("[data-step='-1']").disabled = i === 0;
      tlera.querySelector("[data-step='1']").disabled = i === CH.length - 1;
    };
    tlera.innerHTML = '<div class="era-pic"></div><div class="era-txt"></div><div class="era-nav"><button type="button" data-step="-1">' + esc(T.prev) +
      '</button><span class="era-n"></span><button type="button" data-step="1">' + esc(T.next) + "</button></div>";
    var scrub = function () {
      var w = yr(), y = Math.min(Y1, Y0 + Math.floor((tlx.scrollLeft + 2) / w));   // the year under the playhead
      ticks.forEach(function (t, n) { t.classList.toggle("live", n === y - Y0); });
      var i = eraOf(y);
      if (i !== live) { live = i; eraEls.forEach(function (e, n) { e.classList.toggle("live", n === i); }); panel(i); }
      var full = NY * w;
      win.style.left = (tlx.scrollLeft / full * 100).toFixed(2) + "%";
      win.style.width = Math.min(100, (tlx.clientWidth - lead()) / full * 100).toFixed(2) + "%";
      tlph.dataset.y = y;
    };
    tlx.addEventListener("scroll", scrub, { passive: true });
    window.addEventListener("resize", function () { size(); scrub(); });
    tlera.addEventListener("click", function (e) { var b = e.target.closest("[data-step]"); if (b) goEra(live + +b.dataset.step); });
    tlin.addEventListener("click", function (e) { var b = e.target.closest("[data-era]"); if (b) goEra(+b.dataset.era); });
    // Left / Right step a whole era (Home / End: first and last) instead of nudging a few pixels.
    tlx.addEventListener("keydown", function (e) {
      var to = { ArrowLeft: live - 1, ArrowRight: live + 1, Home: 0, End: CH.length - 1 }[e.key];
      if (to == null || e.altKey || e.ctrlKey || e.metaKey) return;
      e.preventDefault(); goEra(to);
    });
    // The overview strip: press or drag anywhere on it to put that year under the playhead.
    var mapDown = false, fromMap = function (e) {
      var r = mapIn.getBoundingClientRect();
      goYear(Y0 + Math.floor(Math.max(0, Math.min(.999, (e.clientX - r.left) / r.width)) * NY), false);
    };
    tlmap.addEventListener("pointerdown", function (e) { mapDown = true; tlmap.setPointerCapture(e.pointerId); fromMap(e); });
    tlmap.addEventListener("pointermove", function (e) { if (mapDown) fromMap(e); });
    tlmap.addEventListener("pointerup", function () { mapDown = false; });
    // Drag to scrub with the mouse (touch and trackpads scroll sideways natively); a drag never counts as a click.
    var dn = null;
    tlx.addEventListener("pointerdown", function (e) { if (e.pointerType === "mouse" && e.button === 0) dn = { x: e.clientX, s: tlx.scrollLeft, moved: false }; });
    window.addEventListener("pointermove", function (e) {
      if (!dn) return; var dx = e.clientX - dn.x; if (Math.abs(dx) > 5 && !dn.moved) { dn.moved = true; tlx.classList.add("drag"); }
      if (dn.moved) tlx.scrollLeft = dn.s - dx;
    });
    window.addEventListener("pointerup", function () { if (dn && dn.moved) tlx.dataset.dragged = "1"; dn = null; tlx.classList.remove("drag"); });
    tlx.addEventListener("click", function (e) { if (tlx.dataset.dragged) { e.stopPropagation(); delete tlx.dataset.dragged; } }, true);
    size(); scrub(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { size(); scrub(); });

    // ---- laurels (drawn here, not the festivals' own marks) and the two name strips
    var LEAVES = [[28, 88, -58, 4.6, 10], [19, 79, -40, 4.6, 10], [13, 67, -25, 4.6, 10], [9, 54, -12, 4.6, 10], [8, 41, 0, 4.6, 10], [9, 28, 12, 4.6, 10],
      [13, 16, 25, 4.6, 10], [19, 6, 38, 4, 9], [20, 74, -100, 4, 9], [16, 49, -80, 4, 9], [18, 24, -60, 4, 9]];
    var branch = function (cls) {
      return '<svg class="' + cls + '" viewBox="0 0 40 100" aria-hidden="true"><path class="stem" pathLength="1" d="M34 96C14 84 6 60 8 34 9 22 13 12 18 4"/>' +
        LEAVES.map(function (l, i) { return '<ellipse class="leaf" style="--i:' + i + '" rx="' + l[3] + '" ry="' + l[4] + '" transform="translate(' + l[0] + " " + l[1] + ") rotate(" + l[2] + ')"/>'; }).join("") + "</svg>";
    };
    // In the opening: one strip that runs slowly, laurels twice over so it loops without a seam.
    var laurelHTML = C.laurels.map(function (l) {
      return '<div class="laurel">' + branch("l") + "<p><small>" + esc(l.top) + "</small>" + (LOGOS[l.logo] ? logoHTML(l.name.join(" "), l.logo) + '<b class="sm">' + esc(l.name.join(" ")) + "</b>" : "<b>" + l.name.map(esc).join("<br>") + "</b>") + "<small>" + esc(l.foot) + "</small></p>" + branch("r") + "</div>";
    }).join("");
    $("laurels").innerHTML = '<div class="run">' + laurelHTML + laurelHTML.replace(/<div class="laurel">/g, '<div class="laurel" aria-hidden="true">') + "</div>";
    var seenL = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); seenL.unobserve(e.target); } }); }, { threshold: .6 });
    document.querySelectorAll(".laurel").forEach(function (el) { seenL.observe(el); });
    var runStrip = function (id, names) {   // names twice, so the strip loops without a seam
      var once = names.map(function (n) { return logoHTML(n.name, n.logo); }).join("");
      $(id).innerHTML = '<div class="run">' + once + once.replace(/<span class="logo/g, '<span aria-hidden="true" class="logo') + "</div>";
    };
    runStrip("broadcasters", C.broadcasters); runStrip("companies", C.companies);
  }

  // What we do: no page shows this block now (removed from About 2026-12-03); C.services still names the Work filters
  var services = $("services");
  if (services) services.innerHTML = C.services.map(function (s) {
    return '<div data-k="' + s.key + '"><h3><i class="chip"></i>' + esc(s.name) + "</h3><p>" + esc(s.text) + "</p></div>";
  }).join("");

  // ================================================================== WORK
  // Every credit as a poster: its still where we have one, otherwise the title set inside the frame.
  var wall = $("wall");
  if (wall) {
    var ORDER = ["edit", "finishing", "production"], NAME = {};
    C.services.forEach(function (s) { NAME[s.key] = s.name; });
    var list = [];
    ORDER.forEach(function (k) { P.forEach(function (p) { if (service(p) === k) list.push(p); }); });   // edits first, rank order inside
    $("count").textContent = P.length;
    wall.innerHTML = list.map(function (p) { return '<li data-k="' + service(p) + '">' + posterHTML(p) + "</li>"; }).join("");
    var state = { k: "all", q: "" }, filter = $("filter"), empty = $("empty");
    filter.innerHTML = ["all"].concat(ORDER).map(function (k) {
      var n = k === "all" ? P.length : list.filter(function (p) { return service(p) === k; }).length;
      return '<button type="button" data-k="' + k + '" aria-pressed="' + (k === "all") + '">' + (k === "all" ? "All" : '<i class="chip" style="width:9px;height:9px"></i>' + esc(NAME[k])) + " <i>" + n + "</i></button>";
    }).join("");
    var apply = function () {
      var q = state.q.trim().toLowerCase(), shown = 0;
      [].forEach.call(wall.children, function (li) {
        var p = byId(li.querySelector("[data-id]").dataset.id);
        var ok = (state.k === "all" || li.dataset.k === state.k) && (!q || [p.title, p.client, p.role, p.format, p.year].join(" ").toLowerCase().indexOf(q) > -1);
        li.hidden = !ok; if (ok) shown++;
      });
      [].forEach.call(filter.children, function (b) { b.setAttribute("aria-pressed", b.dataset.k === state.k); });
      empty.hidden = shown > 0;
    };
    filter.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { state.k = b.dataset.k; apply(); } });
    $("q").placeholder = C.work.search;
    $("q").addEventListener("input", function (e) { state.q = e.target.value; apply(); });
    apply();
  }

  // ================================================================== ABOUT
  var eras = $("eras");
  if (eras) {
    $("intro").innerHTML = C.about.intro.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");
    eras.innerHTML = C.chapters.map(function (c, i) {
      return '<li id="h-' + c.id + '"><p class="when">' + esc(eraLabel(c)) + "</p><div><h3>" + esc(c.head) + "</h3>" + paras(c.text) + "</div>" +
        (c.image ? eraFig(i) : "<span></span>") + "</li>";
    }).join("");

    var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    var when = function (d) {   // "1997-07-27" -> "27 July 1997", "2006-05" -> "May 2006"
      var p = String(d || "").split("-"); if (!p[0]) return "";
      return (p[2] ? +p[2] + " " : "") + (p[1] ? MONTHS[+p[1] - 1] + " " : "") + p[0];
    };
    $("features").innerHTML = PR.features.map(function (f, n) {
      var scan;
      if (f.images.length) scan = '<button type="button" class="scan" data-scan="' + n + '" aria-label="Read the ' + esc(f.outlet) + ' pages"><img src="' + esc(f.images[0]) + '" alt="' + esc(f.outlet + ": " + f.title) + '" loading="lazy">' +
        "<em>" + (f.images.length > 1 ? f.images.length + " pages" : "Read") + "</em></button>";
      else {
        var p = f.project_ids.map(byId).filter(function (x) { return x && ART[x.id]; })[0];
        scan = p ? '<div class="scan"><img src="img/projects/' + p.id + '.jpg" alt="' + esc(p.title) + '" loading="lazy"></div>' : '<div class="scan word">' + esc(f.outlet) + "</div>";
      }
      var links = [];
      // the article's full text, transcribed (press/<id>.html, made by tools/press-text-pages.mjs)
      if (f.text) links.push('<a href="' + esc(f.text) + '">' + esc(C.about.fullText) + "</a>");
      if (f.url) links.push('<a href="' + esc(f.url) + '" target="_blank" rel="noopener">Read at ' + esc(f.outlet) + "</a>");
      f.project_ids.forEach(function (id) { var p = byId(id); if (p) links.push('<button type="button" class="textlink" data-id="' + id + '" style="text-decoration:underline">' + esc(p.title) + "</button>"); });
      return '<article class="feature">' + scan + '<p class="src">' + esc([f.outlet, f.country, when(f.date)].filter(Boolean).join(", ")) + "</p><h3>" + esc(f.title) + "</h3>" +
        (f.quote ? "<blockquote>“" + esc(f.quote) + "”</blockquote>" : "") + "<p>" + esc(C.press[f.id] || f.summary) + '</p><p class="links">' + links.join("") + "</p></article>";
    }).join("");
    $("features").addEventListener("click", function (e) {
      var b = e.target.closest("[data-scan]"); if (!b) return;
      var f = PR.features[+b.dataset.scan];
      view(f.images.map(function (src, n) { return '<img src="' + esc(src) + '" alt="' + esc(f.outlet) + ", page " + (n + 1) + '">'; }).join(""));
    });

    var groups = {}, order = [];
    PR.coverage.forEach(function (c) { if (!groups[c.project_id]) { groups[c.project_id] = []; order.push(c.project_id); } groups[c.project_id].push(c); });
    $("coverage").innerHTML = order.map(function (id) {
      var p = byId(id);
      return "<h3>" + esc(p ? p.title : id) + "</h3><ul>" + groups[id].map(function (c) {
        return '<li><a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.title) + "</a><span>" + esc(c.outlet) + "</span><span>" + esc((c.date || "").slice(0, 4)) + "</span></li>";
      }).join("") + "</ul>";
    }).join("");
  }
  // ================================================================== FOR SEARCH ENGINES AND AI TOOLS
  // schema.org JSON-LD, built from the same facts the page shows (copy.js site, js/projects.js). Every page
  // describes the company and Taimur; the credits page also lists every public credit with its awards.
  // The publish step (tools/publish-v2.mjs) bakes this into the HTML, so crawlers that run no JavaScript get it.
  (function () {
    var S = C.site, orgId = S.url + "#org", personId = S.url + "#taimur-khan";
    var graph = [{
      "@type": ["Organization", "LocalBusiness"], "@id": orgId, name: S.name, url: S.url, description: S.description,
      email: S.email, foundingDate: S.founded, foundingLocation: { "@type": "Place", name: S.foundedAt },
      address: { "@type": "PostalAddress", addressLocality: S.locality, addressRegion: S.region, addressCountry: S.country },
      areaServed: "Worldwide", knowsAbout: S.services, founder: { "@id": personId }, image: S.url + "img/share.jpg"
    }, {
      "@type": "Person", "@id": personId, name: S.founder.name, jobTitle: S.founder.jobTitle, url: S.founder.url,
      sameAs: [S.founder.url], worksFor: { "@id": orgId }
    }];
    if ($("wall")) graph.push({
      "@type": "ItemList", name: S.name + " credits", itemListElement: P.filter(function (p) { return !p.confidential; }).map(function (p, i) {
        var w = { "@type": /\d\s*x\s*\d|series/i.test(p.format || "") ? "TVSeries" : "CreativeWork", name: p.title,
          description: C.loglines[p.id] || p.logline, dateCreated: p.year || undefined, genre: p.category,
          publisher: p.client ? { "@type": "Organization", name: p.client } : undefined,
          contributor: { "@type": "Person", "@id": personId, name: S.founder.name, roleName: p.role } };
        if (p.awards && p.awards.length) w.award = p.awards;
        return { "@type": "ListItem", position: i + 1, item: w };
      })
    });
    var old = document.getElementById("ld-site"); if (old) old.remove();   // the baked copy is replaced, never doubled
    var s = document.createElement("script"); s.type = "application/ld+json"; s.id = "ld-site";
    s.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
    document.head.appendChild(s);

    // Cloudflare Web Analytics: no cookies, so no consent banner. Loads only once a token is set in copy.js.
    if (S.analyticsToken && !document.querySelector('script[src*="cloudflareinsights"]')) {
      var a = document.createElement("script"); a.defer = true; a.src = "https://static.cloudflareinsights.com/beacon.min.js";
      a.setAttribute("data-cf-beacon", JSON.stringify({ token: S.analyticsToken })); document.head.appendChild(a);
    }
  })();

  // ================================================================== ENQUIRY
  // "Have a film that needs an editor?" on every page: name (required), email (required, so we can reply), message.
  // It POSTs JSON to the Apps Script web app in C.contact.endpoint (apps-script/widei-enquiries/Code.gs), which adds
  // a row to the enquiries Sheet and emails Taimur. text/plain keeps it a "simple" request, so no CORS preflight.
  // Until the endpoint is set, Send opens the visitor's email app with the same details instead.
  var enq = $("enquiry");
  if (enq) {
    var K = C.contact;
    enq.innerHTML =
      '<label><span>' + esc(K.name) + '</span><input name="name" autocomplete="name" required></label>' +
      '<label><span>' + esc(K.email) + '</span><input name="email" type="email" autocomplete="email" required></label>' +
      '<label class="wide"><span>' + esc(K.message) + '</span><textarea name="message" rows="4" placeholder="' + esc(K.hint) + '"></textarea></label>' +
      // a field people never see: anything that fills it in is a bot, and is dropped quietly
      '<label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>' +
      '<p class="enquiry-act"><button class="btn" type="submit">' + esc(K.send) + '</button><span class="enquiry-status" role="status" aria-live="polite"></span></p>';
    var status = enq.querySelector(".enquiry-status"), sendBtn = enq.querySelector("button");
    enq.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = function (n) { return enq.elements[n].value.trim(); };
      var d = { name: v("name"), email: v("email"), message: v("message"), page: location.pathname };
      var badName = !d.name, badMail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email);
      enq.elements.name.setAttribute("aria-invalid", badName); enq.elements.email.setAttribute("aria-invalid", badMail);
      if (badName || badMail) { status.textContent = K.missing; (badName ? enq.elements.name : enq.elements.email).focus(); return; }
      if (v("website")) { enq.reset(); status.textContent = K.thanks; return; }
      if (!K.endpoint) {
        var mail = "mailto:taimur@widei-films.com?subject=" + encodeURIComponent(K.mailSubject.replace("{name}", d.name)) +
          "&body=" + encodeURIComponent(d.message + "\n\n" + d.name + "\n" + d.email);
        enq.dataset.mailto = mail; location.href = mail; return;
      }
      sendBtn.disabled = true; status.textContent = K.sending;
      fetch(K.endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(d) })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (!res.ok) throw new Error(res.error || "not saved");
          enq.reset(); status.textContent = K.thanks;
        })
        .catch(function (err) { console.error("enquiry not sent:", err); status.textContent = K.failed; })
        .then(function () { sendBtn.disabled = false; });
    });
  }

  // ================================================================== VIEWER
  // One full-screen viewer for press pages (About) and an era's photo set (home timeline and About).
  // A click anywhere but on a picture closes it.
  var viewer = $("viewer");
  function view(html) { viewer.querySelector(".pages").innerHTML = html; viewer.showModal(); viewer.scrollTop = 0; }
  if (viewer) {
    viewer.addEventListener("click", function (e) { if (e.target.tagName !== "IMG") viewer.close(); });
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-set]"); if (!b) return;
      view(C.chapters[+b.dataset.set].image.set.map(function (p) {
        return '<figure><img src="' + esc(p.src) + '" alt="' + esc(p.cap) + '"><figcaption>' + esc(p.cap) + "</figcaption></figure>";
      }).join(""));
    });
  }

  // Pictures resolve out of noise as they come into view; section titles stream in word by word.
  G.attach(document);
  if (!G.still && "IntersectionObserver" in window) {
    var heads = new IntersectionObserver(function (es) { es.forEach(function (e) {
      if (e.isIntersecting) { heads.unobserve(e.target); G.stream(e.target, e.target.dataset.say, 75); } }); }, { threshold: .6 });
    document.querySelectorAll(".head h2, .contact h2, .tlx-head h2").forEach(function (h) {
      h.dataset.say = h.textContent; h.style.minHeight = h.offsetHeight + "px"; h.textContent = ""; heads.observe(h); });
  }
})();
