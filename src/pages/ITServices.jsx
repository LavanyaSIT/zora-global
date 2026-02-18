import "./ITServices.css";
import { FaBrain, FaCloud, FaCode, FaShieldAlt } from "react-icons/fa";

function ITServices() {
  return (
    <div className="it-container">

      {/* Background Glow Effects */}
      <div className="it-glow glow-left"></div>
      <div className="it-glow glow-right"></div>

      {/* HERO */}
      <section className="it-hero">
        <h1>
          Advanced <span>IT Solutions</span>
        </h1>
        <p>
          Engineering intelligent digital ecosystems that power
          enterprise transformation and global scalability.
        </p>
      </section>

      {/* SERVICES GRID */}
      <section className="it-grid">

        <div className="it-card">
          <FaBrain className="it-icon" />
          <h3>AI & Machine Learning</h3>
          <p>
            Custom AI platforms, predictive analytics engines,
            intelligent automation & data science systems.
          </p>
        </div>

        <div className="it-card">
          <FaCloud className="it-icon" />
          <h3>Cloud Engineering</h3>
          <p>
            AWS & Azure architecture, Kubernetes orchestration,
            CI/CD DevOps pipelines & scalable microservices.
          </p>
        </div>

        <div className="it-card">
          <FaCode className="it-icon" />
          <h3>Software Development</h3>
          <p>
            Enterprise-grade web & mobile applications built with
            modern frameworks and secure infrastructure.
          </p>
        </div>

        <div className="it-card">
          <FaShieldAlt className="it-icon" />
          <h3>Cybersecurity</h3>
          <p>
            Threat intelligence, compliance frameworks,
            penetration testing & risk mitigation strategies.
          </p>
        </div>

      </section>

    </div>
  );
}

export default ITServices;
