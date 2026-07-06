import React from 'react';

export default function Footer() {
  return (
    <>
      <section className="about-section" id="about">
        <div className="container">
          <div className="section-header">
            <h2>About <span className="gradient-text">FuelCalc</span></h2>
            <p>Your trusted companion for vehicle fuel analysis</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>FuelCalc is India's most comprehensive fuel efficiency analyzer. We provide real-world mileage data for popular motorcycles, cars, SUVs, scooters, and electric vehicles.</p>
              <p>Our animated speedometer gauges give you an instant visual understanding of how fuel-efficient a vehicle is — <span className="text-green">Green</span> means great mileage, <span className="text-yellow">Yellow</span> means average, and <span className="text-red">Red</span> means it could be better.</p>
              <div className="about-features">
                <div className="about-feature">
                  <span className="feature-icon">📊</span>
                  <span>Real-time fuel analysis</span>
                </div>
                <div className="about-feature">
                  <span className="feature-icon">🏍️</span>
                  <span>15+ vehicles database</span>
                </div>
                <div className="about-feature">
                  <span className="feature-icon">⚡</span>
                  <span>Instant mileage rating</span>
                </div>
                <div className="about-feature">
                  <span className="feature-icon">💰</span>
                  <span>Cost calculator</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <a href="#" className="nav-logo">
                <div className="logo-icon">
                  <svg viewBox="0 0 40 40" fill="none">
                    <circle cx="20" cy="20" r="18" stroke="url(#logoGrad2)" strokeWidth="2.5" fill="none" />
                    <path d="M20 8 L20 20 L28 24" stroke="url(#logoGrad2)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    <defs>
                      <linearGradient id="logoGrad2" x1="0" y1="0" x2="40" y2="40">
                        <stop offset="0%" stopColor="#22c55e" />
                        <stop offset="100%" stopColor="#06b6d4" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <span>FuelCalc</span>
              </a>
              <p>India's #1 Vehicle Fuel Efficiency Analyzer</p>
            </div>
            <div className="footer-links">
              <h4>Quick Links</h4>
              <a href="#home">Home</a>
              <a href="#vehicles">Vehicles</a>
              <a href="#calculator">Calculator</a>
              <a href="#mileage-guide">Mileage Guide</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} FuelCalc. All vehicle data sourced from manufacturer specifications.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
