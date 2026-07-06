import React, { useState, useEffect } from 'react';
import Gauge from './Gauge';

export default function Hero() {
  const [gaugeValue, setGaugeValue] = useState(0);

  useEffect(() => {
    // Delay hero gauge for visual impact
    const timer = setTimeout(() => {
      setGaugeValue(45);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      <div className="hero-content">
        <div className="hero-badge">🔥 India's #1 Fuel Efficiency Analyzer</div>
        <h1>Know Your Vehicle's <span className="gradient-text">True Mileage</span></h1>
        <p className="hero-subtitle">Compare fuel efficiency across popular vehicles. See real-world mileage ratings with our animated speedometer — <span className="text-green">Green</span> for good, <span className="text-yellow">Yellow</span> for average, <span className="text-red">Red</span> for bad.</p>
        <div className="hero-actions">
          <a href="#vehicles" className="btn btn-primary">
            <span>Explore Vehicles</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </a>
          <a href="#calculator" className="btn btn-secondary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
              <line x1="4" x2="4" y1="22" y2="15" />
            </svg>
            <span>Fuel Calculator</span>
          </a>
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <span className="stat-number">15+</span>
            <span className="stat-label">Vehicles</span>
          </div>
          <div className="hero-stat">
            <span className="stat-number">100%</span>
            <span className="stat-label">Accurate Data</span>
          </div>
          <div className="hero-stat">
            <span className="stat-number">Real</span>
            <span className="stat-label">World Mileage</span>
          </div>
        </div>
      </div>
      <div className="hero-gauge-container">
        <Gauge targetValue={gaugeValue} maxValue={70} width={360} height={260} />
        <div className="gauge-legend" style={{ marginTop: '20px' }}>
          <span className="legend-item"><span className="dot dot-red"></span>Bad</span>
          <span className="legend-item"><span className="dot dot-yellow"></span>Average</span>
          <span className="legend-item"><span className="dot dot-green"></span>Good</span>
        </div>
      </div>
    </section>
  );
}
