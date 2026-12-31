import { founderJourney } from "../data/flow";
import { AnimatedImage, Reveal, SectionHeading } from "../components/UI";
import { PageHero } from "../components/Flow";
import PhotoCarousel from "../components/PhotoCarousel";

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
          src="/images/about-main-1280.webp"
          srcSet="/images/about-main-640.webp 640w, /images/about-main-1280.webp 1280w"
          sizes="100vw"
          alt="Pickle Addict players posing together with medals on court"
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
              <PhotoCarousel
                label="Tejas photos"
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
                    src: "/images/home-banner-cutout-1280.webp",
                    srcSet:
                      "/images/home-banner-cutout-640.webp 640w, /images/home-banner-cutout-1280.webp 864w",
                    alt: "Tejas with a winner's medal and pickleball paddle",
                    className: "is-cutout",
                    width: 864,
                    height: 1820,
                  },
                  {
                    src: "/images/tejas-main-1280.webp",
                    srcSet:
                      "/images/tejas-main-640.webp 640w, /images/tejas-main-1280.webp 1280w",
                    alt: "Tejas coaching players beside the pickleball court",
                    width: 1280,
                    height: 853,
                  },
                ]}
              />
              <figcaption>Tejas on and around the court.</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>
    </>
  );
}
