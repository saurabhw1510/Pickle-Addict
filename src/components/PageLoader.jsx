import { useEffect, useState } from "react";
import "./PageLoader.css";

// Initial page-load duration. Internal navigation does not replay the intro.
export const PAGE_LOADER_DURATION = 800;
export const REVEAL_TEST_DURATION = 3 * 60 * 1000;

function formatRemaining(milliseconds) {
  const seconds = Math.ceil(milliseconds / 1000);
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

function Player({ right = false }) {
  return (
    <g transform={right ? "translate(560 0) scale(-1 1)" : undefined}>
      <g className={`rally-player ${right ? "rally-player-right" : ""}`}>
        <ellipse
          cx="139"
          cy="240"
          rx="30"
          ry="6"
          fill="#07110b"
          opacity=".35"
        />
        <path
          d="m132 175-15 34-12 23m43-57 10 31 17 23"
          fill="none"
          stroke="#e5cfb1"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="m130 171-9 25m25-25 10 24"
          fill="none"
          stroke="#344d3b"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="m97 233 17 1m52-3 18 3"
          stroke="#f5f6ee"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M126 119q15-9 28 3l-2 49h-27z"
          fill={right ? "#86aaa0" : "#d5ef6b"}
        />
        <path
          d="m128 129-17 24-16-9"
          fill="none"
          stroke="#e5cfb1"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <g className={`rally-arm ${right ? "rally-arm-right" : ""}`}>
          <path
            d="m151 128 22 19 17-3"
            fill="none"
            stroke="#e5cfb1"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="m189 145 12-8"
            stroke="#e3ead7"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <rect
            x="197"
            y="109"
            width="22"
            height="32"
            rx="9"
            transform="rotate(26 208 125)"
            fill="#243d2b"
            stroke="#d5ef6b"
            strokeWidth="3"
          />
          <path
            d="m203 117 10 6m-12 1 10 6"
            stroke="#759668"
            strokeWidth="1.5"
          />
        </g>
        <path d="M139 107v12" stroke="#e5cfb1" strokeWidth="9" />
        <circle cx="139" cy="98" r="14" fill="#e5cfb1" />
        <path d="M125 97q-1-19 16-16 15 1 13 16l-7-9-18 9z" fill="#17251d" />
        <path
          d="m125 90 27-2"
          stroke={right ? "#d5ef6b" : "#86aaa0"}
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}

export default function PageLoader({ children }) {
  const [revealTest] = useState(
    () => new URLSearchParams(window.location.search).get("reveal") === "1",
  );
  const duration = revealTest ? REVEAL_TEST_DURATION : PAGE_LOADER_DURATION;
  const [loading, setLoading] = useState(true);
  const [remaining, setRemaining] = useState(duration);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const deadline = Date.now() + duration;
    const interval = revealTest
      ? window.setInterval(() => {
          setRemaining(Math.max(0, deadline - Date.now()));
        }, 1000)
      : null;
    const timer = window.setTimeout(() => {
      if (interval !== null) window.clearInterval(interval);
      document.body.style.overflow = previousOverflow;
      setLoading(false);
    }, duration);
    return () => {
      window.clearTimeout(timer);
      if (interval !== null) window.clearInterval(interval);
      document.body.style.overflow = previousOverflow;
    };
  }, [duration, revealTest]);

  return (
    <>
      {loading && (
        <div
          className={`page-loader${revealTest ? " page-loader--reveal" : ""}`}
          role="status"
          aria-label={
            revealTest
              ? "Pickle Addict site reveal countdown"
              : "Loading Pickle Addict"
          }
          aria-live={revealTest ? "off" : "polite"}
          style={{ "--loader-duration": `${duration}ms` }}
        >
          <div className="page-loader-content">
            <p className="page-loader-brand">PICKLE ADDICT</p>
            <svg
              className="rally-scene"
              viewBox="0 0 560 300"
              fill="none"
              aria-hidden="true"
            >
              <path d="M100 176h360l72 95H28z" fill="#244332" />
              <path
                d="M116 190h328l44 66H72z"
                stroke="#8da98c"
                strokeWidth="2"
              />
              <path
                d="M218 190v66m124-66v66M94 223h372"
                stroke="#8da98c"
                strokeWidth="1.5"
              />
              <path d="M280 181v77" stroke="#e6ebdc" strokeWidth="2.5" />
              <Player />
              <Player right />
              <path
                d="m274 159 12 0 0 88-12 0z"
                fill="#0c1911"
                fillOpacity=".5"
                stroke="#a6b9a0"
                strokeWidth="1.5"
              />
              <path
                d="M280 161v83m-5-69h10m-10 14h10m-10 14h10m-10 14h10m-10 14h10"
                stroke="#a6b9a0"
                strokeWidth=".8"
              />
              <path
                d="M274 155v96m12-96v96"
                stroke="#d5dfcd"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <g className="rally-ball">
                <circle r="7" fill="#d5ef6b" />
                <circle cx="-2" cy="-2" r="1.1" fill="#45613a" />
                <circle cx="3" cy="0" r="1.1" fill="#45613a" />
                <circle cx="-1" cy="3" r="1.1" fill="#45613a" />
              </g>
            </svg>
            <h2>
              {revealTest ? "THE COURT OPENS IN" : "WARMING UP THE COURT."}
            </h2>
            {revealTest ? (
              <>
                <time className="page-loader-countdown" role="timer">
                  {formatRemaining(remaining)}
                </time>
                <p className="page-loader-caption">
                  Pickle Addict is almost ready to reveal.
                </p>
              </>
            ) : (
              <p className="page-loader-caption">
                Good games. Great company. Almost ready.
              </p>
            )}
            <div className="page-loader-progress" aria-hidden="true">
              <span />
            </div>
          </div>
        </div>
      )}
      <div
        inert={loading ? true : undefined}
        aria-hidden={loading ? true : undefined}
      >
        {children}
      </div>
    </>
  );
}
