"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/**
 * Semua animasi scroll, dipasang lewat atribut pada elemen:
 *   data-lines     teks naik baris demi baris
 *   data-reveal    elemen muncul sambil naik sedikit
 *   data-rule      garis tipis yang tergambar ("y" = tegak)
 *   data-parallax  foto bergeser pelan mengikuti scroll
 *   data-zoom      foto mengecil ke ukuran normal saat masuk layar
 *   data-hero-*    teks dan foto hero saat ditinggalkan
 */
export default function ScrollMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const mm = gsap.matchMedia();

    // Kondisi layar dicantumkan supaya animasi dipasang ulang saat tata letak berganti.
    mm.add({ wide: "(min-width: 825px)", narrow: "(max-width: 824.98px)", reduce: "(prefers-reduced-motion: reduce)" }, (ctx) => {
      if (ctx.conditions!.reduce) return;
      const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector).filter((el) => el.getClientRects().length > 0);
      const enter = (trigger: Element, start = "top 86%") => ({ trigger, start, toggleActions: "play none none reverse" });
      const scrub = (trigger: Element, start: string, end: string) => ({ trigger, start, end, scrub: 0.6 });

      all("[data-lines]").forEach((el) => {
        SplitText.create(el, {
          type: "lines", mask: "lines", linesClass: "split-line", autoSplit: true, aria: "none",
          onSplit: (self) => gsap.from(self.lines, { yPercent: 125, duration: 1, stagger: 0.09, ease: "power3.out", scrollTrigger: enter(el) }),
        });
      });
      all("[data-reveal]").forEach((el) => {
        gsap.from(el, { autoAlpha: 0, y: 20, duration: 0.8, delay: 0.25, ease: "power2.out", scrollTrigger: enter(el, "top 92%") });
      });
      all("[data-rule]").forEach((el) => {
        const vertical = el.dataset.rule === "y";
        gsap.fromTo(el, vertical ? { scaleY: 0 } : { scaleX: 0 }, {
          scaleX: 1, scaleY: 1, transformOrigin: "0 0", ease: "none", scrollTrigger: scrub(el, "top 95%", "top 60%"),
        });
      });
      all("[data-parallax]").forEach((el) => {
        gsap.fromTo(el, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: scrub(el.parentElement!, "top bottom", "bottom top") });
      });
      all("[data-zoom]").forEach((el) => {
        gsap.fromTo(el, { scale: 1.1 }, { scale: 1, ease: "none", scrollTrigger: scrub(el.parentElement!, "top bottom", "top 15%") });
      });

      const hero = document.querySelector("#top")!;
      gsap.to("[data-hero-text]", { y: -70, autoAlpha: 0, ease: "none", scrollTrigger: scrub(hero, "top top", "60% top") });
      gsap.to("[data-hero-media]", { yPercent: 14, ease: "none", scrollTrigger: scrub(hero, "top top", "bottom top") });
    });
    return () => mm.revert();
  }, []);
  return null;
}
