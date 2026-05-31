import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

/**
 * Projects showcase section with scroll-animated,
 * cursor-reactive project cards in a responsive grid.
 */
export default function ProjectsSection() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      // Heading animation
      gsap.fromTo(
        '.projects-section .section-heading',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.projects-section .section-heading',
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Stagger cards
      gsap.fromTo(
        '.project-card',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section className="projects-section" id="projects" ref={sectionRef}>
      <div className="container">
        <div className="section-heading">
          <div className="underline-bar" />
          <h2>Projects</h2>
          <p>
            Cross-platform applications engineered with Flutter & Dart,
            deployed to both major app stores.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
