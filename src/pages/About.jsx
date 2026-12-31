import { imageSources } from "../data/content";
import { aboutBannerPhoto } from "../data/eventPhotos";
import { founderJourney } from "../data/flow";
import { AnimatedImage, Reveal, SectionHeading } from "../components/UI";
import { PageHero } from "../components/Flow";

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="PICKLE ADDICT / ABOUT & FOUNDER"
        lines={["MORE THAN", "A GAME."]}
        description="Player. Coach. Community builder. Tournament organizer. A journey connected by pickleball."
      />
      <Reveal className="about-banner wrap">
        <AnimatedImage
          src={aboutBannerPhoto.image}
          srcSet={imageSources(aboutBannerPhoto.image)}
          sizes="100vw"
          alt="The Pickle Addict community at an event"
        />
      </Reveal>
      <section className="wrap section-space">
        <SectionHeading eyebrow="THE FOUNDER’S JOURNEY">
          ONE PASSION.
          <br />
          MANY CHAPTERS.
        </SectionHeading>
        <ol className="founder-journey">
          {founderJourney.map((stage, index) => (
            <li key={stage}>
              <span>0{index + 1}</span>
              <h3>{stage}</h3>
            </li>
          ))}
        </ol>
      </section>
      <section className="features-section section-space founder-profile">
        <div className="wrap flow-columns">
          <Reveal>
            <p className="eyebrow">THE PERSON BEHIND THE PASSION</p>
            <h2 className="display">THE PICKLEADDICT MASTER.</h2>
            <p>
              From playing the game to coaching others, building a community,
              and organizing tournaments.
            </p>
          </Reveal>
          <Reveal>
            <figure className="founder-photo">
              <img
                src="/images/coach-1200.webp"
                srcSet="/images/coach-640.webp 640w, /images/coach-1200.webp 1200w"
                sizes="(max-width: 767px) 100vw, 50vw"
                alt="Tejas holding a trophy and pickleball paddle at an event"
                loading="lazy"
                width="1200"
                height="1600"
              />
              <figcaption>Tejas at a Pickle Addict event.</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>
    </>
  );
}
