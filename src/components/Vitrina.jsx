import React from 'react';
import { MessageCircle, Car, Truck, Users, Bus as BusIcon } from 'lucide-react';
import { motion } from 'framer-motion';

const vehicleCategories = [
  {
    id: 'automovil',
    title: 'Automóvil ',
    description: 'Transporte de lujo para ejecutivos y traslados privados. Confort y puntualidad garantizada.',
    image: 'https://www.moonatacama.cl/wp-content/uploads/2023/05/renault_duster_blanco_2022-1-1536x864.png',
    icon: <Car size={24} />,
    whatsappMessage: 'Hola, quiero cotizar un servicio en un Automóvil Ejecutivo.',
  },
  {
    id: 'camioneta',
    title: 'Camioneta',
    description: 'Vehículos SUV y camionetas de alta gama. Seguridad y espacio para trayectos exclusivos.',
    image: 'https://samui-insolite.com/wp-content/uploads/2019/06/hilux.jpg',
    icon: <Truck size={24} />,
    whatsappMessage: 'Hola, quiero cotizar un servicio en una Camioneta VIP.',
  },
  {
    id: 'aerovan',
    title: 'Aerovan',
    description: 'Ideal para grupos empresariales y traslados al aeropuerto. Amplia capacidad y ergonomía.',
    image: 'https://www-europe.nissan-cdn.net/content/dam/Nissan/nissan_middle_east/vehicles/urvan/configurator/URVAN-2.5-MT-6S-5DR-Half-Panel-Van-S-R-EX.jpg',
    icon: <Users size={24} />,
    whatsappMessage: 'Hola, quiero cotizar un servicio en una Aerovan Corporativa.',
  },
  {
    id: 'bus',
    title: 'Bus',
    description: 'La mejor opción para turismo masivo y eventos corporativos de gran escala.',
    image: 'https://rare-gallery.com/thumbs/874311-Marcopolo-Viaggio-1050-K360-G7-Scania-Bus-White-background.jpg',
    icon: <BusIcon size={24} />,
    whatsappMessage: 'Hola, quiero cotizar un servicio en un Bus Gran Turismo.',
  },
];

const Vitrina = () => {
  return (
    <section className="fleet-section" id="flota">
      {/* ONDA DE FONDO CON CURVAS */}
      <div className="fleet-wave-bg">
        <div className="particle-1"></div>
        <div className="particle-2"></div>
        <div className="particle-3"></div>
        <div className="particle-4"></div>
        <div className="particle-5"></div>
        <div className="particle-6"></div>
        <div className="particle-7"></div>
        <div className="particle-8"></div>
        <div className="particle-9"></div>
        <div className="particle-10"></div>
      </div>

      <motion.div
        className="fleet-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="fleet-title">Vitrina de Flota Transporte SAS</h2>
        <p className="fleet-subtitle">
          Selecciona la categoría que mejor se adapte a tu necesidad.
          Vehículos modernos con los más altos estándares de calidad.
        </p>
      </motion.div>

      <div className="fleet-grid">
        {vehicleCategories.map((cat, index) => (
          <motion.div
            key={cat.id}
            className="fleet-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="fleet-image-container">
              <img
                src={cat.image}
                alt={cat.title}
                className="fleet-image"
              />
            </div>
            <div className="fleet-info">
              <div className="category-icon-header">
                {cat.icon}
                <h3>{cat.title}</h3>
              </div>
              <p>{cat.description}</p>

              <div className="legal-specs">
                <span><strong>Operación:</strong> Turismo o Transporte Especial</span>
                <span><strong>Habilitación:</strong> Placa Blanca</span>
              </div>

              <a
                href={`https://wa.me/573001234567?text=${encodeURIComponent(cat.whatsappMessage)}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary whatsapp-card-btn"
              >
                <MessageCircle size={18} />
                Cotizar
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Vitrina;
