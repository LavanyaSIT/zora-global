import "./Home.css";
import { motion } from "framer-motion";
import { FaRocket, FaShieldAlt, FaCloud, FaBrain } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <section className="hero-section">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1>
            Transforming Business with <span>Artificial Intelligence</span>
          </h1>

          <p>
            Delivering enterprise-grade IT and Non-IT solutions designed
            for scalability and innovation.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => navigate("/services")}
            >
              Explore Services
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate("/contact")}
            >
              Contact Us
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

export default Home;
