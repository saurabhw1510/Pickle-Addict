import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay } from "swiper/modules";
import "swiper/css";
import "./PartnerCarousel.css";

const mobileFirstGroup = ["Zyrex Sports", "Fast&Up", "Traction", "LITA7"];

function PartnerMark({ partner, duplicate = false, as: Component = "li" }) {
  const content = (
    <>
      <div
        className="partner-logo-surface"
        style={{ background: partner.background || "#fff" }}
      >
        <img
          src={partner.image}
          alt={duplicate ? "" : `${partner.name} logo`}
          width={partner.width}
          height={partner.height}
          loading="eager"
          decoding="async"
        />
      </div>
      <span className="partner-mark-label">
        {partner.label || partner.name}
        {partner.href && !duplicate && (
          <ArrowUpRight size={13} aria-hidden="true" />
        )}
      </span>
    </>
  );
  return (
    <Component className="partner-marquee-item">
      {partner.href && !duplicate ? (
        <a
          href={partner.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={
            partner.href.includes("instagram.com")
              ? `Visit ${partner.label || partner.name} on Instagram (new tab)`
              : `Visit ${partner.label || partner.name} website (new tab)`
          }
        >
          {content}
        </a>
      ) : (
        <div>{content}</div>
      )}
    </Component>
  );
}

function DesktopPartnerCarousel({ partners }) {
  const [paused, setPaused] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  const reduced = useReducedMotion();
  const staticMode = Boolean(reduced) || keyboard;

  return (
    <section
      className="partner-marquee"
      aria-label="Brand partners"
      aria-roledescription="carousel"
      data-static={staticMode}
      data-paused={paused}
      onFocusCapture={(event) => {
        if (event.target.closest(".partner-marquee-window")) setKeyboard(true);
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setKeyboard(false);
      }}
    >
      <div
        className="partner-marquee-window"
        tabIndex={0}
        aria-label="Partner logos; scroll or tab to browse when motion is paused"
      >
        <div
          className="partner-marquee-track"
          style={{ "--marquee-duration": `${partners.length * 1.5}s` }}
        >
          <ul className="partner-marquee-group">
            {partners.map((partner) => (
              <PartnerMark partner={partner} key={partner.name} />
            ))}
          </ul>
          {!staticMode && (
            <ul className="partner-marquee-group" aria-hidden="true" inert>
              {partners.map((partner) => (
                <PartnerMark partner={partner} key={partner.name} duplicate />
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="partner-marquee-footer">
        <p>{partners.length} partners. One shared love of the game.</p>
        {!reduced && (
          <button
            type="button"
            className="marquee-toggle"
            onClick={() => setPaused((value) => !value)}
            aria-label={
              paused ? "Play partner carousel" : "Pause partner carousel"
            }
          >
            {paused ? (
              <Play size={15} aria-hidden="true" />
            ) : (
              <Pause size={15} aria-hidden="true" />
            )}
            {paused ? "Play" : "Pause"}
          </button>
        )}
      </div>
    </section>
  );
}

function MobilePartnerSlider({ partners, label, delay }) {
  const reduced = useReducedMotion();
  const slider = useRef(null);

  return (
    <section
      className="partner-mobile-slider"
      aria-label={`${label} partners`}
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          slider.current?.slideNext();
          event.preventDefault();
        } else if (event.key === "ArrowLeft") {
          slider.current?.slidePrev();
          event.preventDefault();
        }
      }}
    >
      <Swiper
        key={reduced ? "still" : "moving"}
        modules={[Autoplay, A11y]}
        onSwiper={(instance) => {
          slider.current = instance;
        }}
        slidesPerView={2}
        spaceBetween={12}
        loop
        speed={reduced ? 0 : 520}
        autoplay={
          reduced
            ? false
            : { delay, disableOnInteraction: false, pauseOnMouseEnter: true }
        }
        a11y={{ enabled: true }}
        aria-label={`${label} partner logos; swipe or use arrow keys to browse`}
      >
        {partners.map((partner) => (
          <SwiperSlide key={partner.name}>
            <PartnerMark partner={partner} as="div" />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

function MobilePartnerCarousel({ partners }) {
  const first = mobileFirstGroup
    .map((name) => partners.find((partner) => partner.name === name))
    .filter(Boolean);
  const rest = partners.filter(
    (partner) => !mobileFirstGroup.includes(partner.name),
  );

  return (
    <div className="partner-mobile-carousel" aria-label="Brand partners">
      <MobilePartnerSlider partners={first} label="Featured" delay={1500} />
      <MobilePartnerSlider partners={rest} label="Community" delay={1500} />
    </div>
  );
}

export default function PartnerCarousel({ partners }) {
  const [mobile, setMobile] = useState(
    () => window.matchMedia("(max-width: 767px)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return mobile ? (
    <MobilePartnerCarousel partners={partners} />
  ) : (
    <DesktopPartnerCarousel partners={partners} />
  );
}
