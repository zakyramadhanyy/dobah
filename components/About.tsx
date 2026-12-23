import { about } from "@/lib/content";
import { TextLink } from "./primitives";

export default function About() {
  return (
    <section id="tentang" className="bg-cocoa py-[168px] text-cream max-[825px]:py-[80px]">
      <div className="app-container">
        <div className="mx-auto flex max-w-[837px] flex-col items-center justify-center gap-[22px] text-center">
          <span data-rule="y" aria-hidden="true" className="h-[72px] w-px bg-gold max-[825px]:h-[48px]" />
          <h2 data-lines className="uppercase">{about.title}</h2>
          <p data-lines className="font-classic text-xl">{about.text}</p>
          <div data-reveal><TextLink href="#menu">Lihat menu</TextLink></div>
        </div>
      </div>
    </section>
  );
}
