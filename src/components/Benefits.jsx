import { Smartphone, ShieldCheck, CarFront, Tag, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Benefits = () => {
  return (
    <section className="benefits-section" id="afiliar">
      {/* 1. ANIMACIÓN DEL TÍTULO */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="benefits-title">Haz Crecer tu Negocio con Transporte SAS</h2>
        <p className="benefits-subtitle">
          Únete a nuestra flota y descubre por qué somos tu mejor aliado operativo.
        </p>
      </motion.div>

      {/* 2. ANIMACIÓN DEL BANNER PROMOCIONAL (Aparece haciendo zoom) */}
      <motion.div 
        className="promo-banner"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div>
          <Tag size={48} />
        </div>
        <div>
          <h3 className="promo-title">Beneficios de Entrada Exclusivos</h3>
          <p className="promo-text">
            ¡Aprovecha nuestro mes de lanzamiento! Obtén un <strong>Descuento Inmediato</strong> por la afiliación de tu vehículo con nosotros.
          </p>
        </div>
      </motion.div>

      {/* 3. ANIMACIÓN DE LAS TARJETAS (Aparecen en cascada: 0.3s, 0.5s, 0.7s) */}
      <div className="benefits-grid">
        {/* Tarjeta 1: FUEC */}
        <motion.div 
          className="benefit-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="benefit-icon">
            <Smartphone size={32} />
          </div>
          <h3>Libertad Operativa 24/7 (FUEC Digital)</h3>
          <p>
            Con Transporte SAS, eres autónomo. Gestiona tus planillas de viaje y descarga tu <strong>FUEC a cualquier hora</strong> y desde cualquier lugar.
          </p>
        </motion.div>

        {/* Tarjeta 2: Pólizas */}
        <motion.div 
          className="benefit-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="benefit-icon">
            <ShieldCheck size={32} />
          </div>
          <h3>Respaldo Legal Total</h3>
          <p>
            Trabaja con tranquilidad. Garantizamos blindaje con <strong>Pólizas RC y RCE</strong>, además de acompañamiento en SOAT y seguridad social.
          </p>
        </motion.div>

        {/* Tarjeta 3: Leasing */}
        <motion.div 
          className="benefit-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <div className="benefit-icon">
            <CarFront size={32} />
          </div>
          <h3>Plan de Renovación (Leasing)</h3>
          <p>
            Estar con Transporte SAS es el camino más directo para estrenar. Accede a nuestros <strong>convenios de Leasing</strong> para modernizar tu equipo.
          </p>
        </motion.div>
      </div>

      {/* 4. BOTÓN DE ACCIÓN (WhatsApp) */}
      <motion.div 
        className="benefits-cta"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.9 }}
        style={{ marginTop: '50px', display: 'flex', justifyContent: 'center' }}
      >
        <a 
          href="https://wa.me/573001234567?text=Hola,%20estoy%20interesado%20en%20afiliar%20mi%20vehículo%20y%20quiero%20más%20información." 
          target="_blank" 
          rel="noreferrer" 
          className="btn btn-secondary"
        >
          <MessageCircle size={20} />
          Afiliar mi vehículo ahora
        </a>
      </motion.div>
    </section>
  );
};

export default Benefits;