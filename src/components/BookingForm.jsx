
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import "../style/BookingForm.css";

const API_URL =
  "https://o6tgevy3c1.execute-api.us-east-1.amazonaws.com/booking";

const WHATSAPP_NUMBER = "919625803112";

const services = [
  "Tarot Card Reading",
  "Numerology Consultation",
  "Spiritual Remedies",
  "Crystal Healing",
  "Candle Spell Casting",
  "Vedic Vastu Consultation",
];

const initialForm = {
  name: "",
  whatsapp: "",
  service: "Tarot Card Reading",
  message: "",
};

const BookingForm = () => {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          whatsapp: formData.whatsapp.trim(),
          service: formData.service,
          message: formData.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to submit your enquiry. Please try again.");
      }

      setSubmitted(true);
    } catch (err) {
      setError(
        err.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const whatsappMessage = `Hello Preeti! I've submitted an enquiry through The Power of Tarot website.

Name: ${formData.name}
Service: ${formData.service}
WhatsApp: ${formData.whatsapp}
Message: ${formData.message || "Not provided"}

I'd like to discuss my consultation. Please let me know the next steps.`;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <section className="booking-section" id="booking">
      <div className="booking-container">

        <div className="booking-heading">
          <p>BOOK YOUR SESSION</p>
          <h2>Book Your Consultation</h2>
          <span>
            Fill in your details below and take the first step
            towards personalized guidance.
          </span>
        </div>

        <div className="booking-layout">

          {/* FORM */}
          <div className="booking-form-card">

            {submitted ? (
              <div className="booking-success">
                <div className="booking-success-icon">
                  ✓
                </div>

                <h3>Enquiry Submitted Successfully!</h3>

                <p>
                  Thank you, {formData.name}. Your enquiry has been
                  received. You can now continue the conversation
                  with Preeti on WhatsApp.
                </p>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="booking-whatsapp-btn"
                >
                  <FaWhatsapp />
                  Continue on WhatsApp
                </a>

                <button
                  className="booking-reset-btn"
                  onClick={() => {
                    setFormData(initialForm);
                    setSubmitted(false);
                  }}
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>

                <div className="booking-field">
                  <label htmlFor="booking-name">
                    Your Name *
                  </label>

                  <input
                    id="booking-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    maxLength={100}
                  />
                </div>

                <div className="booking-field">
                  <label htmlFor="booking-whatsapp">
                    WhatsApp Number *
                  </label>

                  <input
                    id="booking-whatsapp"
                    type="tel"
                    name="whatsapp"
                    placeholder="Enter your WhatsApp number"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    required
                    maxLength={20}
                    pattern="[+0-9 ()-]{7,20}"
                    title="Please enter a valid phone number."
                  />
                </div>

                <div className="booking-field">
                  <label htmlFor="booking-service">
                    Select Service *
                  </label>

                  <select
                    id="booking-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="booking-field">
                  <label htmlFor="booking-message">
                    Your Question / Message (Optional)
                  </label>

                  <textarea
                    id="booking-message"
                    name="message"
                    placeholder="Share what you would like guidance on..."
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    maxLength={1000}
                  />
                </div>

                {error && (
                  <p className="booking-error" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="booking-submit-btn"
                  disabled={loading}
                >
                  {loading
                    ? "Submitting Enquiry..."
                    : "Submit Enquiry →"}
                </button>

              </form>
            )}
          </div>

          {/* RIGHT INFORMATION PANEL */}
          <div className="booking-info-panel">
            <div className="booking-info-content">
              <div className="booking-info-icon">
                <FaWhatsapp />
              </div>

              <h3>Your Journey Towards Clarity Begins Here</h3>

              <p>
                Share your questions and requirements. Preeti will
                connect with you to understand your needs and guide
                you through the consultation process.
              </p>

              <div className="booking-info-benefits">
                <span>✦ Personal Guidance</span>
                <span>✦ Spiritual Clarity</span>
                <span>✦ Personalized Consultation</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BookingForm;
