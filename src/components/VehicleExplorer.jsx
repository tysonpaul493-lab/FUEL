import React, { useState } from 'react';
import { vehicles } from '../data/vehicles';

export default function VehicleExplorer({ onVehicleSelect }) {
  const [filter, setFilter] = useState('all');

  const filteredVehicles = filter === 'all' 
    ? vehicles 
    : vehicles.filter(v => v.type === filter || v.category.includes(filter));

  return (
    <>
      <section className="filter-section" id="vehicles">
        <div className="container">
          <div className="section-header">
            <h2>Explore <span className="gradient-text">Vehicles</span></h2>
            <p>Browse our comprehensive vehicle database with real mileage data</p>
          </div>
          <div className="filter-bar">
            <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All</button>
            <button className={`filter-btn ${filter === 'Motorcycle' ? 'active' : ''}`} onClick={() => setFilter('Motorcycle')}>Motorcycles</button>
            <button className={`filter-btn ${filter === 'Car' ? 'active' : ''}`} onClick={() => setFilter('Car')}>Cars</button>
            <button className={`filter-btn ${filter === 'SUV' ? 'active' : ''}`} onClick={() => setFilter('SUV')}>SUVs</button>
            <button className={`filter-btn ${filter === 'Scooter' ? 'active' : ''}`} onClick={() => setFilter('Scooter')}>Scooters</button>
            <button className={`filter-btn ${filter === 'Electric' ? 'active' : ''}`} onClick={() => setFilter('Electric')}>Electric</button>
          </div>
        </div>
      </section>

      <section className="vehicles-section">
        <div className="container">
          <div className="vehicle-grid">
            {filteredVehicles.map(v => (
              <div className="vehicle-card" key={v.id} onClick={() => onVehicleSelect(v)}>
                <div className="vehicle-img-container">
                  <img 
                    src={`/images/${v.brand}_${v.name.replace(v.brand, '').trim()}`.toLowerCase().replace(/[^a-z0-9]/g, '_') + '.jpg'} 
                    alt={v.name} 
                    className="vehicle-img" 
                    loading="lazy"
                    onError={(e) => { 
                      if (!e.target.dataset.triedApi) {
                        e.target.dataset.triedApi = "true";
                        e.target.src = v.images[0]; 
                      } else {
                        e.target.onerror = null; 
                        e.target.src = 'https://placehold.co/600x338/0f172a/ffffff?text=' + encodeURIComponent(v.name); 
                      }
                    }} 
                  />
                  <div className={`card-badge ${v.type === 'Electric' ? 'badge-electric' : 'badge-petrol'}`}>
                    {v.emoji} {v.type}
                  </div>
                </div>
                <div className="card-body">
                  <h3 className="card-title">{v.name}</h3>
                  <div className="card-subtitle">{v.brand} • {v.category}</div>
                  
                  <div className="card-specs">
                    <div className="card-spec">
                      <span className="card-spec-label">Engine</span>
                      <span className="card-spec-value" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{v.engine}</span>
                    </div>
                    <div className="card-spec">
                      <span className="card-spec-label">Fuel Tank</span>
                      <span className="card-spec-value">{v.fuelTank}</span>
                    </div>
                  </div>
                </div>
                <div className="card-footer">
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Real Mileage</div>
                    <div className="card-price">{v.mileage} <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>km/l</span></div>
                  </div>
                  <div className="card-cta">
                    Details
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
