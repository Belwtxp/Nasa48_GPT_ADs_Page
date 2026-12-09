import { campaignScrollProgress } from "./campaign-config.js?v=mxfi33o7";

(() => {
    const root = document.querySelector(".campaign");
    const hero = root?.querySelector(".campaign-hero");
    if (!root || !hero) return;
    const media = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    let enabled = false;
    const update = () => {
      frame = 0;
      if (!enabled) return;
      const progress = campaignScrollProgress(-root.getBoundingClientRect().top, hero.offsetHeight);
      root.style.setProperty("--campaign-progress", progress.toFixed(4));
      hero.inert = progress >= 1;
    };
    const schedule = () => {
      if (enabled && !frame) frame = window.requestAnimationFrame(update);
    };
    const sync = () => {
      enabled = media.matches && hero.offsetHeight <= window.innerHeight + 1;
      root.classList.toggle("campaign-motion", enabled);
      if (enabled) schedule();
      else {
        root.style.removeProperty("--campaign-progress");
        hero.inert = false;
      }
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", sync);
    media.addEventListener("change", sync);
    sync();
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", sync);
      media.removeEventListener("change", sync);
      root.classList.remove("campaign-motion");
      root.style.removeProperty("--campaign-progress");
      hero.inert = false;
    };
})();

(() => {
    const root = document.querySelector(".campaign-hero-media");
    const frames = [...root.querySelectorAll(".campaign-hero-frame")];
    const button = root.querySelector("button");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let index = 0, paused = false, timer;
    const advance = () => {
      const next = (index + 1) % frames.length;
      const image = frames[next].querySelector("img");
      if (!image.complete || !image.naturalWidth) return;
      frames[index].classList.remove("is-active");
      frames[index].setAttribute("aria-hidden", "true");
      frames[next].classList.add("is-active");
      frames[next].setAttribute("aria-hidden", "false");
      index = next;
    };
    const sync = () => {
      window.clearInterval(timer);
      button.hidden = reduced.matches;
      if (!paused && !reduced.matches && !document.hidden) timer = window.setInterval(advance, 7000);
    };
    const toggle = () => {
      paused = !paused;
      button.setAttribute("aria-label", paused ? "เล่นภาพบริการอัตโนมัติ" : "หยุดภาพบริการอัตโนมัติ");
      button.setAttribute("aria-pressed", String(paused));
      sync();
    };
    button.addEventListener("click", toggle);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      window.clearInterval(timer);
      button.removeEventListener("click", toggle);
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
})();
