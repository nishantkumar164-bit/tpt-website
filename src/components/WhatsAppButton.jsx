
import { FaWhatsapp } from "react-icons/fa";
import "../style/WhatsAppButton.css";

const WhatsAppButton = () => {
  const phoneNumber = "919625803112";

  const message = encodeURIComponent(
    "Hello! I would like to know more about your services."
  );

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      className="floating-whatsapp"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <FaWhatsapp />
      <span className="whatsapp-tooltip">Chat with us</span>
    </a>
  );
};

export default WhatsAppButton;
