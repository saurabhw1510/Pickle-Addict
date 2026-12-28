import SimpleCarousel from "../components/SimpleCarousel";
import { coachingPrograms, progression } from "../data/flow";
import { Button, Reveal, SectionHeading } from "../components/UI";
import { PageHero } from "../components/Flow";

export default function Coaching() {
  return (
    <>
      <PageHero
        eyebrow="PICKLE ADDICT / COACHING"
        lines={["BUILD YOUR", "NEXT LEVEL."]}
        description="From your first rally to a more confident game. Find the right way to train."
      />
      <section className="wrap flow-columns coaching-intro">
        <Reveal>
          <SimpleCarousel
            label="Coaching photos"
            items={[
              {
                image: "/images/tejas-1280.webp",
                srcSet:
                  "/images/tejas-640.webp 640w, /images/tejas-1280.webp 768w",
                alt: "Tejas on a pickleball court holding a paddle and an award",
                caption: "Tejas, on court.",
              },
              {
                image: "/images/coach-1200.webp",
                srcSet:
                  "/images/coach-640.webp 640w, /images/coach-1200.webp 1200w",
                alt: "Coach on a pickleball court with a trophy and paddle",
                caption: "A moment worth working for.",
              },
            ]}
            renderItem={(photo) => (
              <figure className="coaching-photo">
                <img
                  src={photo.image}
                  srcSet={photo.srcSet}
                  sizes="(max-width: 767px) 100vw, 50vw"
                  alt={photo.alt}
                  width="768"
                  height="1024"
                />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            )}
          />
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
      <section className="wrap section-space">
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
                <Button to="/contact?interest=coaching" variant="text">
                  Enquire About Sessions
                </Button>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="features-section section-space">
        <div className="wrap">
          <SectionHeading eyebrow="PLAYER PROGRESSION">
            LEARN. BUILD. PLAY.
          </SectionHeading>
          <div className="progression-grid">
            {progression.map(([title, text], index) => (
              <Reveal key={title}>
                <span className="eyebrow">STEP 0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
