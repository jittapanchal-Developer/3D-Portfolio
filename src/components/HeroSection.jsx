import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import HeroScene from './HeroScene';
import { useMousePosition } from '../hooks/useMousePosition';

/**
 * Full-viewport hero section with 3D scene backdrop
 * and animated text content overlay.
 */
export default function HeroSection() {
  const contentRef = useRef(null);
  const mouse = useMousePosition();

  // Stagger-animate text elements on mount
  useGSAP(
    () => {
      const elements = contentRef.current.querySelectorAll('.hero-animate');
      gsap.fromTo(
        elements,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          delay: 0.3,
        }
      );
    },
    { scope: contentRef }
  );

  return (
    <section className="hero" id="hero">
      {/* 3D background */}
      <div className="hero-canvas">
        <HeroScene mouse={mouse} />
      </div>

      {/* Text overlay */}
      <div className="hero-content" ref={contentRef}>
        <div className="hero-badge hero-animate">
          <span className="badge-dot" />
          Available for Projects
        </div>

        <h1 className="hero-animate">Jatin</h1>

        <p className="hero-subtitle hero-animate">Lead Web & Mobile Developer</p>

        <p className="hero-tagline hero-animate">
          Crafting cross-platform experiences with Flutter, React & beyond.
          Turning complex ideas into elegant, high-performance applications.
        </p>

        <a href="#projects" className="hero-cta hero-animate" onClick={(e) => {
          e.preventDefault();
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        }}>
          <span>View My Work</span>
          <span className="cta-arrow">→</span>
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
