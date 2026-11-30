import Image from "next/image";
import type { Lang } from "@/content/copy/global";
import { PHOTOS, type PhotoCode } from "@/content/workshopPhotos";

// A real workshop photo in a fixed-aspect box (no layout shift). Lazy unless
// `priority`; `sizes` keeps phones on the small version.
export function Photo6({ code, lang, aspect = "aspect-[4/3]", sizes, priority = false, position = "object-center", className = "", rounded = "rounded-xl" }: { code: PhotoCode; lang: Lang; aspect?: string; sizes: string; priority?: boolean; position?: string; className?: string; rounded?: string }): React.JSX.Element {
  const photo = PHOTOS[code];
  return (
    <div className={`relative w-full overflow-hidden bg-line ${aspect} ${rounded} ${className}`} data-photo={`P-${code}`}>
      <Image src={photo.src} alt={photo.alt[lang]} fill sizes={sizes} priority={priority} className={`object-cover ${position}`} />
    </div>
  );
}
