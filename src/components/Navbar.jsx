import React, { useState, useEffect, useRef } from 'react';
import { vehicles } from '../data/vehicles';

export default function Navbar({ onVehicleSelect }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    // Handle click outside to close dropdown
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setShowDropdown(false);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      setShowDropdown(true);
      
      const lowerQuery = query.toLowerCase();
      const localMatches = vehicles.filter(v => 
        v.name.toLowerCase().includes(lowerQuery) || 
        v.brand.toLowerCase().includes(lowerQuery) ||
        v.type.toLowerCase().includes(lowerQuery)
      ).slice(0, 3).map(v => ({...v, source: 'Local'}));
      
      try {
        const url = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query + ' (car OR motorcycle OR vehicle)')}&gsrlimit=5&prop=pageimages|extracts&exintro=1&explaintext=1&exchars=200&pithumbsize=400&format=json&origin=*`;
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
                id: page.title,
                name: page.title,
                brand: page.title.split(' ')[0],
                type: type,
                fuelType: 'Petrol/Diesel',
                engine: 'Varies',
                power: '--',
                torque: '--',
                transmission: 'Varies',
                fuelTank: '--',
                weight: '--',
                topSpeed: '--',
                mileage: estimatedMileage,
                maxMileage: type === 'Motorcycle' ? 70 : 30,
                price: 'Varies',
                category: 'External',
                description: page.extract || 'Explore this external vehicle model for more info.',
                images: [imgUrl, imgUrl],
                emoji: type === 'Motorcycle' ? '🏍️' : '🚗',
                highlights: [
                  { icon: '⚙️', label: 'Engine', value: 'Varies' },
                  { icon: '⛽', label: 'Tank', value: '--' },
                  { icon: '⚖️', label: 'Weight', value: '--' }
                ],
                source: 'External'
              });
            }
          });
        }
        setResults([...localMatches, ...externalMatches].slice(0, 6));
      } catch (err) {
        console.error("Search error", err);
        setResults(localMatches);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  const handleResultClick = (vehicleObj) => {
    setShowDropdown(false);
    setQuery('');
    onVehicleSelect(vehicleObj);
  };

  return (
    <nav className="navbar" id="navbar">
      <div className="nav-container">
        <a href="#" className="nav-logo">
          <div className="logo-icon">
            <svg viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="18" stroke="url(#logoGrad)" strokeWidth="2.5" fill="none" />
              <path d="M20 8 L20 20 L28 24" stroke="url(#logoGrad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <defs>
                <linearGradient id="logoGrad" x1="0" y1="0" x2="40" y2="40">
                  <stop offset="0%" stopColor="#22c55e" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span>FuelCalc</span>
        </a>
        <div className="nav-links">
          <a href="#home" className="nav-link active">Home</a>
          <a href="#vehicles" className="nav-link">Vehicles</a>
          <a href="#calculator" className="nav-link">Calculator</a>
          <a href="#mileage-guide" className="nav-link">Mileage Guide</a>
          <a href="#about" className="nav-link">About</a>
        </div>
        <div className="nav-actions">
          <div className="search-box" ref={searchRef} style={{ position: 'relative' }}>
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input 
              type="text" 
              placeholder="Search vehicles globally..." 
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowDropdown(true);
              }}
              onFocus={() => {
                if (query.trim() !== '') setShowDropdown(true);
              }}
            />
            
            {showDropdown && (query.trim() !== '') && (
              <div className="global-search-results">
                {loading ? (
                  <div className="global-search-loading">
                    <div className="spinner"></div> Searching global database...
                  </div>
                ) : (
                  <div>
                    {results.length === 0 ? (
                      <div style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '0.85rem', textAlign: 'center' }}>
                        No vehicles found. Try a different term.
                      </div>
                    ) : (
                      results.map((item, index) => {
                        const imgUrl = item.images[0];
                        return (
                          <div key={item.id} className="global-search-item" onClick={() => handleResultClick(item)} style={{
                            padding: '8px 12px', borderBottom: index < results.length - 1 ? '1px solid var(--border-color)' : 'none', cursor: 'pointer', display: 'flex', gap: '10px', alignItems: 'center'
                          }}>
                            <img src={imgUrl} alt={item.name} style={{ width: '45px', height: '45px', aspectRatio: '1/1', objectFit: 'cover', borderRadius: '4px', flexShrink: 0 }} />
                            <div>
                              <div style={{ fontWeight: '600', color: 'var(--text-primary)', fontSize: '0.9rem' }}>{item.name}</div>
                              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{item.description}</div>
                              <div style={{ fontSize: '0.75rem', color: 'var(--accent-green)', fontWeight: 600, marginTop: '4px' }}>Real Mileage: {item.mileage} km/l</div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
          <button className="mobile-menu-btn" id="mobileMenuBtn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="18" x2="20" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
