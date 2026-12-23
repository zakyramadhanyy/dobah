"use client";
// Diadaptasi dari komponen TuckPileFooter (@kedhareswer, 21st.dev) untuk Donat Bahagia.
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import "./tuck-pile-footer.css";

export interface TuckColumn { title: string; links: { label: string; href: string }[] }
export interface TuckPhoto { src: string; alt: string }
export interface TuckPileFooterProps {
  headline: [string, string];
  intro: string;
  /** Empat foto potret (rasio 1 : 1.6), urut dari kiri ke kanan. */
  photos: TuckPhoto[];
  /** Baris tulisan tangan di kartu catatan. */
  note: string[];
  /** Stiker yang tersembunyi di balik catatan. */
  sticker: { href: string; label: string };
  logo: ReactNode;
  tagline: [string, string, string];
  columns: TuckColumn[];
  legal: [string, string];
}

interface PileCard {
  id: string; kind: "photo" | "note" | "sketch"; photo?: number;
  /** titik tengah x (fraksi lebar), layar lebar dan sempit */
  cx: number; ncx: number;
  /** tinggi yang terlihat saat diam dan terangkat, dalam satuan lebar kartu */
  rest: number; nrest: number; lift: number; nlift: number;
  /** rotasi saat diam dan terangkat (derajat), lalu geser samping */
  rr: number; lr: number; dx: number; z: number;
}
const PILE: PileCard[] = [
  { id: "p1", kind: "photo", photo: 0, cx: 0.137, ncx: 0.17, rest: 0.75, nrest: 0.62, lift: 1.56, nlift: 1.45, rr: 3, lr: -3, dx: 0, z: 1 },
  { id: "p2", kind: "photo", photo: 1, cx: 0.268, ncx: 0.31, rest: 0.52, nrest: 0.42, lift: 1.5, nlift: 1.4, rr: -14, lr: -5, dx: 0, z: 2 },
  { id: "note", kind: "note", cx: 0.44, ncx: 0.46, rest: 0.82, nrest: 0.98, lift: 1.52, nlift: 1.55, rr: 3, lr: 4, dx: 0, z: 3 },
  { id: "sketch", kind: "sketch", cx: 0.565, ncx: 0.6, rest: 0.6, nrest: 0.46, lift: 1.6, nlift: 1.5, rr: -3, lr: 5, dx: 0.02, z: 5 },
  { id: "p3", kind: "photo", photo: 2, cx: 0.703, ncx: 0.73, rest: 1.02, nrest: 0.86, lift: 1.62, nlift: 1.6, rr: -4, lr: 3, dx: 0.1, z: 4 },
  { id: "p4", kind: "photo", photo: 3, cx: 0.872, ncx: 0.8, rest: 0.72, nrest: 0.6, lift: 1.55, nlift: 1.45, rr: 9, lr: 6, dx: -0.05, z: 6 },
];
const NOTE = PILE.findIndex((c) => c.kind === "note");

function Sketch() {
  return (
    <svg viewBox="0 0 200 320" aria-hidden="true">
      <g fill="none" stroke="#f0dfc8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M100 44 C146 42 172 66 170 96 C168 128 138 146 98 145 C58 144 30 126 31 94 C32 64 60 45 100 44 Z" />
        <path d="M100 80 C112 79 121 86 120 95 C119 104 110 109 99 108 C88 107 81 102 82 93 C83 85 90 80 100 80 Z" />
        <path d="M40 104 C50 118 60 104 70 118 C80 130 92 116 102 126 C114 134 124 116 134 122 C146 126 152 108 162 110" stroke="#dba75f" />
        <path d="M58 72 L66 66 M88 60 L97 62 M124 62 L131 69 M146 86 L150 95 M52 88 L58 94" strokeWidth="3" />
        <path d="M32 232 C34 196 166 194 168 232 C169 254 150 260 100 260 C50 260 31 254 32 232 Z" />
        <path d="M33 226 C60 238 140 238 167 226" stroke="#dba75f" />
        <path d="M70 246 C74 238 88 238 92 246 M110 246 C114 238 128 238 132 246" />
      </g>
      <g fill="#fbf6ee">
        <text x="28" y="26" fontSize="17">Resep bahagia</text>
        <text x="62" y="176" fontSize="16" fill="#dba75f">couverture</text>
        <text x="44" y="288" fontSize="15">krim di tengah,</text>
        <text x="44" y="306" fontSize="15">senyum di ujung</text>
      </g>
    </svg>
  );
}

