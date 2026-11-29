/* 작업 슬롯: 월 버튼을 누르면 그 달의 슬롯 현황이 위쪽에 표시된다. 메인 커버의 신청 상태도 여기서 만든다. */
(function () {
  "use strict";
  const { D, $, $$, esc, pad2, date } = window.KU;
  const W = D.workslots || {};
  const STATUS = {
    "available":   { en: "AVAILABLE",   ko: "신청 가능", sym: "○" },
    "reserved":    { en: "RESERVED",    ko: "예약 완료", sym: "◐" },
    "in-progress": { en: "IN PROGRESS", ko: "작업 중",   sym: "●" },
    "closed":      { en: "CLOSED",      ko: "신청 마감", sym: "✕" }
  };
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
  const tabs = $("#slotMonths");
  let active = 0;

  function renderDetail() {
    const m = months[active];
    if (!m) return;
    const avail = m.count("available"), busy = m.count("in-progress"), wait = m.count("reserved");
    $("#slotCounters").innerHTML = [
      ["TOTAL", m.mm + "월 전체 슬롯", m.slots.length, ""],
      ["IN PROGRESS", "작업 중", busy, busy ? " counter--busy" : ""],
      ["RESERVED", "예약 완료", wait, wait ? " counter--wait" : ""],
      ["AVAILABLE", "신청 가능", avail, avail ? " counter--hot" : ""]
    ].map((c) => '<div class="counter' + c[3] + '"><dt>' + c[0] + "</dt><dd><b>" + pad2(c[2]) + "</b><small>" + c[1] + "</small></dd></div>").join("");

    $("#slotBays").innerHTML = m.slots.map((s, i) => {
      const st = STATUS[s];
      return '<li class="bay is-' + s + '"><p class="bay__no"><span>SLOT ' + pad2(i + 1) + '</span><i class="led" aria-hidden="true"></i></p>' +
        '<div class="bay__slit" aria-hidden="true"></div><p class="bay__en"><span aria-hidden="true">' + st.sym + " </span>" + st.en + '</p><p class="bay__ko">' + st.ko + "</p></li>";
    }).join("");
  }

  function renderTabs() {
    tabs.innerHTML = months.map((m, i) => {
      const groups = [["in-progress", "작업 중"], ["reserved", "예약"], ["available", "신청 가능"]];
      const label = groups.map((g) => g[1] + " " + m.count(g[0])).join(", ");
      const order = ["in-progress", "reserved", "available", "closed"];
      const dots = order.map((k) => ('<i class="led is-' + k + '"></i>').repeat(m.count(k))).join("");
      return '<button class="month" type="button" role="tab" id="month-' + esc(m.key) + '" data-i="' + i + '" aria-selected="' + (i === active) +
        '" tabindex="' + (i === active ? 0 : -1) + '" aria-label="' + esc(m.year + "년 " + m.mm + "월: " + label) + '">' +
        '<span class="month__key"><b>' + m.mm + "월</b><small>" + esc(m.year) + "</small></span>" +
        '<span class="mdots" aria-hidden="true">' + dots + "</span></button>";
    }).join("");
  }
  function select(i, focus) {
    active = Math.max(0, Math.min(months.length - 1, i));
    renderTabs(); renderDetail();
    if (focus) { const t = $('[data-i="' + active + '"]', tabs); if (t) t.focus(); }
  }
  tabs.addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (b) select(Number(b.dataset.i), true); });
  tabs.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    select((active + (e.key === "ArrowRight" ? 1 : -1) + months.length) % months.length, true);
  });
  if (months.length) select(0);
  else {                                     // 아직 슬롯 데이터가 없다
    ["#slotCounters", "#slotBays"].forEach((q) => { $(q).hidden = true; });
    $(".monthbox").innerHTML = '<p class="slot-empty"><i class="led" aria-hidden="true"></i>슬롯 현황을 준비하고 있습니다. 신청 가능 여부는 문의로 확인해 주세요.</p>';
  }

  $("#slotLegend").innerHTML = Object.keys(STATUS).map((k) =>
    '<li class="is-' + k + '"><i class="led" aria-hidden="true"></i><b>' + STATUS[k].sym + " " + STATUS[k].en + "</b>" + STATUS[k].ko + "</li>").join("") +
    (W.updated ? '<li class="legend__upd">UPDATED ' + esc(date(W.updated)) + "</li>" : "");

  /* 메인 커버 상태: 신청 가능한 가장 빠른 달 */
  const open = months.find((m) => m.count("available") > 0);
  $("#homeStatus").innerHTML = open
    ? '<i class="led is-ok" aria-hidden="true"></i>COMMISSION OPEN · ' + open.mm + "월 신청 가능 " + open.count("available") + "슬롯"
    : months.length ? '<i class="led" aria-hidden="true"></i>COMMISSION CLOSED · 신청 마감'
      : '<i class="led" aria-hidden="true"></i>COMMISSION · 슬롯 현황 준비 중';
})();
