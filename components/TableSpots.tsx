"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { plates, table, type Plate } from "@/lib/content";
import { cn } from "@/lib/cn";
import { CoverImage, OutlineButton } from "./primitives";

/** Foto meja dengan titik bernomor; tiap titik membuka popup produk. */
export default function TableSpots() {
  const [listOpen, setListOpen] = useState(false);
  const [active, setActive] = useState<Plate | null>(null);
  const [shown, setShown] = useState(false);
  const anchor = useRef<DOMRect | null>(null);
  const popup = useRef<HTMLDivElement>(null);
  const wasShown = useRef(false);

  // Popup muncul di atas titik, atau di bawahnya bila akan menabrak header.
  useEffect(() => {
    if (!shown || !anchor.current || !popup.current) { wasShown.current = false; return; }
    const { offsetWidth: w, offsetHeight: h } = popup.current;
    const dot = anchor.current;
    const left = Math.min(Math.max(8, dot.x + dot.width / 2 - w / 2), innerWidth - w - 8);
    const top = dot.top - 10 - h < 100 ? dot.bottom + 10 : dot.top - 10 - h;
    if (wasShown.current) gsap.to(popup.current, { left, top, duration: 0.5 });
    else gsap.set(popup.current, { left, top });
    wasShown.current = true;
  }, [active, shown]);

  useEffect(() => {
    const hide = () => setShown(false);
    // Di layar sentuh tombol tidak selalu kehilangan fokus, jadi sentuhan di luar titik juga menutup popup.
    const tap = (e: PointerEvent) => { if (!(e.target as Element).closest("[data-spot]")) hide(); };
    addEventListener("scroll", hide, { passive: true });
    addEventListener("pointerdown", tap);
    return () => { removeEventListener("scroll", hide); removeEventListener("pointerdown", tap); };
  }, []);

  const show = (plate: Plate, target: Element) => {
    anchor.current = target.getBoundingClientRect();
    setActive(plate);
    setShown(true);
  };

  const intro = (
    <>
      <h2 data-lines className="font-classic text-xl max-[825px]:text-3xl">{table.title}</h2>
      <p data-lines className="mt-[4px] mb-[16px]">{table.tagline}</p>
      <OutlineButton className="text-sm" onClick={() => setListOpen(true)}>Lihat daftar menu</OutlineButton>
    </>
  );

  return (
    <section id="meja">
      <div className="relative overflow-hidden bg-espresso">
        <div data-zoom className="relative aspect-[2250/1193] w-full max-[825px]:left-[-14%] max-[825px]:w-[128%]">
          <Image src={table.image} alt="Meja kayu berisi donat Couverture Series dan minuman Choco Mint Series" fill quality={90} sizes="(min-width: 825px) 100vw, 128vw" className="object-cover" />
          {plates.map((p) => {
            const on = shown && active === p;
            return (
              <button
                key={p.number} type="button" data-spot aria-label={p.name} style={{ left: `${p.x}%`, top: `${p.y}%` }}
                className={cn("font-classic absolute flex size-[32px] -translate-1/2 after:absolute after:-inset-[6px] max-[825px]:size-[28px] items-center justify-center rounded-full text-sm shadow-[0_0_0_6px_rgba(251,246,238,.25)] transition-colors duration-300", on ? "bg-caramel text-milk" : "bg-milk text-cocoa")}
                onMouseEnter={(e) => show(p, e.currentTarget)} onMouseLeave={() => setShown(false)}
                onClick={(e) => show(p, e.currentTarget)} onFocus={(e) => show(p, e.currentTarget)} onBlur={() => setShown(false)}
              >
                {p.number}
              </button>
            );
          })}
        </div>
        <div className="bg-blur absolute right-8 bottom-[48px] max-w-[340px] rounded-[14px] p-6 max-[825px]:hidden lg:right-16">{intro}</div>
      </div>
      <div className="hidden bg-cocoa px-8 py-[32px] max-[825px]:block">{intro}</div>

      <div ref={popup} aria-live="polite" className={cn("pointer-events-none invisible fixed z-[15] w-[210px] opacity-0 transition-opacity duration-300", shown && "visible opacity-100")}>
        <div className="relative h-[160px] w-full">
          {active && <Image src={active.image} alt="" fill sizes="210px" className="rounded-t-[14px] object-cover" />}
        </div>
        <div className="rounded-b-[14px] bg-cocoa/95 p-4 text-center">
          <div className="font-classic text-lg">{active?.name}</div>
          <div className="mt-[4px] text-sm text-cream">{active?.detail}</div>
        </div>
      </div>
      <MenuList open={listOpen} onClose={() => setListOpen(false)} />
    </section>
  );
}

function MenuList({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);

  return (
    <dialog
      ref={dialog} onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()} aria-label={table.title} data-lenis-prevent
      className="m-auto h-[90svh] max-h-[720px] w-[calc(100%-40px)] max-w-[1200px] overflow-hidden rounded-[14px] bg-mocha text-milk backdrop:bg-black/70"
    >
      <div className="grid h-full grid-cols-2 max-[825px]:grid-cols-1 max-[825px]:grid-rows-[200px_1fr]">
        <div className="relative"><CoverImage src="/images/dobah/chocomint-frost.jpg" sizes="600px" /></div>
        <div className="no-scrollbar min-h-0 overflow-y-auto px-[40px] py-[44px] max-[825px]:px-[24px]">
          <h2 className="font-classic mb-[12px] pr-[40px] text-2xl">{table.title}</h2>
          <p className="mb-[28px] leading-[1.6]">{table.description}</p>
          <ul>
            {plates.map((p) => (
              <li key={p.number} className="grid grid-cols-[28px_1fr_auto] items-baseline gap-x-[16px] border-b border-cream/25 py-[12px]">
                <span className="font-classic text-gold">{p.number}</span>
                <span><span className="font-classic text-lg">{p.name}</span><span className="block text-sm text-cream">{p.detail}</span></span>
                <span className="text-sm text-cream">{p.kind}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <button type="button" aria-label="Tutup" onClick={onClose} className="absolute top-[24px] right-[24px] z-2 p-[10px]">
        <svg viewBox="0 0 18 18" className="size-[18px]" stroke="currentColor"><path d="M1 1L17 17M17 1L1 17" /></svg>
      </button>
    </dialog>
  );
}
