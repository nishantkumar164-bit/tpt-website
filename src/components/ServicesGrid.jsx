
import services from "../data/services";
import "../style/ServicesGrid.css";

const ServicesGrid = () => {
  return (
    <section className="services-grid-section">
      <div className="services-grid-container">

        <div className="services-grid">

          {services.map((service) => (
            <article className="service-card" key={service.id}>

              <div className="service-card-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <a href="#booking" className="service-card-link">
                Explore Service <span>→</span>
              </a>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
};

export default ServicesGrid;
