import { galleryRows } from "@/lib/content";
import Marquee from "./Marquee";
import { CoverImage } from "./primitives";

export default function GalleryMarquee() {
  return (
    <section aria-label="Galeri" className="bg-cocoa pb-[4px]">
      {galleryRows.map((row, i) => (
        <Marquee key={i} direction={i === 0 ? "right" : "left"} speed={20}>
          {row.map((src) => (
            <div key={src} className="relative m-[4px] h-[180px] w-[240px] min-[825px]:h-[300px] min-[825px]:w-[400px]"><CoverImage src={src} sizes="400px" /></div>
          ))}
        </Marquee>
      ))}
    </section>
  );
}
