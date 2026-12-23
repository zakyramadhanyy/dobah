import { galleryRows } from "@/lib/content";
import HoverCard from "./HoverCard";
import Marquee from "./Marquee";
import { CoverImage } from "./primitives";

export default function GalleryMarquee() {
  return (
    <section aria-label="Galeri" className="bg-cocoa pb-[4px]">
      {galleryRows.map((row, i) => (
        <Marquee key={i} direction={i === 0 ? "right" : "left"} speed={20} slowOnHover>
          {row.map((item) => (
            <HoverCard key={item.image} label={item.label} meta={item.meta} className="m-[4px] h-[180px] w-[240px] min-[825px]:h-[300px] min-[825px]:w-[400px]">
              <CoverImage src={item.image} sizes="430px" />
            </HoverCard>
          ))}
        </Marquee>
      ))}
    </section>
  );
}
