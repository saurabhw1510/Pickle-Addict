import { partners } from "../data/flow";
import { Button, SectionHeading } from "../components/UI";
import { PageHero } from "../components/Flow";
import PartnerCarousel from "../components/PartnerCarousel";

export default function Partners() {
  return (
    <>
      <PageHero
        className="partners-hero"
        eyebrow="PICKLE ADDICT / BRANDS & PARTNERS"
        lines={["GROW THE", "GAME."]}
        description="Bringing brands, sport, and community onto the same court."
      />
      <section className="wrap partners-section">
        <SectionHeading eyebrow="BRANDS & PARTNERS">
          BETTER, TOGETHER.
        </SectionHeading>
        <PartnerCarousel partners={partners} />
      </section>
      <section className="mission">
        <div className="wrap">
          <p className="eyebrow">LET’S BUILD SOMETHING THAT MATTERS</p>
          <h2 className="display">
            YOUR BRAND.
            <br />
            OUR COMMUNITY.
          </h2>
          <p>
            Explore event collaborations, community initiatives, and
            opportunities to support player development.
          </p>
          <Button to="/contact?interest=partner" variant="dark">
            Partner With Pickle Addict
          </Button>
        </div>
      </section>
    </>
  );
}
