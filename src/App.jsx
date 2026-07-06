import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Calculator from './components/Calculator';
import VehicleExplorer from './components/VehicleExplorer';
import VehicleModal from './components/VehicleModal';
import MileageGuide from './components/MileageGuide';
import Footer from './components/Footer';

function App() {
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const navbar = document.getElementById('navbar');
          if (navbar) {
            if (window.scrollY > 50) {
              navbar.classList.add('scrolled');
            } else {
              navbar.classList.remove('scrolled');
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <Navbar onVehicleSelect={setSelectedVehicle} />
      <Hero />
      <Calculator />
      <VehicleExplorer onVehicleSelect={setSelectedVehicle} />
      <MileageGuide />
      <Footer />
      <VehicleModal vehicle={selectedVehicle} onClose={() => setSelectedVehicle(null)} />
    </>
  );
}

export default App;
