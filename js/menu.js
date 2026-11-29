/* CH.04 상품 메뉴 + CH.05 패키지 (가격은 products 데이터 하나에서 계산) */
(function () {
  "use strict";
  const { D, $, $$, esc, num, pad2, goTo } = window.KU;
  const cats = D.products || [];
  const byId = {};
  cats.forEach((c) => (c.items || []).forEach((it) => { byId[it.id] = it; }));
  const won = (n) => num(n) + "<small>원</small>";
  const priceOf = (it) => (typeof it.price === "number" ? won(it.price) : '<span class="track__ask">' + esc(it.priceLabel || "별도 상담") + "</span>");

  /* ---------- CH.04 ---------- */
  const tabs = $("#menuTabs"), deck = $("#menuDeck");
  let active = cats.length ? cats[0].id : null;

  function renderTabs() {
    tabs.innerHTML = cats.map((c) =>
      '<button class="key key--ko key--pill" type="button" role="tab" id="tab-' + esc(c.id) + '" data-cat="' + esc(c.id) + '" aria-selected="' + (c.id === active) +
      '" tabindex="' + (c.id === active ? 0 : -1) + '">' + esc(c.short || c.name) + "</button>").join("");
    deck.setAttribute("aria-labelledby", "tab-" + active);
  }
  const cart = window.KU.cart;
  const fullName = (it) => (it.variant ? it.variant + " " : "") + it.name;
  const open = {};                         // 펼쳐 둔 상품 id
  function renderDeck() {
    const c = cats.find((x) => x.id === active);
    if (!c) { deck.innerHTML = ""; return; }
    deck.innerHTML =
      '<div class="deck__title"><b>' + esc(c.name) + "</b><span>" + esc(c.en) + " · " + (c.items || []).length + " TRACKS</span>" +
      (c.portfolio ? '<a class="deck__more" href="#ch01" data-sample="' + esc(c.portfolio) + '">관련 작업 샘플 보기 →</a>' : "") + "</div>" +
      (c.items || []).map((it, i) => {
        const opts = it.options || [], inCart = cart.has(it.id), isOpen = !!open[it.id] && opts.length > 0;
        const badges = (it.temis ? '<span class="badge is-on">TEMIS 적용</span>' : "") + (it.tokpi ? '<span class="badge is-on">TOKPI 적용</span>' : "");
        return '<div class="track' + (opts.length ? " has-opts" : "") + (inCart ? " in-cart" : "") + '" data-id="' + esc(it.id) + '">' +
          '<div class="track__row"><span class="track__no">' + pad2(i + 1) + "</span>" +
          '<span class="track__name"><span class="track__title">' + (it.variant ? '<span class="track__var">' + esc(it.variant) + "</span>" : "") + esc(it.name) +
          (opts.length ? '<button class="track__opt" type="button" data-more aria-expanded="' + isOpen + '" aria-controls="opts-' + esc(it.id) + '"><span>추가 옵션 ' + opts.length + "</span></button>" : "") + "</span>" +
          '<span class="track__desc">' + badges + "<span>" + esc(it.desc) + "</span></span></span>" +
          '<span class="track__price">' + priceOf(it) + "</span>" +
          '<button class="track__add" type="button" data-add aria-pressed="' + inCart + '" aria-label="' + esc(fullName(it)) + (inCart ? " 장바구니에서 빼기" : " 장바구니에 담기") + '">' + (inCart ? "담김 ✓" : "담기 +") + "</button>" +
          "</div>" +
          (opts.length
            ? '<div class="track__body" id="opts-' + esc(it.id) + '"' + (isOpen ? "" : " hidden") + '><h4>추가 옵션 · 누르면 함께 담깁니다</h4><ul class="opts">' +
              opts.map((o, k) => {
                const q = cart.optQty(it.id, k);
                const name = '<span class="opt__name">' + esc(o.name) + (o.desc ? "<small>" + esc(o.desc) + "</small>" : "") + "</span>";
                const price = '<span class="opt__price">+' + num(o.price) + "원</span>";
                if (o.countable) {
                  const u = esc(o.unit || "개");
                  return '<li><div class="opt opt--count' + (q ? " is-on" : "") + '">' + name + '<span class="opt__price">' + u + "당 +" + num(o.price) + "원</span>" +
                    '<span class="stepper"><button type="button" data-step="-1" data-k="' + k + '" aria-label="' + esc(o.name) + ' 줄이기"' + (q ? "" : " disabled") + ">−</button>" +
                    '<b aria-live="polite">' + q + u + "<small>+" + num(o.price * q) + "원</small></b>" +
                    '<button type="button" data-step="1" data-k="' + k + '" aria-label="' + esc(o.name) + ' 늘리기">+</button></span></div></li>';
                }
                return '<li><button class="opt" type="button" data-opt="' + k + '" aria-pressed="' + (q > 0) + '"><span class="opt__box" aria-hidden="true"></span>' + name + price + "</button></li>";
              }).join("") +
              "</ul></div>"
            : "") + "</div>";
      }).join("");
  }
  function select(id, focus) {
    active = id; renderTabs(); renderDeck();
    if (focus) { const t = $('[data-cat="' + id + '"]', tabs); if (t) t.focus(); }
  }
  tabs.addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (b) select(b.dataset.cat, true); });
  tabs.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const i = cats.findIndex((c) => c.id === active);
    const n = (i + (e.key === "ArrowRight" ? 1 : -1) + cats.length) % cats.length;
    e.preventDefault(); select(cats[n].id, true);
  });
  deck.addEventListener("click", (e) => {
    const a = e.target.closest("[data-sample]");
    if (a) {
      e.preventDefault();
      if (window.KU.setPortfolioFilter) window.KU.setPortfolioFilter(a.dataset.sample);
      goTo("ch01");
      return;
    }
    const tr = e.target.closest(".track");
    if (!tr) return;
    const id = tr.dataset.id, refocus = (sel) => { const n = deck.querySelector('.track[data-id="' + id + '"] ' + sel); if (n) n.focus(); };
    const st = e.target.closest("[data-step]");
    if (st) { const k = st.dataset.k, d = st.dataset.step; open[id] = true; cart.stepOpt(id, Number(k), Number(d)); refocus('[data-step="' + d + '"][data-k="' + k + '"]:not(:disabled)'); return; }
    if (e.target.closest(".opt--count")) return;
    const opt = e.target.closest("[data-opt]");
    if (opt) { const k = opt.dataset.opt; open[id] = true; cart.toggleOpt(id, Number(k)); refocus('[data-opt="' + k + '"]'); return; }
    if (e.target.closest("[data-add]")) { cart.toggle(id); refocus("[data-add]"); return; }
    if (tr.classList.contains("has-opts") && e.target.closest(".track__row")) { open[id] = !open[id]; renderDeck(); refocus("[data-more]"); }
  });
  cart.onChange(renderDeck);
  if (active) select(active);

  /* ---------- CH.05 ---------- */
  const packs = D.packages || [];
  const packById = {};
  packs.forEach((p) => { packById[p.id] = p; });
  function allItems(p, seen) {            // extends 를 풀어 전체 구성 상품 id 를 돌려준다
    seen = seen || {};
    if (seen[p.id]) return [];
    seen[p.id] = true;
    const base = p.extends && packById[p.extends] ? allItems(packById[p.extends], seen) : [];
    return base.concat(p.items || []);
  }
  const sum = (ids) => ids.reduce((s, id) => s + (byId[id] ? byId[id].price : 0), 0);

  /* 패키지 구성 상품의 가장 최근 작업물 (portfolio 는 위에 있을수록 최근) */
  const works = ((D.portfolio || {}).works || []).filter((w) => w.visible !== false && w._images && !w._locked);
  const catOfItem = {};
  cats.forEach((c) => (c.items || []).forEach((it) => { catOfItem[it.id] = c.portfolio; }));
  function latestWorks(ids) {
    const out = [];
    ids.forEach((id) => {
      const w = works.find((x) => x.product === id && out.indexOf(x) < 0) || works.find((x) => x.category === catOfItem[id] && out.indexOf(x) < 0);
      if (w) out.push(w);
    });
    return out;
  }
  function renderPacks() {
  $("#packs").innerHTML = packs.map((p, i) => {
    const base = p.extends && packById[p.extends];
    const total = sum(allItems(p));
    const inCart = cart.has("pkg:" + p.id);
    const lw = latestWorks(allItems(p));
    const slides = !lw.length ? "" :
      '<figure class="gadget gadget--pack"><div class="gadget__top" aria-hidden="true"><b>KH</b><span>LATEST WORKS</span><em><i></i><i></i><i></i></em></div>' +
      '<div class="pslide__track" tabindex="0" aria-label="' + esc(p.tier + " " + p.name) + ' 구성 상품의 최근 작업">' +
      lw.map((w) => '<button class="pslide__item" type="button" data-work="' + esc(w.id) + '" data-title="' + esc(w.title) + '" aria-label="' + esc(w.title) + ' 크게 보기"><img loading="lazy" decoding="async" width="800" height="600" src="' +
        esc(w._images[0].src) + '" alt="' + esc(w._images[0].alt) + '"></button>').join("") + "</div>" +
      '<figcaption class="gadget__bottom"><span class="gadget__plate"><small>「 01 / ' + pad2(lw.length) + ' 」</small><b>' + esc(lw[0].title) + "</b></span>" +
      (lw.length > 1 ? '<button class="gadget__dial" type="button" data-dial data-wheel-own aria-label="다이얼: 누르거나 휠을 굴려 다른 작업 보기"></button>' : '<i class="gadget__dial" aria-hidden="true"></i>') +
      '</figcaption><i class="gadget__side" aria-hidden="true"></i></figure>';
    const save = Math.max(0, total - p.price);
    const rows = (base ? ['<li class="is-group"><span>[' + esc(base.tier) + "] " + esc(base.name) + " 전체 구성</span><span>" + num(sum(allItems(base))) + "원</span></li>"] : [])
      .concat((p.items || []).map((id) => {
        const it = byId[id];
        return "<li><span>" + esc(it ? fullName(it) : id) + "</span><span>" + (it ? num(it.price) + "원" : "—") + "</span></li>";
      })).join("");
    return '<article class="pack">' +
      '<div class="pack__side">' + slides + "</div>" +
      '<div><h3 class="pack__name"><em>[' + esc(p.tier) + "]</em> " + esc(p.name) + '</h3><p class="pack__desc">' + esc(p.desc) + "</p>" +
      '<ul class="pack__items">' + rows + "</ul>" +
      '<dl class="pack__sum"><dt>개별 구매 금액</dt><dd class="was">' + num(total) + "원</dd>" +
      '<dt class="now-t">패키지 금액</dt><dd class="now">' + won(p.price) + "</dd>" +
      '<dd class="pack__save">' + (save ? '<span class="sticker sticker--red">SAVE ' + num(save) + "원</span>" : "") +
      '<button class="track__add" type="button" data-pack="' + esc(p.id) + '" aria-pressed="' + inCart + '">' + (inCart ? "담김 ✓" : "패키지 담기 +") + "</button></dd>" +
      "</dl></div></article>";
  }).join("");
  }
  renderPacks();
  cart.onChange(renderPacks);
  $("#packs").addEventListener("click", (e) => {
    const w = e.target.closest("[data-work]");
    if (w) { if (window.KU.openWork) window.KU.openWork(w.dataset.work); return; }
    const dial = e.target.closest("[data-dial]");
    if (dial) { slideBy(trackOf(dial), 1); return; }
    const b = e.target.closest("[data-pack]");
    if (!b) return;
    const id = b.dataset.pack, me = packById[id];
    if (!cart.has("pkg:" + id) && me.group) {            // 같은 묶음(BASIC / FULL)은 하나만
      packs.forEach((o) => { if (o !== me && o.group === me.group && cart.has("pkg:" + o.id)) cart.toggle("pkg:" + o.id); });
    }
    cart.toggle("pkg:" + id);
    const again = $('#packs [data-pack="' + id + '"]'); if (again) again.focus();
  });

  /* 최근 작업 슬라이드: 좌우 버튼, 자동 넘김(마우스를 올리면 멈춤) */
  const slideIndex = (t) => Math.round(t.scrollLeft / Math.max(1, t.clientWidth));
  function slideBy(t, d) {
    const n = t.children.length;
    t.scrollTo({ left: ((slideIndex(t) + d + n) % n) * t.clientWidth, behavior: window.KU.reduced ? "auto" : "smooth" });
  }
  const trackOf = (n) => n.closest(".gadget--pack").querySelector(".pslide__track");
  $("#packs").addEventListener("scroll", (e) => {            // 지금 보이는 작업에 맞춰 이름판 · 숫자 · 다이얼을 바꾼다
    const t = e.target;
    if (!t.classList || !t.classList.contains("pslide__track")) return;
    const g = t.closest(".gadget--pack"), i = Math.min(t.children.length - 1, slideIndex(t)), n = t.children.length;
    g.querySelector(".gadget__plate small").textContent = "「 " + pad2(i + 1) + " / " + pad2(n) + " 」";
    g.querySelector(".gadget__plate b").textContent = t.children[i].dataset.title;
    g.querySelector(".gadget__dial").style.setProperty("--a", (-30 + (i / n) * 360) + "deg");
  }, true);
  let dialLock = 0;
  $("#packs").addEventListener("wheel", (e) => {             // 다이얼 위에서 휠: 앞뒤 작업
    const dial = e.target.closest("[data-dial]");
    if (!dial) return;
    e.preventDefault();
    const now = performance.now();
    if (now < dialLock || Math.abs(e.deltaY) < 4) return;
    dialLock = now + 260;
    slideBy(trackOf(dial), e.deltaY > 0 ? 1 : -1);
  }, { passive: false });
  $("#packs").addEventListener("keydown", (e) => {
    const dial = e.target.closest("[data-dial]");
    if (!dial) return;
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (d) { e.preventDefault(); e.stopPropagation(); slideBy(trackOf(dial), d); }
  });
  if (!window.KU.reduced) setInterval(() => {
    if (document.querySelector("dialog[open]")) return;
    $$("#packs .gadget--pack").forEach((s) => {
      const t = s.querySelector(".pslide__track");
      if (t.children.length < 2 || !t.offsetParent || s.matches(":hover") || s.contains(document.activeElement)) return;
      slideBy(t, 1);
    });
  }, 3600);

  /* 옵션이 있는 상품 위에서 커서를 따라오는 안내 라벨 */
  const tip = document.createElement("span");
  tip.className = "viewer__hint float-hint is-go";
  tip.setAttribute("aria-hidden", "true");
  tip.innerHTML = '<i class="led is-on"></i><span>OPTION</span><b></b>';
  document.body.appendChild(tip);
  const tipText = tip.querySelector("b"), reduced = window.KU.reduced;
  const pos = { x: 0, y: 0 }, vel = { x: 0, y: 0 }, goal = { x: 0, y: 0 };
  let raf = 0, inside = false;
  const place = (t) => { tip.style.transform = "translate(" + pos.x.toFixed(1) + "px," + pos.y.toFixed(1) + "px) rotate(" + t.toFixed(2) + "deg)"; };
  function tick() {
    vel.x = (vel.x + (goal.x - pos.x) * 0.085) * 0.76;
    vel.y = (vel.y + (goal.y - pos.y) * 0.085) * 0.76;
    pos.x += vel.x; pos.y += vel.y;
    place(Math.max(-9, Math.min(9, vel.x * 0.55)));
    const still = Math.abs(vel.x) + Math.abs(vel.y) < 0.02 && Math.abs(goal.x - pos.x) + Math.abs(goal.y - pos.y) < 0.2;
    raf = inside || !still ? requestAnimationFrame(tick) : 0;
  }
  const hideTip = () => { inside = false; tip.classList.remove("is-on"); };
  deck.addEventListener("mousemove", (e) => {
    const row = e.target.closest(".track.has-opts .track__row");
    if (!row || e.target.closest(".track__add")) { hideTip(); return; }
    tipText.textContent = open[row.parentNode.dataset.id] ? "눌러서 옵션 접기" : "눌러서 옵션 보기";
    goal.x = Math.max(8, Math.min(e.clientX + 20, window.innerWidth - tip.offsetWidth - 8));
    goal.y = Math.max(8, Math.min(e.clientY + 24, window.innerHeight - tip.offsetHeight - 8));
    if (!inside || reduced) { pos.x = goal.x; pos.y = goal.y; vel.x = vel.y = 0; place(0); }
    inside = true;
    tip.classList.add("is-on");
    if (!raf && !reduced) raf = requestAnimationFrame(tick);
  });
  deck.addEventListener("mouseleave", hideTip);
  window.addEventListener("wheel", hideTip, { passive: true });
})();
