import { ShieldCheck, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const Trust = () => {
  return (
    <section className="trust-section" style={{ position: 'relative', paddingTop: '150px' }}>
      
      {/* LA ONDA NARANJA SUPERIOR */}
      <div className="wave-divider-top">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill-orange"></path>
        </svg>
      </div>

      <motion.div 
        className="trust-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="trust-title">Confianza Corporativa <br/><span>El Sello Transporte SAS</span></h2>
        <p className="trust-subtitle">
          Proyectamos solidez y profesionalismo desde la primera interacción. 
          Tu tranquilidad y la de tus pasajeros es nuestra prioridad.
        </p>
      </motion.div>

      <div className="trust-grid">
        {/* Tarjeta 1 */}
        <motion.div 
          className="trust-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="trust-icon-wrapper">
            <ShieldCheck size={40} />
          </div>
          <h3>Seguridad 360°</h3>
          <p>
            La seguridad es nuestra prioridad no negociable. Contamos con rigurosos 
            protocolos de mantenimiento preventivo y correctivo, asegurando el 
            <strong> cumplimiento estricto de las normas del Ministerio de Transporte</strong>. 
            Viajas con la certeza de un respaldo total.
          </p>
        </motion.div>

        {/* Tarjeta 2 */}
        <motion.div 
          className="trust-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="trust-icon-wrapper">
            <Award size={40} />
          </div>
          <h3>Imagen de Punta</h3>
          <p>
            El uso de tecnologías de última generación, gestión digital y un servicio 
            vanguardista posiciona a Solarium como la empresa de transporte 
            <strong> más actualizada y confiable del mercado</strong>. 
            Proyecta la mejor imagen de tu empresa llegando con nosotros.
          </p>
        </motion.div>
      </div>

      {/* 3. BOTÓN DE ACCIÓN (WhatsApp) */}
      <motion.div 
        className="trust-cta"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.6 }}
        style={{ marginTop: '70px', display: 'flex', justifyContent: 'center' }}
      >
        <a 
          href="https://wa.me/573001234567?text=Hola,%20deseo%20conocer%20más%20sobre%20sus%20políticas%20de%20seguridad%20y%20respaldo." 
          target="_blank" 
          rel="noreferrer" 
          className="btn btn-secondary"
        >
          <ShieldCheck size={20} />
          Conoce nuestro respaldo legal
        </a>
      </motion.div>
    </section>
  );
};

export default Trust;