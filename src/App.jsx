import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Benefits from './components/Benefits';
import Tracking from './components/Tracking';
import Events from './components/Events';
import Vitrina from './components/Vitrina';
import LocationSection from './components/LocationSection';
import BusAnimation from './components/BusAnimation';
import Trust from './components/Trust';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Preloader />
      {/* Partículas globales para toda la página */}
      <div className="particles-container">
        <div className="global-particle"></div>
        <div className="global-particle"></div>
        <div className="global-particle"></div>
        <div className="global-particle"></div>
        <div className="global-particle"></div>
        <div className="global-particle"></div>
        <div className="global-particle"></div>
        <div className="global-particle"></div>
        <div className="global-particle"></div>
        <div className="global-particle"></div>
      </div>

      <Navbar />
      
      {/* BusAnimation ahora es el HERO principal */}
      <BusAnimation />
      
      <Benefits />
      <Tracking />
      <Events />
      <Vitrina />
      <LocationSection />
      <Trust />
      <Footer />
    </div>
  );
}

export default App;