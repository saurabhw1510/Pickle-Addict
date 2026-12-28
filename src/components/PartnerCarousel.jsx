import { useState } from "react";
import { useReducedMotion } from "motion/react";
import { Pause, Play, ArrowUpRight } from "lucide-react";
import "./PartnerCarousel.css";

export default function PartnerCarousel({ partners }) {
  const [paused, setPaused] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  const reduced = useReducedMotion();
  const staticMode = Boolean(reduced) || keyboard;

  function marks(duplicate = false) {
    return partners.map((partner) => {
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
        <li className="partner-marquee-item" key={partner.name}>
          {partner.href && !duplicate ? (
            <a
              href={partner.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${partner.label || partner.name} website (new tab)`}
            >
              {content}
            </a>
          ) : (
            <div>{content}</div>
          )}
        </li>
      );
    });
  }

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
          style={{ "--marquee-duration": `${partners.length * 5}s` }}
        >
          <ul className="partner-marquee-group">{marks()}</ul>
          {!staticMode && (
            <ul className="partner-marquee-group" aria-hidden="true" inert>
              {marks(true)}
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
