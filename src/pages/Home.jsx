
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ServicesIntro from "../components/ServicesIntro";
import ServicesGrid from "../components/ServicesGrid";
import HowItWorks from "../components/HowItWorks";
import ReaderIntro from "../components/ReaderIntro";
import BookingForm from "../components/BookingForm";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import "../style/Home.css";

const phrases = [
  "Higher Possibilities.",
  "Healing",
  "Guidance"
];

const Home = () => {
  const [currentPhrase, setCurrentPhrase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhrase((previous) => (previous + 1) % phrases.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Navbar />
      <SEO
  title="Tarot Readings, Numerology & Spiritual Guidance"
  description="Discover tarot readings, numerology, Vastu guidance, and spiritual services with The Power of Tarot. Explore personalised guidance and book a session."
  path="/"
/>

      <main>
        <section className="hero-section">
          <div className="hero-overlay"></div>

          <div className="hero-container">
            <div className="hero-content">

              <p className="hero-eyebrow">
                ONLINE TAROT READING · NUMEROLOGY · SPIRITUAL GUIDANCE
              </p>

              <h1>The Power of Tarot</h1>

              <h2 className="hero-animated-subtitle" key={currentPhrase}>
                {phrases[currentPhrase]}
              </h2>

              <p className="hero-description">
                Get personalized online tarot card readings, numerology
                consultation, Vastu guidance, and crystal healing with
                Preeti Mutreja.
              </p>

              <a href="#booking" className="hero-book-btn">
                Book Your Session <span>→</span>
              </a>

              <div className="hero-benefits">
                <div className="benefit-item">
                  <span className="benefit-icon">❧</span>
                  <p>Trusted Guidance</p>
                </div>

                <div className="benefit-item">
                  <span className="benefit-icon">★</span>
                  <p>Personalized Insights</p>
                </div>

                <div className="benefit-item">
                  <span className="benefit-icon">♥</span>
                  <p>Positive Transformation</p>
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>

      <ServicesIntro />
      <ServicesGrid/>
      <HowItWorks/>
      <ReaderIntro/>
      <BookingForm/>
      <Testimonials/>
      <FAQ/>
      <Footer/>
    </>
  );
};

export default Home;
