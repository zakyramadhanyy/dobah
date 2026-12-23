"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { instagram, journals } from "@/lib/content";
import HoverCard from "./HoverCard";
import Marquee from "./Marquee";
import { TextLink } from "./primitives";

function StoryCard({ post }: { post: (typeof journals)[number] }) {
  return (
    <article className="w-[320px] shrink-0 snap-start max-[825px]:w-[72vw] max-[825px]:max-w-[300px]">
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-cream">
        {/* Foto ikut bisa diklik; pembaca layar cukup memakai link teks di bawahnya. */}
        <a href={post.href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true" className="block">
          <HoverCard label={post.tag} meta="Buka di Instagram" className="aspect-[298/409]">
            <Image src={post.image} alt="" fill quality={90} sizes="340px" className="object-cover" />
          </HoverCard>
        </a>
        <div className="mt-[24px] min-[825px]:mt-[40px]">
          <h3 className="font-classic mb-[10px] min-h-[2lh] text-xl">{post.title}</h3>
          <p className="mb-[20px] line-clamp-4 min-h-[3lh] text-base leading-[1.6]">{post.text}</p>
          <TextLink href={post.href} target="_blank" rel="noreferrer" className="text-sm">Baca di Instagram</TextLink>
          <div className="mt-[20px]">
            <span className="inline-block rounded-[100px] border-1 border-gold px-[10px] py-[4px] text-[12px] text-gold transition-all duration-500 hover:bg-gold hover:text-white">{post.tag}</span>
          </div>
        </div>
      </motion.div>
    </article>
  );
}

export default function JournalSection() {
  const cards = journals.map((post) => <StoryCard key={post.title} post={post} />);
  return (
    <section id="cerita" className="bg-espresso py-[80px] min-[825px]:py-[135px]">
      <div className="mb-[40px] px-8 min-[825px]:mb-[72px] lg:px-16">
        <div className="flex items-center justify-between gap-[20px] text-cream max-[678px]:flex-col max-[678px]:items-start max-[678px]:gap-[12px]">
          <h2 data-lines className="font-classic text-xl max-[825px]:text-3xl">Cerita dari dapur dan meja kami</h2>
          <TextLink href={instagram} target="_blank" rel="noreferrer">Lihat semua di Instagram</TextLink>
        </div>
        <span data-rule="x" aria-hidden="true" className="mt-[32px] block h-px bg-gold/50" />
      </div>
      {/* Mobile: digeser dengan jari. Desktop: berjalan otomatis. */}
      <div className="no-scrollbar flex snap-x snap-mandatory scroll-px-8 gap-[20px] overflow-x-auto px-8 min-[825px]:hidden">{cards}</div>
      <div className="max-[824px]:hidden">
        <Marquee direction="right" speed={40} slowOnHover>
          <div className="ml-[40px] flex gap-[40px]">{cards}</div>
        </Marquee>
      </div>
    </section>
  );
}
