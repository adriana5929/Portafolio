import Image from "next/image";
import type { ProjectMedia } from "@/types/project";
import { dictionary, type Locale } from "@/i18n/locale";

export function ProjectMediaGallery({ media, locale = "es" }: { media: ProjectMedia[]; locale?: Locale }) {
  const t = dictionary(locale);
  if (!media.length) return <p className="profile-muted">{t.pendingMedia}</p>;
  return <div className="media-grid">{media.map((item) => <figure key={item.src} className="media-item">
    {item.type === "image" ? <div className="media-image"><Image unoptimized src={item.src} alt={item.alt} fill sizes="(max-width: 800px) 90vw, 50vw" /></div> :
      <video controls preload="metadata" aria-label={item.alt}><source src={item.src} />
        {item.captionsPath && <track kind="captions" src={item.captionsPath} srcLang="es" label="Español" default />}
        {locale === "es" ? "Tu navegador no admite video." : "Your browser does not support video."}
      </video>}
    <figcaption>{item.caption ?? item.alt}</figcaption>
  </figure>)}</div>;
}