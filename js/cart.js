/* 장바구니: DESIGN MENU 에서 담은 상품과 옵션을 모아 합계를 보여 주고, 신청 양식 1번 항목에 넣어 준다.
   이 브라우저에만 저장되며(localStorage), 결제 기능은 없다. */
(function () {
  "use strict";
  const { D, $, esc, num, goTo } = window.KU;
  const byId = {};
  (D.products || []).forEach((c) => (c.items || []).forEach((it) => { byId[it.id] = it; }));
  (D.packages || []).forEach((p) => { byId["pkg:" + p.id] = { id: "pkg:" + p.id, name: "[" + p.tier + "] " + p.name, price: p.price }; });   // 패키지는 이름 하나로 담긴다
  const full = (it) => (it.variant ? it.variant + " " : "") + it.name;
  const KEY = "ku-cart";
  let items = [];                            // [{ id, opts: { 옵션 번호: 수량 } }]
  try {
    items = JSON.parse(localStorage.getItem(KEY) || "[]").filter((x) => x && byId[x.id]).map((x) => {
      const opts = {}, src = x.opts || {};
      (Array.isArray(src) ? src.map((k) => [k, 1]) : Object.keys(src).map((k) => [k, src[k]])).forEach((p) => {
        const o = (byId[x.id].options || [])[p[0]];
        if (o && p[1] > 0) opts[p[0]] = o.countable ? Math.min(20, Math.floor(p[1])) : 1;
      });
      return { id: x.id, opts };
    });
  } catch (e) { items = []; }

  const subs = [];
  const find = (id) => items.find((x) => x.id === id);
  const keys = (x) => Object.keys(x.opts).map(Number).sort((a, b) => a - b);
  const optLabel = (x, k) => { const o = byId[x.id].options[k], q = x.opts[k]; return o.name + (o.countable ? " " + q + (o.unit || "개") : ""); };
  const lineTotal = (x) => (byId[x.id].price || 0) + keys(x).reduce((s, k) => s + byId[x.id].options[k].price * x.opts[k], 0);
  const total = () => items.reduce((s, x) => s + lineTotal(x), 0);
  const hasAsk = () => items.some((x) => typeof byId[x.id].price !== "number");
  const linePrice = (x) => (typeof byId[x.id].price === "number" ? num(lineTotal(x)) + "원" : (byId[x.id].priceLabel || "별도 상담"));

  function changed() {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { /* 저장이 막힌 환경에서는 그대로 진행 */ }
    render();
    subs.forEach((f) => f());
  }
  function ensure(id) {                      // 옵션을 고르면 상품도 함께 담긴다
    let x = find(id);
    if (!x && byId[id]) { x = { id, opts: {} }; items.push(x); }
    return x;
  }

  window.KU.cart = {
    has: (id) => !!find(id),
    optQty: (id, k) => { const x = find(id); return x ? x.opts[k] || 0 : 0; },
    toggle(id) {
      const x = find(id);
      if (x) items = items.filter((y) => y !== x); else if (byId[id]) items.push({ id, opts: {} });
      changed();
    },
    toggleOpt(id, k) {
      const x = ensure(id); if (!x) return;
      if (x.opts[k]) delete x.opts[k]; else x.opts[k] = 1;
      changed();
    },
    stepOpt(id, k, d) {                      // 수량형 옵션: － ＋
      const x = ensure(id); if (!x) return;
      const q = Math.max(0, Math.min(20, (x.opts[k] || 0) + d));
      if (q) x.opts[k] = q; else delete x.opts[k];
      changed();
    },
    dock(m) {                                // 장바구니 버튼은 DESIGN MENU 와 PACKAGE 화면에만 놓인다
      if (!m || (m.id !== "ch03" && m.id !== "ch04")) return;
      const sc = m.querySelector(".screen");
      if (box.parentNode !== sc) { setOpen(false); sc.insertBefore(box, sc.querySelector(".screen__in")); }
    },
    total: () => total(),
    count: () => items.length,
    onChange: (f) => subs.push(f),
    text() {                                 // 신청 양식에 들어가는 문구
      if (!items.length) return "";
      return "\n" + items.map((x) => "   - " + full(byId[x.id]) + keys(x).map((k) => " + " + optLabel(x, k)).join("") + " (" + linePrice(x) + ")").join("\n") +
        "\n   합계 " + num(total()) + "원" + (hasAsk() ? " + 별도 상담" : "");
    }
  };

  /* ---------- 화면 ---------- */
  const box = $("#cart"), btn = $("#cartBtn"), panel = $("#cartPanel");
  let shown = items.length;
  function render() {
    const str = String(Math.min(items.length, 99)).padStart(2, "0");
    Array.from($("#cartCount").children).forEach((d, i) => {         // 바뀐 자리만 찰칵 넘어간다
      if (d.textContent === str[i]) return;
      d.textContent = str[i];
      d.classList.remove("is-flip"); void d.offsetWidth; d.classList.add("is-flip");
    });
    if (items.length > shown) { btn.classList.remove("is-bump"); void btn.offsetWidth; btn.classList.add("is-bump"); }   // 담으면 아래로 통
    shown = items.length;
    box.classList.toggle("has-items", items.length > 0);
    $("#cartList").innerHTML = items.map((x) => {
      const it = byId[x.id];
      return '<li><span class="cart__name">' + esc(full(it)) +
        keys(x).map((k) => "<small>+ " + esc(optLabel(x, k)) + "</small>").join("") + "</span>" +
        '<span class="cart__price">' + esc(linePrice(x)) + "</span>" +
        '<button class="cart__del" type="button" data-del="' + esc(x.id) + '" aria-label="' + esc(full(it)) + ' 빼기">✕</button></li>';
    }).join("");
    $("#cartEmpty").hidden = items.length > 0;
    $("#cartTotal").hidden = !items.length;
    $("#cartTotal").innerHTML = "<span>합계</span><b>" + num(total()) + "원" + (hasAsk() ? "<small> + 별도 상담</small>" : "") + "</b>";
    $("#cartOrder").disabled = $("#cartClear").disabled = !items.length;
  }
  function setOpen(on) {
    panel.hidden = !on;
    btn.setAttribute("aria-expanded", String(on));
  }
  btn.addEventListener("click", () => setOpen(panel.hidden));
  $("#cartList").addEventListener("click", (e) => { const d = e.target.closest("[data-del]"); if (d) { window.KU.cart.toggle(d.dataset.del); btn.focus(); } });
  $("#cartClear").addEventListener("click", () => { items = []; changed(); btn.focus(); });
  $("#cartOrder").addEventListener("click", () => { setOpen(false); goTo("ch06"); });
  document.addEventListener("click", (e) => { if (!panel.hidden && !box.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { setOpen(false); btn.focus(); } });
  render();
})();
