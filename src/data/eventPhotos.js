import manifest from "../../images/events/manifest.json";

// Confirmed removals apply to every page and every responsive size.
export const excludedPhotoNumbers = [3, 6];
const excluded = new Set(excludedPhotoNumbers);
const numberedPhotos = manifest.map((photo, index) => ({
  ...photo,
  number: index + 1,
  image: `/images/events/${photo.slug}-1280.webp`,
  event: true,
}));
const pick = (numbers) => numbers.map((number) => numberedPhotos[number - 1]);

// A photo has exactly one editorial placement or one gallery destination.
export const eventHighlights = pick([10, 22, 26, 32]);
export const nightsHighlights = pick([5, 9, 13, 19, 30, 35]);
export const homeEventPhoto = pick([57])[0];
export const nightsBannerPhoto = pick([23])[0];
export const nightsCommunityPhoto = pick([20])[0];
export const aboutBannerPhoto = pick([16])[0];
const featured = new Set(
  [
    ...eventHighlights,
    ...nightsHighlights,
    homeEventPhoto,
    nightsBannerPhoto,
    nightsCommunityPhoto,
    aboutBannerPhoto,
  ].map((photo) => photo.number),
);

export const eventPhotos = numberedPhotos.filter(
  (photo) => !excluded.has(photo.number),
);
const archive = eventPhotos.filter((photo) => !featured.has(photo.number));
export const communityGallery = archive.filter(
  (photo) =>
    photo.height > photo.width ||
    ["Community", "Behind the scenes"].includes(photo.category),
);
const communityNumbers = new Set(communityGallery.map((photo) => photo.number));
export const eventGallery = archive.filter(
  (photo) => !communityNumbers.has(photo.number),
);
