import React from 'react';
import { MapPin, Clock, Building2, Phone } from 'lucide-react';

const LocationSection = () => {
  return (
    <section className="location-section" id="ubicacion">
      <div className="location-container">

        <div className="location-header">
          <div className="location-badge">DÓNDE ESTAMOS</div>
          <h2 className="location-title">Nuestra Sede Principal</h2>
        </div>

        <div className="location-grid">

          {/* Columna A: Información */}
          <div className="location-info">
            <div className="location-card">
              <div className="location-icon-wrapper">
                <Building2 size={24} />
              </div>
              <div className="location-card-text">
                <h3>Dirección</h3>
                <p>Carrera 10 #20-30, Bogotá, Colombia</p>
              </div>
            </div>

            <div className="location-card">
              <div className="location-icon-wrapper">
                <Clock size={24} />
              </div>
              <div className="location-card-text">
                <h3>Horarios de Atención</h3>
                <p>Lunes a Viernes: 8:00 AM - 12:00 m. y 2:00 PM - 6:00 PM<br />Sábados, Domingos y Festivos: Cerrado / Solo Urgencias</p>
              </div>
            </div>

            <div className="location-card">
              <div className="location-icon-wrapper">
                <Phone size={24} />
              </div>
              <div className="location-card-text">
                <h3>Contacto</h3>
                <p>Teléfono: +57 300 123 4567<br />Email: contacto@transporte-sas-demo.com</p>
              </div>
            </div>
          </div>

          {/* Columna B: Mapa */}
          <div className="location-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.9745778841443!2d-74.078174685238!3d4.598120596660144!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f99074a3b7c85%3A0xc48c0a8c2f1f5f!2sPlaza%20de%20Bol%C3%ADvar!5e0!3m2!1ses!2sco!4v1680000000000!5m2!1ses!2sco"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default LocationSection;
