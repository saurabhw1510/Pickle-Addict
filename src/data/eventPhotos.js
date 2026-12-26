import manifest from "../../images/events/manifest.json";

export const eventPhotos = manifest.map((photo) => ({
  ...photo,
  image: `/images/events/${photo.slug}-1280.webp`,
  event: true,
}));

// Picks reviewed against the supplied event photographs.
export const eventHighlights = [2, 25, 21, 15, 23, 6].map(
  (index) => eventPhotos[index],
);
