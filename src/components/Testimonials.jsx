
import { useState, useEffect } from "react";
import {
  FaStar,
  FaQuoteRight,
  FaGoogle,
} from "react-icons/fa";

import testimonials from "../data/testimonials";
import "../style/Testimonials.css";

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  useEffect(() => {
  if (testimonials.length <= 1) return;

  const interval = setInterval(() => {
    setActiveIndex((currentIndex) =>
      (currentIndex + 1) % testimonials.length
    );
  }, 5000);

  return () => clearInterval(interval);
}, []);

  const activeReview = testimonials[activeIndex];

  return (
    <section className="testimonials-section" id="testimonials">

      {/* ANIMATED BACKGROUND */}
      <div className="testimonial-light-beam"></div>
      <div className="testimonial-background-glow"></div>

      <div className="testimonials-container">

        {/* TWO COLUMN LAYOUT */}
        <div className="testimonial-main-layout">

          {/* LEFT COLUMN */}
          <div className="testimonial-left">

            {/* HEADING */}
            <div className="testimonials-heading">
              <p>TESTIMONIALS</p>

              <h2>What Our Clients Say</h2>

              <span>
                Real client experiences from tarot readings,
                numerology consultations, and personal guidance.
              </span>
            </div>

            {/* REVIEW CARD */}
            <div className="testimonial-card" key={activeReview.id}>

              <div className="testimonial-stars">
                {Array.from(
                  { length: activeReview.rating },
                  (_, index) => (
                    <FaStar key={index} />
                  )
                )}
              </div>

              <FaQuoteRight className="testimonial-quote-icon" />

              <blockquote>
                "{activeReview.review}"
              </blockquote>

              <div className="testimonial-divider"></div>

              <div className="testimonial-author">
                <div className="testimonial-avatar">
                  {activeReview.initial}
                </div>

                <div>
                  <h3>{activeReview.name}</h3>
                  <p>{activeReview.label}</p>
                </div>
              </div>

            </div>

            {/* REVIEW NAVIGATION */}
            <div className="testimonial-dots">
              {testimonials.map((review, index) => (
                <button
                  key={review.id}
                  type="button"
                  className={
                    index === activeIndex ? "active" : ""
                  }
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show review ${index + 1}`}
                  aria-pressed={index === activeIndex}
                />
              ))}
            </div>

          </div>

          {/* RIGHT COLUMN */}
          <div className="testimonial-right">

            <div className="testimonial-reader-wrapper">

              <img
                src="/images/testimonial-reader.png"
                alt="Tarot reader Preeti Mutreja"
                className="testimonial-reader-image"
              />

              <div className="testimonial-image-caption">
                GUIDANCE · CLARITY · POSSIBILITY
              </div>

            </div>

          </div>

        </div>

        {/* GOOGLE REVIEW BELOW BOTH COLUMNS */}
        <div className="testimonial-review-cta">

          <h3>Had a session with us?</h3>

          <p>
            We'd love to hear about your experience.
          </p>

          <a
            href="https://www.google.com/maps/place/The+Power+of+Tarot/@28.7087496,77.1098772,17z/data=!4m14!1m7!3m6!1s0x390d01f106b8703b:0xa64e8eda81f40938!2sThe+Power+of+Tarot!8m2!3d28.7087827!4d28.7087827!16s%2Fg%2F11njgrm9bj!3m5!1s0x390d01f106b8703b:0xa64e8eda81f40938!8m2!3d28.7087827!4d77.1099572!16s%2Fg%2F11njgrm9bj"
            target="_blank"
            rel="noopener noreferrer"
            className="google-review-btn"
          >
            <FaGoogle />
            Leave a Google Review
          </a>

        </div>

      </div>
    </section>
  );
};

export default Testimonials;
