import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { images, imageSources, navigation } from "../data/content";
import { motionTiming } from "../data/motion";
import { AnimatedText, AnimatedImage, Button, Reveal } from "../components/UI";
import Stats from "../components/Stats";
import { homeEventPhoto } from "../data/eventPhotos";

export default function Home() {
  const reduced = useReducedMotion();
  return (
    <div className="home-landing">
      <section className="hero after-hours-hero">
        <div className="hero-photo">
          <motion.img
            src={images.hero}
            srcSet="/images/home-banner-cutout-640.webp 640w, /images/home-banner-cutout-1280.webp 864w"
            sizes="(max-width: 767px) 75vw, 440px"
            alt="Pickleball player smiling with a winner's medal and paddle"
            fetchPriority="high"
            initial={{ scale: reduced ? 1 : 1.04 }}
            animate={{ scale: 1 }}
            transition={{
              duration: reduced ? 0 : 0.8,
              ease: motionTiming.ease,
            }}
          />
        </div>
        <div className="hero-shade" />
        <div className="hero-content wrap">
          <p className="eyebrow">
            <span />
            PICKLE ADDICT / TOURNAMENT. TRAIN. CONNECT.
          </p>
          <AnimatedText lines={["FIND YOUR", "GAME."]} />
          <Reveal delay={0.14}>
            <p className="hero-description">
              Where pickleball meets community.
              <br />
              Good games. New faces. One more rally.
            </p>
            <div className="hero-buttons">
              <Button to="/events/nights">Explore Events</Button>
              <Button to="/coaching" variant="outline">
                Find Your Training
              </Button>
            </div>
          </Reveal>
          <Stats />
        </div>
        <span className="night-caption">LIGHTS ON. GAME ON.</span>
      </section>
      <nav className="wrap home-mobile-nav" aria-label="Explore the site">
        <p className="eyebrow">FIND YOUR WAY IN</p>
        <div className="home-mobile-nav-links">
          {[...navigation, { to: "/contact", label: "Contact" }].map((link) => (
            <Link to={link.to} key={link.to}>
              {link.label}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </nav>
      <section className="wrap home-next">
        <Reveal className="next-event">
          <Link
            to="/events/nights"
            className="next-event-photo"
            aria-label="Explore PickleAddict Nights"
          >
            <AnimatedImage
              src={homeEventPhoto.image}
              srcSet={imageSources(homeEventPhoto.image)}
              sizes="(max-width: 767px) 100vw, 90vw"
              alt="Player practising a low pickleball return"
              loading="lazy"
            />
          </Link>
          <div>
            <p className="eyebrow">NEXT UP / PICKLEADDICT NIGHTS</p>
            <h2 className="display">YOUR NEXT NIGHT OUT.</h2>
            <p>Next date coming soon. Bring your game. Find your people.</p>
            <Button to="/events/nights" variant="text">
              Event Details
            </Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
