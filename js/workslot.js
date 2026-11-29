/* 작업 슬롯
   읽는 순서: 달 선택 → 그 달에 신청할 수 있는 자리 → 신청하기.
   달 카드는 누르는 버튼, 슬롯 칸과 숫자 칸은 보기만 하는 정보다. 달을 바꾸면 아래 현황판만 다시 그린다.
   메인 커버의 신청 상태도 여기서 만든다. */
(function () {
  "use strict";
  const { D, $, esc, pad2, date } = window.KU;
  const W = D.workslots || {};
  const STATUS = {
    "available":   { en: "AVAILABLE",   ko: "신청 가능", sym: "○" },
    "reserved":    { en: "RESERVED",    ko: "예약 완료", sym: "△" },
    "in-progress": { en: "IN PROGRESS", ko: "작업 중",   sym: "●" },
    "closed":      { en: "CLOSED",      ko: "신청 마감", sym: "✕" }
  };
  const ORDER = ["in-progress", "reserved", "available", "closed"];

  /* 이번 달부터 monthsShown 개월. 데이터에 없는 달은 전부 신청 가능으로 채운다 */
  const given = {};
  (W.months || []).forEach((m) => { given[m.month] = m.slots || []; });
  const today = new Date(), shown = W.monthsShown > 0 ? W.monthsShown : 5, per = W.slotsPerMonth > 0 ? W.slotsPerMonth : 6;
  const months = [];
  for (let i = 0; i < shown; i++) {
    const d = new Date(today.getFullYear(), today.getMonth() + i, 1);
    const key = d.getFullYear() + "-" + pad2(d.getMonth() + 1);
    const src = given[key] || Array.from({ length: per }, () => ({ status: "available" }));
    const slots = src.map((s) => (STATUS[s.status] ? s.status : "closed"));
    months.push({ key, year: String(d.getFullYear()), mm: d.getMonth() + 1, slots, count: (k) => slots.filter((s) => s === k).length });
  }
  const firstOpen = months.findIndex((m) => m.count("available") > 0);      // 가장 빠른 신청 가능 달
  const tabs = $("#slotMonths"), panel = $("#slotPanel");
  let active = firstOpen < 0 ? 0 : firstOpen;                                  // 처음에는 신청할 수 있는 가장 빠른 달을 보여 준다

  function renderTabs() {
    tabs.innerHTML = months.map((m, i) => {
      const av = m.count("available"), n = m.slots.length;
      const state = av ? av + "/" + n + " 신청 가능" : "신청 마감";
      let no = 0;
      const dots = ORDER.map((k) => m.slots.filter((s) => s === k).map(() => '<i class="led is-' + k + '" title="슬롯 ' + (++no) + " · " + STATUS[k].ko + '"></i>').join("")).join("");
      return '<button class="month' + (av ? "" : " is-full") + '" type="button" role="tab" id="month-' + esc(m.key) + '" data-i="' + i + '" aria-controls="slotPanel" aria-selected="' + (i === active) +
        '" tabindex="' + (i === active ? 0 : -1) + '" aria-label="' + esc(m.year + "년 " + m.mm + "월, " + state) + '">' +
        '<span class="month__key"><b>' + m.mm + "월</b><small>" + esc(m.year) + "</small></span>" +
        '<span class="month__state">' + (av ? "<b>" + av + "</b>/" + n + " 신청 가능" : "신청 마감") + "</span>" +
        '<span class="mdots">' + dots + "</span></button>";
    }).join("");
  }

  function renderPanel() {
    const m = months[active];
    if (!m) return;
    const av = m.count("available"), n = m.slots.length;
    const next = months.findIndex((x, i) => i > active && x.count("available") > 0);
    panel.setAttribute("aria-labelledby", "month-" + m.key);

    let when = "", cta = "";
    if (av) {
      cta = '<button class="key key--red key--ko" type="button" data-apply="' + m.key + '" data-mm="' + m.mm + '">' + m.mm + "월 작업 신청하기</button>";
    } else if (next > -1) {
      when = "이 달은 마감됐습니다. 다음 신청 가능한 달은 " + months[next].mm + "월 (" + months[next].count("available") + "자리)입니다.";
      cta = '<button class="key key--ko" type="button" data-jump="' + next + '">' + months[next].mm + "월 보기</button>";
    } else if (firstOpen > -1) {
      when = "이 달은 마감됐습니다. " + months[firstOpen].mm + "월에 신청할 수 있습니다.";
      cta = '<button class="key key--ko" type="button" data-jump="' + firstOpen + '">' + months[firstOpen].mm + "월 보기</button>";
    } else {
      when = "표시된 달이 모두 마감됐습니다. 다음 일정은 문의로 확인해 주세요.";
    }
    $("#slotSum").innerHTML =
      '<div class="slotsum__main"><p class="slotsum__big' + (av ? "" : " is-full") + '">' + (av ? "<b>" + av + "</b>자리 신청 가능" : "신청 마감") + "</p>" +
      (when ? '<p class="slotsum__note">' + esc(when) + "</p>" : "") + "</div>" +
      '<div class="slotsum__cta">' + cta + "</div>";

    $("#slotCounters").innerHTML = [["reserved", "counter--wait"], ["in-progress", "counter--busy"], ["closed", ""]].map((c) => {
      const v = m.count(c[0]);
      return '<div class="counter is-' + c[0] + (v && c[1] ? " " + c[1] : "") + '"><dt><i class="led" aria-hidden="true"></i><span aria-hidden="true">' + STATUS[c[0]].sym + " </span>" + STATUS[c[0]].ko + "</dt><dd><b>" + v + "</b><small>자리</small></dd></div>";
    }).join("");

    $("#slotBays").innerHTML = m.slots.map((s, i) => {
      const st = STATUS[s];
      return '<li class="bay is-' + s + '"><p class="bay__no"><span>슬롯 ' + (i + 1) + '</span><i class="led" aria-hidden="true"></i></p>' +
        '<p class="bay__ko"><span aria-hidden="true">' + st.sym + " </span>" + st.ko + '</p><p class="bay__en">' + st.en + "</p></li>";
    }).join("");
  }

  function select(i, focus) {
    active = Math.max(0, Math.min(months.length - 1, i));
    renderTabs(); renderPanel();
    const t = $('[data-i="' + active + '"]', tabs);
    if (t && focus) t.focus();
    if (t && t.scrollIntoView && tabs.scrollWidth > tabs.clientWidth) t.scrollIntoView({ block: "nearest", inline: "center" });
  }
  tabs.addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (b) select(Number(b.dataset.i), true); });
  tabs.addEventListener("keydown", (e) => {
    const k = e.key, last = months.length - 1;
    const to = k === "ArrowRight" ? (active + 1) % months.length : k === "ArrowLeft" ? (active + last) % months.length : k === "Home" ? 0 : k === "End" ? last : -1;
    if (to < 0) return;
    e.preventDefault(); e.stopPropagation(); select(to, true);
  });
  panel.addEventListener("click", (e) => {
    const j = e.target.closest("[data-jump]");
    if (j) { select(Number(j.dataset.jump), true); return; }
    const ap = e.target.closest("[data-apply]");
    if (!ap) return;                         // 신청하기: 디자인 메뉴로 가서 고를 것을 안내한다
    const g = $("#menuGuide");               // 장바구니 아래에 계속 떠 있는 안내
    g.innerHTML = '<b><i class="led is-on" aria-hidden="true"></i>' + esc(ap.dataset.mm) + "월 작업 신청</b>신청하고 싶은 메뉴를 선택해 주세요.";
    g.hidden = false;
    if (window.KU.setApplyMonth) window.KU.setApplyMonth(ap.dataset.apply);   // 신청서의 희망 마감일에 달을 미리 채운다
    window.KU.goTo("ch03");
  });

  /* 상태 설명은 숫자 줄이 겸한다. 오른쪽에는 예약 확정 기준을 둔다 */
  $("#slotLegend").innerHTML = '<li class="legend__upd">예약은 결제를 확인한 순서대로 확정됩니다.</li>';
  select(active);

  /* 메인 커버 상태: 신청 가능한 가장 빠른 달 */
  const open = months[firstOpen];
  $("#homeStatus").innerHTML = open
    ? '<i class="led is-ok" aria-hidden="true"></i>COMMISSION OPEN · ' + open.mm + "월 신청 가능 " + open.count("available") + "슬롯"
    : '<i class="led" aria-hidden="true"></i>COMMISSION CLOSED · 신청 마감';
})();
