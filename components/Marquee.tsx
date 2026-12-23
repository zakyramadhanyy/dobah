"use client";
import { useEffect, useRef, useState } from "react";
import { useAnimate } from "motion/react";
import { cn } from "@/lib/cn";

type Props = { children: React.ReactNode; direction?: "left" | "right"; speed?: number; slowOnHover?: boolean };

/** Salinan tetap bisa disorot dan diklik, tetapi dilewati tombol Tab. */
const skipTab = (el: HTMLDivElement | null) => el?.querySelectorAll<HTMLElement>("a, button").forEach((x) => { x.tabIndex = -1; });

/** Isi digandakan secukupnya, lalu digeser tepat satu lebar isi dan diulang tanpa sambungan. speed = px/detik. */
export default function Marquee({ children, direction = "left", speed = 20, slowOnHover = false }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const item = useRef<HTMLDivElement>(null);
  const [track, animate] = useAnimate<HTMLDivElement>();
  const controls = useRef<ReturnType<typeof animate> | null>(null);
  const [width, setWidth] = useState(0);
  const [copies, setCopies] = useState(2);

  useEffect(() => {
    const measure = () => {
      const w = item.current!.offsetWidth;
      if (!w) return;
      setWidth(w);
      setCopies(Math.ceil(box.current!.offsetWidth / w) + 1);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(box.current!);
    observer.observe(item.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!width || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const run = animate(track.current, { x: [0, direction === "left" ? -width : width] }, { duration: width / speed, repeat: Infinity, ease: "linear" });
    controls.current = run;
    return () => run.stop();
  }, [width, speed, direction, animate, track]);

  const setRate = (rate: number) => { if (slowOnHover && controls.current) controls.current.speed = rate; };

  return (
    <div ref={box} className="overflow-hidden">
      <div
        ref={track}
        className={cn("flex whitespace-nowrap", direction === "right" && "flex-row-reverse")}
        onMouseEnter={() => setRate(0.2)}
        onMouseLeave={() => setRate(1)}
      >
        {Array.from({ length: copies }, (_, i) => (
          <div key={i} ref={i === 0 ? item : skipTab} aria-hidden={i > 0} className="inline-flex shrink-0 whitespace-normal">{children}</div>
        ))}
      </div>
    </div>
  );
}
