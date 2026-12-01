
import "../style/HowItWorks.css";
import { FaWhatsapp } from "react-icons/fa";

const steps = [
  {
    number: "01",
    icon: "form",
    title: "Fill the Form",
    description:
      "Share your details, choose your preferred service, and tell us what you would like guidance on.",
  },
  {
    number: "02",
    icon: "review",
    title: "We Review Your Request",
    description:
      "We'll review your selected service and preferences and guide you through the next steps.",
  },
  {
    number: "03",
    icon: "whatsapp",
    title: "Connect on WhatsApp",
    description:
      "We'll connect with you on WhatsApp to discuss your requirements and arrange your online consultation.",
  },
];

const StepIcon = ({ type }) => {
  if (type === "form") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="4" width="14" height="17" rx="1.5" />
        <path d="M9 4V2.8h6V4" />
        <path d="m8 10 1.5 1.5L12 9" />
        <path d="M14 10h2" />
        <path d="M8 15h8" />
        <path d="M8 18h8" />
      </svg>
    );
  }

  if (type === "review") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <path d="M7 2.5v3" />
        <path d="M17 2.5v3" />
        <path d="M3 9h18" />
        <path d="m8 14 2.2 2.2L16 11" />
      </svg>
    );
  }

  return <FaWhatsapp />;
};

const HowItWorks = () => {
  return (
    <section className="how-it-works" id="how-it-works">
      <div className="how-container">

        {/* SECTION HEADING */}
        <div className="how-heading">
          <p>HOW IT WORKS</p>
          <h2>Begin Your Journey in 3 Simple Steps</h2>
          <span>
            A simple and personal way to receive the guidance you are looking for.
          </span>
        </div>

        {/* STEPS */}
        <div className="steps-grid">
          {steps.map((step, index) => (
            <article className="step-card" key={step.number}>

              <span className="step-number">{step.number}</span>

              <div className="step-icon">
                <div className="step-icon-inner">
                  <StepIcon type={step.icon} />
                </div>
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

              {index < steps.length - 1 && (
                <div className="step-arrow">→</div>
              )}

            </article>
          ))}
        </div>

        {/* BOTTOM BENEFITS */}
        <div className="how-benefits">
          <span>✦ Personal Guidance</span>
          <span>✦ Spiritual Clarity</span>
          <span>✦ Positive Direction</span>
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
