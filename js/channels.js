/* 채널 모드 (데스크톱): 가운데 기기는 그대로 두고, 마우스 휠로 채널(섹션)을 넘긴다.
   - 내용이 화면보다 길면 먼저 화면 안에서 스크롤되고, 끝에 닿은 뒤 한 번 더 굴리면 채널이 바뀐다.
   - 좁은 화면 · 터치 기기에서는 일반 세로 스크롤 페이지로 동작한다. */
(function () {
  "use strict";
  const { $, $$, reduced } = window.KU;
  const root = document.documentElement;
  const modules = $$(".module");
  /* 리모컨을 따로 띄운 경우(?remote=off)에는 리모컨 자리가 필요 없으므로 더 좁고 낮은 칸에서도 채널 모드를 쓴다 */
  const slim = root.classList.contains("remote-ext");
  const mq = window.matchMedia("(min-width:" + (slim ? 760 : 1140) + "px) and (min-height:" + (slim ? 520 : 620) + "px) and (hover:hover) and (pointer:fine)");
  const scroller = (m) => m.querySelector(".screen__in");
  const tv = { on: false };
  let idx = 0, lockUntil = 0, acc = 0, lastWheel = 0, holdStart = 0, timers = [];

  function show(target, dir) {
    let i = typeof target === "string" ? modules.findIndex((m) => m.id === target) : target;
    i = Math.max(0, Math.min(modules.length - 1, i));
    if (i < 0) return;
    if (i === idx && typeof target !== "string") return;   // 첫 · 마지막 채널에서 더 굴린 경우
    if (i === idx) { scroller(modules[idx]).scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); return; }
    const from = modules[idx], to = modules[i];
    root.style.setProperty("--dir", dir || (i > idx ? 1 : -1));
    timers.forEach(clearTimeout); timers = [];
    modules.forEach((m) => m.classList.remove("is-leaving", "is-entering", "is-tuning"));
    from.classList.remove("is-live");
    to.classList.add("is-live");
    scroller(to).scrollTop = 0;
    if (!reduced) {
      from.classList.add("is-leaving");
      to.classList.add("is-entering", "is-tuning");
      timers.push(setTimeout(() => from.classList.remove("is-leaving"), 340));
      timers.push(setTimeout(() => to.classList.remove("is-entering", "is-tuning"), 720));
    }
    idx = i; acc = 0; holdStart = 0;
    lockUntil = performance.now() + (reduced ? 250 : 700);
    if (window.KU.setActiveChannel) window.KU.setActiveChannel(to);
    const num = $("#chNum");
    num.textContent = "--";
    timers.push(setTimeout(() => { num.textContent = modules[idx].dataset.ch; }, 170));
  }

  /* 커서가 스크롤 영역 밖에 있을 때 대신 굴려 주는 부드러운 스크롤 (휠 이벤트마다 목표 지점만 옮긴다) */
  const glide = new Map();
  function smoothBy(el, dy) {
    let g = glide.get(el);
    const max = el.scrollHeight - el.clientHeight;
    if (!g) { g = { to: el.scrollTop, raf: 0 }; glide.set(el, g); }
    if (!g.raf) g.to = el.scrollTop;
    g.to = Math.max(0, Math.min(max, g.to + dy));
    if (reduced) { el.scrollTop = g.to; return; }
    if (g.raf) return;
    const step = () => {
      const d = g.to - el.scrollTop;
      if (Math.abs(d) <= 1) { el.scrollTop = g.to; g.raf = 0; return; }
      el.scrollTop += Math.abs(d * 0.22) < 1 ? Math.sign(d) : d * 0.22;   // 끝에서 멈춰 서지 않게 최소 1px
      g.raf = requestAnimationFrame(step);
    };
    g.raf = requestAnimationFrame(step);
  }

  /* 휠 규칙 (시간을 재며 기다리게 하지 않는다)
     1) 화면 안에 더 내릴 내용이 있으면 그 내용이 먼저 움직인다.
     2) 끝에 닿아 멈춘 상태에서 휠을 한 번 더 굴리면 바로 다음 채널로 넘어간다.
     3) 멈추지 않고 계속 굴리는 중이면, 끝을 지나 6칸쯤 더 굴렸을 때 넘어간다. */
  const NEW_GESTURE = 180, PUSH = 600;
  /* 다른 페이지 안(iframe)에 있을 때: 기기가 화면에 거의 다 보일 때만 휠을 잡는다.
     일부만 보이는 동안에는 휠을 건드리지 않아서, 커서가 기기 위에 있어도 바깥 페이지가 평소처럼 스크롤된다. */
  const embedded = root.classList.contains("embedded");
  let inView = true;
  if (embedded && "IntersectionObserver" in window) {
    const steps = []; for (let i = 0; i <= 20; i++) steps.push(i / 20);
    new IntersectionObserver((en) => {
      inView = en[en.length - 1].intersectionRatio >= 0.92;
      root.classList.toggle("ku-pass", !inView);
    }, { threshold: steps }).observe(root);
  }

  function onWheel(e) {
    if (!tv.on || e.ctrlKey || document.querySelector("dialog[open]")) return;
    if (!inView) return;
    if (e.target.closest && e.target.closest("[data-wheel-own]")) return;   // 다이얼처럼 휠을 직접 쓰는 부품
    const dy = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1);
    if (!dy) return;
    const now = performance.now(), gap = now - lastWheel;
    lastWheel = now;
    if (now < lockUntil) { e.preventDefault(); return; }      // 채널이 바뀌는 동안

    const inner = modules[idx].querySelector("[data-scroll]");   // 신청서 용지: 화면 어디서 굴려도 용지가 먼저 움직인다
    if (inner) {
      const m2 = inner.scrollHeight - inner.clientHeight;
      const at = glide.get(inner) && glide.get(inner).raf ? glide.get(inner).to : inner.scrollTop;
      if (dy > 0 ? at < m2 - 2 : at > 2) {
        acc = 0; holdStart = 0;
        if (!inner.contains(e.target)) { e.preventDefault(); smoothBy(inner, dy); }
        return;
      }
    }
    const sc = scroller(modules[idx]);
    const max = sc.scrollHeight - sc.clientHeight;
    if (dy > 0 ? sc.scrollTop < max - 2 : sc.scrollTop > 2) {
      acc = 0;
      if (!sc.contains(e.target)) { e.preventDefault(); smoothBy(sc, dy); }
      return;
    }
    const dir = dy > 0 ? 1 : -1;
    if (idx + dir < 0 || idx + dir >= modules.length) return;  // 첫 · 마지막 채널의 끝: 휠을 바깥 페이지(iframe 을 넣은 페이지)로 넘겨 준다
    e.preventDefault();                                        // 끝에 닿아 있다
    const hold = dy < 0 ? Number(modules[idx].dataset.upHold || 0) : 0;
    if (hold) {                                                // 이 채널은 위로 한동안 계속 굴려야 이전 채널로 간다
      if (!holdStart || gap > 600) holdStart = now;
      if (now - holdStart >= hold) { holdStart = 0; show(idx - 1); }
      return;
    }
    holdStart = 0;
    if (gap >= NEW_GESTURE) { show(idx + (dy > 0 ? 1 : -1)); return; }
    if ((acc > 0) !== (dy > 0)) acc = 0;
    acc += dy;
    if (Math.abs(acc) >= PUSH) show(idx + (acc > 0 ? 1 : -1));
  }

  function onKey(e) {
    if (!tv.on || e.altKey || e.ctrlKey || e.metaKey || document.querySelector("dialog[open]")) return;
    if (e.target.closest && e.target.closest("input,textarea,select,[role=tablist],[data-dial]")) return;
    const sc = scroller(modules[idx]), max = sc.scrollHeight - sc.clientHeight;
    const down = e.key === "PageDown" || e.key === "ArrowDown", up = e.key === "PageUp" || e.key === "ArrowUp";
    if (e.key === "Home") { e.preventDefault(); show(0); return; }
    if (e.key === "End") { e.preventDefault(); show(modules.length - 1); return; }
    if (!down && !up) return;
    e.preventDefault();
    if (performance.now() < lockUntil) return;
    const amount = e.key.startsWith("Page") ? sc.clientHeight * 0.85 : 90;
    if (down && sc.scrollTop < max - 1) sc.scrollBy({ top: amount, behavior: reduced ? "auto" : "smooth" });
    else if (up && sc.scrollTop > 1) sc.scrollBy({ top: -amount, behavior: reduced ? "auto" : "smooth" });
    else show(idx + (down ? 1 : -1));
  }

  function enable() {
    const mid = window.innerHeight / 2;        // 지금 보고 있던 섹션에서 시작
    const at = modules.findIndex((m) => { const r = m.getBoundingClientRect(); return r.top <= mid && r.bottom >= mid; });
    idx = at < 0 ? 0 : at;
    root.classList.add("tv");
    modules.forEach((m, i) => m.classList.toggle("is-live", i === idx));
    window.scrollTo(0, 0);
    tv.on = true;
    if (window.KU.setActiveChannel) window.KU.setActiveChannel(modules[idx]);
  }
  function disable() {
    tv.on = false;
    root.classList.remove("tv");
    modules.forEach((m) => m.classList.remove("is-live", "is-leaving", "is-entering"));
    modules[idx].scrollIntoView();
  }

  tv.show = show;
  window.KU.tv = tv;
  window.addEventListener("wheel", onWheel, { passive: false });
  document.addEventListener("keydown", onKey);
  /* 다른 페이지 안(iframe)인데 채널 모드를 쓸 수 없는 경우 (휴대폰 · 좁은 칸):
     안에서 따로 스크롤하지 않도록 내용 전체 높이를 바깥 페이지에 알려 iframe 을 그만큼 늘리게 한다.
     바깥 페이지가 받아 주지 않으면 지금까지처럼 칸 안에서 스크롤된다. */
  const post = (msg) => { try { window.parent.postMessage(msg, "*"); } catch (e) { /* 받지 않아도 된다 */ } };
  let lastH = -1;
  function fitHeight() {
    if (!embedded) return;
    let h = 0;
    if (!tv.on) {
      const foot = $(".site-foot"), stage = $(".stage");
      const end = foot && foot.offsetParent ? foot : stage;
      h = Math.ceil(end.getBoundingClientRect().bottom + window.scrollY) + 14;
    }
    const was = root.classList.contains("ku-fit");
    root.classList.toggle("ku-fit", !tv.on);
    if (was === tv.on && tv.repaint) tv.repaint();   // 모드가 바뀌면 기기 이름표를 맞춘다
    if (h !== lastH) { lastH = h; post({ type: "ku-height", h }); }
  }
  if (embedded) {
    if ("ResizeObserver" in window) new ResizeObserver(fitHeight).observe(document.body);
    window.addEventListener("load", fitHeight);
    window.addEventListener("resize", fitHeight);
    /* 바깥 페이지가 늦게 듣기 시작해도 놓치지 않도록: 몇 번 더 보내고, 바깥에서 부르면 다시 보낸다 */
    const resend = () => { lastH = -1; fitHeight(); };
    [400, 1200, 3000].forEach((t) => setTimeout(resend, t));
    window.addEventListener("message", (e) => { if (e.source === window.parent && e.data && e.data.type === "ku-host") resend(); });
    /* 길게 늘어난 iframe 안에서, 지금 실제로 보이는 구간을 알아낸다 (크게 보기 창을 그 자리에 띄우려고) */
    tv.visible = function (done) {
      if (!("IntersectionObserver" in window)) { done(null); return; }
      const io = new IntersectionObserver((es) => {
        io.disconnect();
        const r = es[0].intersectionRect;
        done(r && r.height > 40 ? { top: r.top + window.scrollY, height: r.height } : null);
      });
      io.observe(document.body);
    };
    tv.scrollHost = (y) => post({ type: "ku-scroll", y: Math.max(0, Math.round(y)) });

    /* 휴대폰(다른 페이지 안): 채널을 한 번에 하나만 보여 주고, 위쪽 채널 칩 · 아래쪽 이전/다음 버튼으로 넘긴다.
       전부 이어 붙이면 바깥 페이지가 지나치게 길어지기 때문이다. */
    /* 긴 채널은 두 칸으로 나눈다 (part a / b — 무엇을 보일지는 css/responsive.css 의 ku-fit 규칙이 정한다) */
    const SPLIT = { ch00: ["HOME", "ABOUT"], ch02: ["WORK SLOT", "PROCESS"], ch06: ["ORDER", "FORM"] };
    const pages = [];
    modules.forEach((m, mi) => {
      const names = SPLIT[m.id];
      if (names) names.forEach((n, k) => pages.push({ m, mi, part: k ? "b" : "a", name: n }));
      else pages.push({ m, mi, part: "a", name: m.dataset.name || m.id });
    });
    const nav = document.createElement("nav");
    nav.className = "fitnav"; nav.setAttribute("aria-label", "채널");
    nav.innerHTML = pages.map((pg, i) => '<button type="button" class="fitnav__b" data-fit="' + i + '"><i>' + String(i + 1).padStart(2, "0") + "</i>" + pg.name + "</button>").join("");
    const pager = document.createElement("div");
    pager.className = "fitpager";
    const host = $(".channels"), foot = $(".site-foot");
    host.insertBefore(nav, host.firstChild);
    if (foot && foot.parentNode === host) host.insertBefore(pager, foot); else host.appendChild(pager);
    let page = 0;
    function paint() {
      const cur = pages[page];
      modules.forEach((m) => { m.classList.toggle("is-page", m === cur.m); m.removeAttribute("data-part"); });
      cur.m.setAttribute("data-part", cur.part);
      const nm = cur.m.querySelector(".module__name");
      if (nm) nm.textContent = root.classList.contains("ku-fit") ? cur.name : (cur.m.dataset.name || "");
      $$(".fitnav__b", nav).forEach((b, i) => { b.setAttribute("aria-current", i === page ? "true" : "false"); });
      const chip = nav.children[page];
      if (chip) nav.scrollLeft = chip.offsetLeft - (nav.clientWidth - chip.offsetWidth) / 2;
      const prev = pages[page - 1], next = pages[page + 1];
      pager.innerHTML =
        (prev ? '<button type="button" class="fitpager__b" data-fit="' + (page - 1) + '"><small>◀ 이전</small><b>' + prev.name + "</b></button>" : "<span></span>") +
        (next ? '<button type="button" class="fitpager__b fitpager__b--next" data-fit="' + (page + 1) + '"><small>다음 ▶</small><b>' + next.name + "</b></button>" : "<span></span>");
    }
    tv.page = function (target, quiet) {
      const i = typeof target === "string" ? pages.findIndex((pg) => pg.m.id === target) : target;
      if (i < 0 || i >= pages.length) return;
      page = i; idx = pages[i].mi;
      paint();
      lastH = -1; fitHeight();
      if (!quiet) tv.scrollHost(0);
    };
    tv.repaint = paint;
    document.addEventListener("click", (e) => {
      if (!root.classList.contains("ku-fit")) return;
      const b = e.target.closest("[data-fit]");
      if (b) { tv.page(Number(b.dataset.fit)); return; }
      const note = e.target.closest(".manual>li");                     // 주의사항: 제목을 누르면 내용이 펼쳐진다
      if (note) { note.classList.toggle("is-open"); return; }
      const pk = e.target.closest(".pack__name,.pack__desc");          // 패키지: 이름을 누르면 구성이 펼쳐진다
      if (pk) {
        const box = pk.closest("#packs"), art = pk.closest(".pack");
        if (!box || !art) return;
        const n = String(Array.prototype.indexOf.call(box.children, art) + 1);
        const open = (box.dataset.open || "").split(" ").filter(Boolean);
        const at = open.indexOf(n);
        if (at < 0) open.push(n); else open.splice(at, 1);
        box.dataset.open = open.join(" ");
      }
    });
    paint();
  }

  mq.addEventListener("change", () => { if (mq.matches) enable(); else disable(); fitHeight(); });
  if (mq.matches) enable();
  fitHeight();
})();
