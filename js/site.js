(function () {
  "use strict";
  var AB = window.AB || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k]; else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { n.appendChild(c); });
    return n;
  }

  // Footer and shared links
  $$("[data-yt]").forEach(function (a) { a.href = AB.youtube; });
  $$("[data-ig]").forEach(function (a) { a.href = AB.instagram; });
  $$("[data-shop]").forEach(function (a) { a.href = AB.shopBase; });
  $$("[data-phone]").forEach(function (p) {
    var d = String(AB.phone || "").replace(/\D/g, "");
    if (d.length !== 10) return;
    var a = $("a", p);
    a.href = "tel:+1" + d;
    a.textContent = "(" + d.slice(0, 3) + ") " + d.slice(3, 6) + "-" + d.slice(6);
    p.hidden = false;
  });
  var bar = $(".bar");
  if (bar && !$(".select")) {
    var onScroll = function () { bar.classList.toggle("solid", window.scrollY > 40); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  // ---------- Home: character select ----------
  var select = $(".select");
  if (select) {
    var panels = $$(".panel", select);
    var canHover = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
    var reduce = window.matchMedia("(prefers-reduced-motion:reduce)").matches;

    // Watch panel: a wall of the newest video thumbnails, three reels drifting.
    var wall = $("[data-mosaic]", select);
    if (wall) {
      var vl = (AB.videos || []).slice(0, 10);
      for (var c = 0; c < 3 && vl.length; c++) {
        var col = el("div", { class: "reel" });
        var order = vl.slice((c * 3) % vl.length).concat(vl.slice(0, (c * 3) % vl.length));
        order.concat(order).forEach(function (v) {
          col.appendChild(el("img", { src: "img/yt-" + v.id + ".jpg", alt: "" }));
        });
        wall.appendChild(col);
      }
    }

    var activate = function (p) {
      panels.forEach(function (x) {
        var on = x === p;
        x.classList.toggle("active", on);
        var v = $("video", x);
        if (!v) return;
        if (on && !reduce) {
          if (!v.src) v.src = v.getAttribute("data-src");
          var pr = v.play();
          if (pr && pr.then) pr.then(function () { v.classList.add("on"); }).catch(function () {});
        } else { v.pause(); }
      });
      select.classList.toggle("has-active", !!p);
    };

    panels.forEach(function (p) {
      if (canHover) {
        p.addEventListener("mouseenter", function () { activate(p); });
      } else {
        // Phone: first tap opens the band, second tap goes in.
        p.addEventListener("click", function (e) {
          if (!p.classList.contains("active")) { e.preventDefault(); activate(p); }
        });
      }
      // Keyboard on a computer: tabbing to a panel opens it. On touch, a tap
      // also focuses the panel, so focus must not count as the first tap.
      if (canHover) p.addEventListener("focus", function () { activate(p); });
    });
    if (canHover) select.addEventListener("mouseleave", function () { activate(null); });
    // Coming back with the browser's back button: reset the screen.
    window.addEventListener("pageshow", function () { activate(null); });
  }

  // ---------- Watch ----------
  function videoCard(v) {
    var thumb = el("img", { src: "img/yt-" + v.id + ".jpg", alt: "", loading: "lazy" });
    // A film added by hand may not have a saved thumbnail yet: fall back to YouTube's.
    thumb.addEventListener("error", function () {
      if (thumb.getAttribute("data-fb")) { thumb.remove(); return; }
      thumb.setAttribute("data-fb", "1");
      thumb.src = "https://i.ytimg.com/vi/" + encodeURIComponent(v.id) + "/hqdefault.jpg";
    });
    var frame = el("button", { class: "frame", type: "button", "aria-label": "Play " + v.title },
      [thumb, el("span", { class: "play" })]);
    frame.addEventListener("click", function () {
      var f = el("iframe", {
        src: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.id) + "?autoplay=1&rel=0",
        title: v.title, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowfullscreen: ""
      });
      frame.parentNode.replaceChild(el("div", { class: "frame" }, [f]), frame);
    });
    var kids = [frame];
    // Optional write-up (Book page): a short label, then paragraphs. Without it the card is unchanged.
    var about = (v.about || []).filter(function (t) { return String(t).trim(); });
    if (about.length && v.tag) kids.push(el("span", { class: "tag", text: v.tag }));
    kids.push(el("h3", { text: v.title }));
    if (about.length) {
      kids.push(el("div", { class: "about" }, about.map(function (t) { return el("p", { text: t }); })));
    }
    kids.push(el("p", {}, [el("a", { href: "https://www.youtube.com/watch?v=" + encodeURIComponent(v.id), rel: "noopener", text: "Watch on YouTube" })]));
    return el("article", { class: "vid" + (about.length ? " has-about" : "") }, kids);
  }
  [["#videos", "#videos-wrap", AB.videos], ["#films", "#films-wrap", AB.films], ["#work", "#work-wrap", AB.work]].forEach(function (g) {
    var box = $(g[0]), wrap = $(g[1]), list = g[2] || [];
    if (!box) return;
    wrap.hidden = !list.length;
    list.forEach(function (v) { box.appendChild(videoCard(v)); });
  });

  // ---------- Shop ----------
  var grid = $("#products");
  if (grid) {
    (AB.products || []).forEach(function (p) {
      var price = (p.flat ? "$" : "From $") + p.from;
      var card = el("a", { class: "prod", href: AB.shopBase + "/products/" + p.handle, rel: "noopener" }, [
        el("div", { class: "ph" }, [
          el("img", { src: "img/" + p.img + "-1.jpg", alt: p.line + " " + p.name, loading: "lazy" }),
          el("img", { class: "alt", src: "img/" + p.img + "-2.jpg", alt: "", loading: "lazy" })
        ]),
        el("div", { class: "meta" }, [
          el("span", { class: "line", text: p.line }),
          el("h3", { text: p.name }),
          el("span", { class: "opts", text: p.opts }),
          el("div", { class: "row" }, [
            el("span", { class: "price", text: price }),
            el("span", { class: "go", text: "Buy" })
          ])
        ])
      ]);
      grid.appendChild(card);
    });
  }

  // ---------- Book: free call ----------
  // Our own calendar and time buttons, filled from Cal.com's public list of open
  // times. Picking a time opens Cal's booking form for that exact time, so the
  // booking itself always goes through Cal. If the open times can't be loaded,
  // Cal's full calendar shows instead. With no calLink in config.js, nothing
  // shows and "Call or text" leads.
  var calLink = String(AB.calLink || "").trim().replace(/^https?:\/\/cal\.com\//, "");
  var booker = $("#booker"), calBox = $("#cal");
  var canBook = !!(calLink && booker);
  var aboutCall = ""; // the offer they tapped; it rides along into the booking form
  $$("[data-book]").forEach(function (a) { if (canBook) a.hidden = false; });
  $$("[data-cal-page]").forEach(function (a) { a.href = "https://cal.com/" + calLink; });

  function loadCal() {
    if (window.Cal && window.Cal.ns && window.Cal.ns.call) return;
    // Cal's own loader (from the Embed button in Cal.com), unchanged.
    (function (C, A, L) { var p = function (a, ar) { a.q.push(ar); }; var d = C.document; C.Cal = C.Cal || function () { var cal = C.Cal; var ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { var api = function () { p(api, arguments); }; var namespace = ar[1]; api.q = api.q || []; if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); } else p(cal, ar); return; } p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
    Cal("init", "call", { origin: "https://app.cal.com" });
    Cal.ns.call("ui", {
      theme: "dark",
      cssVarsPerTheme: { dark: { "cal-brand": "#e8b53a", "cal-brand-text": "#0a0a0b", "cal-bg": "#131315" } },
      hideEventTypeDetails: true,
      layout: "month_view"
    });
  }

  // Fallback: Cal's whole calendar, as Cal draws it.
  function fullCal() {
    if (!calBox) return;
    booker.hidden = true; calBox.hidden = false;
    loadCal();
    Cal.ns.call("inline", { elementOrSelector: "#cal", config: { layout: "month_view", theme: "dark" }, calLink: calLink });
    var fall = $(".calfall"), ready = false;
    Cal.ns.call("on", { action: "linkReady", callback: function () { ready = true; if (fall) fall.hidden = true; } });
    setTimeout(function () { if (!ready && fall) fall.hidden = false; }, 12000);
  }

  if (canBook) {
    booker.hidden = false;
    loadCal();
    var parts = calLink.split("/"), user = parts[0], slug = parts[1] || "";
    var tz = "America/New_York";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || tz; } catch (e) {}
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    var keyOf = function (d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var view = new Date(today.getFullYear(), today.getMonth(), 1);
    var maxView = new Date(today.getFullYear(), today.getMonth() + 3, 1);
    var slots = {}, picked = null, loaded = {}, failed = false;
    var daysEl = $(".bk-days", booker), monthEl = $(".bk-month", booker);
    var dayEl = $(".bk-day", booker), timesEl = $(".bk-times", booker);
    var formBox = $(".bk-form", booker), pickBox = $(".bk-pick", booker);
    var fmtTime = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: tz });
    var fmtDay = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });
    var fmtMonth = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" });
    var dayOfKey = function (k) { return new Date(k + "T12:00:00Z"); };
    try {
      var tzName = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "long" }).formatToParts(new Date())
        .filter(function (x) { return x.type === "timeZoneName"; })[0].value;
      $(".bk-tz", booker).textContent = "Times are in your time zone (" + tzName + ").";
    } catch (e) {}

    var fetchMonth = function (m) {
      var mk = keyOf(m).slice(0, 7);
      if (loaded[mk]) return Promise.resolve();
      var from = m < today ? new Date() : m;
      var to = new Date(m.getFullYear(), m.getMonth() + 1, 1);
      var url = "https://api.cal.com/v2/slots?username=" + encodeURIComponent(user) + "&eventTypeSlug=" + encodeURIComponent(slug) +
        "&start=" + encodeURIComponent(from.toISOString()) + "&end=" + encodeURIComponent(to.toISOString()) + "&timeZone=" + encodeURIComponent(tz);
      return fetch(url, { headers: { "cal-api-version": "2024-09-04" } })
        .then(function (r) { if (!r.ok) throw new Error("slots " + r.status); return r.json(); })
        .then(function (j) {
          var data = (j && j.data) || {};
          Object.keys(data).forEach(function (k) { slots[k] = (data[k] || []).map(function (s) { return s.start; }); });
          loaded[mk] = true;
        });
    };

    var drawTimes = function () {
      timesEl.innerHTML = "";
      if (!picked) { dayEl.textContent = "No open times this month."; return; }
      dayEl.textContent = fmtDay.format(dayOfKey(picked));
      (slots[picked] || []).forEach(function (iso) {
        var b = el("button", { type: "button", class: "bk-time", text: fmtTime.format(new Date(iso)) });
        b.addEventListener("click", function () { openForm(picked, iso); });
        timesEl.appendChild(b);
      });
    };

    var drawMonth = function () {
      monthEl.textContent = fmtMonth.format(view);
      $$(".bk-nav", booker).forEach(function (b) {
        var d = +b.getAttribute("data-dir");
        b.disabled = d < 0 ? view <= new Date(today.getFullYear(), today.getMonth(), 1) : view >= maxView;
      });
      daysEl.innerHTML = "";
      var lead = view.getDay(), n = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
      for (var i = 0; i < lead; i++) daysEl.appendChild(el("span", { class: "bk-gap" }));
      for (var d = 1; d <= n; d++) {
        var k = keyOf(new Date(view.getFullYear(), view.getMonth(), d));
        var open = !!(slots[k] && slots[k].length);
        var b = el("button", { type: "button", class: "bk-d" + (open ? " open" : "") + (k === picked ? " sel" : "") + (k === keyOf(today) ? " today" : ""), text: String(d) });
        b.setAttribute("aria-label", fmtDay.format(dayOfKey(k)) + (open ? ", " + slots[k].length + " open times" : ", no open times"));
        if (k === picked) b.setAttribute("aria-pressed", "true");
        if (!open) b.disabled = true;
        (function (key) { b.addEventListener("click", function () { picked = key; drawMonth(); drawTimes(); }); })(k);
        daysEl.appendChild(b);
      }
    };

    var showMonth = function (keepPick) {
      booker.classList.add("loading");
      dayEl.textContent = "Loading open times…"; timesEl.innerHTML = "";
      drawMonth();
      return fetchMonth(view).then(function () {
        booker.classList.remove("loading");
        if (!keepPick || !(slots[picked] || []).length) {
          picked = null;
          Object.keys(slots).sort().some(function (k) {
            if (k.slice(0, 7) === keyOf(view).slice(0, 7) && slots[k].length) { picked = k; return true; }
          });
        }
        drawMonth(); drawTimes();
      });
    };

    var openForm = function (key, iso) {
      var utc = new Date(iso).toISOString();
      $(".bk-when", booker).textContent = fmtDay.format(dayOfKey(key)) + " at " + fmtTime.format(new Date(iso));
      $(".bk-change", booker).hidden = false;
      pickBox.hidden = true; formBox.hidden = false;
      var frame = $(".bk-frame", booker); frame.innerHTML = "";
      var holder = el("div", { id: "bk-f" + Date.now() }); frame.appendChild(holder);
      var cfg = { layout: "month_view", theme: "dark", date: key, slot: utc };
      if (aboutCall) cfg.notes = "Asking about: " + aboutCall + ". More about it: ";
      Cal.ns.call("inline", {
        elementOrSelector: "#" + holder.id,
        config: cfg,
        calLink: calLink + "?date=" + key + "&slot=" + encodeURIComponent(utc)
      });
      formBox.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    $(".bk-change", booker).addEventListener("click", function () {
      formBox.hidden = true; $(".bk-frame", booker).innerHTML = ""; pickBox.hidden = false;
      loaded = {}; slots = {};
      showMonth(true).catch(fullCal);
      booker.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    Cal.ns.call("on", { action: "bookingSuccessful", callback: function () {
      $(".bk-when", booker).textContent = "You're booked for " + $(".bk-when", booker).textContent + ". I'll call you then. The details are in your email.";
      $(".bk-change", booker).hidden = true;
    } });
    $$(".bk-nav", booker).forEach(function (b) {
      b.addEventListener("click", function () {
        view = new Date(view.getFullYear(), view.getMonth() + (+b.getAttribute("data-dir")), 1);
        showMonth(false).catch(fullCal);
      });
    });
    showMonth(false).then(function () {
      // Nothing open this month (late in the month): jump to next month once.
      if (!picked && view < maxView) { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); return showMonth(false); }
    }).catch(fullCal);
  }
  var tel = $("[data-tel]");
  if (tel) {
    var d = String(AB.phone || "").replace(/\D/g, "");
    if (d.length === 10) {
      tel.href = "tel:+1" + d;
      $("span", tel).textContent = "(" + d.slice(0, 3) + ") " + d.slice(3, 6) + "-" + d.slice(6);
      tel.classList.toggle("ghost", canBook);
      tel.hidden = false;
    }
  }
  var bookSec = $("#book");
  if (bookSec) {
    var still = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    $$("[data-svc]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        aboutCall = a.getAttribute("data-svc");
        var line = $("#about-call");
        if (line) { line.textContent = "Calling about: " + aboutCall; line.hidden = false; }
        bookSec.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
        bookSec.classList.remove("flash"); void bookSec.offsetWidth; bookSec.classList.add("flash");
      });
    });
  }
})();
