import React from "react";
import CourseHero from "../components/course/CourseHero";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CourseList from "../components/course/CourseList";
import CourseFAQ from "../components/course/CourseFAQ";
import CourseCTA from "../components/course/CourseCTA";
import SEO from "../components/SEO";
import "../style/Courses.css";

const Courses = () => {
  return (
    <>
    <Navbar />
    <SEO
  title="Tarot Reading Courses"
  description="Explore tarot reading courses designed for beginners, self-learning, and professional practice. Learn tarot card reading, remedies, Angel's Deck, and more."
  path="/course"
/>
      <CourseHero />
      <CourseList/>
      <CourseFAQ/>
      <CourseCTA/>
    <Footer/>
    </>
  );
};

export default Courses;