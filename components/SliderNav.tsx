"use client";
import { useSwiper } from "swiper/react";
import { cn } from "@/lib/cn";

const pad = (n: number) => String(n).padStart(2, "0");

export default function SliderNav({ current, total, align }: { current: number; total: number; align: "left-desktop" | "right" }) {
  const swiper = useSwiper();
  const arrow = "h-[14px] w-[14px] duration-300 active:opacity-40 max-[825px]:h-[10px] max-[825px]:w-[10px]";
  return (
    <div
      className={cn(
        "absolute bottom-[36px] z-1 flex items-center gap-[12px] text-[18px] max-[825px]:text-[12px]",
        align === "right" && "right-[24px] min-[820px]:right-[60px]",
        align === "left-desktop" && "max-[825px]:right-[24px] min-[825px]:left-[60px]",
      )}
    >
      <button type="button" aria-label="Slide sebelumnya" onClick={() => swiper.slidePrev()}>
        <svg viewBox="0 0 14 14" className={arrow} fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M10 1L4 7L10 13" /></svg>
      </button>
      <div className="flex items-center gap-[6px]"><span>{pad(current)}</span><span>/</span><span>{pad(total)}</span></div>
      <button type="button" aria-label="Slide berikutnya" onClick={() => swiper.slideNext()}>
        <svg viewBox="0 0 14 14" className={arrow} fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M4 1L10 7L4 13" /></svg>
      </button>
    </div>
  );
}
