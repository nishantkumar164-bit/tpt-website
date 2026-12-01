import React from "react";
import { FaWhatsapp } from "react-icons/fa";

const CourseCTA = () => {
  return (
    <section className="course-cta-section">
      <div className="course-cta-content">
        <p className="course-cta-eyebrow">BEGIN YOUR LEARNING JOURNEY</p>

        <h2>Interested in Learning Tarot?</h2>

        <p>
          Have questions about our courses? Get in touch with us to know more
          about the learning options.
        </p>

        <a
          href="https://wa.me/919625803112"
          target="_blank"
          rel="noopener noreferrer"
          className="course-cta-button"
        >
          <FaWhatsapp />
          Enquire on WhatsApp
        </a>
      </div>
    </section>
  );
};

export default CourseCTA;