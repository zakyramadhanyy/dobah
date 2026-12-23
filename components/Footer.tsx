import { footer } from "@/lib/content";
import TuckPileFooter from "./ui/tuck-pile-footer";
import { Logo } from "./primitives";

export default function Footer() {
  return <TuckPileFooter {...footer} logo={<Logo className="w-[220px] min-[825px]:w-[280px]" />} />;
}
