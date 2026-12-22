import Image from "next/image";
import type { ProjectMedia } from "@/types/project";

export function ProjectMediaGallery({ media }: { media: ProjectMedia[] }) {
  if (!media.length) return <p className="profile-muted">Imágenes y videos pendientes de incorporar.</p>;
  return (
    <div className="media-grid">
      {media.map((item) => (
        <figure key={item.src} className="media-item">
          {item.type === "image" ? (
            <div className="media-image"><Image unoptimized src={item.src} alt={item.alt} fill sizes="(max-width: 800px) 90vw, 50vw" /></div>
          ) : (
            <video controls preload="metadata" aria-label={item.alt}>
              <source src={item.src} />
              {item.captionsPath && <track kind="captions" src={item.captionsPath} srcLang="es" label="Español" default />}
              Tu navegador no admite video.
            </video>
          )}
          <figcaption>{item.caption ?? item.alt}</figcaption>
        </figure>
      ))}
    </div>
  );
}