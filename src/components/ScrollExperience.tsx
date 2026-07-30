"use client";

import { useEffect } from "react";

export function ScrollExperience() {
  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const maximum = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      document.documentElement.style.setProperty("--page-progress", String(Math.min(1, window.scrollY / maximum)));
      document.documentElement.style.setProperty("--page-scroll", `${window.scrollY}px`);
      document.documentElement.toggleAttribute("data-page-scrolled", window.scrollY > 24);
    }
    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div className="global-scroll-progress" aria-hidden="true"><i /></div>;
}
