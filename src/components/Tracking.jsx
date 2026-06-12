import { Satellite, Eye, Activity, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const Tracking = () => {
  return (
    <section className="tracking-section" id="monitoreo">
      
      {/* CAPA DE FONDO: Onda Naranja */}
      <div className="tracking-wave-bg"></div>

      {/* CONTENEDOR PRINCIPAL: Cuadrícula de 2 columnas */}
      <div className="tracking-container">
        
        {/* COLUMNA 1: Textos */}
        <div className="tracking-content">
          <span className="tracking-tag">Tecnología en Movimiento</span>
          <h2 className="tracking-title">Monitoreo Inteligente <br/>(API de Rastreo GPS)</h2>
          <p className="tracking-subtitle">
            El valor agregado tecnológico que garantiza tranquilidad absoluta al cliente y control total al propietario.
          </p>

          <div className="tracking-list">
            <div className="tracking-item">
              <div className="tracking-icon-box"><Satellite size={24} /></div>
              <div className="tracking-item-text">
                <h4>Integración de API GPS</h4>
                <p>La plataforma está preparada para conectarse con los principales sistemas de rastreo satelital del país.</p>
              </div>
            </div>

            <div className="tracking-item">
              <div className="tracking-icon-box"><Eye size={24} /></div>
              <div className="tracking-item-text">
                <h4>Visibilidad en Tiempo Real</h4>
                <p>Los clientes corporativos y organizadores de eventos podrán verificar la ubicación exacta de los vehículos asignados a su servicio.</p>
              </div>
            </div>

            <div className="tracking-item">
              <div className="tracking-icon-box"><Activity size={24} /></div>
              <div className="tracking-item-text">
                <h4>Control de Flota</h4>
                <p>Una herramienta poderosa para que la empresa y los afiliados tengan la certeza del cumplimiento de rutas y tiempos.</p>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            style={{ marginTop: '30px' }}
          >
            <a 
              href="https://wa.me/573001234567?text=Hola,%20quiero%20más%20información%20sobre%20el%20sistema%20de%20monitoreo%20GPS%20para%20mi%20servicio." 
              target="_blank" 
              rel="noreferrer" 
              className="btn btn-primary"
            >
              <Activity size={20} />
              Saber más del monitoreo
            </a>
          </motion.div>
        </div>

        {/* COLUMNA 2: Mapa */}
        <motion.div 
          className="tracking-visual"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="gps-pulse"></div>
          <div className="gps-pin">
            <MapPin size={48} />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Tracking;