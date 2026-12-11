
import { useEffect, useState } from "react";
import axios from "axios";

function Alerts() {
  const [city, setCity] = useState("Delhi");
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const cities = [
    "Delhi",
    "Mumbai",
    "Bengaluru",
    "Chennai",
    "Kolkata",
    "Hyderabad",
    "Pune",
    "Lucknow"
  ];

  useEffect(() => {
    setLoading(true);
    setError("");
    setAlerts([]);

    axios
      .get("http://127.0.0.1:8000/alerts", {
        params: { city: city }
      })
      .then((response) => {
        setAlerts(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setError("Unable to load weather updates. Please try again later.");
        setLoading(false);
      });
  }, [city]);

  return (
    <div className="page-container">
      <p className="section-tag">EMERGENCY INFORMATION</p>

      <h1>Weather Updates & Risk Monitoring</h1>

      <p>
        Monitor current weather conditions in different Indian cities
        using live weather data.
      </p>

      <div style={{ margin: "20px 0" }}>
        <label htmlFor="city-select">
          <strong>Select City:</strong>
        </label>

        <br />

        <select
          id="city-select"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{
            padding: "10px",
            marginTop: "8px",
            minWidth: "200px",
            borderRadius: "6px",
            fontSize: "16px"
          }}
        >
          {cities.map((cityName) => (
            <option key={cityName} value={cityName}>
              {cityName}
            </option>
          ))}
        </select>
      </div>

      {loading && <p>Loading live weather updates...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && alerts.length === 0 && (
        <div className="alert-card">
          <h2>No Weather Updates Available</h2>
          <p>Please check again later.</p>
        </div>
      )}

      <div className="alerts-list">
        {alerts.map((alert) => (
          <div className="alert-card" key={alert.location}>
            <span>🌦️</span>

            <h2>{alert.title}</h2>

            <p>
              <strong>Location:</strong> {alert.location}
            </p>

            <p>
              <strong>Weather:</strong> {alert.weather_condition}
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
                gap: "12px",
                margin: "20px 0"
              }}
            >
              <div>
                <h3>🌡️ Temperature</h3>
                <p>{alert.temperature} °C</p>
              </div>

              <div>
                <h3>💧 Humidity</h3>
                <p>{alert.humidity}%</p>
              </div>

              <div>
                <h3>💨 Wind Speed</h3>
                <p>{alert.wind_speed} km/h</p>
              </div>

              <div>
                <h3>🌧️ Precipitation</h3>
                <p>{alert.precipitation} mm</p>
              </div>
            </div>

            <p>
              <strong>Weather Indicator:</strong>{" "}
              {alert.severity}
            </p>

            <p>{alert.message}</p>

            <p>
              <strong>Last Updated:</strong>{" "}
              {alert.updated_at.replace("T", " ")}
            </p>

            <p>
              <strong>Data Source:</strong> {alert.source}
            </p>
          </div>
        ))}
      </div>

      <p style={{ fontSize: "13px", marginTop: "20px" }}>
        Note: These are weather-based monitoring indicators,
        not official government disaster warnings.
      </p>
    </div>
  );
}

export default Alerts;
