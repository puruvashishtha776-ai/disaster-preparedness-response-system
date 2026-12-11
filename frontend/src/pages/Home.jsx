import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">

          <div className="hero-tag">
            <span className="status-dot"></span>
            DISASTER PREPAREDNESS & RESPONSE
          </div>

          <h1>
            Be Ready.
            <br />
            Stay Safe.
            <br />
            <span>Save Lives.</span>
          </h1>

          <p className="hero-text">
            Learn how to prepare for emergencies, respond effectively
            during disasters, and make informed decisions when every
            second matters.
          </p>

          <div className="hero-buttons">
            <Link to="/signup" className="primary-button">
              Start Preparing →
            </Link>

            <Link to="/quiz" className="secondary-button">
              Test Your Knowledge
            </Link>
          </div>

          <div className="hero-trust">
            <span>✓ Practical safety guidance</span>
            <span>✓ Emergency resources</span>
            <span>✓ Knowledge-based learning</span>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="hero-visual">
          <div className="hero-glow"></div>

          <div className="emergency-card">
            <div className="shield-circle">
              🛡️
            </div>

            <div className="emergency-card-content">
              <span className="card-label">SAFETY FIRST</span>
              <h2>Prepare Before<br />It Happens.</h2>
              <p>
                Knowledge is your first line of defense.
              </p>
            </div>

            <div className="emergency-status">
              <span className="status-indicator"></span>
              Stay Prepared
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="features-section">

        <div className="section-heading">
          <span className="section-tag">HOW IT HELPS</span>

          <h2>
            Prepare today.
            <br />
            Respond better tomorrow.
          </h2>

          <p>
            Everything you need to build better disaster awareness
            and emergency preparedness.
          </p>
        </div>

        <div className="feature-grid">

          <div className="feature">
            <div className="feature-icon learn-icon">📚</div>

            <div className="feature-number">01</div>

            <h3>Learn</h3>

            <p>
              Understand what to do before, during, and after
              different types of disasters.
            </p>

            <Link to="/disaster-guide">
              Explore guides →
            </Link>
          </div>

          <div className="feature">
            <div className="feature-icon prepare-icon">🛡️</div>

            <div className="feature-number">02</div>

            <h3>Prepare</h3>

            <p>
              Build your knowledge and develop practical
              emergency preparedness habits.
            </p>

            <Link to="/dashboard">
              Get prepared →
            </Link>
          </div>

          <div className="feature">
            <div className="feature-icon respond-icon">🚨</div>

            <div className="feature-number">03</div>

            <h3>Respond</h3>

            <p>
              Access alerts, emergency contacts, and essential
              information when you need it most.
            </p>

            <Link to="/alerts">
              View alerts →
            </Link>
          </div>

        </div>
      </section>

      {/* Emergency CTA */}
      <section className="home-cta">

        <div>
          <span className="section-tag">BE PREPARED</span>

          <h2>
            Your safety starts
            <br />
            with what you know.
          </h2>

          <p>
            Explore disaster guides, test your knowledge, and
            build the confidence to respond during emergencies.
          </p>
        </div>

        <Link to="/disaster-guide" className="cta-button">
          Explore Disaster Guides →
        </Link>

      </section>

      {/* Footer */}
      <footer className="home-footer">

        <div>
          <div className="footer-brand">
            🛡️ SafeZone
          </div>

          <p>
            Disaster preparedness and response education system.
          </p>
        </div>

        <div className="footer-links">
          <Link to="/disaster-guide">Guides</Link>
          <Link to="/quiz">Quiz</Link>
          <Link to="/alerts">Alerts</Link>
          <Link to="/contacts">Emergency Contacts</Link>
        </div>

      </footer>

    </div>
  );
}

export default Home;
