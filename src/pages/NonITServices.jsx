import "./Pages.css";

function NonITServices() {
  return (
    <section className="page">
      <h1>Non-IT Services</h1>
      <p>
        Operational excellence and strategic consulting for sustainable growth.
      </p>

      <div className="section">
        <div className="card-grid">

          <div className="card">
            <h3>HR Solutions</h3>
            <p>Recruitment, talent management & workforce optimization.</p>
          </div>

          <div className="card">
            <h3>Business Consulting</h3>
            <p>Strategic advisory, performance improvement & transformation.</p>
          </div>

          <div className="card">
            <h3>Operations Management</h3>
            <p>Process optimization and workflow automation strategies.</p>
          </div>

          <div className="card">
            <h3>Financial Advisory</h3>
            <p>Cost management, planning & corporate structuring support.</p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default NonITServices;
