
import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

import courseFAQs from "../../data/coursefaq";

const CourseFAQ = () => {
  const [activeFAQ, setActiveFAQ] = useState(null);

  const toggleFAQ = (id) => {
    setActiveFAQ((current) => (current === id ? null : id));
  };

  return (
    <section className="course-faq-section" id="course-faq">
      <div className="course-faq-container">

        {/* SECTION HEADING */}

        <div className="course-faq-heading">
          <p>HAVE QUESTIONS?</p>

          <h2>Frequently Asked Questions</h2>

          <span>
            Everything you need to know about our tarot reading courses.
          </span>
        </div>

        {/* FAQ ACCORDION */}

        <div className="course-faq-list">
          {courseFAQs.map((faq) => {
            const isOpen = activeFAQ === faq.id;

            return (
              <div
                className={`course-faq-item ${isOpen ? "active" : ""}`}
                key={faq.id}
              >
                <button
                  type="button"
                  className="course-faq-question"
                  onClick={() => toggleFAQ(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`course-faq-answer-${faq.id}`}
                >
                  <span>{faq.question}</span>

                  <span className="course-faq-icon">
                    {isOpen ? <FaMinus /> : <FaPlus />}
                  </span>
                </button>

                <div
                  className={`course-faq-answer-wrapper ${
                    isOpen ? "open" : ""
                  }`}
                  id={`course-faq-answer-${faq.id}`}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                >
                  <div className="course-faq-answer">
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

export default CourseFAQ;
