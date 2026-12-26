import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import "./PartnerCarousel.css";

export default function PartnerCarousel({ partners }) {
  const viewport = useRef(null);
  const current = useRef(0);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(1);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const reduced = useReducedMotion();
  const lastIndex = Math.max(0, partners.length - visible);
  const autoplay = !paused && !hovered && !focused && !reduced && pageVisible;

  useEffect(() => {
    const node = viewport.current;
    let measuredWidth = -1;
    const measure = () => {
      if (node.clientWidth === measuredWidth) return;
      measuredWidth = node.clientWidth;
      const first = node.firstElementChild;
      if (!first) return;
      const gap = parseFloat(getComputedStyle(node).columnGap) || 0;
      const count = Math.max(
        1,
        Math.round((node.clientWidth + gap) / (first.offsetWidth + gap)),
      );
      const next = Math.min(
        current.current,
        Math.max(0, partners.length - count),
      );
      setVisible(count);
      setIndex(next);
      current.current = next;
      node.scrollTo({
        left: next * (first.offsetWidth + gap),
        behavior: "instant",
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    onVisibility();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [partners.length]);

  const move = useCallback(
    (direction) => {
      const node = viewport.current;
      const first = node?.firstElementChild;
      if (!first) return;
      const next =
        (current.current + direction + lastIndex + 1) % (lastIndex + 1);
      const gap = parseFloat(getComputedStyle(node).columnGap) || 0;
      current.current = next;
      setIndex(next);
      node.scrollTo({
        left: next * (first.offsetWidth + gap),
        behavior: reduced ? "instant" : "smooth",
      });
    },
    [lastIndex, reduced],
  );

  useEffect(() => {
    if (!autoplay || lastIndex === 0) return;
    const timer = window.setInterval(() => move(1), 3500);
    return () => window.clearInterval(timer);
  }, [autoplay, lastIndex, move]);

  function onScroll() {
    const node = viewport.current;
    const first = node.firstElementChild;
    if (!first) return;
    const gap = parseFloat(getComputedStyle(node).columnGap) || 0;
    const next = Math.min(
      lastIndex,
      Math.max(0, Math.round(node.scrollLeft / (first.offsetWidth + gap))),
    );
    current.current = next;
    setIndex(next);
  }

  return (
    <section
      className="partner-carousel"
      aria-label="Brand partners"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false);
      }}
    >
      <ul
        id="partner-logo-track"
        className="partner-carousel-track"
        ref={viewport}
        onScroll={onScroll}
        tabIndex={0}
        aria-label="Partner logos. Use arrow keys to browse."
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            move(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        {partners.map((partner) => (
          <li key={partner.name} className="partner-carousel-card">
            <figure>
              <div
                className="partner-logo-surface"
                style={{ background: partner.background }}
              >
                <img
                  src={partner.image}
                  alt={`${partner.name} logo`}
                  width={partner.width}
                  height={partner.height}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>{partner.name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="partner-carousel-controls">
        <p
          aria-live={autoplay ? "off" : "polite"}
          aria-atomic="true"
          className="partner-carousel-count"
        >
          <span>
            {index + 1}-{Math.min(partners.length, index + visible)}
          </span>{" "}
          / {partners.length} partners
        </p>
        <div className="partner-carousel-buttons">
          {!reduced && (
            <button
              type="button"
              aria-label={
                paused ? "Play partner carousel" : "Pause partner carousel"
              }
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? (
                <Play size={18} aria-hidden="true" />
              ) : (
                <Pause size={18} aria-hidden="true" />
              )}
            </button>
          )}
          <button
            type="button"
            aria-label="Previous partners"
            aria-controls="partner-logo-track"
            disabled={lastIndex === 0}
            onClick={() => move(-1)}
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next partners"
            aria-controls="partner-logo-track"
            disabled={lastIndex === 0}
            onClick={() => move(1)}
          >
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
