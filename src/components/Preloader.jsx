import React, { useEffect, useState } from 'react';
import logoSolariumClean from '../assets/logo-solarium-clean.png';
import './Preloader.css';

const Preloader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Si la página ya cargó completamente al montar
    if (document.readyState === 'complete') {
      setTimeout(() => setLoading(false), 300);
      return;
    }

    const handleLoad = () => {
      setTimeout(() => setLoading(false), 300);
    };

    window.addEventListener('load', handleLoad);
    
    // Fallback de seguridad por si falla window.load o dura mucho
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 4000);

    return () => {
      window.removeEventListener('load', handleLoad);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div className={`preloader-container ${!loading ? 'preloader-hidden' : ''}`}>
      <img src={logoSolariumClean} alt="Cargando Solarium..." className="preloader-logo" />
    </div>
  );
};

export default Preloader;
