import { useRef, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { interests } from "../data/flow";
import { Phone, MapPin, ArrowUpRight } from "lucide-react";
import { brand } from "../data/content";
import { createWhatsAppEnquiry } from "../data/enquiries";
import { AnimatedText, Ball, Button, Reveal } from "../components/UI";

export default function Contact() {
  const [params] = useSearchParams();
  const selectedSubject = interests[params.get("interest")] || "";
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const draftStatus = useRef(null);
  useEffect(() => {
    if (whatsappUrl) draftStatus.current?.focus();
  }, [whatsappUrl]);
  const details = [
    {
      icon: Phone,
      label: "GIVE US A CALL",
      value: brand.phone,
      href: `tel:${brand.phone.replace(/[^+\d]/g, "")}`,
    },
    {
      icon: MapPin,
      label: "PROPLAY SPORTS ARENA",
      value: brand.address,
      href: brand.mapsUrl,
      external: true,
    },
    {
      icon: MapPin,
      label: brand.secondVenue.name.toUpperCase(),
      value: brand.secondVenue.address,
      href: brand.secondVenue.mapsUrl,
      external: true,
    },
  ];
  return (
    <>
      <section className="page-hero contact-hero wrap">
        <p className="eyebrow">
          <span />
          YOUR NEXT RALLY STARTS WITH HELLO.
        </p>
        <AnimatedText lines={["LET’S GET", "ON COURT."]} />
        <p>
          A first game? A group session? Just curious?
          <br />
          We’d love to hear from you.
        </p>
        <Ball className="about-ball" />
      </section>
      <section className="contact-section wrap">
        <Reveal className="contact-info">
          <h2 className="display">
            LET’S TALK
            <br />
            PICKLEBALL.
          </h2>
          <p>
            There’s always room for another player.
            <br />
            Reach out and we’ll help you find your game.
          </p>
          <div className="contact-details">
            {details.map(({ icon: Icon, label, value, href, external }) => (
              <div key={label}>
                <Icon size={22} aria-hidden="true" />
                <div>
                  <span className="eyebrow">{label}</span>
                  {href ? (
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                    >
                      {value}
                      <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <p>{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
          <span className="demo-note">
            Visit our court locations on Google Maps, or reach us by phone and
            WhatsApp.
          </span>
        </Reveal>
        <Reveal className="form-panel">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const url = createWhatsAppEnquiry(
                new FormData(event.currentTarget),
              );
              setWhatsappUrl(url);
              window.open(url, "_blank", "noopener,noreferrer");
            }}
          >
            <div className="form-heading">
              <h2>Say hello.</h2>
              <span>WE’RE ALL EARS ↗</span>
            </div>
            <div className="form-grid">
              <label htmlFor="name">
                Your name <span>*</span>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  placeholder="Alex Morgan"
                  required
                  maxLength={100}
                  pattern=".*\S.*"
                />
              </label>
              <label htmlFor="email">
                Email address <span className="optional">(optional)</span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="alex@example.com"
                  maxLength={254}
                />
              </label>
              <label htmlFor="phone">
                Phone <span className="optional">(optional)</span>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Your phone number"
                  pattern="[+()0-9 .\-]{7,25}"
                  maxLength={25}
                />
              </label>
              <label htmlFor="subject">
                What’s on your mind? <span>*</span>
                <select
                  key={selectedSubject}
                  id="subject"
                  name="subject"
                  required
                  defaultValue={selectedSubject}
                >
                  <option value="" disabled>
                    Select a subject
                  </option>
                  <option>My first game</option>
                  <option>Joining the community</option>
                  <option>Group sessions</option>
                  <option>Book a coaching session</option>
                  <option>Partnership enquiry</option>
                  <option>Tournament enquiry</option>
                  <option>ATP enquiry</option>
                  <option>Something else</option>
                </select>
              </label>
              <label htmlFor="message" className="full-width">
                Your message <span>*</span>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us a little about what you’re looking for…"
                  rows={5}
                  required
                  minLength={10}
                  maxLength={3000}
                  onChange={(event) =>
                    event.target.setCustomValidity(
                      event.target.value.trim().length < 10
                        ? "Please write at least 10 non-space characters."
                        : "",
                    )
                  }
                />
              </label>
            </div>
            <Button type="submit" variant="dark">
              Send Message
            </Button>
            <p className="form-note">
              Opens WhatsApp with your enquiry filled in. Review it and tap Send
              in WhatsApp to message us at {brand.phone}.
            </p>
            {whatsappUrl && (
              <div
                ref={draftStatus}
                tabIndex={-1}
                role="status"
                className="whatsapp-draft-status"
              >
                <p>
                  Your WhatsApp draft is ready. Tap Send in WhatsApp to complete
                  your enquiry.
                </p>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  Open WhatsApp again ↗
                </a>
              </div>
            )}
          </form>
        </Reveal>
      </section>
      <section className="map-section wrap">
        <iframe
          className="contact-map"
          title="Proplay Sports Arena, Thane on Google Maps"
          src={brand.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <div className="map-caption">
          <div>
            <p className="eyebrow">YOUR NEW FAVORITE SPOT</p>
            <h2>Good things happen on court.</h2>
          </div>
          <p>
            {brand.address}
            <br />
            <a href={brand.mapsUrl} target="_blank" rel="noopener noreferrer">
              Open Google Maps ↗
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
