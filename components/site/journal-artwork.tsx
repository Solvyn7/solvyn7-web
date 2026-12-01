import Image from "next/image";
import type { PublicPost } from "@/lib/studio-content";
import planningArt from "@/art/art06.png";
import directionArt from "@/art/art05.png";

export function JournalArtwork({
  artwork,
  cover,
  sizes,
}: {
  artwork: PublicPost["artwork"];
  cover: { url: string; alt: string } | null;
  sizes: string;
}) {
  if (cover) {
    return (
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border">
        <Image
          src={cover.url}
          alt={cover.alt}
          fill
          sizes={sizes}
          unoptimized
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border">
      <Image
        src={artwork === "compass" ? directionArt : planningArt}
        alt=""
        fill
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}
