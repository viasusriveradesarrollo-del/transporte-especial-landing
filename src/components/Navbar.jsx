import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, Facebook, Instagram } from 'lucide-react';
// Importamos el logo disponible
import logoSolariumClean from '../assets/logo-solarium-clean.png';

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const controlNavbar = () => {
    if (typeof window !== 'undefined') {
      if (window.scrollY > lastScrollY && window.scrollY > 100) {
        // Scrolling down
        if (!isMobileOpen) setIsVisible(false); // No ocultar si el menú está abierto
      } else {
        // Scrolling up
        setIsVisible(true);
      }
      setLastScrollY(window.scrollY);
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', controlNavbar);
      return () => {
        window.removeEventListener('scroll', controlNavbar);
      };
    }
  }, [lastScrollY, isMobileOpen]);

  const toggleMenu = () => {
    setIsMobileOpen(true);
  };

  const closeMenu = () => {
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Logo independiente flotando superior izquierda */}
      <a href="/" className={`independent-top-logo ${isVisible ? '' : 'logo-hidden'}`}>
        <img src={logoSolariumClean} alt="Transporte SAS" className="independent-top-logo-img" />
      </a>

      {/* Menú flotante existente */}
      <nav className={`navbar ${!isVisible ? 'navbar-hidden' : ''}`}>
        <a href="/" className="nav-logo" onClick={closeMenu}>
          <img src={logoSolariumClean} alt="Logo Transporte SAS" className="nav-logo-img" />
        </a>

        {/* Botón Hamburger para móvil (Abre el panel) */}
        {!isMobileOpen && (
          <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Abrir menú">
            <Menu size={28} color="#FF7B00" />
          </button>
        )}
      <div className={`nav-links ${isMobileOpen ? 'nav-links-active' : ''}`}>
        {/* Botón de cerrar X dentro del panel (Ahora color blanco para el CSS que viene) */}
        <button className="mobile-close-btn" onClick={closeMenu} aria-label="Cerrar menú">
          <X size={28} color="#FFFFFF" />
        </button>

        <a href="#flota" className="nav-link" onClick={closeMenu}>Nuestra Flota</a>
        <a href="#afiliar" className="nav-link" onClick={closeMenu}>Afiliar Vehículo</a>
        <a href="#eventos" className="nav-link" onClick={closeMenu}>Logística & Eventos</a>

        <div className="nav-socials">
          <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
            <Facebook size={24} />
          </a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
            <Instagram size={24} />
          </a>
        </div>

        <a
          href="https://wa.me/573001234567?text=Hola,%20vengo%20de%20la%20página%20web%20y%20quiero%20contactarlos."
          target="_blank"
          rel="noreferrer"
          className="nav-contact"
          onClick={closeMenu}
        >
          <MessageCircle size={18} />
          Contactar
        </a>
      </div>
      </nav>
    </>
  );
};

export default Navbar;