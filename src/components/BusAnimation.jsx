import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './BusAnimation.css';
import logoSolariumClean from '../assets/logo-solarium-clean.png';

gsap.registerPlugin(ScrollTrigger);

// Usamos import.meta.glob para obtener todas las imágenes del directorio automáticamente en Vite
const imageModules = import.meta.glob('../assets/bus-animacion/*.jpg', { eager: true });
const frameCount = 153;

// Extraer y ordenar las URLs de las imágenes
const getSortedImageUrls = () => {
  const urls = Object.keys(imageModules)
    .sort() // Esto asegura que frame-001 va antes de frame-002, etc.
    .map(key => imageModules[key].default || imageModules[key]);

  return urls;
};

const BusAnimation = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // Precargar las imágenes al montar
  useEffect(() => {
    const urls = getSortedImageUrls();
    // Si no hay imágenes detectadas, hacemos un fallback de la ruta literal
    let finalUrls = urls;
    if (urls.length === 0) {
      finalUrls = Array.from({ length: frameCount }, (_, i) =>
        `/src/assets/bus-animacion/frame-${(i + 1).toString().padStart(3, '0')}.jpg`
      );
    }

    // Garantizamos que solo cargamos la cantidad de cuadros estipulada
    const framesToLoad = Math.min(finalUrls.length, frameCount) || frameCount;
    const loadedImages = new Array(frameCount + 1); // Indizado desde el 1

    let loadedCount = 0;

    // Bucle de precarga de cada JPG de la secuencia
    for (let i = 0; i < framesToLoad; i++) {
      const img = new Image();
      img.src = finalUrls[i];
      img.onload = () => {
        loadedCount += 1;
        // Si ya cargaron todos los frames, actualizamos estado y pintamos el frame 1
        if (loadedCount === framesToLoad) {
          setLoaded(true);
          const canvas = canvasRef.current;
          if (canvas) {
            const ctx = canvas.getContext('2d');
            renderFrame(1, loadedImages, canvas, ctx);
          }
        }
      };
      // Guardamos en la misma posición (i + 1 porque empezamos el render en el frame 1)
      loadedImages[i + 1] = img;
    }

    setImages(loadedImages);

    // Cleanup
    return () => { setLoaded(false); }
  }, []);

  // Función independiente para pintar en el Canvas a 60fps
  const renderFrame = (index, imgArray, canvas, ctx) => {
    const img = imgArray[index];
    if (!img) return;

    // Obtenemos las dimensiones del contenedor actual para render
    const cw = canvas.parentElement.clientWidth;
    const ch = canvas.parentElement.clientHeight;

    // Redimensionar el canvas solo si es necesario para evitar reflows
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }

    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;

    // Instrucción estricta: Usamos Math.min (contain) para que el bus jamás se corte en celulares
    const isMobile = window.innerWidth <= 900;
    const ratio = Math.min(hRatio, vRatio);

    const finalWidth = img.width * ratio;
    const finalHeight = img.height * ratio;

    // Desfase para centrar el bus matemáticamente idéntico a object-fit
    const centerShift_x = (canvas.width - finalWidth) / 2;
    const centerShift_y = (canvas.height - finalHeight) / 2;

    // SOLUCIÓN SENIOR: Fondo Naranja Solarium Corporativo
    ctx.fillStyle = '#FF7B00';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Dibujamos
    ctx.drawImage(
      img,
      0, 0, img.width, img.height,
      centerShift_x, centerShift_y, finalWidth, finalHeight
    );
  };

  // Implementación GSAP y ScrollTrigger (Reemplazo de framer-motion y autoplay)
  useGSAP(() => {
    if (!loaded) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Mapeo 1:1 de los 153 frames a la duración del scroll
    const frameObj = { frame: 1 };

    gsap.to(frameObj, {
      frame: frameCount,
      snap: 'frame', // Renderizamos solo enteros perfectos del índice
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1, // Suaviza el scrub para touch (1 segundo lag interpolado)
        normalizeScroll: false, // Estandariza gestos táctiles - Desactivado
      },
      onUpdate: () => {
        renderFrame(frameObj.frame, images, canvas, ctx);
      }
    });

    // Línea de tiempo cronológica para los Textos Absolutos superpuestos
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      }
    });

    // 1. Mensaje de bienvenida (Logo) visible desde el inicio (0)
    tl.to('.text-welcome', { opacity: 0, y: -50, duration: 0.15, ease: 'power1.inOut' }, 0.05);

    // 2. Texto 1 (Aparece a ~25%, se oculta a ~45%)
    tl.fromTo('.text-1', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.1, ease: 'power1.out' }, 0.25)
      .to('.text-1', { opacity: 0, y: -50, duration: 0.1, ease: 'power1.in' }, 0.40);

    // 3. Texto 2 (Aparece a ~50%, se oculta a ~70%)
    tl.fromTo('.text-2', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.1, ease: 'power1.out' }, 0.50)
      .to('.text-2', { opacity: 0, y: -50, duration: 0.1, ease: 'power1.in' }, 0.65);

    // 4. Texto 3 (Aparece a ~75%, se oculta a ~95%)
    tl.fromTo('.text-3', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.1, ease: 'power1.out' }, 0.75)
      .to('.text-3', { opacity: 0, y: -50, duration: 0.1, ease: 'power1.in' }, 0.90);

  }, [loaded, images]); // Se re-ejecuta solo si las imágenes cargan

  // Reflow seguro al rotar dispositivo o encoger ventana
  useEffect(() => {
    const handleResize = () => {
      if (loaded && canvasRef.current) {
        // Obligar un render con el nuevo tamaño sin cambiar el progreso del bus
        // (ScrollTrigger refrescará por atrás su progreso)
        ScrollTrigger.refresh();
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [loaded]);

  return (
    <section className="scrollytelling-wrapper" ref={containerRef}>
      {/* Contenedor que ancla visualmente la página mientras se hace el scroll interno */}
      <div className="scrollytelling-sticky">
        <canvas ref={canvasRef} className="scrollytelling-canvas" />

        {/* INDICADOR DE SCROLL (NUEVO) */}
        <div className="scroll-indicator">
          <span className="scroll-text">Desliza</span>
          <div className="mouse-icon">
            <div className="wheel"></div>
          </div>
        </div>

        {/* Capa base para los textos (GSAP domina su visualización) */}
        <div className="scrollytelling-overlay">

          <div className="scrollytelling-text text-welcome" style={{ top: '50%', transform: 'translateY(-50%)', width: '100%', display: 'flex', justifyContent: 'center', opacity: 1 }}>
            <img
              src={logoSolariumClean}
              alt="Solarium SAS"
              style={{
                width: '90%',
                maxWidth: '650px',
                height: 'auto',
                filter: 'drop-shadow(0px 10px 20px rgba(0,0,0,0.15))'
              }}
            />
          </div>

          <div className="scrollytelling-text text-1" style={{ top: '50%' }}>
            Excelencia en <br /> <span className="scrollytelling-highlight">Transporte Especial</span>
          </div>

          <div className="scrollytelling-text text-2" style={{ top: '50%' }}>
            Seguridad y Confort <br /> <span className="scrollytelling-highlight">en cada Kilómetro</span>
          </div>

          <div className="scrollytelling-text text-3" style={{ top: '50%' }}>
            Llegamos a donde <br /> <span className="scrollytelling-highlight">tus sueños necesiten</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusAnimation;