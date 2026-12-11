import { Link } from "react-router-dom";
import { useState } from "react";

function Dashboard() {
  const [quizResult] = useState(() => {
  const saved = localStorage.getItem("quizResult");
  return saved ? JSON.parse(saved) : null;
});

const preparednessScore = quizResult
  ? quizResult.percentage
  : 0;
  const [currentUser] = useState(() => {
  const savedUser = localStorage.getItem("currentUser");

  return savedUser ? JSON.parse(savedUser) : null;
});
  return (
    <div className="dashboard-page">

      {/* Header */}
      <section className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">
            DISASTER PREPAREDNESS
          </p>

          <h1>
  Welcome back
  {currentUser?.name
    ? `, ${currentUser.name}`
    : ""}
  <span> 👋</span>
</h1>

          <p className="dashboard-subtitle">
            Stay prepared, stay informed, and know what to do
            when it matters most.
          </p>
        </div>

        <div className="dashboard-status">
          <span className="dashboard-status-dot"></span>
          Preparedness Center
        </div>
      </section>

      {/* Preparedness Score */}
      <section className="preparedness-card">

        <div className="preparedness-info">
          <div className="preparedness-icon">
            🛡️
          </div>

          <div>
            <p className="preparedness-label">
              YOUR PREPAREDNESS
            </p>

           <h2>
  {preparednessScore >= 80
    ? "Excellent progress!"
    : preparednessScore >= 50
    ? "Good progress!"
    : "Let's get prepared!"}
</h2>

<p>
  {quizResult
    ? `Latest quiz score: ${quizResult.score}/${quizResult.total}. Keep improving your preparedness.`
    : "Take the preparedness quiz to start building your preparedness score."}
</p>
          </div>
        </div>

        <div className="score-container">
          <div className="score-number">
  {preparednessScore}<span>%</span>
</div>

          <div className="score-bar">
            <div
              className="score-progress"
              style={{ width: `${preparednessScore}%` }}
            ></div>
          </div>

          <span className="score-caption">
            Preparedness score
          </span>
        </div>

      </section>

      {/* Quick Actions */}
      <section className="dashboard-section">

        <div className="dashboard-section-heading">
          <div>
            <p className="dashboard-eyebrow">
              QUICK ACTIONS
            </p>

            <h2>What would you like to do?</h2>
          </div>
        </div>

        <div className="dashboard-grid">

          {/* Disaster Guide */}
          <Link
            to="/disaster-guide"
            className="dashboard-card guide-card"
          >
            <div className="dashboard-card-top">
              <div className="dashboard-card-icon guide-icon">
                📚
              </div>

              <span className="card-arrow">→</span>
            </div>

            <h3>Disaster Guide</h3>

            <p>
              Learn what to do before, during, and after
              different types of disasters.
            </p>

            <span className="dashboard-card-link">
              Explore guides →
            </span>
          </Link>

          {/* Quiz */}
          <Link
            to="/quiz"
            className="dashboard-card quiz-card"
          >
            <div className="dashboard-card-top">
              <div className="dashboard-card-icon quiz-icon">
                🧠
              </div>

              <span className="card-arrow">→</span>
            </div>

            <h3>Preparedness Quiz</h3>

            <p>
              Test your disaster safety knowledge and discover
              how prepared you really are.
            </p>

            <span className="dashboard-card-link">
              Take the quiz →
            </span>
          </Link>

          {/* Alerts */}
          <Link
            to="/alerts"
            className="dashboard-card alerts-card"
          >
            <div className="dashboard-card-top">
              <div className="dashboard-card-icon alerts-icon">
                🚨
              </div>

              <span className="card-arrow">→</span>
            </div>

            <h3>Disaster Alerts</h3>

            <p>
              Stay informed about important disaster and
              emergency information.
            </p>

            <span className="dashboard-card-link">
              View alerts →
            </span>
          </Link>

          {/* Contacts */}
          <Link
            to="/contacts"
            className="dashboard-card contacts-card"
          >
            <div className="dashboard-card-top">
              <div className="dashboard-card-icon contacts-icon">
                📞
              </div>

              <span className="card-arrow">→</span>
            </div>

            <h3>Emergency Contacts</h3>

            <p>
              Quickly access important emergency phone numbers
              when you need help.
            </p>

            <span className="dashboard-card-link">
              View contacts →
            </span>
          </Link>

        </div>
      </section>

      {/* Activity */}
      <section className="activity-section">

        <div className="activity-header">
          <div>
            <p className="dashboard-eyebrow">
              YOUR ACTIVITY
            </p>

            <h2>Keep building your preparedness</h2>
          </div>
        </div>

        <div className="activity-grid">

          <div className="activity-item">
            <div className="activity-check">✓</div>

            <div>
              <h3>Explore a Disaster Guide</h3>
              <p>
                Learn practical safety steps for different
                emergency situations.
              </p>
            </div>

            <Link to="/disaster-guide">
              Start →
            </Link>
          </div>

          <div className="activity-item">
            <div className="activity-check">✓</div>

            <div>
              <h3>Complete the Preparedness Quiz</h3>
              <p>
                Test your knowledge and improve your preparedness
                score.
              </p>
            </div>

            <Link to="/quiz">
              Start →
            </Link>
          </div>

        </div>

      </section>

      {/* Emergency CTA */}
      <section className="dashboard-emergency">

        <div>
          <span>NEED HELP QUICKLY?</span>

          <h2>
            Emergency information,
            <br />
            when you need it.
          </h2>

          <p>
            Access important emergency contacts and current
            disaster information from one place.
          </p>
        </div>

        <div className="dashboard-emergency-buttons">
          <Link to="/contacts">
            Emergency Contacts →
          </Link>

          <Link to="/alerts">
            Check Alerts
          </Link>
        </div>

      </section>

    </div>
  );
}

export default Dashboard;