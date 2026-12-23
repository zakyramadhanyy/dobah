"use client";
import { useRef } from "react";
import gsap from "gsap";
import { cn } from "@/lib/cn";

type Props = { children: React.ReactNode; className?: string; label?: string; meta?: string };

/** Sisi kartu yang paling dekat dengan kursor, sebagai arah geser panel. */
function nearestSide(e: React.PointerEvent, el: Element) {
  const r = el.getBoundingClientRect();
  const sides = [
    { d: Math.abs(e.clientY - r.top), xPercent: 0, yPercent: -101 },
    { d: Math.abs(r.right - e.clientX), xPercent: 101, yPercent: 0 },
    { d: Math.abs(r.bottom - e.clientY), xPercent: 0, yPercent: 101 },
    { d: Math.abs(e.clientX - r.left), xPercent: -101, yPercent: 0 },
  ];
  const { xPercent, yPercent } = sides.reduce((a, b) => (b.d < a.d ? b : a));
  return { xPercent, yPercent };
}

const line = "absolute bg-gold";

/**
 * Kartu foto: panel masuk dari sisi datangnya kursor dan keluar ke sisi kursor pergi,
 * bingkai garis tergambar, dan foto membesar pelan. Hanya untuk mouse, bukan sentuhan.
 */
export default function HoverCard({ children, className, label, meta }: Props) {
  const root = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent, entering: boolean) => {
    const el = root.current;
    if (e.pointerType !== "mouse" || !el) return;
    const q = gsap.utils.selector(el);
    const side = nearestSide(e, el);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const base = { duration: calm ? 0 : 0.6, ease: "power3.out", overwrite: true };

    gsap.to(q("[data-card-media]"), { ...base, scale: entering && !calm ? 1.07 : 1, duration: calm ? 0 : 1 });
    if (label) {
      if (entering) {
        gsap.fromTo(q("[data-card-panel]"), { ...side, autoAlpha: 1 }, { ...base, xPercent: 0, yPercent: 0 });
        gsap.fromTo(q("[data-card-text]"), { y: 16, autoAlpha: 0 }, { ...base, y: 0, autoAlpha: 1, delay: calm ? 0 : 0.15, stagger: 0.07 });
      } else gsap.to(q("[data-card-panel]"), { ...base, ...side, duration: calm ? 0 : 0.5 });
    }
    // Garis bingkai berputar searah jarum jam, lalu terhapus dengan arah yang sama.
    const draw = (axis: "scaleX" | "scaleY", ends: [string, string][]) =>
      q(`[data-card-line=${axis}]`).forEach((el, i) => {
        gsap.set(el, { transformOrigin: ends[i][entering ? 0 : 1] });
        gsap.to(el, { ...base, [axis]: entering ? 1 : 0, delay: entering && !calm ? 0.1 : 0 });
      });
    draw("scaleX", [["0% 50%", "100% 50%"], ["100% 50%", "0% 50%"]]);
    draw("scaleY", [["50% 0%", "50% 100%"], ["50% 100%", "50% 0%"]]);
  };

  return (
    <div ref={root} data-card className={cn("relative overflow-hidden", className)} onPointerEnter={(e) => move(e, true)} onPointerLeave={(e) => move(e, false)}>
      <div data-card-media className="absolute inset-0">{children}</div>
      {label && (
        <div data-card-panel aria-hidden="true" className="pointer-events-none invisible absolute inset-0 z-2 flex flex-col items-center justify-center gap-[6px] bg-espresso/75 px-[28px] text-center text-milk">
          <span data-card-text className="font-classic text-xl">{label}</span>
          {meta && <span data-card-text className="text-sm text-gold">{meta}</span>}
        </div>
      )}
      <div aria-hidden="true" className="pointer-events-none absolute inset-[14px] z-3">
        <span data-card-line="scaleX" className={cn(line, "inset-x-0 top-0 h-px")} style={{ transform: "scaleX(0)" }} />
        <span data-card-line="scaleX" className={cn(line, "inset-x-0 bottom-0 h-px")} style={{ transform: "scaleX(0)" }} />
        <span data-card-line="scaleY" className={cn(line, "inset-y-0 right-0 w-px")} style={{ transform: "scaleY(0)" }} />
        <span data-card-line="scaleY" className={cn(line, "inset-y-0 left-0 w-px")} style={{ transform: "scaleY(0)" }} />
      </div>
    </div>
  );
}
