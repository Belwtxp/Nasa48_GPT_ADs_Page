import { campaignScrollProgress, campaignScrollEase } from "./campaign-config.js?v=mxfmtclf";

(() => {
    const root = document.querySelector(".campaign");
    const hero = root?.querySelector(".campaign-hero");
    if (!root || !hero) return;
    const link = root.querySelector(".campaign-explore");
    const services = root.querySelector("#campaign-services");
    const media = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    let travelFrame = 0;
    let viewportWidth = window.innerWidth;
    let enabled = false;
    const stopTravel = () => {
      window.cancelAnimationFrame(travelFrame);
      travelFrame = 0;
    };
    const travel = (event) => {
      if (link.hash !== "#campaign-services" || !media.matches || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      stopTravel();
      const start = window.scrollY;
      const distance = services.getBoundingClientRect().top;
      const started = performance.now();
      const step = (now) => {
        const progress = Math.min(1, (now - started) / 1600);
        window.scrollTo({ top: start + distance * campaignScrollEase(progress), behavior: "instant" });
        if (progress < 1) travelFrame = window.requestAnimationFrame(step);
        else {
          travelFrame = 0;
          window.history.pushState(null, "", link.hash);
          services.focus({ preventScroll: true });
        }
      };
      travelFrame = window.requestAnimationFrame(step);
    };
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
      if (!media.matches || viewportWidth !== window.innerWidth) stopTravel();
      viewportWidth = window.innerWidth;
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
    link.addEventListener("click", travel);
    window.addEventListener("wheel", stopTravel, { passive: true });
    window.addEventListener("touchstart", stopTravel, { passive: true });
    window.addEventListener("keydown", stopTravel);
    media.addEventListener("change", sync);
    sync();
    return () => {
      window.cancelAnimationFrame(frame);
      stopTravel();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", sync);
      link.removeEventListener("click", travel);
      window.removeEventListener("wheel", stopTravel);
      window.removeEventListener("touchstart", stopTravel);
      window.removeEventListener("keydown", stopTravel);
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
