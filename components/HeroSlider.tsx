"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Swiper, SwiperSlide, type SwiperClass } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { heroSlides } from "@/lib/content";
import { cn } from "@/lib/cn";
import { INTRO_OPEN } from "./Intro";

export default function HeroSlider() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0); // jumlah garis menyala, 0-10

  useEffect(() => {
    // Hero menunggu layar pembuka: slide baru berjalan dan judul baru masuk saat layarnya terbuka.
    const el = root.current!.querySelector<HTMLElement & { swiper: SwiperClass }>(".swiper")!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {}, root);
    el.swiper.autoplay.stop();
    const enter = () => ctx.add(() => {
      el.swiper.autoplay.start();
      gsap.set(".has-fade-in", { autoAlpha: 1 });
      if (calm) return;
      gsap.from("[data-hero-media] img", { scale: 1.18, duration: 2, ease: "power3.out", clearProps: "transform" });
      gsap.from("[data-hero-copy]", { y: 48, autoAlpha: 0, duration: 1.1, delay: 0.45, ease: "power3.out" });
    });
    addEventListener(INTRO_OPEN, enter, { once: true });
    return () => { removeEventListener(INTRO_OPEN, enter); ctx.revert(); };
  }, []);

  return (
    <section ref={root} id="top" className="bg-espresso">
      <Swiper
        effect="fade" modules={[EffectFade, Autoplay]} slidesPerView={1} rewind speed={1000}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        onSlideChange={(s) => setActive(s.realIndex)}
        onAutoplayTimeLeft={(_, __, left) => setProgress(Math.min(10, Math.max(0, Math.ceil((1 - left) * 10))))}
        className="has-fade-in relative h-[100svh] w-full"
      >
        <div data-hero-text className="absolute inset-0 z-10 flex items-end justify-between px-8 py-16 max-[1100px]:flex-col max-[1100px]:items-center max-[1100px]:justify-end max-[1100px]:gap-[100px] max-[825px]:gap-[40px] max-[825px]:pb-[48px] lg:px-16">
          <div data-hero-copy className="max-w-[314px] text-milk max-[1100px]:text-center min-[825px]:max-w-[578px] min-[1100px]:max-w-[748px]">
            {/* Semua teks ditumpuk di sel yang sama: yang lama keluar dulu, lalu yang baru naik masuk. */}
            <div className="grid items-end">
              {heroSlides.map((slide, i) => {
                const on = i === active;
                const Title = i === 0 ? "h1" : "h2";
                const motion = cn("transition-[opacity,translate] ease-out", on ? "duration-700" : "translate-y-[14px] opacity-0 duration-300");
                return (
                  <div key={slide.title} aria-hidden={!on} className={cn("col-start-1 row-start-1", !on && "pointer-events-none")}>
                    <p className={cn(motion, on && "delay-300")}>{slide.eyebrow}</p>
                    <Title className={cn("font-classic mt-[10px] text-3xl", motion, on && "delay-[420ms]")}>{slide.title}</Title>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="inline-flex items-center gap-2" aria-hidden="true">
            {Array.from({ length: 10 }, (_, i) => (
              <div key={i} className="h-3 w-[2px] bg-white transition-opacity duration-1000" style={{ opacity: i < progress ? 1 : 0.2 }} />
            ))}
          </div>
        </div>
        {heroSlides.map((slide, i) => (
          <SwiperSlide key={slide.image} className="bg-espresso">
            {/* Mobile: foto mengisi bagian atas supaya donatnya utuh, lalu melebur ke latar tempat judul berada. */}
            <div data-hero-media className="relative h-full w-full overflow-hidden max-[825px]:h-[64svh]">
              <div className="absolute inset-0 z-1 bg-black/30 max-[825px]:bg-linear-to-t max-[825px]:from-espresso max-[825px]:via-transparent max-[825px]:via-40% max-[825px]:to-espresso/40" />
              <Image src={slide.image} alt="" fill quality={90} sizes="(min-width: 825px) 100vw, 125vh" preload={i === 0} className="object-cover max-[825px]:object-[var(--focus)_50%]" style={{ "--focus": slide.focus } as React.CSSProperties} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
