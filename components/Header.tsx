"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { nav, storeHref } from "@/lib/content";
import { cn } from "@/lib/cn";
import { Logo } from "./primitives";

/** Ikon pin menuju pencarian toko di Google Maps; label muncul saat hover atau fokus. */
function StoreLink({ className }: { className?: string }) {
  return (
    <a
      href={storeHref} target="_blank" rel="noreferrer" aria-label="Temukan toko"
      className={cn("group relative flex size-[44px] shrink-0 items-center justify-center rounded-full transition-colors duration-300 min-[1100px]:border min-[1100px]:border-milk/50 min-[1100px]:hover:border-milk min-[1100px]:hover:bg-milk min-[1100px]:hover:text-cocoa", className)}
    >
      <svg viewBox="0 0 24 24" className="size-[22px]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 21.5C12 21.5 19 15.4 19 9.8A7 7 0 0 0 5 9.8C5 15.4 12 21.5 12 21.5Z" />
        <circle cx="12" cy="9.8" r="2.6" />
      </svg>
      <span aria-hidden="true" className="pointer-events-none absolute top-full right-0 mt-[8px] rounded-[6px] bg-milk px-[10px] py-[5px] text-[13px] leading-[1.3] whitespace-nowrap text-cocoa opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 max-[1099px]:hidden">
        Temukan toko
      </span>
    </a>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const overlay = useRef<HTMLDivElement>(null);

  // Header menyingkir saat footer mengambil alih layar.
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const footer = document.querySelector("footer")!;
    const check = () => {
      setHidden(footer.getBoundingClientRect().top < 160);
      setScrolled(scrollY > 24);
    };
    check();
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, []);
  const slide = cn("transition-transform duration-500 ease-out focus-within:translate-y-0", hidden && !open && "-translate-y-full");

  useEffect(() => {
    const tween = gsap.to(overlay.current, { autoAlpha: open ? 1 : 0, duration: 0.2, delay: open ? 0 : 0.2 });
    return () => { tween.kill(); };
  }, [open]);

  return (
    <>
      <header
        className={cn("pointer-events-none fixed top-0 right-0 left-0 z-20 hidden h-[147px] pt-[47px] min-[1100px]:block", slide)}
        style={{ background: "linear-gradient(180deg, rgba(26,15,9,.65) 0%, rgba(26,15,9,0) 100%)" }}
      >
        <div className="px-8 lg:px-16">
          <div className="relative flex items-center text-milk *:pointer-events-auto">
            <a href="#top" className="shrink-0"><Logo className="w-[190px]" /></a>
            <nav className="absolute left-1/2 flex -translate-x-1/2 items-center gap-x-10 whitespace-nowrap">
              {nav.map((item) => (
                <a key={item.href} href={item.href} className="transition-opacity duration-300 ease-in-out hover:opacity-60">
                  {item.label}
                </a>
              ))}
            </nav>
            <StoreLink className="ml-auto" />
          </div>
        </div>
      </header>

      <header className={cn("fixed top-0 right-0 left-0 z-20 text-milk min-[1100px]:hidden", open ? "" : slide)}
        style={{ background: "linear-gradient(180deg, rgba(26,15,9,.7) 0%, rgba(26,15,9,0) 100%)" }}>
        {/* Latar buram setelah digulir, supaya judul yang lewat tidak bertabrakan dengan logo. */}
        <div aria-hidden="true" className={cn("absolute inset-0 -z-1 bg-espresso/85 backdrop-blur-[12px] transition-opacity duration-300", !scrolled && "opacity-0")} />
        <a href="#top" onClick={() => setOpen(false)} className={cn("absolute left-1/2 z-2 -translate-x-1/2 transition-[top] duration-300", scrolled && !open ? "top-[22px]" : "top-[42px]")}>
          <Logo className="w-[124px]" />
        </a>
        <div className={cn("app-container transition-[padding] duration-300", scrolled && !open ? "py-[10px]" : "pt-[30px] pb-[16px]")}>
          <div className="flex items-center justify-between">
            <StoreLink className="-ml-[10px]" />
            <button type="button" aria-label="Buka menu" aria-expanded={open} className="py-[10px]" onClick={() => setOpen(true)}>
              <svg viewBox="0 0 30 14" className="h-[14px] w-[30px]" stroke="currentColor"><path d="M0 1H30M0 13H30" /></svg>
            </button>
          </div>
        </div>
        <div ref={overlay} className="invisible fixed inset-0 z-1 flex items-center justify-center bg-cocoa opacity-0">
          <button type="button" aria-label="Tutup menu" className="absolute top-[24px] right-[4px] p-[20px]" onClick={() => setOpen(false)}>
            <svg viewBox="0 0 20 20" className="size-5" stroke="currentColor"><path d="M1 1L19 19M19 1L1 19" /></svg>
          </button>
          <nav className="font-classic flex flex-col items-center justify-center gap-[22px] text-lg">
            {nav.map((item) => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}
          </nav>
        </div>
      </header>
    </>
  );
}
