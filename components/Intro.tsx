"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { cn } from "@/lib/cn";
import { Logo } from "./primitives";

/** Dikirim saat layar pembuka mulai terbuka, supaya hero ikut masuk pada saat yang sama. */
export const INTRO_OPEN = "dobah:open";

const MAX_WAIT = 5000; // ms; batas menunggu font dan foto hero di koneksi lambat

/** Foto hero pertama dan font sudah siap, atau batas waktu tercapai. */
function assetsReady() {
  const photo = document.querySelector<HTMLImageElement>("#top img");
  return Promise.race([
    Promise.all([document.fonts.ready, photo?.decode().catch(() => {})]),
    new Promise((done) => setTimeout(done, MAX_WAIT)),
  ]);
}

/**
 * Layar pembuka: ikon donat berputar masuk (CSS, jadi tampil sebelum JavaScript siap), lalu GSAP
 * membuka tulisan dan mengisi garis selama memuat,
 * lalu layar terbuka dari tengah seperti lubang donat. Klik untuk melewati.
 */
export default function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = root.current!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alive = true;

    const ctx = gsap.context(() => {}, el);
    const open = () => {
      if (!alive) return;
      ctx.add(() => {
        const finish = () => setDone(true);
        const start = () => { dispatchEvent(new Event(INTRO_OPEN)); };
        if (calm) {
          gsap.to(el, { autoAlpha: 0, duration: 0.3, onStart: start, onComplete: finish });
          return;
        }
        gsap.timeline({ onComplete: finish })
          .to("[data-intro-line]", { scaleX: 1, duration: 0.4, ease: "power2.inOut" })
          .to("[data-intro-line]", { scaleX: 0, duration: 0.35, ease: "power2.in" })
          .to("[data-intro-tag]", { autoAlpha: 0, y: -8, duration: 0.3 }, "<")
          .to("[data-intro-logo]", { autoAlpha: 0, scale: 1.12, duration: 0.45, ease: "power2.in" }, "<0.1")
          .add(start, "-=0.1")
          .to(el, { "--hole": `${Math.ceil(Math.hypot(innerWidth, innerHeight) / 2) + 4}px`, duration: 1.3, ease: "power2.inOut" }, "<");
      });
    };

    let skip = () => {};
    const played = new Promise<void>((resolve) => {
      if (calm) return resolve();
      ctx.add(() => {
        const tl = gsap.timeline({ paused: true, onComplete: resolve }).timeScale(1.2)
          // Ikon mulai tepat di tengah layar, lalu bergeser memberi tempat untuk tulisan.
          .fromTo("[data-intro-logo]", { x: 0, xPercent: 43.1 }, { x: 0, xPercent: 0, duration: 0.9, ease: "power3.inOut" }, 0)
          .to("[data-intro-mark]", { rotation: -360, duration: 0.9, ease: "power3.inOut" }, 0)
          .fromTo("[data-intro-word]", { clipPath: "inset(-5% 85% -5% 15%)" }, { clipPath: "inset(-5% 0% -5% 15%)", duration: 0.9, ease: "power3.inOut" }, 0.1)
          .fromTo("[data-intro-tag]", { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.7)
          .fromTo("[data-intro-line]", { scaleX: 0 }, { scaleX: 0.85, duration: 1.4, ease: "power1.inOut" }, 0);
        const mark = el.querySelector("[data-intro-mark]")!.getAnimations()[0];
        const play = () => { if (alive) tl.play(); };
        if (mark) mark.finished.then(play, () => {});
        else play();
        skip = () => { mark?.finish(); tl.progress(1); };
      });
    });
    const onClick = () => skip();
    el.addEventListener("click", onClick);
    Promise.all([played, assetsReady()]).then(open);

    return () => {
      alive = false;
      el.removeEventListener("click", onClick);
      ctx.revert();
    };
  }, []);

  if (done) return null;
  const layer = "absolute inset-0 w-full";
  return (
    <div ref={root} data-intro data-lenis-prevent role="status" aria-label="Memuat Donat Bahagia" className="intro fixed inset-0 z-[100] flex touch-none flex-col items-center justify-center text-milk">
      <div data-intro-logo aria-hidden="true" className="relative aspect-[699/114] w-[min(68vw,380px)] translate-none [transform:translateX(43.1%)]">
        <div data-intro-mark className={cn(layer, "intro-mark origin-[6.87%_43.9%]")}><Logo className="[clip-path:inset(0_85%_0_0)]" /></div>
        <div data-intro-word className={layer} style={{ clipPath: "inset(-5% 85% -5% 15%)" }}><Logo /></div>
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 top-[calc(50%+64px)] flex flex-col items-center gap-[18px]">
        <span className="block h-px w-[140px] overflow-hidden"><span data-intro-line className="block h-full bg-gold" style={{ transform: "scaleX(0)" }} /></span>
        <span data-intro-tag className="font-simula invisible text-lg text-gold italic">Semua wajib bahagia</span>
      </div>
      <noscript><style>{`html{animation:none!important}.intro{display:none!important}.has-fade-in{opacity:1!important}`}</style></noscript>
    </div>
  );
}
