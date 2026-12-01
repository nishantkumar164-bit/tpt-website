
import React from "react";
import courses from "../../data/courseData";

const CourseList = () => {
  return (
    <section className="course-list-section" id="course-list">
      <div className="course-list-container">

        <div className="course-list-heading">
          <h2>Our Tarot Reading Courses</h2>

          <p>
            Choose a tarot reading course based on your learning goals.
            Our courses provide structured learning in tarot reading,
            remedies, and additional spiritual practices.
          </p>
        </div>

        <div className="course-grid">
          {courses.map((course) => (
            <article className="course-card" key={course.id}>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CourseList;
