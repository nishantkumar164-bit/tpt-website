
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

import faqs from "../data/faqs";
import "../style/FAQ.css";

const FAQ = () => {
  const [activeFAQ, setActiveFAQ] = useState(
    faqs.length > 0 ? faqs[0].id : null
  );

  const toggleFAQ = (id) => {
    setActiveFAQ((current) => (current === id ? null : id));
  };

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">

        {/* SECTION HEADING */}
        <div className="faq-heading">
          <p>FREQUENTLY ASKED QUESTIONS</p>
          <span>
            Find answers to common questions about our tarot
            readings and personalized consultations.
          </span>
        </div>

        {/* FAQ ACCORDION */}
        <div className="faq-list">
          {faqs.map((faq) => {
            const isOpen = activeFAQ === faq.id;

            return (
              <div
                className={`faq-item ${isOpen ? "active" : ""}`}
                key={faq.id}
              >
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => toggleFAQ(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                  id={`faq-question-${faq.id}`}
                >
                  <span>{faq.question}</span>

                  <FaChevronDown
                    className={`faq-chevron ${
                      isOpen ? "rotated" : ""
                    }`}
                  />
                </button>

                <div
                  className={`faq-answer-wrapper ${
                    isOpen ? "open" : ""
                  }`}
                  id={`faq-answer-${faq.id}`}
                  role="region"
                  aria-labelledby={`faq-question-${faq.id}`}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                >
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
