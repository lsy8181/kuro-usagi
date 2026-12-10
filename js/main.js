/* 공통 도구 + 브랜드 · 소개 · 진행 과정 · 주의사항 렌더링 */
(function () {
  "use strict";
  /* 다른 페이지 안에 iframe 으로 들어갔을 때: 배경을 비워 바깥 페이지 색이 그대로 보이게 한다.
     주소 뒤에 ?remote=off 를 붙이면 안쪽 리모컨을 숨긴다 (리모컨을 remote.html 로 따로 띄울 때). */
  try { if (window.self !== window.top) document.documentElement.classList.add("embedded"); } catch (err) { document.documentElement.classList.add("embedded"); }
  if (/[?&]remote=off\b/.test(location.search)) document.documentElement.classList.add("no-remote", "remote-ext");   // remote-ext: 바깥에 따로 띄운 리모컨을 쓰겠다는 표시
  const D = window.KU_DATA || {};
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const num = (n) => Number(n || 0).toLocaleString("ko-KR");
  const pad2 = (n) => String(n).padStart(2, "0");
  const date = (s) => (s ? String(s).replace(/-/g, ".") : "—");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 섹션으로 이동 (리모컨 · 본문 버튼 공용) */
  function goTo(id, opts) {
    const target = document.getElementById(id);
    if (!target) return;
    if (window.KU.tv && window.KU.tv.on) { window.KU.tv.show(id); return; }   // 채널 모드
    if (document.documentElement.classList.contains("ku-fit") && window.KU.tv && window.KU.tv.page) { window.KU.tv.page(id); return; }   // 휴대폰(다른 페이지 안): 채널을 하나씩 넘긴다
    const top = id === "ch00" ? 0 : target.getBoundingClientRect().top + window.scrollY - 16;
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
    if (!reduced && !(opts && opts.quiet)) {
      target.classList.remove("is-tuning");
      void target.offsetWidth;
      target.classList.add("is-tuning");
      setTimeout(() => target.classList.remove("is-tuning"), 700);
    }
  }

  window.KU = { D, $, $$, esc, num, pad2, date, reduced, goTo };

  const b = D.brand || {};
  const year = new Date().getFullYear();

  /* data-bind 텍스트 채우기 */
  const binds = {
    name: b.name,
    tagline: "CH.00 · " + (b.tagline || ""),
    slogan: b.slogan,
    sloganSub: b.sloganSub,
    intro: b.intro,
    motto: b.motto,
    modelLine: "MODEL " + (b.model || "") + " · COLOR MONITOR",
    serialLine: "S/N " + (b.serial || ""),
    serialShort: "S/N " + (b.serial || ""),
    copyright: "© " + year + " " + (b.name || "")
  };
  $$("[data-bind]").forEach((n) => {
    const key = n.dataset.bind;
    if (key === "wordmark") {
      const logo = b.logo && b.logo.crt;
      n.innerHTML = logo
        ? '<img src="' + esc(logo) + '" alt="' + esc(b.name) + '">'
        : String(b.name || "").split(" ").map((w) => "<span>" + esc(w) + "</span>").join(" ");
      return;
    }
    if (binds[key] != null) n.textContent = binds[key];
  });
  if (b.logo && b.logo.basic) {
    $("#remoteLogo").innerHTML = '<img src="' + esc(b.logo.basic) + '" alt="">';
  }

  /* 모듈 상단 라벨 바, 채널 전환용 레이어 */
  $$(".module").forEach((m) => {
    const bar = document.createElement("header");
    bar.className = "module__bar";
    bar.innerHTML =
      '<i class="screw"></i><span class="module__ch">CH.' + esc(m.dataset.ch) + "</span>" +
      '<span class="module__name">' + esc(m.dataset.name) + "</span>" +
      '<span class="module__serial">KU-' + esc(m.dataset.ch) + " / " + esc(m.dataset.serial || "") + "</span>" +
      '<i class="led"></i><i class="screw"></i>';
    m.insertBefore(bar, m.querySelector(".screen"));
    const tune = document.createElement("i");
    tune.className = "tune";
    tune.setAttribute("aria-hidden", "true");
    m.querySelector(".screen").appendChild(tune);
  });

  /* 본문 안의 이동 버튼 */
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-goto]");
    if (!a) return;
    e.preventDefault();
    goTo(a.dataset.goto);
  });

  /* CH.00 HOME: 자기소개 */
  const about = D.about || {};
  $("#t00").innerHTML = (about.lead || []).map((l) => "<span>" + esc(l) + "</span>").join(" ");
  $(".about__body").innerHTML = [].concat(about.body || []).map((t) => "<p>" + esc(t) + "</p>").join("");
  const ch = about.character;
  if (ch && ch.src) {
    const fig = $("#aboutFig");
    fig.hidden = false;
    fig.innerHTML =
      '<div class="gadget__top" aria-hidden="true"><b>' + esc(ch.emboss || "") + "</b><span>" + esc(ch.model || "") + '</span><em><i></i><i></i><i></i></em></div>' +
      '<span class="fig__screen"><img src="' + esc(ch.src) + '" alt="' + esc(ch.alt || "") + '" width="720" height="720" loading="lazy" decoding="async"></span>' +
      '<figcaption class="gadget__bottom"><span class="gadget__plate"><small>' + esc(ch.plateSub || "") + "</small><b>" + esc(ch.plateTitle || "") + '</b></span><i class="gadget__dial" aria-hidden="true"></i></figcaption>' +
      '<i class="gadget__side" aria-hidden="true"></i>';
  }
  const skills = Array.isArray(about.skills)
    ? about.skills
    : (D.products || []).reduce((all, c) => all.concat((c.items || []).map((it) => it.name.replace(/^\[[^\]]*\]\s*/, ""))), [])
        .filter((n, i, arr) => arr.indexOf(n) === i);        // [TEMIS : …] 같은 머리말은 떼고, 겹치는 이름은 한 번만
  $("#aboutSkills").innerHTML = skills.map((l) => '<li class="sticker sticker--ko">' + esc(l) + "</li>").join("");
  const lvMax = about.levelMax || 6;
  $("#aboutTools").innerHTML = (about.tools || []).map((t) => {
    const lv = Math.max(0, Math.min(lvMax, t.level || 0));
    let cells = "";
    for (let i = 0; i < lvMax; i++) cells += "<i" + (i < lv ? ' class="is-on"' : "") + "></i>";
    return '<li><span class="tools__key" aria-hidden="true">' + esc(t.abbr) + '</span><span class="tools__name">' + esc(t.name) +
      '<small>' + esc(t.use || "") + "</small></span>" +
      (lv ? '<span class="tools__lv" role="img" aria-label="숙련도 ' + lv + " / " + lvMax + '">' + cells + "</span>" : "") + "</li>";
  }).join("");
  $("#aboutSpec").innerHTML = (about.principles || []).map((p, i) =>
    '<li><span class="spec__no">' + pad2(i + 1) + '</span><span class="spec__t">' + esc(p.title) + '</span><span class="spec__d">' + esc(p.desc) + "</span></li>").join("");

  /* PROCESS */
  const steps = $("#steps");
  steps.innerHTML = (D.process || []).map((p, i) =>
    '<li class="step" style="--i:' + i + '"><i class="led" aria-hidden="true"></i><p class="step__no">' + pad2(i + 1) +
    '</p><h3 class="step__t">' + esc(p.title) + '</h3><p class="step__d">' + esc(p.desc) + "</p></li>").join("");
  const lightSteps = () => $$(".led", steps).forEach((l) => l.classList.add("is-on"));
  if ("IntersectionObserver" in window && !reduced) {
    const io = new IntersectionObserver((en) => {
      if (en.some((x) => x.isIntersecting)) { lightSteps(); io.disconnect(); }
    }, { threshold: 0.4 });
    io.observe(steps);
  } else lightSteps();

  /* NOTICE */
  $("#manual").innerHTML = (D.notices || []).map((n, i) =>
    '<li><span class="manual__no">' + pad2(i + 1) + "</span><h3>" + esc(n.title) + "</h3><ul>" +
    (n.lines || []).map((l) => "<li>" + esc(l) + "</li>").join("") + "</ul></li>").join("");
})();
