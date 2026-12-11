import { useEffect, useState } from "react";
import axios from "axios";

function Alerts() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/alerts")
      .then((response) => {
        setAlerts(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setError("Unable to load disaster alerts.");
        setLoading(false);
      });
  }, []);

  return (
    <div className="page-container">
      <p className="section-tag">EMERGENCY INFORMATION</p>

      <h1>Disaster Alerts</h1>

      <p>
        Stay informed about important disaster and emergency information.
      </p>

      {loading && <p>Loading alerts...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && alerts.length === 0 && (
        <div className="alert-card">
          <span>✅</span>
          <h2>No Active Alerts</h2>
          <p>
            There are currently no active disaster alerts.
          </p>
        </div>
      )}

      <div className="alerts-list">
        {alerts.map((alert, index) => (
          <div className="alert-card" key={index}>
            <span>🚨</span>

            <h2>{alert.title}</h2>

            <p>{alert.message}</p>

            {alert.location && (
              <p>
                <strong>Location:</strong> {alert.location}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Alerts;