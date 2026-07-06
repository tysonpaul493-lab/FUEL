import React, { useState, useEffect, useRef } from 'react';
import Gauge from './Gauge';
import { vehicles } from '../data/vehicles';
import { useFuelPrice } from '../hooks/useFuelPrice';

export default function Calculator() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [searching, setSearching] = useState(false);
  const searchRef = useRef(null);

  // Form states
  const [odoStart, setOdoStart] = useState('25000');
  const [odoEnd, setOdoEnd] = useState('25150');
  const [fuel, setFuel] = useState('10');
  const { price, setPrice, loading: priceLoading } = useFuelPrice(102.50);

  // Results state
  const [calcResult, setCalcResult] = useState(null);
  
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowAutocomplete(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setShowAutocomplete(false);
      return;
    }

    const timer = setTimeout(async () => {
      setSearching(true);
      setShowAutocomplete(true);

      const queryLower = searchQuery.toLowerCase();
      const localMatches = vehicles.filter(v => 
        v.name.toLowerCase().includes(queryLower) || 
        v.brand.toLowerCase().includes(queryLower)
      ).slice(0, 2).map(v => ({
        name: v.name,
        img: v.images[0],
        type: v.type,
        mileage: v.mileage,
        source: 'Local'
      }));

      try {
        const url = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(searchQuery + ' (car OR motorcycle OR vehicle)')}&gsrlimit=3&prop=pageimages|extracts&exintro=1&explaintext=1&exchars=200&pithumbsize=100&format=json&origin=*`;
        const response = await fetch(url);
        const data = await response.json();
        
        let externalMatches = [];
        if (data.query && data.query.pages) {
          const pages = Object.values(data.query.pages);
          const vehicleKeywords = ['car', 'motorcycle', 'vehicle', 'automobile', 'suv', 'truck', 'scooter', 'engine', 'produced by'];
          
          pages.forEach(page => {
            const extract = (page.extract || '').toLowerCase();
            const title = page.title.toLowerCase();
            const isVehicle = vehicleKeywords.some(keyword => extract.includes(keyword) || title.includes(keyword));
            
            if (isVehicle && !localMatches.some(m => m.name.toLowerCase() === page.title.toLowerCase())) {
              const type = (title.includes('motorcycle') || title.includes('bike') || extract.includes('motorcycle')) ? 'Motorcycle' : 'Car';
              const fallbackQuery = page.title.split(' ')[0] + ',' + type.toLowerCase();
              const imgUrl = page.thumbnail ? page.thumbnail.source : `https://loremflickr.com/300/300/${encodeURIComponent(fallbackQuery)}/all`;
              const estimatedMileage = type === 'Motorcycle' ? Math.floor(Math.random() * 20) + 30 : Math.floor(Math.random() * 10) + 12;
              
              externalMatches.push({
                name: page.title,
                img: imgUrl,
                type: type,
                mileage: estimatedMileage,
                source: 'External'
              });
            }
          });
        }
        setSearchResults([...localMatches, ...externalMatches].slice(0, 5));
      } catch (err) {
        console.error("Error fetching external vehicle data:", err);
        setSearchResults(localMatches);
      } finally {
        setSearching(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  function handleSelectVehicle(vehicle) {
    setSelectedVehicle(vehicle);
    setShowAutocomplete(false);
    setSearchQuery('');
  }

  function getMileageRating(mileage, type, expected = null) {
    let t1, t2;
    if (expected) {
      t1 = expected * 0.8;
      t2 = expected;
    } else {
      if (type === 'Motorcycle') { t1 = 30; t2 = 45; }
      else if (type === 'Scooter' || type === 'Electric') { t1 = 35; t2 = 50; }
      else { t1 = 12; t2 = 18; }
    }

    let rating = 'Bad';
    let color = '#ef4444';
    if (mileage >= t2) { rating = 'Good'; color = '#22c55e'; }
    else if (mileage >= t1) { rating = 'Average'; color = '#eab308'; }

    return { rating, color, thresholds: [t1, t2] };
  }

  function calculateFuel() {
    const sOdo = parseFloat(odoStart);
    const eOdo = parseFloat(odoEnd);
    const fAdded = parseFloat(fuel);
    const fPrice = parseFloat(price) || 102.50;
    const vType = selectedVehicle ? selectedVehicle.type : 'Car';

    if (isNaN(sOdo) || isNaN(eOdo) || isNaN(fAdded) || fAdded <= 0) {
      setCalcResult({ error: 'Please enter valid values for all fields.' });
      return;
    }

    const distance = eOdo - sOdo;
    if (distance <= 0) {
      setCalcResult({ error: 'End mileage must be greater than start mileage.' });
      return;
    }

    const mileage = distance / fAdded;
    const cost = fAdded * fPrice;
    const costPerKm = cost / distance;
    const co2Emission = (fAdded * 2.31).toFixed(1);

    const expected = selectedVehicle ? selectedVehicle.mileage : null;
    const { rating, color, thresholds } = getMileageRating(mileage, vType, expected);

    setCalcResult({
      distance,
      fuel: fAdded,
      cost,
      costPerKm,
      co2Emission,
      mileage,
      rating,
      color,
      thresholds,
      vType,
      expectedMileage: expected
    });
  }

  return (
    <section className="calculator-section" id="calculator">
      <div className="container">
        <div className="section-header">
          <h2>Fuel <span className="gradient-text">Calculator</span></h2>
          <p>Calculate your vehicle's real-world fuel efficiency</p>
        </div>
        <div className="calc-container">
          <div className="calc-inputs">
            
            {/* Search Vehicle */}
            {!selectedVehicle ? (
              <div className="input-group" style={{ position: 'relative' }} ref={searchRef}>
                <label>Search Vehicle</label>
                <div className="input-wrapper">
                  <input 
                    type="text" 
                    placeholder="E.g., Honda City, Swift..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setShowAutocomplete(true);
                    }}
                    onFocus={() => {
                      if (searchQuery.trim() !== '') setShowAutocomplete(true);
                    }}
                  />
                </div>
                {showAutocomplete && (
                  <ul className="autocomplete-list" style={{ display: 'block' }}>
                    {searching ? (
                      <li style={{ justifyContent: 'center', color: 'var(--text-muted)' }}>
                        <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }}></div>
                        <span style={{ marginLeft: '8px' }}>Searching...</span>
                      </li>
                    ) : searchResults.length > 0 ? (
                      searchResults.map((v, i) => (
                        <li key={i} onClick={() => handleSelectVehicle(v)} style={{ padding: '6px 12px', display: 'flex', gap: '10px', alignItems: 'center' }}>
                          <img src={v.img} className="auto-img" alt={v.name} style={{ width: '32px', height: '32px', aspectRatio: '1/1', objectFit: 'cover', borderRadius: '4px' }} />
                          <div>
                            <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-primary)' }}>{v.name}</div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{v.source === 'Local' ? v.type : 'From Web'} • ~{v.mileage} km/l</div>
                          </div>
                        </li>
                      ))
                    ) : (
                      <li style={{ justifyContent: 'center', color: 'var(--text-muted)' }}>No matches found</li>
                    )}
                  </ul>
                )}
              </div>
            ) : (
              <div className="calc-selected-vehicle" style={{ display: 'flex' }}>
                <div className="selected-vehicle-img">
                  <img src={selectedVehicle.img} alt={selectedVehicle.name} />
                </div>
                <div className="selected-vehicle-info">
                  <div className="selected-vehicle-name">{selectedVehicle.name}</div>
                  <div className="selected-vehicle-mileage">{selectedVehicle.mileage} km/l expected</div>
                </div>
                <button className="clear-vehicle-btn" onClick={() => setSelectedVehicle(null)}>✕</button>
              </div>
            )}

            <div className="input-group">
              <label>Odometer Before Start</label>
              <div className="input-wrapper">
                <input type="number" value={odoStart} onChange={(e) => setOdoStart(e.target.value)} />
                <span className="input-unit">km</span>
              </div>
            </div>
            <div className="input-group">
              <label>Odometer After Ride</label>
              <div className="input-wrapper">
                <input type="number" value={odoEnd} onChange={(e) => setOdoEnd(e.target.value)} />
                <span className="input-unit">km</span>
              </div>
            </div>
            <div className="input-group">
              <label>Fuel Added</label>
              <div className="input-wrapper">
                <input type="number" value={fuel} onChange={(e) => setFuel(e.target.value)} />
                <span className="input-unit">L</span>
              </div>
            </div>
            <div className="input-group">
              <label>Fuel Price (per litre) {priceLoading && <span style={{ fontSize: '0.75rem', color: 'var(--primary-color)', marginLeft: '6px' }}>(Fetching real price...)</span>}</label>
              <div className="input-wrapper">
                <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} step="0.01" />
                <span className="input-unit">₹</span>
              </div>
            </div>
            <button className="btn btn-primary btn-calculate" onClick={calculateFuel}>
              <span>Calculate</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
          
          <div className="calc-results">
            <div className="calc-gauge-wrapper">
              <Gauge 
                targetValue={calcResult && !calcResult.error ? calcResult.mileage : 0} 
                maxValue={calcResult?.thresholds ? Math.ceil(calcResult.thresholds[1] * 1.5 / 5) * 5 : 30} 
                thresholds={calcResult?.thresholds || [12, 18]}
                width={320} 
                height={230} 
              />
              <div className="calc-gauge-rating" style={{ color: calcResult?.color }}>
                {calcResult && !calcResult.error ? `${calcResult.rating} Mileage!` : ''}
              </div>
            </div>
            
            <div className="calc-analysis">
              <h3>Your Mileage Analysis</h3>
              <div className="analysis-text">
                {!calcResult ? (
                  <p>Enter values and click Calculate to see your results.</p>
                ) : calcResult.error ? (
                  <p style={{ color: '#ef4444' }}>{calcResult.error}</p>
                ) : (
                  <div>
                    You rode <strong>{calcResult.distance} km</strong> with <strong>{calcResult.fuel} L</strong> of fuel.<br/><br/>
                    <span style={{ color: calcResult.color, fontSize: '1.2rem', fontWeight: 700 }}>
                      {calcResult.mileage.toFixed(1)} km/L — {calcResult.rating} Mileage!
                    </span>
                    
                    {calcResult.expectedMileage && (
                      <div style={{
                        marginTop: '15px', padding: '12px', borderRadius: '8px',
                        background: calcResult.mileage >= calcResult.expectedMileage ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
                        border: calcResult.mileage >= calcResult.expectedMileage ? '1px solid rgba(34,197,94,0.2)' : '1px solid rgba(239,68,68,0.2)'
                      }}>
                        <span style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Real Expected Mileage</span>
                        <strong style={{ fontSize: '1.1rem', color: calcResult.mileage >= calcResult.expectedMileage ? '#22c55e' : '#ef4444' }}>
                          {calcResult.expectedMileage.toFixed(1)} km/l
                        </strong><br/>
                        <div style={{ marginTop: '5px', fontSize: '0.85rem' }}>
                          {calcResult.mileage >= calcResult.expectedMileage 
                            ? <span>You are getting <strong>+{ (calcResult.mileage - calcResult.expectedMileage).toFixed(1) } km/l</strong> more than expected!</span>
                            : <span>You are getting <strong>{ (calcResult.expectedMileage - calcResult.mileage).toFixed(1) } km/l</strong> less than expected.</span>
                          }
                        </div>
                      </div>
                    )}
                    <br/>
                    <p>
                      {calcResult.rating === 'Good' && `Great! You are getting excellent mileage at ${calcResult.mileage.toFixed(1)} km/l. Keep up the good driving habits and maintain your vehicle regularly.`}
                      {calcResult.rating === 'Average' && `Your mileage of ${calcResult.mileage.toFixed(1)} km/l is average. Consider checking tyre pressure, air filter, and driving habits to improve efficiency.`}
                      {calcResult.rating === 'Bad' && `Your mileage of ${calcResult.mileage.toFixed(1)} km/l needs attention. Service your vehicle, check for engine issues, and avoid aggressive driving.`}
                    </p>
                  </div>
                )}
              </div>
            </div>
            
            <div className="calc-stats">
              <div className="calc-stat">
                <div className="calc-stat-icon">🛣️</div>
                <div className="calc-stat-info">
                  <span className="calc-stat-label">Distance</span>
                  <span className="calc-stat-value">{calcResult && !calcResult.error ? calcResult.distance : '--'} km</span>
                </div>
              </div>
              <div className="calc-stat">
                <div className="calc-stat-icon">⛽</div>
                <div className="calc-stat-info">
                  <span className="calc-stat-label">Fuel Used</span>
                  <span className="calc-stat-value">{calcResult && !calcResult.error ? calcResult.fuel : '--'} L</span>
                </div>
              </div>
              <div className="calc-stat">
                <div className="calc-stat-icon">💰</div>
                <div className="calc-stat-info">
                  <span className="calc-stat-label">Cost / km</span>
                  <span className="calc-stat-value">₹ {calcResult && !calcResult.error && calcResult.costPerKm ? calcResult.costPerKm.toFixed(2) : '--'}</span>
                </div>
              </div>
              <div className="calc-stat">
                <div className="calc-stat-icon">☁️</div>
                <div className="calc-stat-info">
                  <span className="calc-stat-label">CO₂ Emitted</span>
                  <span className="calc-stat-value">{calcResult && !calcResult.error && calcResult.co2Emission ? calcResult.co2Emission : '--'} kg</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
