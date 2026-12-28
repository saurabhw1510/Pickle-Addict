import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import "./SimpleCarousel.css";

export default function SimpleCarousel({
  items,
  label,
  renderItem,
  autoPlay = true,
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const reduced = useReducedMotion();
  const playing = autoPlay && !paused && !interacting && !reduced;
  useEffect(() => {
    if (!playing || items.length < 2) return;
    const timer = window.setInterval(
      () => setIndex((value) => (value + 1) % items.length),
      6000,
    );
    return () => window.clearInterval(timer);
  }, [playing, items.length]);
  const move = (direction) =>
    setIndex((value) => (value + direction + items.length) % items.length);
  return (
    <section
      className="simple-carousel"
      aria-label={label}
      aria-roledescription="carousel"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocusCapture={() => setInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setInteracting(false);
      }}
    >
      <div className="simple-carousel-slide" key={index}>
        {renderItem(items[index])}
      </div>
      <div className="simple-carousel-controls">
        <p aria-live={playing ? "off" : "polite"}>
          {index + 1} / {items.length}
        </p>
        <div>
          {autoPlay && !reduced && (
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              aria-label={paused ? `Play ${label}` : `Pause ${label}`}
            >
              {paused ? (
                <Play size={16} aria-hidden="true" />
              ) : (
                <Pause size={16} aria-hidden="true" />
              )}
            </button>
          )}
          <button
            type="button"
            aria-label={`Previous ${label} slide`}
            onClick={() => move(-1)}
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={`Next ${label} slide`}
            onClick={() => move(1)}
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
