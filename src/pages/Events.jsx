import { Button, Reveal } from "../components/UI";
import { PageHero } from "../components/Flow";
import PhotoGrid from "../components/PhotoGrid";
import { eventHighlights } from "../data/eventPhotos";

export default function Events() {
  return (
    <>
      <PageHero
        eyebrow="PICKLE ADDICT / EVENTS"
        lines={["BRING YOUR", "GAME."]}
        description="The rallies, the people, and the moments that stay with you."
      />
      <section id="galleries" className="wrap section-space">
        <Reveal>
          <p className="eyebrow">BEYOND THE SCOREBOARD</p>
          <h2 className="display">RELIVE THE RALLY.</h2>
          <p>Good games and great company, captured on court.</p>
        </Reveal>
        <PhotoGrid photos={eventHighlights} />
        <div className="photo-gallery-action">
          <Button to="/events/photos">View Event Photos</Button>
        </div>
      </section>
    </>
  );
}
