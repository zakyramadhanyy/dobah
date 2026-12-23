import Intro from "@/components/Intro";
import HeroSlider from "@/components/HeroSlider";
import About from "@/components/About";
import GalleryMarquee from "@/components/GalleryMarquee";
import MenuSlider from "@/components/MenuSlider";
import MomentBanner from "@/components/MomentBanner";
import TableSpots from "@/components/TableSpots";
import JournalSection from "@/components/JournalSection";

export default function Home() {
  return (
    <main>
      <Intro />
      <HeroSlider />
      <About />
      <GalleryMarquee />
      <MenuSlider />
      <TableSpots />
      <MomentBanner />
      <JournalSection />
    </main>
  );
}
