import React from "react";

function DisasterGuide() {
  return (
    <div className="page-container">
      <h1>Disaster Guide</h1>

      <p>
        Learn what to do before, during, and after different types
        of disasters.
      </p>

      <div className="disaster-cards">
        <div className="disaster-card">
          <h2>🌎 Earthquake</h2>
          <p>
            Drop, cover, and hold on. Stay away from windows and
            heavy objects.
          </p>
        </div>

        <div className="disaster-card">
          <h2>🌊 Flood</h2>
          <p>
            Move to higher ground and never walk or drive through
            floodwater.
          </p>
        </div>

        <div className="disaster-card">
          <h2>🔥 Fire</h2>
          <p>
            Evacuate quickly, stay low if there is smoke, and call
            emergency services.
          </p>
        </div>

        <div className="disaster-card">
          <h2>🌪️ Cyclone</h2>
          <p>
            Stay indoors, away from windows, and follow official
            emergency warnings.
          </p>
        </div>
      </div>
    </div>
  );
}

export default DisasterGuide;