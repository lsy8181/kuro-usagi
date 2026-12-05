/* 신청 양식: 화면에서 바로 적고, 적은 내용을 한 번에 복사한다.
   장바구니(1번)와 포트폴리오 공개 옵션(9번)은 자동으로 채워진다. */
(function () {
  "use strict";
  const { D, $, esc, num, date, pad2 } = window.KU;
  const O = D.order || { fields: [] };
  const b = D.brand || {};
  const cart = window.KU.cart;
  const fields = O.fields || [], disc = O.disclosure || [];
  const root = $("#ch06"), paper = $("#paper"), group = $("#disclosure");
  const vals = {};                           // "f3" → 적은 내용
  let pick = 0, text = "";

  /* ---------- 날짜 선택기 ---------- */
  const dp = { open: null, y: 0, m: 0 };
  let hintMonth = "";                        // WORK SLOT 에서 고른 달 "YYYY-MM" (희망 마감일에 미리 채운다)
  const isDue = (key) => /^f\d+$/.test(key);
  const hintLabel = () => hintMonth.slice(0, 4) + "년 " + Number(hintMonth.slice(5, 7)) + "월";
  const WEEK = ["일", "월", "화", "수", "목", "금", "토"];
  const iso = (y, m, d) => y + "-" + pad2(m + 1) + "-" + pad2(d);
  const now = () => { const t = new Date(); return { y: t.getFullYear(), m: t.getMonth(), d: t.getDate() }; };
  const CAL = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="15" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  function dpHTML(key, label) {
    const v = vals[key] || "", open = dp.open === key;
    let h = '<span class="dp' + (open ? " is-open" : "") + '" data-dp="' + key + '" data-label="' + esc(label) + '">' +
      '<button class="dp__btn' + (v || (hintMonth && isDue(key)) ? " has-value" : "") + '" type="button" id="dp-' + key + '" data-dp-toggle aria-expanded="' + open + '" aria-haspopup="dialog" aria-label="' + esc(label + (v ? " " + date(v) : " 날짜 선택")) + '">' +
      CAL + "<span>" + (v ? date(v) : hintMonth && isDue(key) ? hintLabel() + " · 날짜 선택" : "날짜 선택") + "</span></button>";
    if (open) {
      const t = now(), first = new Date(dp.y, dp.m, 1).getDay(), days = new Date(dp.y, dp.m + 1, 0).getDate();
      const todayIso = iso(t.y, t.m, t.d), atStart = dp.y === t.y && dp.m === t.m;
      let cells = "";
      for (let i = 0; i < first; i++) cells += "<i></i>";
      for (let d = 1; d <= days; d++) {
        const id = iso(dp.y, dp.m, d), past = id < todayIso;
        cells += '<button type="button" data-dp-day="' + id + '"' + (past ? " disabled" : "") + ' class="' + (id === v ? "is-sel " : "") + (id === todayIso ? "is-today" : "") + '"' +
          (id === v ? ' aria-pressed="true"' : "") + ">" + d + "</button>";
      }
      h += '<span class="dp__pop" role="dialog" aria-label="' + esc(label) + ' 달력">' +
        '<span class="dp__head"><button type="button" data-dp-nav="-1" aria-label="이전 달"' + (atStart ? " disabled" : "") + '>◀</button>' +
        '<b><i class="led is-on" aria-hidden="true"></i>' + dp.y + "<small>년</small> " + (dp.m + 1) + "<small>월</small></b>" +
        '<button type="button" data-dp-nav="1" aria-label="다음 달">▶</button></span>' +
        '<span class="dp__week" aria-hidden="true">' + WEEK.map((w) => "<i>" + w + "</i>").join("") + "</span>" +
        '<span class="dp__grid">' + cells + "</span>" +
        '<span class="dp__foot"><button type="button" data-dp-clear>지우기</button><button type="button" data-dp-today>오늘</button></span></span>';
    }
    return h + "</span>";
  }
  function refresh(key, focus) {
    const el = root.querySelector('[data-dp="' + key + '"]');
    if (!el) return;
    el.outerHTML = dpHTML(key, el.dataset.label);
    if (focus) { const f = root.querySelector('[data-dp="' + key + '"] ' + focus); if (f) f.focus(); }
  }
  function closeDp() { const k = dp.open; if (!k) return; dp.open = null; refresh(k); }
  root.addEventListener("click", (e) => {
    const box = e.target.closest("[data-dp]");
    if (!box) return;
    const key = box.dataset.dp, hit = (sel) => e.target.closest(sel);
    if (hit("[data-dp-toggle]")) {
      if (dp.open === key) { dp.open = null; refresh(key, "[data-dp-toggle]"); return; }
      closeDp();
      const v = vals[key], t = now();
      const from = v || (isDue(key) && hintMonth >= iso(t.y, t.m, 1).slice(0, 7) ? hintMonth + "-01" : "");
      dp.open = key; dp.y = from ? Number(from.slice(0, 4)) : t.y; dp.m = from ? Number(from.slice(5, 7)) - 1 : t.m;
      refresh(key, "[data-dp-toggle]"); return;
    }
    const nav = hit("[data-dp-nav]"), day = hit("[data-dp-day]");
    if (nav) {
      const d = new Date(dp.y, dp.m + Number(nav.dataset.dpNav), 1);
      dp.y = d.getFullYear(); dp.m = d.getMonth();
      refresh(key, '[data-dp-nav="' + nav.dataset.dpNav + '"]:not(:disabled)'); return;
    }
    if (day) vals[key] = day.dataset.dpDay;
    else if (hit("[data-dp-clear]")) vals[key] = "";
    else if (hit("[data-dp-today]")) { const t = now(); vals[key] = iso(t.y, t.m, t.d); }
    else return;
    dp.open = null; refresh(key, "[data-dp-toggle]"); build();
  });
  document.addEventListener("click", (e) => { if (dp.open && !e.target.closest("[data-dp]")) closeDp(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && dp.open) { const k = dp.open; dp.open = null; refresh(k, "[data-dp-toggle]"); } });

  /* ---------- 신청서 (적는 칸은 한 번만 그린다) ---------- */
  paper.innerHTML = '<p class="pf__title">[ ' + esc(O.title || "신청서") + " ]</p>" + fields.map((f, i) => {
    const key = "f" + i, id = "of" + i, label = (i + 1) + ". " + f.label;
    let body = "";
    if (f.auto) body = '<div class="pf__auto" id="auto-' + esc(f.auto) + '"></div>';
    else if (f.input === "area") body = '<textarea id="' + id + '" data-key="' + key + '" rows="2" placeholder="' + esc(f.placeholder || "") + '"></textarea>';
    else if (f.input === "text") body = '<input id="' + id + '" data-key="' + key + '" type="text" autocomplete="off" placeholder="' + esc(f.placeholder || "") + '">';
    else if (f.input === "date") body = dpHTML(key, f.label);
    return '<div class="pf">' + (f.input === "area" || f.input === "text" ? '<label for="' + id + '">' + esc(label) + "</label>" : '<p class="pf__label">' + esc(label) + "</p>") +
      body + (f.note ? '<p class="pf__note">' + esc(f.note) + "</p>" : "") + "</div>";
  }).join("") + '<p class="pf__sum" id="paperSum" hidden></p>';
  paper.addEventListener("input", (e) => { const k = e.target.dataset.key; if (k) { vals[k] = e.target.value; build(); } });

  function build() {
    const d = disc[pick], fee = d ? d.price || 0 : 0;
    const discLine = d ? d.name + (d.needsDate ? " / 공개 가능일 : " + (vals.disc ? date(vals.disc) + " 이후" : "") : "") + (fee ? " (+" + num(fee) + "원)" : "") : "";
    const lines = ["[ " + (O.title || "신청서") + " ]", ""].concat(fields.map((f, i) => {
      const v = (vals["f" + i] || "").trim();
      let line = (i + 1) + ". " + f.label + " :";
      if (f.auto === "cart") line += cart ? cart.text() : "";
      else if (f.auto === "disclosure") line += " " + discLine;
      else if (f.input === "date") line += v ? " " + date(v) : hintMonth ? " " + hintLabel() + " (날짜 미정)" : "";
      else if (f.input) line += v ? " " + v : "";
      else if (f.note) line += " " + f.note;
      return line;
    }));
    const sum = cart && cart.count() && fee ? "※ 예상 금액 : 상품 " + num(cart.total()) + "원 + 공개 옵션 " + num(fee) + "원 = " + num(cart.total() + fee) + "원" : "";
    if (sum) lines.push("", sum);
    text = lines.join("\n");
    $("#formText").textContent = text;
    const ac = $("#auto-cart"), ad = $("#auto-disclosure"), ps = $("#paperSum");
    if (ac) ac.innerHTML = cart && cart.count() ? esc(cart.text().replace(/^\n/, "").replace(/^ {3}/gm, ""))
      : '<span class="pf__empty">아직 담은 상품이 없습니다. <a href="#ch03" data-goto="ch03">DESIGN MENU에서 담기 →</a></span>';
    if (ad) ad.textContent = discLine;
    ps.hidden = !sum; ps.textContent = sum;
  }

  /* ---------- 포트폴리오 공개 옵션: 넷 중 하나 ---------- */
  function renderDisc() {
    group.innerHTML = disc.map((d, i) => {
      const on = i === pick;
      return '<div class="disc' + (on ? " is-on" : "") + '"><button class="opt opt--radio" type="button" role="radio" aria-checked="' + on + '" data-disc="' + i + '">' +
        '<span class="opt__box" aria-hidden="true"></span><span class="opt__name">' + esc(d.name) + "<small>" + esc(d.desc) + "</small></span>" +
        '<span class="opt__price">' + (d.price ? "+" + num(d.price) + "원" : "추가금 없음") + "</span></button>" +
        (d.needsDate && on ? '<p class="disc__date">공개 가능일' + dpHTML("disc", "공개 가능일") + "<span>이후</span></p>" : "") + "</div>";
    }).join("");
  }
  function choose(i) {
    if (dp.open === "disc") dp.open = null;
    pick = i; renderDisc(); build();
    const again = group.querySelector('[data-disc="' + pick + '"]'); if (again) again.focus();
  }
  group.addEventListener("click", (e) => { const x = e.target.closest("[data-disc]"); if (x) choose(Number(x.dataset.disc)); });
  group.addEventListener("keydown", (e) => {
    if (!e.target.closest("[data-disc]") || ["ArrowDown", "ArrowUp"].indexOf(e.key) < 0) return;
    e.preventDefault(); e.stopPropagation();
    choose((pick + (e.key === "ArrowDown" ? 1 : -1) + disc.length) % disc.length);
  });
  renderDisc();
  build();
  if (cart) cart.onChange(build);
  window.KU.orderText = () => text;
  window.KU.setApplyMonth = (key) => {
    hintMonth = key;
    fields.forEach((f, i) => { if (f.input === "date") refresh("f" + i); });
    build();
  };

  $("#orderGuide").textContent = O.guide || "";
  $("#contacts").innerHTML = (b.contacts || []).filter((c) => c.url).map((c) =>
    '<li>보낼 곳 · <a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.label) + "</a></li>").join("");

  /* ---------- 복사 ---------- */
  const btn = $("#copyForm"), status = $("#copyStatus");
  const label = btn.textContent;
  let timer;
  function legacyCopy() {                 // 클립보드 API 를 쓸 수 없는 환경 (구형 · 일부 인앱 브라우저)
    const ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.appendChild(ta);
    ta.select(); ta.setSelectionRange(0, text.length);
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }
  function done(ok) {
    clearTimeout(timer);
    if (ok) {
      btn.textContent = "복사 완료 ✓";
      const framed = window.parent !== window;
      status.textContent = framed ? "신청서를 복사했습니다. 문의 창이 열리면 붙여 넣어 주세요." : "신청서를 복사했습니다. 아트머그 문의에 붙여 넣어 주세요.";
      if (framed) try { window.parent.postMessage({ type: "ku-open-qna" }, "*"); } catch (e) { /* 바깥 페이지가 받지 않아도 된다 */ }
    } else {
      const raw = $("#formText");
      raw.hidden = false;
      status.textContent = "자동 복사가 막혀 있습니다. 양식 아래에 나온 글을 직접 복사해 주세요.";
      const r = document.createRange(); r.selectNodeContents(raw);
      const s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
    }
    timer = setTimeout(() => { btn.textContent = label; if (ok) status.textContent = ""; }, 3200);
  }
  btn.addEventListener("click", () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => done(true), () => done(legacyCopy()));
    } else done(legacyCopy());
  });
})();
