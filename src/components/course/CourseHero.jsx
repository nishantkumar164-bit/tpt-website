
import React from "react";

const CourseHero = () => {
  const scrollToCourses = () => {
    document.getElementById("course-list")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="course-hero">
      <div className="course-hero-content">
        <p className="course-hero-eyebrow">
          LEARN TAROT READING
        </p>

        <h1>Tarot Reading Courses</h1>

        <p className="course-hero-description">
          Learn tarot card reading through structured courses designed
          for self-learning, professional practice, or both. Explore
          tarot card knowledge, remedies, Angel's Deck reading, card
          shuffling, colour knowledge, and related spiritual practices.
        </p>

        <button
          type="button"
          className="course-hero-button"
          onClick={scrollToCourses}
        >
          Explore Courses
        </button>
      </div>
    </section>
  );
};

export default CourseHero;
