import Image from "next/image";
import { moment, storeHref } from "@/lib/content";
import { TextLink } from "./primitives";

export default function MomentBanner() {
  return (
    <section className="bg-espresso">
      <div className="relative h-[320px] w-full min-[825px]:aspect-[2250/855] min-[825px]:h-auto">
        <Image src={moment.image} alt="Dua sahabat menikmati donat dan minuman Dobah" fill quality={90} sizes="(min-width: 825px) 100vw, 845px" className="object-cover object-[20%_50%]" />
        <div className="absolute inset-0 bg-linear-to-t from-espresso via-espresso/10 via-35% to-espresso/20" />
      </div>
      <div className="relative flex items-end justify-between gap-[40px] px-8 pt-[24px] max-[825px]:flex-col max-[825px]:items-start max-[825px]:gap-[20px] lg:px-16">
        <h2 className="font-classic text-3xl">{moment.title}</h2>
        <div className="max-w-[520px]">
          <p className="mb-[16px] leading-[1.7]">{moment.description}</p>
          <TextLink href={storeHref} target="_blank" rel="noreferrer">Temukan toko terdekat</TextLink>
        </div>
      </div>
    </section>
  );
}