function Sticker() {
  const donut = "M75 16 C112 14 136 42 134 76 C132 112 108 134 74 134 C40 134 15 110 16 74 C17 40 40 17 75 16 Z";
  return (
    <svg viewBox="0 0 150 150" aria-hidden="true">
      <path d={donut} fill="#fff" stroke="#fff" strokeWidth="16" strokeLinejoin="round" />
      <path d={donut} fill="#9c5f1e" stroke="#2a180e" strokeWidth="3.4" />
      <path d="M75 23 C108 22 129 45 127 74 C126 88 117 84 112 94 C106 106 96 94 86 104 C78 112 70 98 60 104 C48 110 44 92 34 92 C22 90 22 80 23 72 C25 43 44 24 75 23 Z" fill="#f6e7cf" stroke="#2a180e" strokeWidth="2.6" />
      <path d="M75 86 C62 77 57 70 60 62 C63 55 72 56 75 63 C78 56 87 55 90 62 C93 70 88 77 75 86 Z" fill="#fff" stroke="#2a180e" strokeWidth="3" strokeLinejoin="round" />
      <g strokeWidth="4.5" strokeLinecap="round">
        <path d="M46 48 L53 42 M98 40 L106 45 M110 68 L112 77" stroke="#c8443a" />
        <path d="M72 34 L80 35 M38 68 L41 76 M98 84 L105 80" stroke="#3f9a76" />
        <path d="M52 86 L59 90 M110 56 L116 54 M58 50 L63 54" stroke="#dba75f" />
      </g>
    </svg>
  );
}

