
import "../style/ReaderIntro.css";

const readerBenefits = [
  {
    icon: "☾",
    title: "Tarot Card Reading",
  },
  {
    icon: "★",
    title: "Numerology Guidance",
  },
  {
    icon: "♥",
    title: "Personalized Consultation",
  },
];

const ReaderIntro = () => {
  return (
    <section className="reader-intro" id="about">
      <div className="reader-container">

        {/* LEFT: READER IMAGE */}
        <div className="reader-image-wrapper">
          <img
            src="/images/tarot-reader.png"
            alt="Preeti Mutreja conducting a tarot card reading"
            className="reader-image"
          />
        </div>

        {/* RIGHT: READER DETAILS */}
        <div className="reader-content">

          <p className="reader-eyebrow">
            MEET YOUR TAROT READER
          </p>

          <h2>
            Guidance with
            <br />
            Experience, Intuition & Care
          </h2>

          <p className="reader-highlight">
            Meet Preeti Mutreja, a tarot card reader, healer,
            certified numerologist, and Angel's Crystal Grand Master.
          </p>

          <p className="reader-description">
            Through personalized tarot readings and spiritual
            consultations, the focus is on helping you reflect on
            your questions, explore possibilities, and gain greater
            clarity about your journey.
          </p>

          {/* BENEFIT CARDS */}
          <div className="reader-benefits">
            {readerBenefits.map((item, index) => (
              <div className="reader-benefit-card" key={index}>
                <span className="reader-benefit-icon">
                  {item.icon}
                </span>

                <p>{item.title}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="reader-cta">
            <a href="#booking" className="reader-book-btn">
              Book Your Consultation <span>→</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ReaderIntro;
