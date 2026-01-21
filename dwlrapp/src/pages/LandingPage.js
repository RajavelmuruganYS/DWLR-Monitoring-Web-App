import React from "react";
import { Link } from "react-router-dom";
import "../styles/LandingPage.css";
// ❌ Removed ChatWidget import

export default function LandingPage() {
  return (
    <div className="landing-container">
      {/* Navbar */}
      <header className="landing-navbar">
        <div className="logo">
          <span className="logo-icon">💧</span> DWLR Monitor
        </div>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="#help">Help</a>
          <Link to="/login" className="login-btn">Sign In</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>

        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-badge">
              <span>🚀 Monitor Groundwater in Real Time</span>
            </div>
            <h1>
              Stay Ahead with <span className="gradient-text">Smart DWLR Insights</span>
            </h1>
            <p>
              Track water levels across 5,260 DWLR stations, visualize trends, and make data-driven decisions to manage groundwater sustainably.
            </p>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">5K+</span>
                <span className="stat-label">Stations Monitored</span>
              </div>
              <div className="stat">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Real-time Updates</span>
              </div>
              <div className="stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">Data Accuracy</span>
              </div>
            </div>
            <div className="hero-buttons">
              <Link to="/login" className="btn primary">
                Start Monitoring <span className="btn-arrow">→</span>
              </Link>
              <Link to="/dashboard" className="btn secondary">
                <span className="play-icon">▶</span> Watch Demo
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="dashboard-mockup">
              <div className="mockup-header">
                <div className="mockup-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div className="mockup-title">DWLR Dashboard</div>
              </div>
              <div className="mockup-content">
                <div className="chart-container">
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/2920/2920277.png"
                    alt="DWLR Analytics Dashboard"
                    className="main-chart"
                  />
                </div>
                <div className="data-cards">
                  <div className="data-card">
                    <div className="card-icon">💧</div>
                    <div className="card-info">
                      <span className="card-number">5,260</span>
                      <span className="card-label">Stations</span>
                    </div>
                  </div>
                  <div className="data-card">
                    <div className="card-icon">📊</div>
                    <div className="card-info">
                      <span className="card-number">98%</span>
                      <span className="card-label">Data Coverage</span>
                    </div>
                  </div>
                  <div className="data-card">
                    <div className="card-icon">🌱</div>
                    <div className="card-info">
                      <span className="card-number">+15%</span>
                      <span className="card-label">Recharge Growth</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="floating-elements">
              <div className="floating-card card-1">
                <div className="notification-dot"></div>
                <span>New Station Active</span>
              </div>
              <div className="floating-card card-2">
                <div className="progress-ring">
                  <div className="progress-fill"></div>
                </div>
                <span>Goal: 90% Coverage</span>
              </div>
              <div className="floating-card card-3">
                <span>📧 3 Alerts</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="features-header">
          <h2>Powerful Tools for Groundwater Monitoring</h2>
          <p>Analyze water levels, recharge trends, and resource availability in real-time</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">💧</div>
            <h3>Station Monitoring</h3>
            <p>Keep track of all DWLR stations and their water level readings seamlessly.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Analytics Dashboard</h3>
            <p>Visualize trends with charts, statistics, and alerts in real-time.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Real-time Updates</h3>
            <p>Receive live water level changes and recharge information instantly.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔗</div>
            <h3>Integrations</h3>
            <p>Connect with GIS, reporting tools, and dashboards for enhanced insights.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="about-content">
          <div className="about-text">
            <h2>Why DWLR Monitor?</h2>
            <p>
              Designed for researchers, planners, and policymakers, DWLR Monitor helps 
              track groundwater efficiently, evaluate resources, and support sustainable 
              water management initiatives.
            </p>
            <div className="about-points">
              <div className="point">✅ Real-time groundwater monitoring</div>
              <div className="point">✅ Easy-to-understand dashboards</div>
              <div className="point">✅ Decision support for planning</div>
            </div>
          </div>
          <div className="about-image">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135706.png"
              alt="Groundwater Growth"
            />
          </div>
        </div>
      </section>

      {/* Help Section */}
      <section id="help" className="help">
        <h2>Need Assistance?</h2>
        <p>
          Our team is ready to help you monitor stations, understand trends, and get started quickly.
        </p>
        <div className="help-options">
          <div className="help-card">
            <div className="help-icon">📚</div>
            <h3>Documentation</h3>
            <p>Step-by-step guides and tutorials</p>
          </div>
          <div className="help-card">
            <div className="help-icon">💬</div>
            <h3>Support Chat</h3>
            <p>Instant help from our team</p>
          </div>
          <div className="help-card">
            <div className="help-icon">🎥</div>
            <h3>Video Tutorials</h3>
            <p>Learn the platform with visual guides</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-left">
            <div className="footer-logo">
              <span className="logo-icon">💧</span> DWLR Monitor
            </div>
            <p>Empowering groundwater monitoring and management in real time.</p>
          </div>
          <div className="footer-right">
            <div className="footer-links">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
              <a href="#contact">Contact Us</a>
            </div>
            <p>© 2025 DWLR Monitor. All Rights Reserved.</p>
          </div>
        </div>
      </footer>

      {/* ❌ Removed <ChatWidget /> here */}
    </div>
  );
}
