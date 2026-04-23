"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";

const ITEMS = [
  { id: '01', title: 'Querido Cuervo Studio', type: 'Instalaciones', img: '/cuervo_studio.png' },
  { id: '02', title: 'Silence Power', type: 'Cine & Comercial TV', img: '/cuervo_cine.png' },
  { id: '03', title: 'Minimalist Shoot', type: 'Digital & Producto', img: '/cuervo_hero_light.png' },
  { id: '04', title: 'V-Lux Podcast', type: 'Producción de Audio', img: '/cuervo_podcast.png' },
];

const SERVICES = [
  { name: "Producción Cinematográfica", desc: "Comerciales, cortometrajes y videos musicales con calidad de cine." },
  { name: "Fotografía Comercial", desc: "Campañas editoriales y producto con dirección de arte especializada." },
  { name: "Renta de Estudio", desc: "Espacio equipado en Narvarte para producciones de alto nivel." },
  { name: "V-Lux Podcast", desc: "Grabación de audio y video multicámara para podcasts." }
];

export default function CinematicPortal() {
  const heroContainerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLImageElement>(null);
  
  const [heroText, setHeroText] = useState("Querido Cuervo");

  // Vestaboard Scramble Effect
  useEffect(() => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const startStr = "QUERIDO CUERVO";
    const targetStr = "QUERVO";
    
    let iteration = 0;
    let intervalId: NodeJS.Timeout;
    const maxIterations = 40; // Total frames of animation
    
    // Wait 1.5 seconds before starting the scramble
    const startTimeout = setTimeout(() => {
      intervalId = setInterval(() => {
        let nextStr = "";
        
        // Calculate current length: interpolates from 14 down to 6
        const currentLength = Math.max(
          targetStr.length,
          Math.floor(startStr.length - ((startStr.length - targetStr.length) * (iteration / maxIterations)))
        );
        
        for (let i = 0; i < currentLength; i++) {
          // Calculate when this specific character should settle (left to right)
          const settleTime = (i / targetStr.length) * (maxIterations * 0.7); 
          
          if (i < targetStr.length && iteration >= settleTime) {
            // Character has settled on the target letter
            nextStr += targetStr[i];
          } else {
            // Character is still scrambling
            nextStr += chars[Math.floor(Math.random() * chars.length)];
          }
        }
        
        setHeroText(nextStr);
        
        iteration++;
        if (iteration > maxIterations) {
          clearInterval(intervalId);
          setHeroText(targetStr); // Ensure perfect final state
        }
      }, 50); // 50ms per frame for a fast mechanical scramble look
    }, 1500);
    
    return () => {
      clearTimeout(startTimeout);
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  // GSAP Focal Pull Scroll Animation
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    let ctx = gsap.context(() => {
      
      // 1. Focal Pull Animation
      let tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroContainerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        }
      });

      // Text blurs and fades out
      tl.to(textRef.current, {
        opacity: 0,
        filter: "blur(15px)",
        scale: 0.9,
        duration: 1
      }, 0);

      // Instruction text fades out fast
      tl.to(".instruction-text", {
        opacity: 0,
        duration: 0.3
      }, 0);

      // Video/Image sharpens and brightens
      tl.to(videoRef.current, {
        opacity: 1,
        filter: "blur(0px)",
        scale: 1,
        duration: 1
      }, 0);

      // 2. Portfolio Grid Fade In
      const gridItems = gsap.utils.toArray<HTMLElement>(".grid-item");
      gridItems.forEach((item) => {
        gsap.to(item, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        });
      });

      // 3. Manifesto Reveal
      gsap.fromTo(".manifesto-text", 
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 1.5, ease: "power3.out",
          scrollTrigger: {
            trigger: ".manifesto-section",
            start: "top 80%",
          }
        }
      );

      // 4. Services Reveal
      const services = gsap.utils.toArray<HTMLElement>(".service-item");
      services.forEach((service) => {
        gsap.to(service.querySelectorAll(".service-name, .service-desc"), {
          y: 0,
          duration: 1,
          ease: "power4.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: service,
            start: "top 90%",
          }
        });
      });

      // 5. Arsenal Parallax
      gsap.to(".arsenal-image", {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: ".arsenal-section",
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });

    });
    
    return () => ctx.revert();
  }, []);

  return (
    <>
      <header className="header-cinema">
        <div>QUERIDO CUERVO / PRODUCTORA AUDIOVISUAL</div>
        <div>ESTUDIO NARVARTE</div>
      </header>

      {/* The Hero Section (Focal Pull) */}
      <div ref={heroContainerRef} className="focal-hero-container">
        <div className="focal-hero-sticky">
          
          {/* Background image to sharpen */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={videoRef} src="/cuervo_hero.png" alt="Reel" className="focal-video" />
          
          {/* Small elegant text with vestaboard scramble effect */}
          <div ref={textRef} className="focal-text-container">
            <h1 className="focal-title">
              {heroText}
            </h1>
            <div className="focal-subtitle">Estudio Creativo</div>
          </div>
          
          <div className="instruction-text">SCROLL TO FOCUS</div>
        </div>
      </div>

      {/* The Portfolio Section */}
      <section className="portfolio-section">
        <h2 className="grid-title">PORTFOLIO</h2>
        <div className="portfolio-grid">
          {ITEMS.map((item) => (
            <div key={item.id} className="grid-item">
              <div className="image-container">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.img} alt={item.title} />
              </div>
              <div className="item-info">
                <h3 className="item-title">{item.title}</h3>
                <div className="item-category">{item.type}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The Manifesto Section */}
      <section className="manifesto-section">
        <h2 className="manifesto-text">
          No hacemos simples videos. Construimos narrativas visuales de alto impacto. Nuestro estudio en Narvarte es un lienzo en blanco para marcas que exigen calidad cinematográfica.
        </h2>
      </section>

      {/* The Services Section */}
      <section className="services-section">
        <div className="section-label">Capabilities</div>
        <ul className="service-list">
          {SERVICES.map((srv, idx) => (
            <li key={idx} className="service-item">
              <h3 className="service-name">{srv.name}</h3>
              <p className="service-desc">{srv.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* The Arsenal (Gear) Section */}
      <section className="arsenal-section">
        <div className="arsenal-image-wrapper">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/cuervo_studio.png" alt="Sony Cinema Line" className="arsenal-image" />
        </div>
        <div className="arsenal-content">
          <div className="section-label">El Arsenal</div>
          <h2 className="arsenal-title">SONY CINEMA<br/>LINE</h2>
          <p className="arsenal-text">
            Nuestra productora está equipada con tecnología de grado cinematográfico. Disparamos con el ecosistema Sony Cinema Line FX para garantizar el máximo rango dinámico, ciencia de color impecable y resolución 4K a 120fps en todas nuestras producciones.
          </p>
        </div>
      </section>

      {/* The Footer Section */}
      <footer className="footer-section">
        <div className="footer-main">
          <div className="section-label">Ponte en contacto</div>
          <h1 className="footer-cta">HABLEMOS.</h1>
        </div>
        <div className="footer-bottom">
          <div className="footer-info">
            <p>Querido Cuervo Studio</p>
            <p>Colonia Narvarte Poniente</p>
            <p>CDMX, México</p>
          </div>
          <div className="footer-links">
            <a href="#">Instagram</a>
            <a href="#">Vimeo</a>
            <a href="#">Contacto</a>
          </div>
        </div>
      </footer>
    </>
  );
}
