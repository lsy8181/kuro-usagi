/* CH.02 포트폴리오: 카테고리 필터, 지연 로딩 썸네일, 확대 보기 */
(function () {
  "use strict";
  const { D, $, $$, esc, pad2 } = window.KU;
  const P = D.portfolio || { categories: [], works: [] };
  const cats = P.categories || [];
  const works = (P.works || []).filter((w) => w.visible !== false);
  const catOf = (id) => cats.find((c) => c.id === id) || { name: id, en: String(id).toUpperCase() };

  const filters = $("#pfFilters"), grid = $("#pfGrid"), empty = $("#pfEmpty");
  const moreRow = $("#pfMoreRow"), more = $("#pfMore");
  const LIMIT = Math.min(P.initialCount > 0 ? P.initialCount : 9, window.matchMedia("(max-width:640px)").matches ? (document.documentElement.classList.contains("embedded") ? 2 : 4) : Infinity);   // 휴대폰: 처음에 4개, 다른 페이지 안에서는 2개
  let active = "all", expanded = false;

  /* 이미지가 없을 때 쓰는 샘플 그림 (SVG) */
  const TONES = [
    ["#F6F0E8", "#23201D", "#850D30"], ["#23201D", "#E9E1D3", "#850D30"], ["#E9E1D3", "#23201D", "#625D55"],
    ["#850D30", "#F6F0E8", "#23201D"], ["#D8CFBE", "#23201D", "#850D30"], ["#151412", "#F6F0E8", "#918A80"]
  ];
  function sample(work, wi, ii) {
    const t = TONES[(wi * 2 + ii) % TONES.length], c = catOf(work.category), v = (wi + ii) % 3;
    const shape = v === 0 ? '<circle cx="610" cy="210" r="150" fill="' + t[2] + '"/><rect x="60" y="420" width="420" height="14" fill="' + t[1] + '"/>'
      : v === 1 ? '<rect x="470" y="70" width="270" height="460" rx="18" fill="' + t[2] + '"/><circle cx="605" cy="300" r="70" fill="' + t[0] + '"/>'
      : '<path d="M0 600 L800 250 L800 600Z" fill="' + t[2] + '"/><rect x="60" y="70" width="110" height="14" fill="' + t[1] + '"/>';
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="' + t[0] + '"/>' + shape +
      '<text x="60" y="330" font-family="Georgia,serif" font-size="92" font-style="italic" fill="' + t[1] + '">' + esc(c.en.charAt(0) + c.en.slice(1).toLowerCase()) + "</text>" +
      '<text x="62" y="386" font-family="monospace" font-size="24" letter-spacing="5" fill="' + t[1] + '">SAMPLE ' + pad2(wi + 1) + "-" + pad2(ii + 1) + "</text></svg>";
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }
  /* 공개 지정일(openDate) 전인 작업물은 잠금. 방문자 기기의 오늘 날짜와 비교하므로 그날이 되면 자동으로 풀린다 */
  const now = new Date(), today = now.getFullYear() + "-" + pad2(now.getMonth() + 1) + "-" + pad2(now.getDate());
  works.forEach((w) => { w._locked = !!w.openDate && today < w.openDate; });
  works.forEach((w, wi) => {
    w._images = (w.images && w.images.length ? w.images : [{}]).map((im, ii) => ({
      src: im.src || sample(w, wi, ii),
      alt: im.alt || w.title + (im.src ? "" : " (샘플 이미지)") + (w.images && w.images.length > 1 ? " " + (ii + 1) : "")
    }));
  });

  /* 샘플 이미지를 쓰는 작업물이 하나라도 있으면 SAMPLE DATA 라벨을 띄운다. 실제 이미지가 다 들어가면 저절로 사라진다 */
  if (works.some((w) => !(w.images || []).some((im) => im && im.src))) {
    const k = $("#ch01 .head__kicker");
    if (k) k.insertAdjacentHTML("beforeend", '<span class="sample-flag">SAMPLE DATA</span>');
  }

  function renderFilters() {
    const all = [{ id: "all", name: "전체" }].concat(cats);
    filters.innerHTML = all.map((c) =>
      '<button class="key key--ko key--pill" type="button" data-cat="' + esc(c.id) + '" aria-pressed="' + (c.id === active) + '">' + esc(c.name) + "</button>").join("");
  }
  function renderGrid() {
    const all = works.filter((w) => active === "all" || w.category === active);
    const list = expanded ? all : all.slice(0, LIMIT);        // 처음에는 최근 작업만
    moreRow.hidden = all.length <= LIMIT;
    more.setAttribute("aria-expanded", String(expanded));
    more.textContent = expanded ? "최근 " + LIMIT + "개만 보기" : "모든 포트폴리오 보기 (+" + (all.length - LIMIT) + ")";
    grid.innerHTML = list.map((w) => {
      if (w._locked) {                     // 잠금 카드: 이미지와 제목을 화면에 넣지 않는다
        const lc = catOf(w.category), od = window.KU.date(w.openDate);
        return '<li><div class="frame frame--locked" role="img" aria-label="' + esc(lc.name) + " 작업물, " + esc(od) + ' 공개 예정">' +
          '<span class="chip"><span class="chip__bar"><b>' + esc(lc.en) + "</b><i>LOCKED</i><em><u></u><u></u><u></u></em></span>" +
          '<span class="chip__lock"><svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5" fill="currentColor"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>' +
          "<b>COMING SOON</b><small>" + esc(od) + " 공개</small></span>" +
          '<span class="chip__foot"><span class="chip__date">' + esc(od) + '</span><span class="chip__tab"><span>공개 예정</span></span></span></span></div></li>';
      }
      const n = w._images.length, c = catOf(w.category);
      return '<li><button class="frame" type="button" data-work="' + esc(w.id) + '" aria-label="' + esc(w.title) + " 크게 보기" + (n > 1 ? ", 이미지 " + n + "장" : "") + '">' +
        '<span class="chip"><span class="chip__bar"><b>' + esc(c.en) + "</b>" + (n > 1 ? "<i>" + n + "P</i>" : "") + "<em><u></u><u></u><u></u></em></span>" +
        '<img loading="lazy" decoding="async" width="800" height="600" src="' + esc(w._images[0].src) + '" alt="' + esc(w._images[0].alt) + '">' +
        '<span class="chip__foot">' + (w.date ? '<span class="chip__date">' + esc(window.KU.date(w.date)) + "</span>" : "") + '<span class="chip__tab"><span>' + esc(w.title) + "</span>" +
        '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="currentColor"/><circle cx="11" cy="11" r="4.2" fill="none" stroke="#F6F0E8" stroke-width="2"/><path d="M14.2 14.2 17.6 17.6" stroke="#F6F0E8" stroke-width="2.2" stroke-linecap="round"/></svg>' +
        "</span></span></span></button></li>";
    }).join("");
    empty.hidden = list.length > 0;
  }
  function setFilter(id) {
    active = cats.some((c) => c.id === id) ? id : "all";
    expanded = false;
    renderFilters(); renderGrid();
  }
  filters.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    setFilter(b.dataset.cat);
    const again = $('[data-cat="' + active + '"]', filters);
    if (again) again.focus();
  });
  more.addEventListener("click", () => { expanded = !expanded; renderGrid(); });
  window.KU.setPortfolioFilter = setFilter;   // 상품 메뉴의 "관련 샘플 보기"에서 사용
  setFilter("all");

  /* ---------- 확대 보기 ----------
     좌우 버튼 · ← → : 같은 작업물 안의 이미지 넘기기
     마우스 휠 · ↑ ↓ · 위아래로 살짝 보이는 틀 : 이전 / 다음 작업물 */
  const reduced = window.KU.reduced;
  const viewer = $("#viewer"), frame = $("#viewerFrame"), vImg = $("#viewerImg"), vTitle = $("#viewerTitle"), vCount = $("#viewerCount");
  const prev = $("#viewerPrev"), next = $("#viewerNext"), peekPrev = $("#peekPrev"), peekNext = $("#peekNext");
  let list = [], wi = 0, idx = 0, opener = null, wheelLock = 0;

  function peek(el, w, label) {
    if (!w) { el.hidden = true; el.innerHTML = ""; return; }
    el.hidden = false;
    el.setAttribute("aria-label", label + ": " + w.title);
    el.innerHTML = '<span class="peek__frame"><span class="peek__bar">' + esc(w.title) + '</span><img src="' + esc(w._images[0].src) + '" alt=""></span>';
  }
  function show() {
    const cur = list[wi], im = cur._images[idx], n = cur._images.length;
    vImg.src = im.src; vImg.alt = im.alt;
    vTitle.textContent = cur.title;
    vCount.textContent = catOf(cur.category).en + " · " + pad2(idx + 1) + " / " + pad2(n);
    prev.hidden = next.hidden = n < 2;
    peek(peekPrev, list[wi - 1], "이전 작업물");
    peek(peekNext, list[wi + 1], "다음 작업물");
  }
  function step(d) {                       // 같은 작업물 안에서 이미지 넘기기
    const n = list[wi]._images.length;
    idx = (idx + d + n) % n; show();
  }
  function stepWork(d) {                   // 이전 / 다음 작업물
    const to = wi + d;
    if (to < 0 || to >= list.length) return;
    wi = to; idx = 0; show();
    if (!reduced) {
      viewer.style.setProperty("--vd", d);
      viewer.classList.remove("is-sliding"); void viewer.offsetWidth; viewer.classList.add("is-sliding");
    }
  }
  /* 크게 보기 창 열기. iframe 이 길게 늘어난 상태(휴대폰에서 다른 페이지 안)라면 지금 보이는 구간에 맞춰 띄운다. */
  function openViewer() {
    const open = () => { if (typeof viewer.showModal === "function") viewer.showModal(); else viewer.setAttribute("open", ""); };
    const tv = window.KU.tv;
    if (!document.documentElement.classList.contains("ku-fit") || !tv || !tv.visible) { viewer.classList.remove("is-placed"); open(); return; }
    tv.visible((v) => {
      viewer.classList.toggle("is-placed", !!v);
      if (v) { viewer.style.setProperty("--vt", v.top + "px"); viewer.style.setProperty("--kvh", v.height + "px"); }
      open();
    });
  }
  grid.addEventListener("click", (e) => {
    const f = e.target.closest("[data-work]");
    if (!f) return;
    list = works.filter((w) => !w._locked && (active === "all" || w.category === active));
    wi = list.findIndex((w) => w.id === f.dataset.work); idx = 0; opener = f;
    if (wi < 0) return;
    show();
    openViewer();
  });
  window.KU.openWork = (id) => {             // 다른 화면(패키지 슬라이드)에서 작업물 열기
    list = works.filter((w) => !w._locked); wi = list.findIndex((w) => w.id === id); idx = 0; opener = document.activeElement;
    if (wi < 0) return;
    show();
    openViewer();
  };
  prev.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  peekPrev.addEventListener("click", () => stepWork(-1));
  peekNext.addEventListener("click", () => stepWork(1));
  $("#viewerClose").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (e) => { if (e.target === viewer || e.target === vImg) viewer.close(); });   // 바깥 또는 이미지 클릭
  viewer.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowUp") { e.preventDefault(); stepWork(-1); }
    if (e.key === "ArrowDown") { e.preventDefault(); stepWork(1); }
  });
  viewer.addEventListener("wheel", (e) => {
    e.preventDefault();
    const now = performance.now();
    if (now < wheelLock || Math.abs(e.deltaY) < 4) return;
    wheelLock = now + 420;
    stepWork(e.deltaY > 0 ? 1 : -1);
  }, { passive: false });

  /* 안내 라벨: 스프링으로 커서를 천천히 따라온다. 이미지 · 이전 작품 · 다음 작품 위에서 문구가 바뀐다 */
  const hint = $("#viewerHint"), hintTag = $("#hintTag"), hintText = $("#hintText");
  const pos = { x: 0, y: 0 }, vel = { x: 0, y: 0 }, goal = { x: 0, y: 0 };
  let raf = 0, inside = false, over = null;
  function place(tilt) { hint.style.transform = "translate(" + pos.x.toFixed(1) + "px," + pos.y.toFixed(1) + "px) rotate(" + tilt.toFixed(2) + "deg)"; }
  function tick() {
    const K = 0.085, D = 0.76;                 // 당기는 힘, 감쇠
    vel.x = (vel.x + (goal.x - pos.x) * K) * D;
    vel.y = (vel.y + (goal.y - pos.y) * K) * D;
    pos.x += vel.x; pos.y += vel.y;
    place(Math.max(-9, Math.min(9, vel.x * 0.55)));   // 움직이는 방향으로 살짝 기운다
    const still = Math.abs(vel.x) + Math.abs(vel.y) < 0.02 && Math.abs(goal.x - pos.x) + Math.abs(goal.y - pos.y) < 0.2;
    raf = inside || !still ? requestAnimationFrame(tick) : 0;
  }
  function bindHint(el, tag, text) {
    el.addEventListener("mousemove", (e) => {
      if (over !== el) { over = el; hintTag.textContent = tag; hintText.textContent = text; hint.classList.toggle("is-go", tag !== "CLOSE"); }
      goal.x = Math.max(8, Math.min(e.clientX + 20, window.innerWidth - hint.offsetWidth - 8));
      goal.y = Math.max(8, Math.min(e.clientY + 24, window.innerHeight - hint.offsetHeight - 8));
      if (!inside || reduced) { pos.x = goal.x; pos.y = goal.y; vel.x = vel.y = 0; place(0); }
      inside = true;
      hint.classList.add("is-on");
      if (!raf && !reduced) raf = requestAnimationFrame(tick);
    });
    el.addEventListener("mouseleave", () => { if (over === el) { over = null; inside = false; hint.classList.remove("is-on"); } });
  }
  bindHint(vImg, "CLOSE", "누르면 닫힙니다");
  bindHint(peekPrev, "PREV", "누르면 이전 작품을 볼 수 있습니다");
  bindHint(peekNext, "NEXT", "누르면 다음 작품을 볼 수 있습니다");
  viewer.addEventListener("close", () => {
    inside = false; over = null; hint.classList.remove("is-on"); viewer.classList.remove("is-sliding");
    if (opener && document.contains(opener)) opener.focus();
  });
})();
