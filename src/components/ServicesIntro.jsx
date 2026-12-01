
import "../style/ServicesIntro.css";

const benefits = [
  {
    icon: "❧",
    title: "Clarity",
    subtitle: "In Your Mind",
  },
  {
    icon: "☾",
    title: "Balance",
    subtitle: "In Your Life",
  },
  {
    icon: "★",
    title: "Positive",
    subtitle: "Energy",
  },
  {
    icon: "♥",
    title: "A Brighter",
    subtitle: "Tomorrow",
  },
];

const ServicesIntro = () => {
  return (
    <section className="services-intro" id="services">
      <div className="services-intro-container">

        {/* LEFT CONTENT */}
        <div className="services-intro-content">

          <p className="services-eyebrow">OUR SERVICES</p>

          <h2>
            Guidance for Every
            <br />
            Chapter of Life
          </h2>

          <p className="services-description">
            Explore our personalized services designed to help you
            reflect, discover possibilities, and move forward with clarity.
          </p>

          {/* BENEFITS */}
          <div className="services-benefits">
            {benefits.map((benefit, index) => (
              <div className="services-benefit" key={index}>
                <div className="services-benefit-icon">
                  {benefit.icon}
                </div>

                <h3>{benefit.title}</h3>
                <p>{benefit.subtitle}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="services-intro-cta">
            <a href="#booking" className="services-consultation-btn">
              Book Your Consultation <span>→</span>
            </a>
          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="services-intro-image">
          <img
            src="/images/services-banner.png"
            alt="The Power of Tarot - Tarot reading and spiritual guidance services"
          />
        </div>

      </div>
    </section>
  );
};

export default ServicesIntro;
