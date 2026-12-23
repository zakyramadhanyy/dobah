import Image from "next/image";
import { cn } from "@/lib/cn";

export function TextLink({ className, ...props }: React.ComponentProps<"a">) {
  return <a className={cn("hover-underline-animation cursor-pointer", className)} {...props} />;
}

const outline =
  "inline-flex shrink-0 cursor-pointer items-center justify-center border-1 border-sand px-[14px] py-[8px] duration-300 ease-in-out hover:border-milk/10 hover:bg-milk/50 active:border-milk/10 active:bg-milk/50";

export function OutlineButton({ className, ...props }: React.ComponentProps<"button">) {
  return <button type="button" className={cn(outline, className)} {...props} />;
}
export function OutlineLink({ className, ...props }: React.ComponentProps<"a">) {
  return <a className={cn(outline, className)} {...props} />;
}

/** Foto memenuhi induknya, dengan lapisan gelap 30%. */
export function CoverImage({ src, alt = "", sizes = "100vw" }: { src: string; alt?: string; sizes?: string }) {
  return (
    <div className="absolute inset-0 z-0 flex h-full w-full">
      <Image src={src} alt={alt} fill quality={90} sizes={sizes} className="object-cover" />
      <div className="absolute z-1 h-full w-full bg-black/30" />
    </div>
  );
}

/** Logo dipakai sebagai mask, jadi warnanya mengikuti warna teks. */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      role="img" aria-label="Donat Bahagia"
      className={cn("block aspect-[699/114] bg-current [mask-image:url(/images/dobah/logo.png)] [mask-size:contain] [mask-repeat:no-repeat]", className)}
    />
  );
}
