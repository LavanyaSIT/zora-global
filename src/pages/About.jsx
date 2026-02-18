import "./About.css";
import { FaBullseye, FaEye, FaUsers, FaChartLine } from "react-icons/fa";

function About() {
  return (
    <div className="about-container">

      {/* Animated Background Shapes */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      {/* HERO SECTION */}
      <section className="about-hero">
        <h1>
          Redefining <span>Digital Intelligence</span>
        </h1>
        <p>
          We architect next-generation AI ecosystems that transform
          enterprises into intelligent, data-driven powerhouses.
        </p>
      </section>

      {/* SPLIT SECTION */}
      <section className="split-section">
        <div className="split-text">
          <h2>Who We Are</h2>
          <p>
            Zora Global is a technology innovation company focused on AI,
            Cloud Engineering, Automation, and Enterprise Digital Transformation.
            We blend strategy, design, and engineering to deliver high-impact solutions.
          </p>
        </div>

        <div className="split-card">
          <h3>Enterprise Focused</h3>
          <p>
            Built for scale. Designed for performance.
            Engineered for the future.
          </p>
        </div>
      </section>

      {/* MISSION & VISION GLASS CARDS */}
      <section className="glass-grid">
        <div className="glass-card">
          <FaBullseye className="glass-icon" />
          <h3>Our Mission</h3>
          <p>
            Accelerate intelligent transformation through secure,
            scalable AI-first solutions.
          </p>
        </div>

        <div className="glass-card">
          <FaEye className="glass-icon" />
          <h3>Our Vision</h3>
          <p>
            To lead the global evolution of enterprise intelligence.
          </p>
        </div>

        <div className="glass-card">
          <FaUsers className="glass-icon" />
          <h3>Expert Team</h3>
          <p>
            Engineers, strategists & innovators driving digital excellence.
          </p>
        </div>

        <div className="glass-card">
          <FaChartLine className="glass-icon" />
          <h3>Scalable Growth</h3>
          <p>
            Sustainable, measurable business expansion strategies.
          </p>
        </div>
      </section>

      {/* PREMIUM STATS SECTION */}
      <section className="stats-section">
        <div className="stat">
          <h2>250+</h2>
          <p>Projects Delivered</p>
        </div>
        <div className="stat">
          <h2>80+</h2>
          <p>Enterprise Clients</p>
        </div>
        <div className="stat">
          <h2>12+</h2>
          <p>Years Experience</p>
        </div>
      </section>

    </div>
  );
}

export default About;
