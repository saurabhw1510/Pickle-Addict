import collections from "../data/eventCollections.json";
import { EmptyState, PageHero } from "../components/Flow";

const details = {
  "pickleaddict-nights": {
    name: "Pickle Addict Nights",
    lines: ["NIGHTS.", "ON COURT."],
    alt: [
      "Two players rallying at a Pickle Addict Nights event",
      "Player preparing to return a shot at the net",
      "Player in green lining up a pickleball shot",
      "Player stretching for a low return during Pickle Addict Nights",
      "Players rallying beside the Pickle Addict event banner",
      "Pickle Addict Nights players and coach posing with medals",
    ],
  },
  "atp-events": {
    name: "ATP Events",
    lines: ["ATP", "EVENTS."],
    alt: [
      "Players in a doubles rally at an ATP event",
      "Player preparing to hit a pickleball",
      "Players rallying across the net",
      "Player returning a shot during an ATP match",
      "Night match at an ATP event",
      "Player lunging for a low shot",
      "Player reaching for a low return",
      "Player swinging at a pickleball during an ATP event",
    ],
  },
  "after-hours": {
    name: "After Hours",
    lines: ["AFTER", "HOURS."],
    alt: [
      "After Hours players with medals at the venue",
      "After Hours group posing together with medals",
      "After Hours participants standing together at the net",
      "Two After Hours players posing in front of the event banner",
    ],
  },
  "dink-dynasty": {
    name: "Dink Dynasty",
    lines: ["DINK", "DYNASTY."],
  },
};

export default function EventCollection({ collection }) {
  const { name, lines, alt = [] } = details[collection];
  const photos = collections[collection] || [];

  return (
    <>
      <PageHero eyebrow={`EVENTS / ${name.toUpperCase()}`} lines={lines} />
      <section
        className="wrap event-collection-section"
        aria-label={`${name} photo gallery`}
      >
        {photos.length ? (
          <>
            <p className="eyebrow event-collection-count">
              ON COURT / {String(photos.length).padStart(2, "0")} PHOTOS
            </p>
            <div className="event-collection-grid" data-collection={collection}>
              {photos.map((photo, index) => (
                <figure
                  key={photo.image}
                  className={
                    photo.height > photo.width ? "is-portrait" : undefined
                  }
                >
                  <a
                    href={photo.fullImage}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${name} photo ${index + 1} (new tab)`}
                  >
                    <img
                      src={photo.image}
                      srcSet={photo.srcSet}
                      sizes="50vw"
                      alt={alt[index]}
                      width={photo.width}
                      height={photo.height}
                      loading={index < 2 ? "eager" : "lazy"}
                      decoding="async"
                    />
                  </a>
                </figure>
              ))}
            </div>
          </>
        ) : (
          <EmptyState title="Dink Dynasty photos are coming soon.">
            Photos have not been uploaded yet. The gallery will appear here once
            they’re ready.
          </EmptyState>
        )}
      </section>
    </>
  );
}
