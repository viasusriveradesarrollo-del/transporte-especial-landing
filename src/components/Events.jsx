import { PartyPopper, Route, Crown } from 'lucide-react';
import { motion } from 'framer-motion';

const Events = () => {
  return (
    <section className="events-section" id="eventos">
      <div className="events-header">
        <h2 className="events-title">Logística para Eventos</h2>
        <p className="events-subtitle">
          Vendemos experiencias memorables respaldadas por una logística impecable.
          Delega en nosotros el transporte para que tú disfrutes el evento.
        </p>
      </div>

      <div className="events-grid">
        {/* Tarjeta 1: Especial Fin de Año (Destacada) */}
        <div className="event-card highlight">
          <div className="event-badge">TEMPORADA</div>
          <div className="event-icon-wrapper">
            <PartyPopper size={32} />
          </div>
          <h3>Especial Fin de Año</h3>
          <p>
            Celebra los logros de tu equipo. Nos encargamos de la logística completa
            para la despedida de fin de año de tu personal colaborador, asegurando
            un retorno seguro a casa.
          </p>
          <motion.div style={{ marginTop: '20px' }}>
            <a
              href="https://wa.me/573001234567?text=Hola,%20quiero%20cotizar%20la%20logística%20para%20mi%20evento%20de%20fin%20de%20año."
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
              style={{ fontSize: '0.9rem', padding: '10px 20px', background: 'white', color: '#FF7B00' }}
            >
              <PartyPopper size={16} />
              Cotizar Fin de Año
            </a>
          </motion.div>
        </div>

        {/* Tarjeta 2: Logística Integral */}
        <div className="event-card">
          <div className="event-icon-wrapper">
            <Route size={32} />
          </div>
          <h3>Logística Integral</h3>
          <p>
            No solo ponemos el bus; coordinamos la puntualidad, las rutas más
            eficientes y la comodidad máxima para que tu evento corporativo
            sea un éxito rotundo sin contratiempos.
          </p>
          <motion.div style={{ marginTop: '20px' }}>
            <a
              href="https://wa.me/573001234567?text=Hola,%20deseo%20asesoría%20en%20la%20logística%20de%20mi%20evento%20próximo."
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
              style={{ fontSize: '0.9rem', padding: '10px 20px' }}
            >
              <Route size={16} />
              Solicitar Asesoría
            </a>
          </motion.div>
        </div>

        {/* Tarjeta 3: Soluciones a Medida */}
        <div className="event-card">
          <div className="event-icon-wrapper">
            <Crown size={32} />
          </div>
          <h3>Soluciones a Medida VIP</h3>
          <p>
            Cobertura especializada para congresos, ferias
            empresariales, traslados VIP y transporte para salidad pedagógicas y recreacionales.
          </p>
          <motion.div style={{ marginTop: '20px' }}>
            <a
              href="https://wa.me/573001234567?text=Hola,%20quiero%20cotizar%20un%20servicio%20VIP%20para%20un%20evento%20especial."
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
              style={{ fontSize: '0.9rem', padding: '10px 20px' }}
            >
              <Crown size={16} />
              Cotizar VIP
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Events;