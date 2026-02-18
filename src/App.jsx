import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import ITServices from "./pages/ITServices";
import NonITServices from "./pages/NonITServices";
import Products from "./pages/Products";
import BookAppointment from "./pages/BookAppointment";

import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        {/* Services Pages */}
        <Route path="/services" element={<Services />} />
        <Route path="/services/it" element={<ITServices />} />
        <Route path="/services/non-it" element={<NonITServices />} />

        {/* Other Pages */}
        <Route path="/product" element={<Products />} />
        <Route path="/book" element={<BookAppointment />} />
      </Routes>

      <Footer />
      <Chatbot />
    </Router>
  );
}

export default App;
