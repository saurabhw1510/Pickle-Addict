import { coachingPrograms } from "../data/flow";
import { Button, Reveal, SectionHeading } from "../components/UI";
import { PageHero } from "../components/Flow";
import PhotoCarousel from "../components/PhotoCarousel";
import { homeEventPhoto } from "../data/eventPhotos";
import { imageSources } from "../data/content";

export default function Coaching() {
  return (
    <>
      <PageHero
        className="coaching-hero"
        eyebrow="PICKLE ADDICT / COACHING"
        lines={["BUILD YOUR NEXT LEVEL", "WITH PICKLEADDICT."]}
        description="From your first rally to a more confident game. Find the right way to train."
      />
      <section className="wrap flow-columns coaching-intro">
        <Reveal>
          <figure className="coaching-photo">
            <PhotoCarousel
              label="Coaching photos"
              photos={[
                {
                  src: "/images/tejas-1280.webp",
                  srcSet:
                    "/images/tejas-640.webp 640w, /images/tejas-1280.webp 768w",
                  alt: "Coach Tejas on a pickleball court holding a paddle and an award",
                  width: 768,
                  height: 1024,
                },
                {
                  src: homeEventPhoto.image,
                  srcSet: imageSources(homeEventPhoto.image),
                  alt: "Player practising a low pickleball return",
                  width: homeEventPhoto.width,
                  height: homeEventPhoto.height,
                },
              ]}
            />
            <figcaption>Coach Tejas on court.</figcaption>
          </figure>
        </Reveal>
        <Reveal>
          <p className="eyebrow">100+ PLAYERS TRAINED</p>
          <h2 className="display">
            SMALL STEPS.
            <br />
            STRONGER GAME.
          </h2>
          <p>
            Explore Pickle Addict coaching and Playmakers Academy. Tell us your
            experience and goals, and enquire about a session that fits.
          </p>
          <Button to="/contact?interest=coaching">Book a Session</Button>
          <p className="demo-note">
            Session times, locations, and pricing to be confirmed.
          </p>
        </Reveal>
      </section>
      <section className="wrap section-space coaching-programs">
        <SectionHeading eyebrow="FIND YOUR WAY TO TRAIN">
          COACHING FOR YOUR GAME.
        </SectionHeading>
        <div className="program-grid">
          {coachingPrograms.map((program, index) => (
            <Reveal key={program.title} delay={index * 0.05}>
              <article className="feature-card">
                <span className="eyebrow">0{index + 1} / TRAIN</span>
                <h3>{program.title}</h3>
                <p>{program.text}</p>
                <Button
                  to="/contact?interest=coaching"
                  variant="text"
                  aria-label={`Enquire about ${program.title}`}
                >
                  Enquire Now
                </Button>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
