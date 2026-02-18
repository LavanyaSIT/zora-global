import "./BookAppointment.css";

function BookAppointment() {

  const openCalendly = () => {
    window.open(
      "https://calendly.com/zoraglobalai/30min",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="booking-container">

      <div className="booking-content">
        <h1>
          Schedule a <span>Consultation</span>
        </h1>

        <p>
          Let’s discuss how ZoraGlobalAI can transform your business
          with intelligent, scalable solutions.
        </p>

        <button
          className="primary-btn"
          style={{ marginTop: "30px" }}
          onClick={openCalendly}
        >
          Book Appointment
        </button>
      </div>

    </div>
  );
}

export default BookAppointment;
