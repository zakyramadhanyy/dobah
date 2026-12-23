"use client";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade } from "swiper/modules";
import { dishes } from "@/lib/content";
import SliderNav from "./SliderNav";
import { CoverImage, TextLink } from "./primitives";

/** Desktop: foto dan teks berdampingan. Mobile: foto di atas, teks di bawah. */
export default function MenuSlider() {
  const [current, setCurrent] = useState(1);
  return (
    <section id="menu" className="h-[640px] min-[825px]:h-[600px] min-[1480px]:aspect-[2560/1155] min-[1480px]:h-auto">
      <Swiper effect="fade" modules={[EffectFade]} slidesPerView={1} rewind speed={1000} onSlideChange={(s) => setCurrent(s.realIndex + 1)} className="relative h-full">
        <SliderNav current={current} total={dishes.length} align="left-desktop" />
        {dishes.map((dish) => (
          <SwiperSlide key={dish.title} className="relative h-full">
            <div className="grid h-full grid-cols-2 max-[825px]:grid-cols-1 max-[825px]:grid-rows-[320px_1fr]">
              <div className="relative"><CoverImage src={dish.image} alt={`Donat ${dish.title}`} sizes="(min-width: 825px) 50vw, 740px" /></div>
              <div className="flex flex-col items-center justify-between bg-espresso px-8 py-[65px] text-center text-cream max-[825px]:items-start max-[825px]:pt-[32px] max-[825px]:pb-[36px] max-[825px]:text-left min-[1100px]:py-[135px]">
                <div className="uppercase max-[825px]:text-sm max-[825px]:text-gold">Couverture Series</div>
                <div className="mx-auto max-w-[450px] max-[825px]:mx-0 max-[825px]:mb-auto max-[825px]:pt-[10px]">
                  <h3 className="font-classic mb-[12px] text-xl max-[825px]:text-3xl">{dish.title}</h3>
                  <p className="leading-[1.6]">{dish.description}</p>
                </div>
                <TextLink href="#meja">Lihat pasangannya</TextLink>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
