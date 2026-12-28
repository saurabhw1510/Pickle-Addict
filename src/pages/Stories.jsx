import { useState } from "react";
import { storyCategories } from "../data/flow";
import { draftTestimonials, draftStories } from "../data/testimonials";
import { EmptyState, PageHero } from "../components/Flow";
import { Button } from "../components/UI";
import SimpleCarousel from "../components/SimpleCarousel";

export default function Stories() {
  const [category, setCategory] = useState(storyCategories[0]);
  const hasDrafts = [
    "Community stories",
    "Testimonials",
    "Player stories",
  ].includes(category);
  return (
    <>
      <PageHero
        eyebrow="PICKLE ADDICT / STORIES & UPDATES"
        lines={["OFF COURT.", "ON THE RECORD."]}
        description="Stories, shared experiences, and the people behind the game."
      />
      <section className="wrap vault-section">
        <div className="filter-list" role="group" aria-label="Story categories">
          {storyCategories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <h2 className="display story-category-title">{category}</h2>
        {hasDrafts ? (
          <>
            <p className="draft-notice">
              <strong>Draft content for review.</strong> These are sample
              testimonials and story ideas, not verified player reviews. We will
              replace them with approved feedback after validation.
            </p>
            <SimpleCarousel
              label="Player testimonials"
              items={draftTestimonials}
              renderItem={(item) => (
                <figure className="draft-testimonial">
                  <span className="eyebrow">
                    SAMPLE TESTIMONIAL / AWAITING VALIDATION
                  </span>
                  <blockquote>{item.quote}</blockquote>
                  <figcaption>
                    <strong>{item.name}</strong>
                    <br />
                    {item.context}
                  </figcaption>
                </figure>
              )}
            />
            {category !== "Testimonials" && (
              <div className="story-drafts">
                {draftStories.map((item) => (
                  <article key={item.title}>
                    <span className="eyebrow">
                      SAMPLE STORY / AWAITING VALIDATION
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                ))}
              </div>
            )}
          </>
        ) : (
          <EmptyState title={`${category} are coming soon.`}>
            We will share confirmed updates here as they become available.
          </EmptyState>
        )}
        <Button to="/contact?interest=community" variant="text">
          Share Your Story
        </Button>
      </section>
    </>
  );
}
