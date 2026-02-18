import { Link } from "react-router-dom";
import "./Pages.css";

function Services() {
  return (
    <section className="page">
      <h1>Our Services</h1>
      <p>
        We provide enterprise-grade IT and Non-IT solutions designed
        to accelerate business transformation.
      </p>

      <div className="section">
        <div className="card-grid">

          <Link to="/services/it" style={{ textDecoration: "none" }}>
            <div className="card">
              <h3>IT Services</h3>
              <p>
                AI Engineering, Cloud Architecture, Software Development,
                DevOps & Cybersecurity solutions.
              </p>
            </div>
          </Link>

          <Link to="/services/non-it" style={{ textDecoration: "none" }}>
            <div className="card">
              <h3>Non-IT Services</h3>
              <p>
                HR Solutions, Business Consulting, Operations Management
                and strategic advisory services.
              </p>
            </div>
          </Link>

        </div>
      </div>
    </section>
  );
}

export default Services;
