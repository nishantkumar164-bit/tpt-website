
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";

import "../style/Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">

        {/* TOP FOOTER */}
        <div className="footer-top">

          {/* BRAND */}
          <div className="footer-brand">
            <div className="footer-logo-icon">
              <span className="footer-logo-icon">☾</span>
            </div>

            <div className="footer-brand-content">
              <h2>THE POWER OF TAROT</h2>
              <p>
                Online tarot readings, numerology, Vastu guidance,
                and spiritual services.
              </p>
            </div>
          </div>

          {/* NAVIGATION */}
          <nav className="footer-navigation">
            <a href="/">Home</a>
            <a href="/#services">Services</a>
            <a href="/#faq">FAQ</a>
            <a href="/#booking">Book Now</a>
          </nav>

          {/* SOCIAL LINKS */}
          <div className="footer-socials">
            <a
              href="https://www.facebook.com/tarot.reader.preeti.m/"
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://www.instagram.com/thepoweroftaro?stkn=MTlydW1tNjFwZXBzOA=="
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.youtube.com/@ThePowerofTarot"
              aria-label="YouTube"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaYoutube />
            </a>

            <a
              href="https://wa.me/919625803112"
              aria-label="WhatsApp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp />
            </a>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="footer-divider"></div>

        {/* BOTTOM FOOTER */}
        <div className="footer-bottom">

          <p className="footer-copyright">
            © {currentYear} The Power of Tarot. All rights reserved.
          </p>

          <div className="footer-legal-links">
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms-and-conditions">Terms & Conditions</a>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
