import { MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-grid">
        {/* Columna 1: Marca */}
        <div className="footer-brand">
          <h2>Transporte <span>SAS</span></h2>
          <p>
            Transporte especial de pasajeros y logística corporativa.
            Habilitados por el Ministerio de Transporte.
          </p>
        </div>

        {/* Columna 2: Enlaces Rápidos */}
        <div>
          <h3 className="footer-title">Enlaces Rápidos</h3>
          <ul className="footer-links">
            <li><a href="#flota">Nuestra Flota</a></li>
            <li><a href="#afiliar">Afiliar Vehículo</a></li>
            <li><a href="#eventos">Logística para Eventos</a></li>
            <li><a href="#monitoreo">Monitoreo GPS</a></li>
          </ul>
        </div>

        {/* Columna 3: Contacto */}
        <div>
          <h3 className="footer-title">Contacto</h3>
          <div className="footer-contact-item">
            <Phone size={18} />
            <a
              href="https://wa.me/573001234567?text=Hola,%20vengo%20de%20la%20página%20web%20y%20quiero%20más%20información."
              target="_blank"
              rel="noreferrer"
              style={{ color: 'inherit', textDecoration: 'none' }}
            >
              +57 300 123 4567
            </a>
          </div>
          <div className="footer-contact-item">
            <Mail size={18} />
            <span>contacto@transporte-sas-demo.com</span>
          </div>
          <div className="footer-contact-item">
            <MapPin size={18} />
            <span>Bogotá, Colombia</span>
          </div>

          <div className="footer-socials">
            <h4 className="footer-socials-title">Síguenos</h4>
            <div className="footer-social-icons">
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" className="social-icon" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="social-icon" aria-label="Instagram">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Transporte SAS. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;