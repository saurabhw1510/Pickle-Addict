import { imageSources } from "../data/content";

export default function PhotoGrid({ photos }) {
  return (
    <div className="gallery-grid event-photo-grid">
      {photos.map((photo) => (
        <figure key={photo.image}>
          <a
            href={photo.image.replace("-1280.webp", "-1920.webp")}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open photo: ${photo.title} (new tab)`}
          >
            <img
              src={photo.image}
              srcSet={imageSources(photo.image)}
              sizes="(max-width: 767px) 100vw, 50vw"
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              width="1280"
              height="853"
            />
          </a>
          <figcaption>
            <span className="eyebrow">{photo.category}</span>
            <h3>{photo.title}</h3>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