export default function TuckPileFooter({ headline, intro, photos, note, sticker, logo, tagline, columns, legal }: TuckPileFooterProps) {
  const root = useRef<HTMLElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const [inView, setInView] = useState(false);
  const [arriving, setArriving] = useState(true);
  const [hover, setHover] = useState<number | null>(null);
  const [focus, setFocus] = useState<number | null>(null);
  const [pinned, setPinned] = useState<number | null>(null);
  const [settling, setSettling] = useState<number[]>([]);

  // Kartu naik satu per satu saat seperlima footer sudah terlihat.
  useEffect(() => {
    let timer = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setInView(true);
      io.disconnect();
      timer = window.setTimeout(() => setArriving(false), 1500);
    }, { threshold: 0.2 });
    io.observe(root.current!);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, []);

  const isUp = (i: number) => inView && (hover === i || focus === i || pinned === i);

  // Kartu yang turun tetap di lapisan atas sampai animasinya selesai.
  const drop = (i: number) => setSettling((s) => (s.includes(i) ? s : [...s, i]));
  const settled = (i: number) => setSettling((s) => s.filter((x) => x !== i));

  // Kartu yang terangkat sedikit condong ke arah kursor.
  const onMove = (e: PointerEvent) => {
    const el = cards.current[hover ?? pinned ?? -1];
    if (e.pointerType !== "mouse" || !el) return;
    const r = el.getBoundingClientRect();
    const o = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / el.offsetWidth));
    el.style.setProperty("--tilt", `${(o * 2.4).toFixed(2)}deg`);
    el.style.setProperty("--shift", `${(o * el.offsetWidth * 0.035).toFixed(1)}px`);
  };
  const enter = (i: number) => (e: PointerEvent) => { if (e.pointerType === "mouse") setHover(i); };
  const leave = (i: number) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    drop(i);
    setHover((h) => (h === i ? null : h));
  };
  const blur = (i: number) => () => { drop(i); setFocus((f) => (f === i ? null : f)); };

  return (
    <footer ref={root} className={cn("tpf-root min-h-svh", inView && "is-in", inView && arriving && "is-intro")}>
      <div className="tpf-top">
        <div className="tpf-copy">
          <h2 className="tpf-h font-classic"><span>{headline[0]}</span><span className="font-simula">{headline[1]}</span></h2>
          <p className="tpf-p">{intro}</p>
        </div>

        <div className="tpf-stage" onPointerMove={onMove}>
          {PILE.map((c, i) => {
            const up = isUp(i);
            const photo = c.kind === "photo" ? photos[c.photo!] : null;
            const vars = {
              "--wcx": c.cx, "--ncx": c.ncx, "--wrest": c.rest, "--nrest": c.nrest, "--wlift": c.lift, "--nlift": c.nlift,
              "--rr": c.rr, "--lr": c.lr, "--dx": c.dx, "--z": c.z, "--i": i,
            } as CSSProperties;
            return (
              <button
                key={c.id} type="button" ref={(el) => { cards.current[i] = el; }} style={vars}
                className={cn("tpf-card", `tpf-${c.kind}`, up && "is-up", !up && settling.includes(i) && "is-settling")}
                aria-pressed={pinned === i}
                aria-label={photo?.alt ?? (c.kind === "note" ? `Catatan: ${note.join(" ")}` : "Sketsa resep donat Dobah")}
                onPointerEnter={enter(i)} onPointerLeave={leave(i)}
                onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setFocus(i); }} onBlur={blur(i)}
                onClick={() => { if (pinned !== null) drop(pinned); setPinned(pinned === i ? null : i); }}
                onTransitionEnd={(e) => { if (e.target === e.currentTarget && !up) settled(i); }}
              >
                <span className="tpf-face">
                  {photo && <Image className="tpf-img" src={photo.src} alt="" width={560} height={896} sizes="270px" quality={90} draggable={false} />}
                  {c.kind === "note" && (
                    <>
                      <span className="tpf-holes">{Array.from({ length: 9 }, (_, k) => <i key={k} />)}</span>
                      <span className="tpf-hand">{note.map((line) => <span key={line}>{line}</span>)}</span>
                    </>
                  )}
                  {c.kind === "sketch" && <Sketch />}
                </span>
              </button>
            );
          })}
          <a
            className={cn("tpf-sticker", isUp(NOTE) && "is-up")} style={{ "--wcx": PILE[NOTE].cx, "--ncx": PILE[NOTE].ncx } as CSSProperties}
            href={sticker.href} target="_blank" rel="noreferrer" aria-label={sticker.label}
            onPointerEnter={enter(NOTE)} onPointerLeave={leave(NOTE)} onFocus={() => setFocus(NOTE)} onBlur={blur(NOTE)}
          >
            <Sticker />
          </a>
        </div>
      </div>

      <div className="tpf-bottom">
        <div className="tpf-brand" style={{ "--i": 0 } as CSSProperties}>
          <a href="#top" aria-label="Kembali ke atas">{logo}</a>
          <p className="tpf-tag font-classic">{tagline.map((line) => <span key={line}>{line}</span>)}</p>
        </div>
        {columns.map((col, i) => (
          <nav className="tpf-col" key={col.title} aria-label={col.title} style={{ "--i": i + 1 } as CSSProperties}>
            <p className="tpf-ct">{col.title}</p>
            <ul className="tpf-ul">
              {col.links.map((l) => (
                <li key={l.label}>
                  <a className="tpf-a" href={l.href} {...(l.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="tpf-legal"><span>{legal[0]}</span><span>{legal[1]}</span></div>
      </div>
    </footer>
  );
}
