
import "../style/Legal.css";
import SEO from "../components/SEO";

const PrivacyPolicy = () => {
  return (
    <>
    <SEO
  title="Privacy Policy"
  description="Read The Power of Tarot's Privacy Policy to understand how personal information is collected, used, and protected."
  path="/privacy-policy"
/>
    <main className="legal-page">
      <div className="legal-container">
        <header className="legal-header">
          <p className="legal-eyebrow">THE POWER OF TAROT</p>
          <h1>Privacy Policy</h1>
          <p className="legal-updated">Last updated: 1 December 2026</p>
          <p className="legal-intro">
            Your privacy matters to us. This policy explains how The Power
            of Tarot collects, uses, and protects the personal information
            you share when you visit our website or enquire about our services.
          </p>
        </header>

        <div className="legal-content">
          <section className="legal-section">
            <h2>1. Information We Collect</h2>
            <p>
              When you contact us or submit an enquiry through our website,
              we may collect the following information:
            </p>
            <ul>
              <li>Your name.</li>
              <li>Your WhatsApp or contact number.</li>
              <li>The service you are interested in.</li>
              <li>Any question, message, or details you voluntarily provide.</li>
              <li>Information you choose to share during communication or consultation.</li>
            </ul>
            <p>
              We may also receive basic information about how visitors use
              our website, such as pages visited and general browsing
              information.
            </p>
          </section>

          <section className="legal-section">
            <h2>2. How We Use Your Information</h2>
            <p>We use the information you provide to:</p>
            <ul>
              <li>Respond to your enquiries and requests.</li>
              <li>Understand your preferred service and consultation needs.</li>
              <li>Contact you to discuss or arrange a consultation.</li>
              <li>Provide and improve our services and customer experience.</li>
              <li>Respond to feedback or resolve any concerns.</li>
              <li>Maintain appropriate business and enquiry records.</li>
            </ul>
            <p>
              We use your information only for purposes connected with
              operating our services and communicating with you.
            </p>
          </section>

          <section className="legal-section">
            <h2>3. WhatsApp and Other Communications</h2>
            <p>
              We may contact you through WhatsApp or other communication
              channels using the contact details you provide. This may
              include responding to your enquiry, discussing service
              requirements, and arranging your consultation.
            </p>
            <p>
              If you communicate with us through a third-party platform,
              your use of that platform is also subject to its own privacy
              policy and terms.
            </p>
          </section>

          <section className="legal-section">
            <h2>4. Sharing of Information</h2>
            <p>
              We do not sell or rent your personal information to third
              parties.
            </p>
            <p>
              We may share limited information with trusted service
              providers when necessary to operate our business, manage
              enquiries, communicate with you, or provide our services.
              We may also disclose information when required by applicable
              law or to protect our legitimate rights.
            </p>
          </section>

          <section className="legal-section">
            <h2>5. Data Security</h2>
            <p>
              We take reasonable steps to protect the personal information
              shared with us against unauthorized access, misuse, loss,
              alteration, or disclosure.
            </p>
            <p>
              However, no method of electronic storage or transmission
              can be guaranteed to be completely secure.
            </p>
          </section>

          <section className="legal-section">
            <h2>6. Data Retention</h2>
            <p>
              We retain personal information only for as long as reasonably
              necessary to respond to enquiries, provide services, maintain
              business records, resolve disputes, or meet applicable legal
              requirements.
            </p>
              <p>
              You may contact us to request the deletion of information
              that we no longer need to retain, subject to applicable
              legal obligations.
            </p>
          </section>

          <section className="legal-section">
            <h2>7. Cookies and Website Usage</h2>
            <p>
              Our website or the services supporting it may use cookies
              or similar technologies to support website functionality
              and understand general visitor activity.
            </p>
            <p>
              You can manage or disable cookies through your browser
              settings. Some website features may not function as
              intended if certain cookies are disabled.
            </p>
          </section>

          <section className="legal-section">
            <h2>8. Your Privacy Choices</h2>
            <p>
              You may contact us to ask about the personal information
              you have shared, request corrections to inaccurate details,
              or request deletion where applicable.
            </p>
            <p>
              You may also choose not to provide optional information.
              However, some details, such as your name and contact number,
              may be necessary for us to respond to a consultation enquiry.
            </p>
          </section>

          <section className="legal-section">
            <h2>9. Third-Party Websites</h2>
            <p>
              Our website may contain links to third-party websites or
              platforms. We are not responsible for the privacy practices,
              content, or security of those external services. We encourage
              you to review their privacy policies before sharing
              personal information.
            </p>
          </section>

          <section className="legal-section">
            <h2>10. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time to
              reflect changes in our services or practices. Any updated
              version will be published on this page with a revised
              last-updated date.
            </p>
          </section>

          <section className="legal-section legal-contact">
            <h2>11. Contact Us</h2>
            <p>
              If you have questions, concerns, or requests regarding
              this Privacy Policy or the information you have shared,
              please contact us.
            </p>
            <a
              href="https://wa.me/919625803112"
              target="_blank"
              rel="noopener noreferrer"
              className="legal-contact-link"
            >
              Contact The Power of Tarot on WhatsApp →
            </a>
          </section>
        </div>
      </div>
    </main>
    </>
  );
};

export default PrivacyPolicy;
