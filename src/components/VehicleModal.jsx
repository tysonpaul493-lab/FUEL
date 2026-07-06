import React, { useState, useEffect } from 'react';
import Gauge from './Gauge';
import { useFuelPrice } from '../hooks/useFuelPrice';

export default function VehicleModal({ vehicle, onClose }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [odoStart, setOdoStart] = useState('25000');
  const [odoEnd, setOdoEnd] = useState('25150');
  const [calcFuel, setCalcFuel] = useState('10');
  const { price: calcPrice, setPrice: setCalcPrice, loading: priceLoading } = useFuelPrice(102.50);
  const [calcResult, setCalcResult] = useState(null);

  useEffect(() => {
    if (vehicle) {
      document.body.style.overflow = 'hidden';
      setCurrentSlide(0);
      setCalcResult(null);
    } else {
      document.body.style.overflow = '';
    }
  }, [vehicle]);

  if (!vehicle) return null;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % vehicle.images.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + vehicle.images.length) % vehicle.images.length);
  };

  const calculateMini = () => {
    const sOdo = parseFloat(odoStart);
    const eOdo = parseFloat(odoEnd);
    const fuel = parseFloat(calcFuel);
    const fPrice = parseFloat(calcPrice);
    
    if (isNaN(sOdo) || isNaN(eOdo) || isNaN(fuel) || fuel <= 0) return;
    
    const distance = eOdo - sOdo;
    if (distance <= 0) return;

    const mileage = distance / fuel;
    const cost = fuel * fPrice;
    
    let rating = 'Bad';
    let color = '#ef4444';
    
    const expected = vehicle.mileage;
    const t1 = expected * 0.8;
    const t2 = expected;
    
    if (mileage >= t2) { rating = 'Good'; color = '#22c55e'; }
    else if (mileage >= t1) { rating = 'Average'; color = '#eab308'; }
    
    setCalcResult({ mileage, cost, rating, color });
  };

  return (
    <div className="modal-overlay open" onClick={(e) => { if (e.target.classList && e.target.classList.contains('modal-overlay')) onClose() }}>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <div className="modal-body">
          <div className="modal-left">
            <div className="modal-carousel">
              <div className="carousel-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                {vehicle.images.map((img, i) => (
                  <img key={i} src={img} className="carousel-slide" alt={`${vehicle.name} ${i+1}`} />
                ))}
              </div>
              <button className="carousel-btn carousel-prev" onClick={prevSlide}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button className="carousel-btn carousel-next" onClick={nextSlide}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
              <div className="carousel-dots">
                {vehicle.images.map((_, i) => (
                  <div key={i} className={`carousel-dot ${i === currentSlide ? 'active' : ''}`} onClick={() => setCurrentSlide(i)}></div>
                ))}
              </div>
            </div>
            <div className="modal-thumbnails">
              {vehicle.images.map((img, i) => (
                <img key={i} src={img} className={`modal-thumbnail ${i === currentSlide ? 'active' : ''}`} onClick={() => setCurrentSlide(i)} alt="Thumb" />
              ))}
            </div>
            <div className="modal-highlights">
              {vehicle.highlights.map((h, i) => (
                <div key={i} className="highlight-item">
                  <span className="highlight-icon">{h.icon}</span>
                  <div className="highlight-text">
                    <div className="highlight-label">{h.label}</div>
                    <div className="highlight-value">{h.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>


          <div className="modal-right">
            <div className="modal-header-info">
              <h2>{vehicle.name}</h2>
              <div className="modal-tags">
                <span className="modal-tag">{vehicle.type}</span>
                <span className="modal-tag">{vehicle.fuelType}</span>
                <span className="modal-tag">{vehicle.brand}</span>
              </div>
            </div>
            
            <div className="modal-description" style={{ marginTop: '15px', marginBottom: '15px' }}>{vehicle.description}</div>
            
            {/* Modal Fuel Calculator */}
            <div className="modal-calculator" style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid var(--border-color)', marginBottom: '20px', paddingBottom: '20px', borderBottom: '1px solid var(--border-color)' }}>
              <h3>Calculate for this vehicle</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '15px' }}>
                <div className="input-group" style={{ marginBottom: 0 }}>
                  <label style={{ fontSize: '0.8rem' }}>Odometer Start</label>
                  <div className="input-wrapper" style={{ marginBottom: 0 }}>
                    <input type="number" value={odoStart} onChange={e => setOdoStart(e.target.value)} />
                  </div>
                </div>
                <div className="input-group" style={{ marginBottom: 0 }}>
                  <label style={{ fontSize: '0.8rem' }}>Odometer End</label>
                  <div className="input-wrapper" style={{ marginBottom: 0 }}>
                    <input type="number" value={odoEnd} onChange={e => setOdoEnd(e.target.value)} />
                  </div>
                </div>
                <div className="input-group" style={{ marginBottom: 0 }}>
                  <label style={{ fontSize: '0.8rem' }}>Fuel Added (L)</label>
                  <div className="input-wrapper" style={{ marginBottom: 0 }}>
                    <input type="number" value={calcFuel} onChange={e => setCalcFuel(e.target.value)} />
                  </div>
                </div>
                <div className="input-group" style={{ marginBottom: 0 }}>
                  <label style={{ fontSize: '0.8rem' }}>Fuel Price (₹) {priceLoading && <span style={{ fontSize: '0.7rem', color: 'var(--primary-color)' }}>(...)</span>}</label>
                  <div className="input-wrapper" style={{ marginBottom: 0 }}>
                    <input type="number" value={calcPrice} onChange={e => setCalcPrice(e.target.value)} />
                  </div>
                </div>
              </div>
              <button className="btn btn-secondary" onClick={calculateMini} style={{ width: '100%', padding: '0.6rem', marginTop: '15px' }}>Calculate</button>
              
              {calcResult && (
                <div style={{ marginTop: '15px', textAlign: 'center', padding: '15px', background: 'var(--bg-secondary)', borderRadius: '12px' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{calcResult.mileage.toFixed(1)} km/l</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--accent-red)' }}>Cost: ₹{calcResult.cost.toFixed(2)}</div>
                  <div style={{ fontWeight: 500, marginTop: '5px', color: calcResult.color }}>{calcResult.rating} Mileage!</div>
                  <div style={{ fontSize: '0.8rem', marginTop: '8px' }}>Expected Real: {vehicle.mileage.toFixed(1)} km/l</div>
                </div>
              )}
            </div>
            
            <div className="modal-specs">
              <div className="modal-spec-row">
                <span className="spec-label">Top Speed</span>
                <span className="spec-value">{vehicle.topSpeed}</span>
              </div>
              <div className="modal-spec-row">
                <span className="spec-label">Transmission</span>
                <span className="spec-value">{vehicle.transmission}</span>
              </div>
              <div className="modal-spec-row">
                <span className="spec-label">Category</span>
                <span className="spec-value">{vehicle.category}</span>
              </div>
            </div>
            
            <div className="modal-gauge-section">
              <h3>Fuel Efficiency Analysis</h3>
              <div className="modal-gauge-wrapper">
                <Gauge 
                  targetValue={calcResult ? calcResult.mileage : vehicle.mileage} 
                  maxValue={vehicle.maxMileage || Math.ceil(vehicle.mileage * 1.5 / 5) * 5} 
                  thresholds={[vehicle.mileage * 0.8, vehicle.mileage]}
                  width={320} 
                  height={230} 
                />
              </div>
            </div>
            
            <div className="modal-price">{vehicle.price}</div>
            

          </div>
        </div>
      </div>
    </div>
  );
}
