import React from 'react';

export default function MileageGuide() {
  return (
    <section className="guide-section" id="mileage-guide">
      <div className="container">
        <div className="section-header">
          <h2>Mileage <span className="gradient-text">Guide</span></h2>
          <p>Understanding fuel efficiency ratings</p>
        </div>
        <div className="guide-grid">
          <div className="guide-card guide-good">
            <div className="guide-icon">🟢</div>
            <h3>Good Mileage</h3>
            <div className="guide-range">
              <div>Bikes: &gt; 45 km/l</div>
              <div>Cars: &gt; 18 km/l</div>
              <div>Scooters: &gt; 50 km/l</div>
            </div>
            <p>Excellent fuel efficiency. Your vehicle is performing optimally. Keep up regular maintenance for best results.</p>
          </div>
          <div className="guide-card guide-avg">
            <div className="guide-icon">🟡</div>
            <h3>Average Mileage</h3>
            <div className="guide-range">
              <div>Bikes: 30–45 km/l</div>
              <div>Cars: 12–18 km/l</div>
              <div>Scooters: 35–50 km/l</div>
            </div>
            <p>Decent fuel efficiency. Consider checking tyre pressure, air filter, and driving habits to improve mileage.</p>
          </div>
          <div className="guide-card guide-bad">
            <div className="guide-icon">🔴</div>
            <h3>Bad Mileage</h3>
            <div className="guide-range">
              <div>Bikes: &lt; 30 km/l</div>
              <div>Cars: &lt; 12 km/l</div>
              <div>Scooters: &lt; 35 km/l</div>
            </div>
            <p>Poor fuel efficiency. Service your vehicle immediately. Check for engine issues, old spark plugs, or clogged filters.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
