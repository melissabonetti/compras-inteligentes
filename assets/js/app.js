/* =========================================================
   Compras Inteligentes — lógica do site (sem servidor, sem banco de dados)
   Você não precisa editar este arquivo para cadastrar produtos:
   use products.js e config.js.
   ========================================================= */
(function () {
  "use strict";

  var CFG = window.SITE_CONFIG || {};
  var STORES = CFG.stores || {};
  var CATS = CFG.categories || [];

  /* ---------------- Ícones ---------------- */
  var ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    whats: '<path d="M3 21l1.7-4.6A8.5 8.5 0 1 1 7.6 19.4z"/><path d="M9.2 8.6c-.4 2.9 3 6.6 6.2 6.2l.6-1.6-1.9-.9-.9.8a4 4 0 0 1-2.3-2.3l.8-.9-.9-1.9z"/>',
    natal: '<path d="M12 2 6 10h3l-4 6h5v5h4v-5h5l-4-6h3z"/>',
    eletronicos: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
    informatica: '<rect x="4" y="4" width="16" height="11" rx="2"/><path d="M2 20h20"/>',
    casa: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
    beleza: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15v4M17 17h4"/>',
    moda: '<path d="M8 3 4 6l2 4 2-1v12h8V9l2 1 2-4-4-3a4 4 0 0 1-8 0z"/>',
    cozinha: '<path d="M4 11h16v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M2 11h20"/><path d="M9 7c0-1 1-1 1-2s-1-1-1-2M14 7c0-1 1-1 1-2s-1-1-1-2"/>',
    esportes: '<path d="M6 7v10M18 7v10M3 9.5v5M21 9.5v5M6 12h12"/>',
    infantil: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14a4 4 0 0 0 7 0"/><path d="M9 9.5h.01M15 9.5h.01"/>',
    outros: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    left: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    ext: '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    percent: '<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>',
    fire: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 1 1 1.5 2 1.5 3C12 8 12 6 12 3z"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>'
  };
  function icon(name, cls) {
    return '<svg class="i ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || ICONS.outros) + "</svg>";
  }

  /* ---------------- Utilidades ---------------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  function money(v) { return brl.format(Number(v) || 0); }
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function params() { return new URLSearchParams(location.search); }
  function store(id) { return STORES[id] || STORES.outros || { name: id || "Loja", short: "LOJA", color: "#4B4763", text: "#fff" }; }
  function cat(id) { for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i]; return { id: id, name: "Outros" }; }
  function productUrl(p) { return "produto.html?id=" + encodeURIComponent(p.id); }
  function absoluteUrl(rel) {
    var base = (CFG.siteUrl || "").replace(/\/+$/, "");
    if (base) return base + "/" + rel;
    return new URL(rel, location.href).href;
  }
  function vipUrl() { return CFG.whatsappGroupUrl || "#"; }

  /* ---------------- Dados ---------------- */
  var ALL = (window.PRODUCTS || [])
    .filter(function (p) { return p && p.id && p.active !== false; })
    .map(function (p) {
      var oldP = Number(p.oldPrice) || 0, newP = Number(p.price) || 0;
      var off = oldP > newP && oldP > 0 ? Math.round((1 - newP / oldP) * 100) : 0;
      return Object.assign({}, p, {
        oldPrice: oldP, price: newP, off: off,
        _t: Date.parse(p.date || "") || 0,
        _search: norm([p.name, p.description, store(p.store).name, cat(p.category).name, p.coupon].join(" "))
      });
    });
  var byRecent = function (a, b) { return b._t - a._t; };
  var byOff = function (a, b) { return b.off - a.off || b._t - a._t; };
  var SORTS = {
    recentes: byRecent,
    desconto: byOff,
    "menor-preco": function (a, b) { return a.price - b.price; },
    "maior-preco": function (a, b) { return b.price - a.price; }
  };
  function sorted(list, fn) { return list.slice().sort(fn); }

  /* ---------------- Componentes ---------------- */
  // Fotos da Shopee: usa a versão em miniatura (mais leve) nos cards
  function thumb(url) {
    return /susercontent\.com\/file\/[^_./]+$/.test(url || "") ? url + "_tn" : url;
  }
  function imgHTML(p, extraCls, full) {
    if (p.image) {
      return '<img src="' + esc(full ? p.image : thumb(p.image)) + '" alt="' + esc(p.name) + '" loading="lazy" data-cat="' + esc(p.category) + '" class="' + (extraCls || "") + '">';
    }
    return placeholder(p.category);
  }
  function placeholder(category) {
    return '<div class="ph">' + icon(category) + "<span>Imagem ilustrativa</span></div>";
  }
  // Se uma imagem não carregar, mostra o placeholder no lugar
  document.addEventListener("error", function (e) {
    var t = e.target;
    if (t && t.tagName === "IMG" && t.hasAttribute("data-cat")) {
      var d = document.createElement("div");
      d.innerHTML = placeholder(t.getAttribute("data-cat"));
      t.replaceWith(d.firstChild);
    }
  }, true);

  function card(p, i) {
    var s = store(p.store);
    var url = productUrl(p);
    return (
      '<article class="card" style="animation-delay:' + Math.min(i || 0, 12) * 40 + 'ms">' +
        (p.off ? '<span class="badge-off">-' + p.off + "%</span>" : "") +
        (p.demo ? '<span class="badge-demo">DEMO</span>' : "") +
        '<a class="card-img" href="' + url + '" aria-label="' + esc(p.name) + '">' + imgHTML(p) + "</a>" +
        '<div class="card-body">' +
          '<div class="store-line"><span class="store-dot" style="background:' + s.color + '"></span>' + esc(s.name) + "</div>" +
          '<h3 class="card-title"><a href="' + url + '">' + esc(p.name) + "</a></h3>" +
          (p.oldPrice > p.price ? '<div class="old">' + money(p.oldPrice) + "</div>" : "") +
          (p.priceFrom !== false ? '<div class="from">a partir de</div>' : "") +
          '<div class="price-row"><span class="price">' + money(p.price) + "</span>" +
            (p.off ? '<span class="off-pill">' + p.off + "% OFF</span>" : "") + "</div>" +
          (p.coupon || p.couponInfo ? '<div class="coupon-mini">🎟 Cupom ' + esc(p.coupon || "") + (p.couponInfo ? " · " + esc(p.couponInfo) : "") + "</div>" : "") +
          '<div class="card-spacer"></div>' +
          '<a class="btn btn-dark btn-block js-out" href="' + esc(p.link) + '" target="_blank" rel="sponsored nofollow noopener" data-id="' + esc(p.id) + '">Ver oferta ' + icon("ext") + "</a>" +
        "</div>" +
      "</article>"
    );
  }
  function cards(list) { return list.map(card).join(""); }

  function emptyState(title, text, btn) {
    return '<div class="empty">' + icon("search") + "<h3>" + esc(title) + "</h3><p>" + esc(text) + "</p>" + (btn || "") + "</div>";
  }

  /* ---------------- Layout comum ---------------- */
  function renderHeader(activeCat) {
    var q = params().get("q") || "";
    var navCats = CATS.map(function (c) {
      return '<a href="ofertas.html?cat=' + c.id + '"' + (activeCat === c.id ? ' class="active"' : "") + ">" + esc(c.name) + "</a>";
    }).join("");
    var html =
      '<div class="topbar"><div class="wrap">' +
        '<span class="hide-sm">✔ Ofertas revisadas todos os dias</span>' +
        '<span class="hide-sm">✔ Compra direto no site oficial da loja</span>' +
        '<a href="' + esc(vipUrl()) + '" target="_blank" rel="noopener" class="js-vip">Entre no grupo VIP do WhatsApp →</a>' +
      "</div></div>" +
      '<header class="header">' +
        '<div class="wrap header-main">' +
          '<a class="logo" href="index.html" aria-label="' + esc(CFG.siteName) + ' — início"><span class="logo-mark"><svg viewBox="0 0 24 24">' + ICONS.tag + "</svg></span>" + logoText() + "</a>" +
          '<form class="search" action="ofertas.html" method="get" role="search">' +
            '<label class="sr-only" for="q-top">Buscar produtos</label>' +
            '<input id="q-top" name="q" type="search" placeholder="Buscar produto, marca ou loja" value="' + esc(q) + '" autocomplete="off">' +
            '<button type="submit" aria-label="Buscar">' + icon("search") + "</button>" +
          "</form>" +
          '<div class="header-actions">' +
            '<a class="btn btn-green js-vip" href="' + esc(vipUrl()) + '" target="_blank" rel="noopener">' + icon("whats") + '<span><span class="hide-xs">Grupo </span>VIP</span></a>' +
          "</div>" +
        "</div>" +
        '<nav class="nav" aria-label="Categorias"><div class="wrap">' +
          '<a href="ofertas.html"' + (activeCat === "__all" ? ' class="active"' : "") + ">Todas as ofertas</a>" +
          '<a href="ofertas.html?dia=1"' + (activeCat === "__dia" ? ' class="active"' : "") + ">Ofertas do dia</a>" +
          navCats +
          '<a class="nav-hot" href="ofertas.html?sort=desconto">' + icon("fire") + " Maiores descontos</a>" +
        "</div></nav>" +
      "</header>";
    $("#site-header").innerHTML = html;
  }
  function logoText() {
    var n = esc(CFG.siteName || "Ofertas");
    // Destaca a última palavra do nome (ou a segunda metade, se for uma palavra só)
    var sp = n.lastIndexOf(" ");
    var cut = sp > 0 ? sp + 1 : Math.ceil(n.length / 2);
    return "<span>" + n.slice(0, cut) + "<b>" + n.slice(cut) + "</b></span>";
  }

  function renderFooter() {
    var year = new Date().getFullYear();
    $("#site-footer").innerHTML =
      '<footer class="footer"><div class="wrap">' +
        '<div class="footer-grid">' +
          '<div><a class="logo" href="index.html"><span class="logo-mark"><svg viewBox="0 0 24 24">' + ICONS.tag + "</svg></span>" + logoText() + "</a>" +
            "<p>" + esc(CFG.slogan || "") + ". Selecionamos promoções nas maiores lojas do Brasil e mostramos tudo num só lugar.</p></div>" +
          "<div><h4>Categorias</h4><ul>" + CATS.slice(0, 5).map(function (c) { return '<li><a href="ofertas.html?cat=' + c.id + '">' + esc(c.name) + "</a></li>"; }).join("") + "</ul></div>" +
          '<div><h4>Navegue</h4><ul>' +
            '<li><a href="index.html">Início</a></li>' +
            '<li><a href="ofertas.html">Todas as ofertas</a></li>' +
            '<li><a href="ofertas.html?sort=desconto">Maiores descontos</a></li>' +
            '<li><a href="' + esc(vipUrl()) + '" target="_blank" rel="noopener" class="js-vip">Grupo VIP no WhatsApp</a></li>' +
          "</ul></div>" +
        "</div>" +
        '<div class="legal">© ' + year + " " + esc(CFG.siteName) + ". Preços e disponibilidade podem mudar a qualquer momento e são definidos pelas lojas. " +
          "A compra é feita diretamente no site da loja. Este site participa de programas de afiliados: " + esc(CFG.affiliateNotice || "") + "</div>" +
      "</div></footer>" +
      '<a class="fab js-vip" href="' + esc(vipUrl()) + '" target="_blank" rel="noopener" aria-label="Entrar no grupo VIP do WhatsApp">' + icon("whats") + '<span class="lbl">Entrar no grupo</span></a>' +
      '<div class="toast" id="toast" role="status" aria-live="polite"></div>';
  }

  var toastTimer;
  function toast(msg) {
    var t = $("#toast"); if (!t) return;
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }
  function copy(text, okMsg) {
    function fallback() {
      var ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast(okMsg); } catch (e) { toast("Não foi possível copiar"); }
      ta.remove();
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { toast(okMsg); }, fallback);
    else fallback();
  }
  function whatsShareUrl(p) {
    var txt = "🔥 *" + p.name + "*\n" +
      (p.oldPrice > p.price ? "De ~" + money(p.oldPrice) + "~ " + (p.priceFrom !== false ? "a partir de " : "por ") : (p.priceFrom !== false ? "A partir de " : "Por ")) + "*" + money(p.price) + "*" +
      (p.off ? " (" + p.off + "% OFF)" : "") + " na " + store(p.store).name + "\n" +
      (p.coupon ? "🎟 Cupom: " + p.coupon + "\n" : "") +
      "👉 " + absoluteUrl(productUrl(p));
    return "https://wa.me/?text=" + encodeURIComponent(txt);
  }
  function setMeta(name, content, attr) {
    attr = attr || "name";
    var m = document.head.querySelector("meta[" + attr + '="' + name + '"]');
    if (!m) { m = document.createElement("meta"); m.setAttribute(attr, name); document.head.appendChild(m); }
    m.setAttribute("content", content);
  }

  /* ---------------- Página inicial ---------------- */
  function pageHome() {
    renderHeader();
    // Hero
    $("#hero-count").textContent = ALL.length;
    var maxOff = ALL.reduce(function (m, p) { return Math.max(m, p.off); }, 0);
    $("#hero-max").textContent = maxOff + "%";
    var feat = ALL.filter(function (p) { return p.featured; });
    if (feat.length < 4) feat = feat.concat(sorted(ALL, byOff).filter(function (p) { return feat.indexOf(p) < 0; })).slice(0, 4);
    var visual = $("#hero-visual");
    if (!feat.length) { visual.style.display = "none"; }
    else {
      var main = feat[0];
      var floatCard = function (p, cls) {
        return '<a class="float-card ' + cls + '" href="' + productUrl(p) + '"><span class="fimg">' + imgHTML(p) + "</span>" +
          "<span><b>" + esc(p.name) + "</b><strong>" + (p.priceFrom !== false ? "<small>a partir de </small>" : "") + money(p.price) + "</strong></span></a>";
      };
      visual.innerHTML = '<div class="hero-blob"></div>' +
        '<a class="hero-main" href="' + productUrl(main) + '" aria-label="' + esc(main.name) + '">' +
          (main.off ? '<span class="badge-off">-' + main.off + "%</span>" : "") + imgHTML(main, "", true) + "</a>" +
        feat.slice(1, 4).map(function (p, i) { return floatCard(p, "f" + (i + 1)); }).join("");
    }

    // Categorias
    $("#cats").innerHTML = CATS.map(function (c) {
      var n = ALL.filter(function (p) { return p.category === c.id; }).length;
      return '<a class="cat" href="ofertas.html?cat=' + c.id + '"><span class="ci">' + icon(c.id) + "</span>" + esc(c.name) + "<small>" + n + (n === 1 ? " oferta" : " ofertas") + "</small></a>";
    }).join("");

    // Ofertas do dia
    var day = sorted(ALL.filter(function (p) { return p.dayDeal; }), byOff);
    if (day.length) $("#day-list").innerHTML = cards(day);
    else $("#sec-day").style.display = "none";

    // Maiores descontos
    var top = sorted(ALL, byOff).slice(0, 8);
    $("#top-list").innerHTML = top.length ? cards(top) : emptyState("Nenhuma oferta cadastrada", "Adicione produtos no arquivo products.js.");

    // Últimas promoções (com "carregar mais")
    var latest = sorted(ALL, byRecent), size = CFG.homeListSize || 12, shown = 0;
    var list = $("#latest-list"), more = $("#load-more");
    function renderMore() {
      var next = latest.slice(shown, shown + size);
      list.insertAdjacentHTML("beforeend", next.map(function (p, i) { return card(p, i); }).join(""));
      shown += next.length;
      more.style.display = shown < latest.length ? "" : "none";
    }
    if (latest.length) renderMore(); else { list.innerHTML = emptyState("Nenhuma oferta cadastrada", "Adicione produtos no arquivo products.js."); more.style.display = "none"; }
    more.querySelector("button").addEventListener("click", renderMore);

    document.querySelectorAll(".js-vip-link").forEach(function (a) { a.href = vipUrl(); });
    renderFooter();
  }

  /* ---------------- Página de ofertas (busca e filtros) ---------------- */
  function pageOffers() {
    var P = params();
    var state = {
      q: P.get("q") || "",
      cat: P.get("cat") || "",
      loja: P.get("loja") || "",
      sort: SORTS[P.get("sort")] ? P.get("sort") : "recentes",
      dia: P.get("dia") === "1"
    };
    var activeNav = state.dia ? "__dia" : state.cat || (state.q || state.loja || P.get("sort") ? "" : "__all");
    renderHeader(activeNav);
    renderFooter();

    var qInput = $("#f-q"), lojaSel = $("#f-loja"), sortSel = $("#f-sort"), diaChk = $("#f-dia");
    // Lojas que têm produtos
    var usedStores = Object.keys(STORES).filter(function (id) { return ALL.some(function (p) { return p.store === id; }); });
    lojaSel.innerHTML = '<option value="">Todas as lojas</option>' + usedStores.map(function (id) { return '<option value="' + id + '">' + esc(STORES[id].name) + "</option>"; }).join("");

    $("#f-cats").innerHTML = '<button type="button" class="chip" data-cat="">Todas</button>' +
      CATS.map(function (c) { return '<button type="button" class="chip" data-cat="' + c.id + '">' + esc(c.name) + "</button>"; }).join("");

    function syncControls() {
      qInput.value = state.q; lojaSel.value = state.loja; sortSel.value = state.sort; diaChk.checked = state.dia;
      document.querySelectorAll("#f-cats .chip").forEach(function (b) { b.classList.toggle("on", b.dataset.cat === state.cat); });
      var top = $("#q-top"); if (top) top.value = state.q;
    }
    function syncUrl() {
      var u = new URLSearchParams();
      if (state.q) u.set("q", state.q);
      if (state.cat) u.set("cat", state.cat);
      if (state.loja) u.set("loja", state.loja);
      if (state.sort !== "recentes") u.set("sort", state.sort);
      if (state.dia) u.set("dia", "1");
      var qs = u.toString();
      history.replaceState(null, "", location.pathname + (qs ? "?" + qs : ""));
      // atualiza item ativo do menu
      document.querySelectorAll(".nav a").forEach(function (a) { a.classList.remove("active"); });
    }
    function title() {
      if (state.q) return 'Resultados para "' + state.q + '"';
      if (state.dia) return "Ofertas do dia";
      if (state.cat) return cat(state.cat).name;
      if (state.sort === "desconto") return "Maiores descontos";
      return "Todas as ofertas";
    }
    function apply(pushUrl) {
      var terms = norm(state.q).split(/\s+/).filter(Boolean);
      var list = ALL.filter(function (p) {
        if (state.cat && p.category !== state.cat) return false;
        if (state.loja && p.store !== state.loja) return false;
        if (state.dia && !p.dayDeal) return false;
        for (var i = 0; i < terms.length; i++) if (p._search.indexOf(terms[i]) === -1) return false;
        return true;
      });
      list = sorted(list, SORTS[state.sort]);
      $("#page-title").textContent = title();
      document.title = title() + " | " + CFG.siteName;
      $("#result-count").textContent = list.length + (list.length === 1 ? " oferta encontrada" : " ofertas encontradas");
      var filtered = state.q || state.cat || state.loja || state.dia;
      $("#clear").style.visibility = filtered ? "visible" : "hidden";
      $("#offers-list").innerHTML = list.length ? cards(list) : "";
      $("#offers-empty").innerHTML = list.length ? "" : emptyState("Nenhuma oferta encontrada", "Tente outra palavra ou remova alguns filtros.", '<button type="button" class="btn btn-dark js-clear">Limpar filtros</button>');
      syncControls();
      if (pushUrl) syncUrl();
    }

    var t;
    qInput.addEventListener("input", function () { clearTimeout(t); t = setTimeout(function () { state.q = qInput.value.trim(); apply(true); }, 180); });
    lojaSel.addEventListener("change", function () { state.loja = lojaSel.value; apply(true); });
    sortSel.addEventListener("change", function () { state.sort = sortSel.value; apply(true); });
    diaChk.addEventListener("change", function () { state.dia = diaChk.checked; apply(true); });
    $("#f-cats").addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      state.cat = b.dataset.cat; apply(true);
    });
    // Busca do cabeçalho filtra sem recarregar
    var topForm = $(".header .search");
    if (topForm) topForm.addEventListener("submit", function (e) { e.preventDefault(); state.q = $("#q-top").value.trim(); apply(true); window.scrollTo({ top: 0, behavior: "smooth" }); });
    document.addEventListener("click", function (e) {
      if (e.target.closest("#clear, .js-clear")) { state.q = ""; state.cat = ""; state.loja = ""; state.dia = false; apply(true); }
    });
    apply(false);
  }

  /* ---------------- Página do produto ---------------- */
  function pageProduct() {
    var id = params().get("id");
    var p = ALL.filter(function (x) { return x.id === id; })[0];
    renderHeader(p ? p.category : "");
    renderFooter();
    var root = $("#product");
    if (!p) {
      document.title = "Oferta não encontrada | " + CFG.siteName;
      root.innerHTML = '<div style="padding:40px 0">' + emptyState("Oferta não encontrada", "Ela pode ter expirado ou sido removida. Veja as outras promoções do dia.", '<a class="btn btn-primary" href="ofertas.html">Ver todas as ofertas</a>') + "</div>";
      return;
    }
    var s = store(p.store), c = cat(p.category);
    var por = p.priceFrom !== false ? " a partir de " : " por ";

    // SEO
    var desc = p.name + por + money(p.price) + (p.off ? " (" + p.off + "% OFF)" : "") + " na " + s.name + ". " + (p.description || "").slice(0, 120);
    document.title = p.name + por + money(p.price) + " | " + CFG.siteName;
    setMeta("description", desc);
    setMeta("og:title", document.title, "property");
    setMeta("og:description", desc, "property");
    if (p.image) setMeta("og:image", new URL(p.image, location.href).href, "property");
    setMeta("og:url", absoluteUrl(productUrl(p)), "property");
    var ld = document.createElement("script"); ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.description || "",
      image: p.image ? new URL(p.image, location.href).href : undefined, category: c.name,
      offers: { "@type": "Offer", price: p.price.toFixed(2), priceCurrency: "BRL", url: p.link, seller: { "@type": "Organization", name: s.name } }
    });
    document.head.appendChild(ld);

    // Anterior / próxima (ordem: mais recentes)
    var order = sorted(ALL, byRecent), pos = order.indexOf(p);
    var prev = order[(pos - 1 + order.length) % order.length], next = order[(pos + 1) % order.length];

    root.innerHTML =
      '<nav class="crumbs" aria-label="Você está em"><a href="index.html">Início</a>›<a href="ofertas.html?cat=' + c.id + '">' + esc(c.name) + "</a>›<span>" + esc(s.name) + "</span></nav>" +
      '<div class="pd">' +
        "<div>" +
          '<div class="pd-media" id="pd-media">' + (p.off ? '<span class="badge-off">-' + p.off + "%</span>" : "") + (p.demo ? '<span class="badge-demo">DEMONSTRAÇÃO</span>' : "") + imgHTML(p, "", true).replace(' loading="lazy"', "") + "</div>" +
          (p.image && p.gallery && p.gallery.length ?
            '<div class="pd-thumbs">' + [p.image].concat(p.gallery).map(function (u, i) {
              return '<button type="button" class="pd-thumb' + (i === 0 ? " on" : "") + '" data-src="' + esc(u) + '" aria-label="Foto ' + (i + 1) + '"><img src="' + esc(thumb(u)) + '" alt="" loading="lazy"></button>';
            }).join("") + "</div>" : "") +
        "</div>" +
        '<div class="pd-desc"><h2>Sobre o produto</h2><p>' + esc(p.description || "Confira todos os detalhes na página da loja.") + "</p></div>" +
        '<div class="pd-info">' +
          '<div class="pd-store"><span class="store-logo" style="background:' + s.color + ";color:" + s.text + '">' + esc(s.short) + "</span><div>Vendido por <b>" + esc(s.name) + "</b><br>" + esc(c.name) + "</div></div>" +
          "<h1>" + esc(p.name) + "</h1>" +
          (p.oldPrice > p.price ? '<div class="old">De ' + money(p.oldPrice) + "</div>" : "") +
          (p.priceFrom !== false ? '<div class="from">a partir de</div>' : "") +
          '<div class="price">' + money(p.price) + "</div>" +
          (p.off ? '<div class="save-line"><span class="off-pill">' + p.off + "% OFF</span> sobre o preço anunciado pela loja</div>" : "") +
          '<p class="price-note">' + esc(p.priceNote || (p.priceFrom !== false ? "Preço da opção mais barata do anúncio. Outros tamanhos, cores ou kits podem custar mais." : "")) + " Os valores podem mudar a qualquer momento na " + esc(s.name) + ".</p>" +
          (p.coupon || p.couponInfo ?
            '<div class="coupon-box"><div><small>Cupom de desconto' + (p.couponInfo ? " · " + esc(p.couponInfo) : "") + "</small><strong>" + esc(p.coupon || "Ver na loja") + "</strong></div>" +
            (p.coupon ? '<button type="button" class="btn btn-dark" id="copy-coupon">' + icon("copy") + " Copiar</button>" : "") + "</div>" : "") +
          '<div class="pd-actions">' +
            '<a class="btn btn-primary btn-lg btn-block js-out" id="buy" href="' + esc(p.link) + '" target="_blank" rel="sponsored nofollow noopener">PEGAR PROMOÇÃO ' + icon("ext") + "</a>" +
            '<div class="split">' +
              '<a class="btn btn-outline-green" id="share-wa" href="' + whatsShareUrl(p) + '" target="_blank" rel="noopener">' + icon("whats") + " Compartilhar</a>" +
              '<button type="button" class="btn btn-ghost" id="copy-link">' + icon("link") + " Copiar link</button>" +
            "</div>" +
          "</div>" +
          '<div class="notice">' + icon("info") + "<span>" + esc(CFG.affiliateNotice || "") + " Preço e estoque podem mudar a qualquer momento; a compra é feita direto na loja.</span></div>" +
          (p.demo ? '<div class="demo-alert"><b>Produto de demonstração.</b> Preço e link são exemplos e não representam uma oferta real.</div>' : "") +
        "</div>" +
      "</div>" +
      (order.length > 1 ?
        '<div class="pd-nav">' +
          '<a class="prev" href="' + productUrl(prev) + '">' + icon("left") + '<div class="t"><small>Oferta anterior</small><span>' + esc(prev.name) + "</span></div></a>" +
          '<a class="next" href="' + productUrl(next) + '"><div class="t"><small>Próxima oferta</small><span>' + esc(next.name) + "</span></div>" + icon("right") + "</a>" +
        "</div>" : "") +
      '<div class="vip"><span class="vi">' + icon("whats") + '</span><div><h3>Gostou dessa?</h3><p>No grupo VIP você recebe promoções assim o dia todo, de graça.</p></div><a class="btn js-vip" href="' + esc(vipUrl()) + '" target="_blank" rel="noopener">Entrar no grupo agora</a></div>';

    var related = sorted(ALL.filter(function (x) { return x.category === p.category && x !== p; }), byOff);
    if (related.length < 4) related = related.concat(sorted(ALL.filter(function (x) { return x.category !== p.category && x !== p; }), byOff)).slice(0, 4);
    related = related.slice(0, 4);
    if (related.length) {
      $("#related").innerHTML = '<div class="section-head"><div><h2>Mais em ' + esc(c.name) + '</h2><p>Outras ofertas que podem te interessar</p></div><a class="see-all" href="ofertas.html?cat=' + c.id + '">Ver todas ' + icon("right") + "</a></div>" +
        '<div class="grid">' + cards(related) + "</div>";
    }

    document.querySelectorAll(".pd-thumb").forEach(function (b) {
      b.addEventListener("click", function () {
        var main = $("#pd-media img"); if (main) main.src = b.dataset.src;
        document.querySelectorAll(".pd-thumb").forEach(function (x) { x.classList.toggle("on", x === b); });
      });
    });
    var cc = $("#copy-coupon");
    if (cc) cc.addEventListener("click", function () { copy(p.coupon, "Cupom copiado: " + p.coupon); });
    $("#copy-link").addEventListener("click", function () { copy(absoluteUrl(productUrl(p)), "Link da oferta copiado!"); });
  }

  /* ---------------- Início ---------------- */
  // Expõe utilidades para testes/depuração
  window.__SITE__ = { products: ALL, money: money };

  var page = document.body.getAttribute("data-page");
  if (page === "home") pageHome();
  else if (page === "offers") pageOffers();
  else if (page === "product") pageProduct();
})();
