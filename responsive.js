/* Viewport adaptation only. No ticket, lab, message or storage logic is changed. */
(() => {
  "use strict";
  const root = document.documentElement, windows = document.getElementById("windows");
  if (!windows) return;
  let raf = 0;
  const compact = () => matchMedia("(max-width:900px), (max-height:540px)").matches;
  function viewport() {
    const vv = window.visualViewport;
    const h = vv && vv.scale === 1 ? vv.height : window.innerHeight;
    const top = vv && vv.scale === 1 ? vv.offsetTop : 0;
    root.style.setProperty("--usable-h", Math.floor(h) + "px");
    root.style.setProperty("--usable-top", Math.max(0, Math.floor(top)) + "px");
    const active = document.activeElement;
    let editing = !!active && /^(INPUT|TEXTAREA)$/.test(active.tagName);
    if (active?.tagName === "IFRAME") {
      try { editing = /^(INPUT|TEXTAREA|SELECT)$/.test(active.contentDocument?.activeElement?.tagName || ""); } catch {}
    }
    root.classList.toggle("keyboard-open", !!vv && vv.scale === 1 && editing && window.innerHeight - h > 100);
  }
  function clampWindow(w) {
    if (compact() || root.classList.contains("keyboard-open") || w.hidden || w.classList.contains("minimized") || w.classList.contains("maximized")) return;
    const r = w.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const topbar = document.querySelector("#desktop .topbar");
    const dock = document.querySelector(".dock");
    const top = Math.max(8, (topbar?.getBoundingClientRect().bottom || 65) + 5);
    const bottom = Math.min(window.innerHeight - 8, (dock?.getBoundingClientRect().top || window.innerHeight - 70) - 5);
    const maxX = Math.max(8, window.innerWidth - r.width - 8);
    const maxY = Math.max(top, bottom - r.height);
    const left = Math.max(8, Math.min(maxX, r.left)), y = Math.max(top, Math.min(maxY, r.top));
    if (Math.abs(left - r.left) > 1) w.style.left = Math.round(left) + "px";
    if (Math.abs(y - r.top) > 1) w.style.top = Math.round(y) + "px";
  }
  function apply() { raf = 0; viewport(); windows.querySelectorAll(".window").forEach(clampWindow); }
  function schedule() { if (!raf) raf = requestAnimationFrame(apply); }
  const watched = new WeakSet();
  const ro = typeof ResizeObserver === "function" ? new ResizeObserver(schedule) : null;
  function watch() { windows.querySelectorAll(".window").forEach(w => { if (!watched.has(w)) { watched.add(w); ro?.observe(w); }}); schedule(); }
  const observer = new MutationObserver(records => {
    if (records.some(r => r.target === windows || r.target.classList?.contains("window"))) watch();
  });
  observer.observe(windows, {childList:true,subtree:true,attributes:true,attributeFilter:["class","hidden"]});
  window.addEventListener("resize", schedule, {passive:true});
  window.addEventListener("orientationchange", schedule, {passive:true});
  window.visualViewport?.addEventListener("resize", schedule, {passive:true});
  window.visualViewport?.addEventListener("scroll", schedule, {passive:true});
  document.addEventListener("focusin", schedule); document.addEventListener("focusout", schedule);
  document.addEventListener("pointerup", schedule, {passive:true});
  watch();
})();
