/* mossls — rendering, i18n and interactions */
(function () {
  "use strict";

  var DATA = window.MOSSLS || { products: [], categories: [], members: [] };
  var LANGS = window.I18N_LANGS || [];
  var I18N = window.I18N || {};
  var DEFAULT_LANG = "zh";
  var STORE_KEY = "mossls.lang";
  var THEME_KEY = "mossls.theme";
  var REPO_ROOT = "https://github.com/";

  var lang = DEFAULT_LANG;
  var io = null;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ESC[c]; }); }

  function t(key, vars) {
    var d = I18N[lang] || {};
    var s = d[key];
    if (s == null) s = (I18N[DEFAULT_LANG] || {})[key];
    if (s == null) return key;
    if (vars) {
      Object.keys(vars).forEach(function (k) { s = s.split("{" + k + "}").join(vars[k]); });
    }
    return s;
  }

  function pName(p) { return (p.names && p.names[lang]) || p.name; }
  function pTagline(p) { return (p.tagline && (p.tagline[lang] || p.tagline.en)) || ""; }
  function pDesc(p) { return (p.desc && (p.desc[lang] || p.desc.en)) || ""; }
  function pIndex(p) { return DATA.products.indexOf(p) + 1; }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function catOf(p) {
    return DATA.categories.filter(function (c) { return c.id === p.category; })[0] || DATA.categories[0];
  }
  function repoURL(p) {
    return REPO_ROOT + (p.org || DATA.orgLabel || "KOGGUA-EDIT") + "/" + p.repo;
  }
  function releaseURL(p) { return p.releasesPage || (repoURL(p) + "/releases/latest"); }

  var ICON_ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var ICON_DOWN = '<svg class="btn__ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12M6 10l6 6 6-6M5 20h14"/></svg>';

  /* ---------------- language ---------------- */

  function normalize(code) {
    if (!code) return null;
    var c = String(code).toLowerCase();
    if (c === "zh" || c.indexOf("zh-") === 0) return "zh";
    var base = c.split("-")[0];
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === base) return base;
    return null;
  }

  function resolveLang() {
    var fromUrl = null, saved = null, detected = null;
    try { fromUrl = normalize(new URLSearchParams(location.search).get("lang")); } catch (e) {}
    try { saved = normalize(localStorage.getItem(STORE_KEY)); } catch (e) {}
    var nav = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""]);
    for (var i = 0; i < nav.length; i++) {
      detected = normalize(nav[i]);
      if (detected) break;
    }
    return fromUrl || saved || detected || DEFAULT_LANG;
  }

  function applyLang(next) {
    lang = normalize(next) || DEFAULT_LANG;
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
    var meta = LANGS.filter(function (l) { return l.code === lang; })[0] || { dir: "ltr" };
    document.documentElement.lang = lang;
    document.documentElement.dir = meta.dir === "rtl" ? "rtl" : "ltr";
    document.title = t("meta.title");
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t("meta.desc"));

    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    $$("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });

    updateLangButton();
    renderNavLists();
    renderMarquee();
    renderHeroMeta();

    var page = document.body.getAttribute("data-page");
    if (page === "home") renderHome();
    if (page === "all") renderAllPage();
    if (page === "product") renderProduct();
    if (page === "team") renderTeam();
    requestAnimationFrame(refreshAllPills);
  }

  function setLang(code) {
    applyLang(code);
    try {
      var url = new URL(location.href);
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
    } catch (e) {}
  }

  function updateLangButton() {
    var cur = LANGS.filter(function (l) { return l.code === lang; })[0];
    var label = $("#langCurrent");
    var code = $("#langCode");
    if (label && cur) label.textContent = cur.label;
    if (code) code.textContent = lang.toUpperCase();
    $$("#langMenu [data-lang]").forEach(function (b) {
      b.setAttribute("aria-selected", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
  }

  function renderLangMenu() {
    var menu = $("#langMenu");
    if (!menu) return;
    menu.innerHTML = LANGS.map(function (l) {
      return '<li><button type="button" class="lang__opt" role="option" aria-selected="false" data-lang="' +
        l.code + '"><span>' + esc(l.label) + '</span><span class="lang__code">' + l.code.toUpperCase() + "</span></button></li>";
    }).join("");
    menu.addEventListener("click", function (e) {
      var b = e.target.closest("[data-lang]");
      if (!b) return;
      setLang(b.getAttribute("data-lang"));
      closeLangMenu();
    });
  }

  function closeLangMenu() {
    var box = $("#lang"), btn = $("#langBtn");
    if (box) box.classList.remove("is-open");
    if (btn) btn.setAttribute("aria-expanded", "false");
  }

  /* ---------------- header ---------------- */

  function renderNavLists() {
    DATA.categories.forEach(function (cat) {
      var host = $('[data-nav-list="' + cat.id + '"]');
      if (!host) return;
      var items = DATA.products.filter(function (p) { return p.category === cat.id; });
      host.innerHTML = items.map(function (p) {
        return '<a class="pitem" href="product.html?id=' + encodeURIComponent(p.id) + '">' +
          '<span class="pitem__dot" style="background:' + cat.accent + '"></span>' +
          '<span><span class="pitem__name">' + esc(pName(p)) + "</span>" +
          '<span class="pitem__desc">' + esc(pTagline(p)) + "</span></span>" +
        "</a>";
      }).join("") +
      '<a class="pitem__more" href="all.html?cat=' + encodeURIComponent(cat.id) + '">' + esc(t("nav.viewAll")) + " →</a>";
    });
  }

  function closeNavItems() {
    $$(".navitem").forEach(function (item) {
      item.classList.remove("is-open");
      var btn = $(".navitem__btn", item);
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  function initHeader() {
    var menu = $("#navMenu");
    var burger = $("#burger");
    if (burger && menu) {
      burger.addEventListener("click", function () {
        var open = menu.classList.toggle("is-open");
        burger.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    $$(".navitem__btn").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        var item = btn.closest(".navitem");
        var open = item.classList.contains("is-open");
        closeNavItems();
        item.classList.toggle("is-open", !open);
        btn.setAttribute("aria-expanded", open ? "false" : "true");
      });
    });

    var langBox = $("#lang"), langBtn = $("#langBtn");
    if (langBox && langBtn) {
      langBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = langBox.classList.toggle("is-open");
        langBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".navitem")) closeNavItems();
      if (!e.target.closest("#lang")) closeLangMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeNavItems(); closeLangMenu(); }
    });
    if (menu) {
      menu.addEventListener("click", function (e) {
        if (e.target.closest("a") && burger) {
          menu.classList.remove("is-open");
          burger.setAttribute("aria-expanded", "false");
        }
      });
    }
  }

  /* ---------------- reveal ---------------- */

  function observeReveals() {
    var nodes = $$(".reveal:not(.in)");
    if (!nodes.length) return;
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (n) { n.classList.add("in"); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
    }
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ---------------- home ---------------- */

  function renderHeroMeta() {
    var el = $("#heroMeta");
    if (!el) return;
    el.innerHTML = "<b>" + esc(t("sec.count", { n: DATA.products.length })) + "</b>" +
      ' · <a href="' + esc(DATA.org) + '" target="_blank" rel="noopener">GitHub ↗</a>';
    var chips = $("#heroChips");
    if (chips) chips.innerHTML = DATA.categories.map(function (c, i) {
      var n = DATA.products.filter(function (p) { return p.category === c.id; }).length;
      return '<a class="chip" href="#cat-' + c.id + '" style="--acc:' + c.accent + ";--acc-soft:" + c.soft + '">' +
        esc(t(c.labelKey)) + ' <b>' + n + "</b></a>";
    }).join("");
  }

  function renderMarquee() {
    var track = $("#marquee");
    if (!track) return;
    var parts = [t("marquee.open"), "MOSSLS", t("nav.software"), "MOSSLS", t("nav.scripts"), "MOSSLS", t("nav.plugins")];
    var unit = parts.map(function (s, i) {
      return '<span class="' + (i % 2 ? "outline" : "") + '">' + esc(s) + "</span>" +
        '<span class="star" aria-hidden="true">✦</span>';
    }).join("");
    track.innerHTML = unit + unit;
  }

  function cardHTML(p, i) {
    var cat = catOf(p);
    var isIcon = Boolean(p.icon);
    var coverInner = isIcon
      ? '<span class="icon-stage" aria-hidden="true">' +
          '<span class="icon-aura icon-aura--flow"></span>' +
          '<span class="icon-aura icon-aura--bloom"></span>' +
          '<span class="icon-aura icon-aura--wave"></span>' +
          '<span class="icon-aura icon-aura--wave icon-aura--wave2"></span>' +
          '<span class="icon-plate"><img class="icon-img" src="' + esc(p.icon) + '" alt="" loading="lazy" decoding="async"></span>' +
        "</span>"
      : (p.shots && p.shots.length
          ? '<span class="cover__shot"><img src="' + esc(p.shots[0]) + '" alt="" loading="lazy" decoding="async"></span>' +
            '<span class="cover__badge">' + esc(p.initial) + "</span>"
          : '<span class="cover__num">' + pad2(pIndex(p)) + "</span>" +
            '<span class="cover__tile">' + esc(p.initial) + "</span>");

    return '<a class="card' + (isIcon ? " card--icon" : "") + ' reveal" href="product.html?id=' + encodeURIComponent(p.id) + '"' +
      ' style="--c1:' + p.c1 + ";--c2:" + p.c2 + ";--acc:" + cat.accent + ";--acc-soft:" + cat.soft +
      ";--rd:" + (i * 0.07).toFixed(2) + 's">' +
      '<span class="card__cover' + (isIcon ? " card__cover--icon" : "") + '">' +
        '<span class="cover__dots"></span>' +
        coverInner +
        '<span class="cover__cat">' + esc(t(cat.labelKey)) + "</span>" +
      "</span>" +
      '<span class="card__body">' +
        '<span class="card__name"><span>' + esc(pName(p)) + "</span>" +
          '<span class="card__go" aria-hidden="true">' + ICON_ARROW + "</span></span>" +
        '<span class="card__tag">' + esc(pTagline(p)) + "</span>" +
        '<span class="card__foot">' +
          p.tags.slice(0, 2).map(function (tag) { return '<span class="tag">' + esc(tag) + "</span>"; }).join("") +
          '<span class="tag tag--ver">' + esc(p.version) + "</span>" +
        "</span>" +
      "</span>" +
    "</a>";
  }

  function soonCardHTML(cat) {
    return '<a class="card card--soon reveal" href="' + esc(DATA.org) + '" target="_blank" rel="noopener"' +
      ' style="--acc:' + cat.accent + ";--acc-soft:" + cat.soft + ';--rd:.14s">' +
      '<span class="soon__plus" aria-hidden="true">+</span>' +
      '<span class="soon__title">' + esc(t("card.soon")) + "</span>" +
      '<span class="soon__sub">' + esc(t("card.soonSub")) + "</span>" +
    "</a>";
  }

  function renderHome() {
    renderSections();
  }

  /* ---------------- sections ---------------- */

  var HOME_LIMIT = 3;

  function featuredSpotlightHTML(p) {
    var feats = p.features || [];
    return '<a class="ec-spotlight reveal" href="product.html?id=' + encodeURIComponent(p.id) + '"' +
      ' style="--c1:' + p.c1 + ";--c2:" + p.c2 + '">' +
      '<div class="ec-spotlight__visual" aria-hidden="true">' +
        '<span class="icon-aura icon-aura--flow"></span>' +
        '<span class="icon-aura icon-aura--bloom"></span>' +
        '<span class="icon-aura icon-aura--wave"></span>' +
        '<span class="icon-aura icon-aura--wave icon-aura--wave2"></span>' +
        '<span class="ec-spotlight__icon"><img src="' + esc(p.icon) + '" alt="" decoding="async"></span>' +
      "</div>" +
      '<div class="ec-spotlight__content">' +
        '<div class="ec-spotlight__top">' +
          '<span class="ec-spotlight__badge">✦ ' + esc(t("ec.featuredBadge")) + "</span>" +
          '<span class="ec-spotlight__ver">' + esc(p.version) + "</span>" +
        "</div>" +
        '<h3 class="ec-spotlight__title">' + esc(pName(p)) + "</h3>" +
        '<p class="ec-spotlight__tagline">' + esc(pTagline(p)) + "</p>" +
        '<ul class="ec-spotlight__feats">' +
          feats.map(function (f) {
            return '<li><b>' + esc(locText(f.label)) + '</b><span>' + esc(locText(f.text)) + "</span></li>";
          }).join("") +
        "</ul>" +
        '<span class="ec-spotlight__cta">' + esc(t("ec.featuredCta")) + " " + ICON_ARROW + "</span>" +
      "</div>" +
    "</a>";
  }

  function softwareTileHTML(p, i) {
    var cat = catOf(p);
    return '<a class="icon-tile reveal" href="product.html?id=' + encodeURIComponent(p.id) + '"' +
      ' style="--c1:' + p.c1 + ";--c2:" + p.c2 + ";--acc:" + cat.accent +
      ";--rd:" + (i * 0.055).toFixed(3) + '">' +
      '<span class="icon-tile__stage" aria-hidden="true">' +
        '<span class="icon-aura icon-aura--flow"></span>' +
        '<span class="icon-aura icon-aura--bloom"></span>' +
        '<span class="icon-aura icon-aura--wave"></span>' +
        '<span class="icon-aura icon-aura--wave icon-aura--wave2"></span>' +
        '<span class="icon-tile__plate"><img class="icon-img" src="' + esc(p.icon) + '" alt="" loading="lazy" decoding="async"></span>' +
      "</span>" +
      '<span class="icon-tile__name">' + esc(pName(p)) + "</span>" +
      '<span class="icon-tile__ver">' + esc(p.version) + "</span>" +
      '<span class="icon-tile__tip"><span class="icon-tile__tipinner">' + esc(pTagline(p)) + "</span></span>" +
    "</a>";
  }

  function renderSections() {
    var wrap = $("#sections");
    if (!wrap) return;
    var mosProduct = DATA.products.filter(function (p) { return p.id === "mos-suite"; })[0];
    wrap.innerHTML = DATA.categories.map(function (cat, ci) {
      var items = DATA.products.filter(function (p) { return p.category === cat.id; });
      var isSoftware = cat.id === "software";
      var featured = isSoftware ? items.filter(function (p) { return p.featured; })[0] : null;
      var regularItems = featured ? items.filter(function (p) { return !p.featured; }) : items;
      var isIconRow = isSoftware && regularItems.length && regularItems.every(function (p) { return Boolean(p.icon); });
      var showItems = isIconRow ? regularItems : regularItems.slice(0, HOME_LIMIT);
      var more = !isIconRow && regularItems.length > HOME_LIMIT
        ? '<a class="section__all reveal" style="--rd:.12s" href="all.html?cat=' + encodeURIComponent(cat.id) + '">' +
            "<span>" + esc(t("section.all")) + ' <span class="section__allnum">' + regularItems.length + "</span></span>" +
            "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h13M12 5l7 7-7 7\"/></svg>" +
          "</a>"
        : "";
      var secHTML = '<section class="section" id="cat-' + cat.id + '" style="--acc:' + cat.accent + ";--acc-soft:" + cat.soft + '">' +
        '<header class="section__head">' +
          '<span class="section__num reveal">' + pad2(ci + 1) + "</span>" +
          '<div class="section__titlewrap">' +
            '<h2 class="section__title reveal" style="--rd:.06s">' + esc(t(cat.labelKey)) + "</h2>" +
          "</div>" +
          more +
        "</header>" +
        (featured ? featuredSpotlightHTML(featured) : "") +
        (isIconRow
          ? '<div class="icon-grid">' + showItems.map(softwareTileHTML).join("") + "</div>"
          : (regularItems.length
              ? '<div class="grid">' + showItems.map(cardHTML).join("") +
                  (regularItems.length < HOME_LIMIT ? soonCardHTML(cat) : "") + "</div>"
              : '<p class="section__empty">' + esc(t("search.empty")) + "</p>")) +
      "</section>";
      if (isSoftware && mosProduct) {
        secHTML += '<section class="section mos-home" id="mos-featured" style="--acc:#00C4CC;--acc-soft:#DDF8FA">' +
          suiteShowcaseHTML(mosProduct, true) +
        "</section>";
      }
      return secHTML;
    }).join("");
    bindMosTabs();
    observeReveals();
  }

  /* ---------------- search ---------------- */

  var APPS = ["EffectCraft", "DSH", "Windows", "Linux", "macOS", "MCP"];
  var tokenCache = {};
  var allState = { q: "", type: "", app: "", order: null };

  function tokenize(raw) {
    return String(raw)
      .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
      .toLowerCase()
      .split(/[^0-9a-z\u3400-\u9fff]+/)
      .filter(Boolean);
  }

  function uniq(list) {
    var out = [];
    list.forEach(function (v) { if (out.indexOf(v) === -1) out.push(v); });
    return out;
  }

  function pTokens(p) {
    if (tokenCache[p.id]) return tokenCache[p.id];
    var nameParts = [p.name, p.id];
    if (p.names) Object.keys(p.names).forEach(function (l) { nameParts.push(p.names[l]); });
    var nameToks = [];
    nameParts.forEach(function (s) { nameToks = nameToks.concat(tokenize(s)); });
    var catToks = tokenize(t(catOf(p).labelKey));
    var tagToks = [];
    (p.tags || []).forEach(function (tag) { tagToks = tagToks.concat(tokenize(tag)); });
    var textToks = [];
    ["tagline", "desc"].forEach(function (k) {
      if (!p[k]) return;
      Object.keys(p[k]).forEach(function (l) { textToks = textToks.concat(tokenize(p[k][l])); });
    });
    var cache = {
      name: uniq(nameToks),
      all: uniq(nameToks.concat(catToks, tagToks, textToks)),
    };
    tokenCache[p.id] = cache;
    return cache;
  }

  // 名字按词首匹配；单个字母只搜名字（避免一输入 c 就命中所有带 EffectCraft 的项目）
  function matchesQuery(p, raw) {
    var q = String(raw || "").trim().toLowerCase();
    if (!q) return true;
    var parts = q.split(/\s+/).filter(Boolean);
    var cache = pTokens(p);
    return parts.every(function (part) {
      var cjk = /[\u3400-\u9fff]/.test(part);
      if (cjk) return cache.all.some(function (w) { return w.indexOf(part) !== -1; });
      if (part.length === 1) return cache.name.some(function (w) { return w.indexOf(part) === 0; });
      return cache.all.some(function (w) { return w.indexOf(part) !== -1; });
    });
  }

  function shuffle(list) {
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = list[i]; list[i] = list[j]; list[j] = tmp;
    }
    return list;
  }

  function appOptions() {
    var used = [];
    DATA.products.forEach(function (p) {
      (p.tags || []).forEach(function (tag) {
        if (APPS.indexOf(tag) !== -1 && used.indexOf(tag) === -1) used.push(tag);
      });
    });
    return APPS.filter(function (a) { return used.indexOf(a) !== -1; });
  }

  function facetHTML(id, labelKey, options) {
    return '<div class="facet" data-facet="' + id + '">' +
      '<span class="facet__label">' + esc(t(labelKey)) + "</span>" +
      '<div class="chips">' + options.map(function (o) {
        var on = allState[id] === o.v;
        return '<button type="button" class="chip' + (on ? " is-on" : "") + '" data-value="' + esc(o.v) +
          '" aria-pressed="' + (on ? "true" : "false") + '">' + esc(o.label) + "</button>";
      }).join("") + "</div></div>";
  }

  function renderAllFacets() {
    var host = $("#allFacets");
    if (!host) return;
    var typeOpts = [{ v: "", label: t("filter.all") }].concat(DATA.categories.map(function (c) {
      return { v: c.id, label: t(c.labelKey) };
    }));
    var appOpts = [{ v: "", label: t("filter.all") }].concat(appOptions().map(function (a) {
      return { v: a, label: a };
    }));
    host.innerHTML = facetHTML("type", "filter.type", typeOpts) + facetHTML("app", "filter.app", appOpts);
  }

  function allItems() {
    return (allState.order || DATA.products).filter(function (p) {
      if (allState.type && p.category !== allState.type) return false;
      if (allState.app && (p.tags || []).indexOf(allState.app) === -1) return false;
      return matchesQuery(p, allState.q);
    });
  }

  function updateFacetSelection(container, value) {
    if (!container) return;
    $$(".chip", container).forEach(function (c) {
      var on = (c.getAttribute("data-value") || "") === value;
      c.classList.toggle("is-on", on);
      c.setAttribute("aria-pressed", on ? "true" : "false");
    });
    movePill(container, $(".chip.is-on", container));
  }

  function renderAllGrid(animate) {
    var grid = $("#allGrid");
    if (!grid) return;
    var items = allItems();
    grid.innerHTML = items.map(cardHTML).join("");
    if (animate) {
      $$(".card", grid).forEach(function (card, idx) {
        card.classList.add("in", "card-enter");
        card.style.setProperty("--enter-d", (Math.min(idx, 10) * 0.035).toFixed(3) + "s");
      });
    }
    var count = $("#allCount");
    if (count) count.textContent = t("sec.count", { n: items.length });
    var empty = $("#allEmpty");
    if (empty) empty.hidden = items.length > 0;
    observeReveals();
  }

  function renderAllPage() {
    renderAllFacets();
    renderAllGrid(false);
    var input = $("#allQ");
    if (input && input.value !== allState.q) input.value = allState.q;
    requestAnimationFrame(refreshAllPills);
  }

  function syncAllUrl() {
    try {
      var url = new URL(location.href);
      if (allState.q) url.searchParams.set("q", allState.q); else url.searchParams.delete("q");
      if (allState.type) url.searchParams.set("cat", allState.type); else url.searchParams.delete("cat");
      if (allState.app) url.searchParams.set("app", allState.app); else url.searchParams.delete("app");
      history.replaceState(null, "", url);
    } catch (e) {}
  }

  function initAllPage() {
    if (document.body.getAttribute("data-page") !== "all") return;
    var params = new URLSearchParams(location.search);
    allState.q = (params.get("q") || "").trim();
    allState.type = params.get("cat") || "";
    allState.app = params.get("app") || "";
    allState.order = shuffle(DATA.products.slice());

    var form = $("#allSearch");
    var input = $("#allQ");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        allState.q = input ? input.value : allState.q;
        syncAllUrl();
        renderAllGrid(true);
      });
    }
    if (input) {
      input.addEventListener("input", function () {
        allState.q = input.value;
        syncAllUrl();
        renderAllGrid(true);
      });
      input.addEventListener("keydown", function (e) {
        if (e.key !== "Escape") return;
        input.value = "";
        allState.q = "";
        syncAllUrl();
        renderAllGrid(true);
      });
    }
    var facets = $("#allFacets");
    if (facets) {
      facets.addEventListener("click", function (e) {
        var chip = e.target.closest(".chip");
        if (!chip) return;
        var facet = chip.closest(".facet");
        var id = facet && facet.getAttribute("data-facet");
        if (!id) return;
        var val = chip.getAttribute("data-value") || "";
        allState[id] = val;
        syncAllUrl();
        updateFacetSelection($(".chips", facet), val);
        renderAllGrid(true);
      });
    }
  }

  function initNavSearch() {
    var form = $("#navSearch");
    var input = $("#navQ");
    if (!form || !input) return;
    if (document.body.getAttribute("data-page") === "all") return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = input.value.trim();
      location.href = "all.html" + (v ? "?q=" + encodeURIComponent(v) : "");
    });

    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") input.blur();
    });
  }

  /* ---------------- product ---------------- */

  function shotHTML(p) {
    return '<div class="shot" style="--c1:' + p.c1 + ";--c2:" + p.c2 + '">' +
      '<div class="shot__win">' +
        '<div class="shot__bar"><i></i><i></i><i></i></div>' +
        '<div class="shot__ui"><span class="shot__side"></span>' +
          '<div class="shot__main"><i></i><i></i><i></i></div>' +
        "</div>" +
      "</div>" +
    "</div>";
  }

  function shotImg(p, src) {
    return '<div class="shot shot--img" data-lightbox="' + esc(src) + '" data-caption="' + esc(pName(p)) + '" role="button" tabindex="0">' +
      '<img src="' + esc(src) + '" alt="' + esc(pName(p)) + '" loading="lazy" decoding="async" width="1600" height="1000">' +
    "</div>";
  }

  function shotsHTML(p) {
    if (p.shots && p.shots.length) {
      return p.shots.map(function (s) { return shotImg(p, s); }).join("");
    }
    return shotHTML(p) + shotHTML(p) + shotHTML(p);
  }

  function locText(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[lang] || obj.en || obj.zh || "";
  }

  function suiteShowcaseHTML(p, isHome) {
    if (!p.suitePlugins || !p.suitePlugins.length) return "";
    var groups = p.suiteGroups || [];
    var groupMap = {};
    groups.forEach(function (g) { groupMap[g.id] = g; });

    var tabs = '<button type="button" class="mos-tab is-on" data-mos-group="" aria-pressed="true">' +
      esc(t("mos.allGroups")) + ' <b>' + p.suitePlugins.length + "</b></button>" +
      groups.map(function (g) {
        var count = p.suitePlugins.filter(function (x) { return x.group === g.id; }).length;
        return '<button type="button" class="mos-tab" data-mos-group="' + esc(g.id) + '" aria-pressed="false" style="--gacc:' + esc(g.accent) + '">' +
          esc(lang === "zh" ? g.zh : g.en) + ' <b>' + count + "</b></button>";
      }).join("");

    var cards = p.suitePlugins.map(function (pl, idx) {
      var g = groupMap[pl.group] || { zh: "", en: "", accent: "#1E9BF0" };
      var gLabel = lang === "zh" ? g.zh : g.en;
      var plName = locText(pl.name);
      var plDesc = locText(pl.desc);
      var hl = (pl.highlights && (pl.highlights[lang] || pl.highlights.en || pl.highlights.zh)) || [];
      return '<article class="mos-card reveal" data-mos-cat="' + esc(pl.group) + '" style="--gacc:' + esc(g.accent) + ";--rd:" + ((idx % 4) * 0.05).toFixed(2) + 's">' +
        '<div class="mos-card__media" data-lightbox="' + esc(pl.shot) + '" data-caption="' + esc(plName + " (" + pl.id + ")") + '" role="button" tabindex="0">' +
          '<img src="' + esc(pl.shot) + '" alt="' + esc(plName) + '" loading="lazy" decoding="async">' +
          '<span class="mos-card__group">' + esc(gLabel) + "</span>" +
          '<span class="mos-card__runtime">' + esc(pl.runtime) + "</span>" +
        "</div>" +
        '<div class="mos-card__body">' +
          '<div class="mos-card__head">' +
            '<h3>' + esc(plName) + "</h3>" +
            '<span class="mos-card__ver">' + esc(pl.version) + "</span>" +
          "</div>" +
          '<code class="mos-card__id">' + esc(pl.id) + "</code>" +
          '<p class="mos-card__desc">' + esc(plDesc) + "</p>" +
          '<div class="mos-card__foot">' +
            '<div class="mos-card__hl">' + hl.map(function (h) { return '<span>' + esc(h) + "</span>"; }).join("") + "</div>" +
            (pl.repo ? '<a class="mos-card__repo" href="' + esc(pl.repo) + '" target="_blank" rel="noopener">' + esc(t("mos.source")) + "</a>" : "") +
          "</div>" +
        "</div>" +
      "</article>";
    }).join("");

    var logoBlock = p.icon
      ? '<div class="mos-banner__logo" aria-hidden="true">' +
          '<span class="icon-aura icon-aura--bloom"></span>' +
          '<img src="' + esc(p.icon) + '" alt="" decoding="async">' +
        "</div>"
      : "";

    return '<section class="mos-showcase' + (isHome ? " mos-showcase--home" : "") + '">' +
      '<div class="mos-banner' + (p.icon ? " mos-banner--withlogo" : "") + ' reveal">' +
        logoBlock +
        '<div class="mos-banner__copy">' +
          '<span class="mos-banner__badge">✦ ' + esc(isHome ? t("mos.featuredKicker") + " · " + t("mos.bannerBadge") : t("mos.bannerBadge")) + "</span>" +
          '<h2 class="mos-banner__title">' + esc(t("mos.bannerTitle")) + "</h2>" +
          '<p class="mos-banner__sub">' + esc(t("mos.bannerSub")) + "</p>" +
          (isHome
            ? '<div class="mos-banner__actions">' +
                '<a class="btn btn--primary" href="product.html?id=' + encodeURIComponent(p.id) + '">' + esc(t("mos.featuredCta")) + "</a>" +
                '<a class="btn" href="' + esc(releaseURL(p)) + '" target="_blank" rel="noopener">' + esc(t("common.download")) + ICON_DOWN + "</a>" +
              "</div>"
            : "") +
        "</div>" +
      "</div>" +
      '<div class="mos-head">' +
        '<h2>' + esc(t("mos.pluginsTitle")) + "</h2>" +
        '<div class="mos-tabs" id="mosTabs">' + tabs + "</div>" +
      "</div>" +
      '<div class="mos-grid" id="mosGrid">' + cards + "</div>" +
    "</section>";
  }

  function bindMosTabs() {
    var tabs = $("#mosTabs");
    var grid = $("#mosGrid");
    if (!tabs || !grid) return;
    requestAnimationFrame(function () {
      movePill(tabs, $(".mos-tab.is-on", tabs));
    });
    tabs.addEventListener("click", function (e) {
      var btn = e.target.closest(".mos-tab");
      if (!btn) return;
      var grp = btn.getAttribute("data-mos-group") || "";
      $$(".mos-tab", tabs).forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      var gacc = btn.style.getPropertyValue("--gacc");
      if (gacc) tabs.style.setProperty("--gacc", gacc);
      else tabs.style.removeProperty("--gacc");
      movePill(tabs, btn);

      var visIdx = 0;
      $$(".mos-card", grid).forEach(function (card) {
        var show = !grp || card.getAttribute("data-mos-cat") === grp;
        card.hidden = !show;
        card.classList.remove("card-enter");
        if (show) {
          card.classList.add("in");
          void card.offsetWidth;
          card.style.setProperty("--enter-d", (Math.min(visIdx, 12) * 0.032).toFixed(3) + "s");
          card.classList.add("card-enter");
          visIdx++;
        }
      });
    });
  }

  function renderProduct() {
    var root = $("#productRoot");
    if (!root) return;
    var id = null;
    try { id = new URLSearchParams(location.search).get("id"); } catch (e) {}
    var p = DATA.products.filter(function (x) { return x.id === id; })[0];

    if (!p) {
      root.innerHTML = '<div class="notfound">' +
        '<span class="eyebrow">404</span>' +
        "<h1>" + esc(t("common.notfound")) + "</h1>" +
        "<p>" + esc(t("common.notfoundSub")) + "</p>" +
        '<a class="btn btn--primary" href="index.html">' + esc(t("common.back")) + "</a>" +
      "</div>";
      return;
    }

    document.title = pName(p) + " — mossls";
    var cat = catOf(p);
    var metas = [[t("common.version"), p.version], [t("common.platform"), p.platform]];
    if (p.license) metas.push([t("common.license"), p.license]);
    var related = DATA.products.filter(function (x) { return x.id !== p.id && x.category === p.category; }).slice(0, 3);

    root.innerHTML = '<header class="prod-head">' +
        '<div class="prod-cover' + (p.shots && p.shots.length ? " prod-cover--shot" : "") + '" style="--c1:' + p.c1 + ";--c2:" + p.c2 + '">' +
          (p.shots && p.shots.length
            ? '<span class="prod-cover__shot"><img src="' + esc(p.shots[0]) + '" alt="' + esc(pName(p)) + '" decoding="async"></span>' +
              (p.icon
                ? '<span class="prod-cover__badge prod-cover__badge--icon"><img src="' + esc(p.icon) + '" alt="" decoding="async"></span>'
                : '<span class="prod-cover__badge">' + esc(p.initial) + "</span>")
            : '<span class="prod-cover__num">' + pad2(pIndex(p)) + "</span>" +
              '<span class="prod-cover__tile">' + esc(p.initial) + "</span>") +
          '<span class="prod-cover__name">' + esc(pName(p)) + "</span>" +
        "</div>" +
        '<div class="prod-info">' +
          '<p class="eyebrow">' + esc(t(cat.labelKey)) + "</p>" +
          "<h1>" + esc(pName(p)) + "</h1>" +
          '<p class="lead">' + esc(pTagline(p)) + "</p>" +
          '<ul class="tags">' + p.tags.map(function (tag) { return '<li class="tag">' + esc(tag) + "</li>"; }).join("") + "</ul>" +
          '<dl class="meta-grid" style="--cols:' + metas.length + '">' + metas.map(function (m) {
            return "<div><dt>" + esc(m[0]) + "</dt><dd>" + esc(m[1]) + "</dd></div>";
          }).join("") + "</dl>" +
          '<div class="prod-actions">' +
            (p.noRelease
              ? '<a class="btn btn--primary" href="' + esc(repoURL(p)) + '" target="_blank" rel="noopener">' + esc(t("common.viewSource")) + " ↗</a>"
              : '<a class="btn btn--primary" href="' + esc(releaseURL(p)) + '" target="_blank" rel="noopener">' + esc(t("common.download")) + ICON_DOWN + "</a>" +
                '<a class="btn" href="' + esc(repoURL(p)) + '" target="_blank" rel="noopener">GitHub ↗</a>') +
          "</div>" +
          '<p class="note">' + esc(t(p.noRelease ? "common.sourceNote" : "common.releaseNote")) + "</p>" +
        "</div>" +
      "</header>" +
      '<div class="prod-body">' +
        "<h2>" + esc(t("common.overview")) + "</h2>" +
        "<p>" + esc(pDesc(p)) + "</p>" +
        (p.features && p.features.length
          ? '<ul class="ec-spotlight__feats ec-spotlight__feats--page">' +
              p.features.map(function (f) {
                return '<li><b>' + esc(locText(f.label)) + '</b><span>' + esc(locText(f.text)) + "</span></li>";
              }).join("") +
            "</ul>"
          : "") +
        suiteShowcaseHTML(p, false) +
        "<h2>" + esc(t("common.preview")) + "</h2>" +
        '<div class="shots">' + shotsHTML(p) + "</div>" +
      "</div>" +
      (related.length ? '<section class="related">' +
        "<h2>" + esc(t("common.related")) + "</h2>" +
        '<div class="grid">' + related.map(cardHTML).join("") + "</div>" +
      "</section>" : "");
    bindMosTabs();
    observeReveals();
  }

  /* ---------------- team ---------------- */

  function renderTeam() {
    var box = $("#members");
    if (!box) return;
    box.innerHTML = DATA.members.map(function (m) {
      return '<article class="member reveal">' +
        '<img src="' + esc(m.avatar) + '" alt="" width="480" height="480" loading="lazy">' +
        '<div class="member__info"><h3 class="member__name">' + esc(m.name) + "</h3>" +
        '<span class="member__role">' + esc(t(m.roleKey)) + "</span></div>" +
        '<a class="member__link" href="' + esc(m.github) + '" target="_blank" rel="noopener">' + esc(m.linkLabel || "GitHub ↗") + "</a>" +
      "</article>";
    }).join("") +
      '<a class="member member--join reveal" href="' + esc(DATA.org) + '" target="_blank" rel="noopener">' +
        '<span class="member__plus" aria-hidden="true">+</span>' +
        "<div><h3 class=\"member__name\">" + esc(t("team.join")) + "</h3>" +
        '<p class="member__role">' + esc(t("team.joinSub")) + "</p></div>" +
      "</a>";
    observeReveals();
  }

  function scrollToHash() {
    if (!location.hash) return;
    var el = document.getElementById(location.hash.slice(1));
    if (el) el.scrollIntoView({ behavior: "instant", block: "start" });
  }

  /* ---------------- sliding optical pill indicator ---------------- */

  function movePill(container, activeEl) {
    if (!container) return;
    var pill = $(".pill-indicator", container);
    if (!pill) {
      pill = document.createElement("span");
      pill.className = "pill-indicator";
      pill.setAttribute("aria-hidden", "true");
      container.insertBefore(pill, container.firstChild);
      container.classList.add("has-pill");
    }
    if (!activeEl) {
      pill.classList.remove("is-ready");
      return;
    }
    var x = activeEl.offsetLeft;
    var y = activeEl.offsetTop;
    var w = activeEl.offsetWidth;
    var h = activeEl.offsetHeight;
    if (!w || !h) return;
    var gacc = activeEl.style.getPropertyValue("--gacc");
    if (gacc) container.style.setProperty("--gacc", gacc);
    else container.style.removeProperty("--gacc");
    pill.style.width = w + "px";
    pill.style.height = h + "px";
    pill.style.transform = "translate3d(" + x + "px, " + y + "px, 0)";
    if (!pill.classList.contains("is-ready")) {
      requestAnimationFrame(function () { pill.classList.add("is-ready"); });
    }
  }

  function refreshAllPills() {
    $$("#mosTabs").forEach(function (c) { movePill(c, $(".mos-tab.is-on", c)); });
    $$(".all-facets .chips").forEach(function (c) { movePill(c, $(".chip.is-on", c)); });
  }

  /* ---------------- scroll-linked progress, navbar & hero parallax ---------------- */

  function initScrollMotion() {
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);

    var nav = $(".nav");
    var heroMark = $(".hero__mark");
    var heroCopy = $(".hero__copy");
    var ticking = false;

    function update() {
      ticking = false;
      var y = window.scrollY || window.pageYOffset || 0;
      var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var p = Math.min(1, Math.max(0, y / max));
      if (!reduced) {
        bar.style.transform = "scaleX(" + p.toFixed(4) + ")";
        bar.classList.toggle("is-active", y > 8);
      }
      if (nav) nav.classList.toggle("is-scrolled", y > 24);

      if (!reduced && (heroMark || heroCopy) && y < 1100) {
        var hp = Math.min(1, y / 760);
        if (heroMark) {
          heroMark.style.transform = "translate3d(0, " + (-y * 0.06).toFixed(1) + "px, 0) scale(" + (1 - hp * 0.04).toFixed(3) + ")";
        }
        if (heroCopy) {
          heroCopy.style.transform = "translate3d(0, " + (-y * 0.03).toFixed(1) + "px, 0)";
        }
      }
    }

    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    window.addEventListener("resize", function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(function () {
          update();
          refreshAllPills();
        });
      }
    }, { passive: true });
    update();
  }

  /* ---------------- cursor spotlight, card 3D micro-tilt & magnetic CTAs ---------------- */

  function initPointerFX() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia && !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    var activeTilt = null;
    var activeMag = null;

    document.addEventListener("pointermove", function (e) {
      var card = e.target.closest && e.target.closest(".card, .mos-card, .team-head__art");
      if (activeTilt && activeTilt !== card) {
        activeTilt.classList.remove("is-tilting");
        activeTilt.style.transform = "";
        activeTilt = null;
      }
      if (card) {
        var r = card.getBoundingClientRect();
        var lx = e.clientX - r.left;
        var ly = e.clientY - r.top;
        card.style.setProperty("--mx", lx.toFixed(1) + "px");
        card.style.setProperty("--my", ly.toFixed(1) + "px");
        var nx = (lx / Math.max(1, r.width)) - 0.5;
        var ny = (ly / Math.max(1, r.height)) - 0.5;
        var maxDeg = card.classList.contains("team-head__art") ? 5 : 3.2;
        card.classList.add("is-tilting");
        card.style.transform = "perspective(950px) rotateX(" + (-ny * maxDeg * 2).toFixed(2) + "deg) rotateY(" + (nx * maxDeg * 2).toFixed(2) + "deg) translate3d(0, -5px, 0)";
        activeTilt = card;
      }

      var mag = e.target.closest && e.target.closest(".btn--primary, .btn--mint, .hero__actions .btn, .all-search__go");
      if (activeMag && activeMag !== mag) {
        activeMag.style.transform = "";
        activeMag = null;
      }
      if (mag) {
        var mr = mag.getBoundingClientRect();
        var mx = ((e.clientX - mr.left) / Math.max(1, mr.width) - 0.5) * 8;
        var my = ((e.clientY - mr.top) / Math.max(1, mr.height) - 0.5) * 5;
        mag.style.transform = "translate3d(" + mx.toFixed(1) + "px, " + (my - 2).toFixed(1) + "px, 0)";
        activeMag = mag;
      }
    }, { passive: true });

    document.addEventListener("pointerleave", function () {
      if (activeTilt) {
        activeTilt.classList.remove("is-tilting");
        activeTilt.style.transform = "";
        activeTilt = null;
      }
      if (activeMag) {
        activeMag.style.transform = "";
        activeMag = null;
      }
    });
  }

  /* ---------------- theme (dark mode + optical iris view transition) ---------------- */

  function currentTheme() {
    return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  }

  function applyTheme(mode, persist) {
    var dark = mode === "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#06080d" : "#f2f5fa");
    var btn = $("#themeBtn");
    if (btn) btn.setAttribute("aria-pressed", dark ? "true" : "false");
    if (persist) {
      try { localStorage.setItem(THEME_KEY, dark ? "dark" : "light"); } catch (e) {}
    }
  }

  function toggleThemeAnimated(btn) {
    var next = currentTheme() === "dark" ? "light" : "dark";
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && document.startViewTransition && btn) {
      var rect = btn.getBoundingClientRect();
      var cx = rect.left + rect.width * 0.5;
      var cy = rect.top + rect.height * 0.5;
      var endR = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy));
      var transition = document.startViewTransition(function () {
        applyTheme(next, true);
      });
      transition.ready.then(function () {
        document.documentElement.animate(
          { clipPath: ["circle(0px at " + cx + "px " + cy + "px)", "circle(" + endR + "px at " + cx + "px " + cy + "px)"] },
          { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
        );
      }).catch(function () {});
      return;
    }
    document.documentElement.classList.add("theme-animating");
    applyTheme(next, true);
    setTimeout(function () { document.documentElement.classList.remove("theme-animating"); }, 360);
  }

  function initTheme() {
    var query = null, saved = null;
    try { query = new URLSearchParams(location.search).get("theme"); } catch (e) {}
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    var initial = (query === "dark" || query === "light")
      ? query
      : ((saved === "dark" || saved === "light") ? saved : "dark");
    applyTheme(initial, false);

    var btn = $("#themeBtn");
    if (btn) {
      btn.addEventListener("click", function () {
        toggleThemeAnimated(btn);
      });
    }
  }

  /* ---------------- lightbox ---------------- */

  function initLightbox() {
    var lb = null;
    function ensureLightbox() {
      if (lb) return lb;
      lb = document.createElement("div");
      lb.className = "lightbox";
      lb.hidden = true;
      lb.innerHTML = '<div class="lightbox__backdrop"></div>' +
        '<figure class="lightbox__box">' +
          '<button type="button" class="lightbox__close" aria-label="Close">✕</button>' +
          '<img class="lightbox__img" src="" alt="">' +
          '<figcaption class="lightbox__cap"></figcaption>' +
        "</figure>";
      document.body.appendChild(lb);
      lb.addEventListener("click", function (e) {
        if (e.target === lb || e.target.classList.contains("lightbox__backdrop") || e.target.classList.contains("lightbox__close")) {
          closeLb();
        }
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && lb && !lb.hidden) closeLb();
      });
      return lb;
    }
    function openLb(src, cap) {
      var el = ensureLightbox();
      $(".lightbox__img", el).src = src;
      $(".lightbox__img", el).alt = cap || "";
      $(".lightbox__cap", el).textContent = cap || "";
      el.hidden = false;
      requestAnimationFrame(function () { el.classList.add("is-open"); });
    }
    function closeLb() {
      if (!lb) return;
      lb.classList.remove("is-open");
      setTimeout(function () { if (lb && !lb.classList.contains("is-open")) lb.hidden = true; }, 220);
    }
    document.addEventListener("click", function (e) {
      var trig = e.target.closest("[data-lightbox]");
      if (!trig) return;
      openLb(trig.getAttribute("data-lightbox"), trig.getAttribute("data-caption") || "");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var trig = e.target.closest && e.target.closest("[data-lightbox]");
      if (!trig) return;
      e.preventDefault();
      openLb(trig.getAttribute("data-lightbox"), trig.getAttribute("data-caption") || "");
    });
  }

  /* ---------------- hero multi-bristle calligraphic brush animation ---------------- */

  function initLogoAnim() {
    var stage = $("#logoStage");
    var rig = $("#logoRig");
    var svg = $("#logoSvg");
    var floor = $("#logoFloor");
    var canvas = $("#logoBrush");
    var glare4 = $("#logoGlare4");
    var glare5 = $("#logoGlare5");
    if (!stage || !rig || !svg) return;

    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var finePointer = !window.matchMedia || window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // 5 strokes in natural calligraphic writing order; SVG DOM order stays permanently 1->2->3->4->5
    var STROKE_SPEC = [
      { fold: 4, start: 0.00, dur: 0.56, colors: ["#ffffff", "#d8ffff", "#67e5ea", "#00c4cc"] },
      { fold: 1, start: 0.18, dur: 0.36, colors: ["#cfffbc", "#9cf29b", "#00a9b1"] },
      { fold: 2, start: 0.44, dur: 0.38, colors: ["#d8dce6", "#8c929e", "#67e5ea"] },
      { fold: 5, start: 0.68, dur: 0.46, colors: ["#ffffff", "#eef1f7", "#c6cbd6", "#67e5ea"] },
      { fold: 3, start: 0.98, dur: 0.42, colors: ["#3b7bff", "#004eff", "#67e5ea", "#cfffbc"] }
    ];

    var strokes = STROKE_SPEC.map(function (sp) {
      var layer = $("#logoLayer" + sp.fold);
      var paths = $$('[data-b-fold="' + sp.fold + '"]', svg);
      var count = paths.length;
      var bristles = paths.map(function (el, idx) {
        var len = 0;
        try { len = el.getTotalLength(); } catch (e) { len = 0; }
        // Center bristles lead slightly, outer hairs trail organically like a real flat brush
        var centerDist = count > 1 ? Math.abs(idx / (count - 1) - 0.5) * 2 : 0;
        var jitter = ((idx * 37 + sp.fold * 13) % 7 - 3) * 0.011;
        var lag = centerDist * 0.11 + jitter;
        var speed = 1 + (0.5 - centerDist) * 0.12;
        return { el: el, len: len, lag: lag, speed: speed, idx: idx };
      });
      return { spec: sp, layer: layer, bristles: bristles, done: false };
    });

    if (reduced) {
      strokes.forEach(function (st) {
        if (st.layer) st.layer.removeAttribute("mask");
      });
      return;
    }

    var ctx = canvas ? canvas.getContext("2d") : null;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var VB = { x: 20, y: 225, w: 1040, h: 590 };
    var cw = 640, ch = 363;

    function resizeCanvas() {
      if (!canvas || !ctx) return;
      var r = rig.getBoundingClientRect();
      cw = Math.max(200, r.width);
      ch = Math.max(110, r.height);
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });

    function toX(x) { return ((x - VB.x) / VB.w) * cw; }
    function toY(y) { return ((y - VB.y) / VB.h) * ch; }

    // Organic calligraphy speed curve: swift confident entry, natural brush deceleration into crease
    function easeBrush(t) {
      if (t <= 0) return 0;
      if (t >= 1) return 1;
      return t < 0.25
        ? 0.25 * Math.pow(t / 0.25, 1.45)
        : 0.25 + 0.75 * (1 - Math.pow(1 - (t - 0.25) / 0.75, 2.65));
    }

    function lerp(a, b, t) { return a + (b - a) * t; }

    var droplets = [];
    var mode = "paint"; // "paint" | "idle"
    var startTime = performance.now();
    var pointerTarget = { x: 0, y: 0 };
    var pointerCur = { x: 0, y: 0 };
    var hovering = false;
    var sheenTimer = null;
    var visible = true;
    var rafId = 0;
    var lastFrame = performance.now();

    function triggerSheen() {
      stage.classList.remove("is-sheen");
      void stage.offsetWidth;
      stage.classList.add("is-sheen");
    }

    function scheduleSheen(delayMs) {
      if (sheenTimer) clearTimeout(sheenTimer);
      sheenTimer = setTimeout(function () {
        if (visible && !document.hidden && mode === "idle") triggerSheen();
        scheduleSheen(7600);
      }, delayMs);
    }

    function spawnDroplets(x, y, vx, vy, color, count) {
      for (var i = 0; i < count; i++) {
        var spread = (Math.random() - 0.5) * 0.9;
        droplets.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: vx * (0.4 + Math.random() * 0.6) + spread,
          vy: vy * (0.4 + Math.random() * 0.6) + (Math.random() - 0.5) * 0.9,
          r: 0.9 + Math.random() * 1.4,
          color: color,
          life: 1,
          decay: 0.032 + Math.random() * 0.025
        });
      }
      if (droplets.length > 60) droplets.splice(0, droplets.length - 60);
    }

    function startPaint() {
      mode = "paint";
      startTime = performance.now();
      droplets.length = 0;
      stage.classList.remove("is-sheen");
      strokes.forEach(function (st) {
        st.done = false;
        if (st.layer) {
          st.layer.setAttribute("mask", "url(#bm-" + st.spec.fold + ")");
          st.layer.style.visibility = "hidden";
        }
        st.bristles.forEach(function (b) {
          b.el.style.strokeDasharray = (b.len + 6) + " " + (b.len + 80);
          b.el.style.strokeDashoffset = String(b.len + 6);
          b.el.style.opacity = "0";
        });
      });
      ensureLoop();
    }

    function drawBristleFilaments(st, elapsed) {
      if (!ctx) return;
      var sp = st.spec;
      var local = (elapsed - sp.start) / sp.dur;
      if (local <= 0 || local >= 1.15) return;

      var nB = st.bristles.length;
      for (var i = 0; i < nB; i++) {
        // Skip outermost boundary mask paths so wet bristle sheen stays strictly inside the painted fold
        if (nB > 3 && (i === 0 || i === nB - 1)) continue;
        var b = st.bristles[i];
        if (!b.len) continue;
        var bt = (local - b.lag) * b.speed;
        var p = easeBrush(bt);
        if (p <= 0.02 || p >= 0.992) continue;

        var headLen = b.len * p;
        var trailLen = Math.min(headLen, b.len * (0.28 + (1 - p) * 0.10));
        var steps = 12;
        var col = sp.colors[i % sp.colors.length];

        var tailPt = b.el.getPointAtLength(Math.max(0, headLen - trailLen));
        var tipPt = b.el.getPointAtLength(Math.min(b.len, headLen));
        var tx0 = toX(tailPt.x), ty0 = toY(tailPt.y);
        var tx1 = toX(tipPt.x), ty1 = toY(tipPt.y);

        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        var prevPt = null;
        for (var s = 0; s <= steps; s++) {
          var l = headLen - trailLen * (1 - s / steps);
          var pt = b.el.getPointAtLength(Math.max(0, Math.min(b.len, l)));
          var sx = toX(pt.x), sy = toY(pt.y);
          if (s === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
          if (s === steps - 1) prevPt = { x: sx, y: sy };
        }
        // Soft tapered gradient along each wet brush hair: transparent tail -> luminous wet tip
        var g = ctx.createLinearGradient(tx0, ty0, tx1, ty1);
        g.addColorStop(0, "rgba(255,255,255,0)");
        g.addColorStop(0.55, col);
        g.addColorStop(1, "#ffffff");
        var fade = Math.sin(Math.min(1, bt) * Math.PI);
        ctx.strokeStyle = g;
        ctx.globalAlpha = Math.max(0, fade * 0.42);
        ctx.lineWidth = 1.6 + (i % 3) * 1.1;
        ctx.stroke();

        if (prevPt && Math.random() < 0.10 && p > 0.18 && p < 0.90) {
          spawnDroplets(tx1, ty1, (tx1 - prevPt.x) * 0.22, (ty1 - prevPt.y) * 0.22, col, 1);
        }
        ctx.restore();
      }
    }

    function drawDroplets() {
      if (!ctx || !droplets.length) return;
      for (var i = droplets.length - 1; i >= 0; i--) {
        var d = droplets[i];
        d.x += d.vx;
        d.y += d.vy;
        d.vx *= 0.94;
        d.vy *= 0.94;
        d.life -= d.decay;
        if (d.life <= 0) {
          droplets.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = d.life * 0.65;
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r * (0.4 + d.life * 0.6), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function tick(now) {
      rafId = 0;
      if (!visible || document.hidden) return;
      var dt = Math.min(48, Math.max(1, now - lastFrame));
      lastFrame = now;

      // Smooth frame-rate-independent whole-emblem optical tilt (zero per-layer z-fighting)
      var damp = 1 - Math.pow(0.0018, dt / 1000);
      pointerCur.x = lerp(pointerCur.x, pointerTarget.x, damp);
      pointerCur.y = lerp(pointerCur.y, pointerTarget.y, damp);

      var breathY = Math.sin(now * 0.0011) * 3.8;
      var breathRX = Math.sin(now * 0.00075) * 0.85;
      var breathRY = Math.cos(now * 0.00062) * 1.1;

      var tiltX = breathRX + (-pointerCur.y * 5.2);
      var tiltY = breathRY + (pointerCur.x * 6.8);
      rig.style.transform =
        "translate3d(0, " + breathY.toFixed(2) + "px, 0) " +
        "rotateX(" + tiltX.toFixed(2) + "deg) " +
        "rotateY(" + tiltY.toFixed(2) + "deg)";

      if (glare4) {
        glare4.setAttribute("cx", (340 + pointerCur.x * 160).toFixed(1));
        glare4.setAttribute("cy", (480 + pointerCur.y * 115).toFixed(1));
      }
      if (glare5) {
        glare5.setAttribute("cx", (720 + pointerCur.x * 160).toFixed(1));
        glare5.setAttribute("cy", (540 + pointerCur.y * 115).toFixed(1));
      }

      if (ctx) ctx.clearRect(0, 0, cw, ch);

      if (mode === "paint") {
        var elapsed = (now - startTime) / 1000;
        var allDone = true;
        for (var i = 0; i < strokes.length; i++) {
          var st = strokes[i];
          var sp = st.spec;
          var local = (elapsed - sp.start) / sp.dur;
          var strokeDone = true;

          var anyVisible = false;
          for (var j = 0; j < st.bristles.length; j++) {
            var b = st.bristles[j];
            var bt = (local - b.lag) * b.speed;
            if (bt <= 0.002) {
              b.el.style.opacity = "0";
              b.el.style.strokeDashoffset = String(b.len + 6);
              strokeDone = false;
              continue;
            }
            anyVisible = true;
            var p = easeBrush(bt);
            var dashOff = (b.len + 6) * (1 - p);
            b.el.style.opacity = String(Math.min(1, bt * 14).toFixed(3));
            b.el.style.strokeDashoffset = Math.max(0, dashOff).toFixed(2);
            if (bt < 1) strokeDone = false;
          }
          if (st.layer) st.layer.style.visibility = anyVisible ? "visible" : "hidden";

          drawBristleFilaments(st, elapsed);

          if (strokeDone && !st.done) {
            st.done = true;
            // Remove SVG mask once painted so finished vector layer is 100% crisp & unfiltered
            if (st.layer) {
              st.layer.style.visibility = "visible";
              st.layer.removeAttribute("mask");
            }
          }
          if (!strokeDone) allDone = false;
        }

        drawDroplets();

        if (allDone && !droplets.length) {
          mode = "idle";
          triggerSheen();
          scheduleSheen(7600);
        }
      } else {
        drawDroplets();
      }

      if (floor) {
        var fScale = 0.94 - (breathY * 0.008);
        var fOp = 0.56 + (breathY * 0.014);
        floor.style.transform = "scale(" + fScale.toFixed(3) + ")";
        floor.style.opacity = fOp.toFixed(3);
      }

      rafId = requestAnimationFrame(tick);
    }

    function ensureLoop() {
      if (!rafId && visible && !document.hidden) {
        lastFrame = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    }

    var zone = stage.closest(".hero__mark") || stage;
    if (finePointer) {
      zone.addEventListener("pointermove", function (e) {
        var r = zone.getBoundingClientRect();
        pointerTarget.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2));
        pointerTarget.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2));
        if (!hovering) {
          hovering = true;
          stage.classList.add("is-hover");
        }
      }, { passive: true });
      zone.addEventListener("pointerleave", function () {
        pointerTarget.x = 0;
        pointerTarget.y = 0;
        hovering = false;
        stage.classList.remove("is-hover");
      });
    }

    function replay() {
      resizeCanvas();
      rig.style.opacity = "0";
      setTimeout(function () {
        rig.style.opacity = "1";
        startPaint();
      }, 150);
    }
    stage.addEventListener("click", replay);
    stage.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); replay(); }
    });

    if ("IntersectionObserver" in window) {
      var heroIO = new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) ensureLoop();
      }, { threshold: 0.01 });
      heroIO.observe(stage);
    }
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && visible) ensureLoop();
    });

    startPaint();
  }

  /* ---------------- boot ---------------- */

  initTheme();
  renderLangMenu();
  initHeader();
  initNavSearch();
  initAllPage();
  initLightbox();
  initScrollMotion();
  initPointerFX();
  initLogoAnim();
  var year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
  applyLang(resolveLang());
  setTimeout(scrollToHash, 0);
})();
