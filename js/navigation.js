/* 플로팅 리모컨: 채널 버튼, 채널 표시창, 스크롤 추적, 모바일 접이식 */
(function () {
  "use strict";
  const { $, $$, esc, goTo } = window.KU;
  const modules = $$(".module");
  const keys = $("#remoteKeys");
  const chNum = $("#chNum"), chName = $("#chName"), fabNum = $("#fabNum");
  const fab = $("#remoteFab"), scrim = $("#remoteScrim"), remote = $("#remote");
  let current = null;

  /* 따로 띄운 리모컨(remote.html)과 주고받기: 같은 사이트의 두 iframe 은 BroadcastChannel 로 직접 통한다 */
  let bc = null;
  try { bc = new BroadcastChannel("ku-remote"); } catch (err) { bc = null; }
  function say(msg) { if (bc) try { bc.postMessage(msg); } catch (err) { /* 무시 */ } }
  const listOf = () => modules.map((m) => ({ id: m.id, ch: m.dataset.ch, name: m.dataset.name }));

  /* 채널 버튼 (CH.00 은 전원 버튼이 담당) */
  keys.innerHTML = modules.filter((m) => m.dataset.ch !== "00").map((m) =>
    '<li><button class="rkey" type="button" data-ch-key="' + esc(m.id) + '"><b>' + esc(m.dataset.ch) +
    "</b><span>" + esc(m.dataset.name) + "</span></button></li>").join("");

  function setActive(m) {
    if (!m || m === current) return;
    current = m;
    chNum.textContent = m.dataset.ch;
    fabNum.textContent = m.dataset.ch;
    chName.textContent = m.dataset.name;
    if (window.KU.cart) window.KU.cart.dock(m);
    say({ type: "active", id: m.id, ch: m.dataset.ch, name: m.dataset.name });
    $$(".rkey", keys).forEach((k) => {
      if (k.dataset.chKey === m.id) k.setAttribute("aria-current", "true");
      else k.removeAttribute("aria-current");
    });
    modules.forEach((x) => { const led = x.querySelector(".module__bar .led"); if (led) led.classList.toggle("is-on", x === m); });
  }

  /* 화면 가운데 선을 지나는 섹션을 현재 채널로 본다 */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target); });
    }, { rootMargin: "-45% 0px -54% 0px", threshold: 0 });
    modules.forEach((m) => io.observe(m));
  }
  setActive(modules[0]);
  window.KU.setActiveChannel = setActive;

  function closeRemote() {
    document.body.classList.remove("remote-open");
    fab.setAttribute("aria-expanded", "false");
    scrim.hidden = true;
  }
  function openRemote() {
    document.body.classList.add("remote-open");
    fab.setAttribute("aria-expanded", "true");
    scrim.hidden = false;
    const cur = $('.rkey[aria-current="true"]', keys) || $(".rkey", keys);
    if (cur) cur.focus({ preventScroll: true });
  }

  function tune(id) {
    goTo(id);
    chNum.textContent = "--";
    setTimeout(() => { chNum.textContent = current.dataset.ch; }, 170);
    closeRemote();
  }

  keys.addEventListener("click", (e) => {
    const k = e.target.closest(".rkey");
    if (k) tune(k.dataset.chKey);
  });
  $("#toTop").addEventListener("click", () => { goTo("ch00", { quiet: true }); closeRemote(); });
  remote.addEventListener("click", (e) => { if (e.target.closest(".remote__power")) closeRemote(); });

  fab.addEventListener("click", () => {
    if (document.body.classList.contains("remote-open")) closeRemote(); else openRemote();
  });
  scrim.addEventListener("click", closeRemote);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("remote-open")) { closeRemote(); fab.focus(); }
  });
  window.matchMedia("(min-width:1140px)").addEventListener("change", closeRemote);
  /* 바깥 리모컨(remote.html)이 실제로 보이는지 1초마다 확인한다.
     아트머그는 창 폭이 1500px 보다 좁으면 커스텀 메뉴를 숨기므로, 그때는 안쪽 리모컨을 다시 꺼낸다. */
  const html = document.documentElement;
  let lastRemote = Date.now();
  if (html.classList.contains("remote-ext")) setInterval(() => {
    if (document.hidden) { lastRemote = Date.now(); return; }
    html.classList.toggle("no-remote", Date.now() - lastRemote < 2800);
  }, 1000);
  if (bc) bc.onmessage = (e) => {
    const d = e.data || {};
    if (d.type === "hello") say({ type: "channels", list: listOf(), active: current ? current.id : "ch00" });
    if (d.type === "goto" && document.getElementById(d.id)) tune(d.id);
    if (d.type === "top") { goTo("ch00", { quiet: true }); }
    if (d.type === "remote-state" && d.on) lastRemote = Date.now();
  };
  say({ type: "channels", list: listOf(), active: current ? current.id : "ch00" });
})();
