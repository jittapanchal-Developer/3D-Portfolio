import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  marketingCapabilities,
  videoScenePlan,
  videoAesthetics,
} from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

/**
 * Marketing & Media section with three content blocks:
 * 1. Digital Marketing Expertise
 * 2. Professional Video Production (scene plan timeline)
 * 3. Video Aesthetics grid
 * All animated with GSAP ScrollTrigger.
 */
export default function MarketingSection() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      // Section heading
      gsap.fromTo(
        '.marketing-section .section-heading',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.marketing-section .section-heading',
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Block 1 — marketing expertise
      gsap.fromTo(
        '.marketing-block-1 .marketing-text',
        { opacity: 0, x: -60 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.marketing-block-1',
            start: 'top 78%',
            toggleActions: 'play none none none',
          },
        }
      );

      gsap.fromTo(
        '.marketing-block-1 .capability-item',
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.marketing-block-1 .capabilities-list',
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Block 2 — video production
      gsap.fromTo(
        '.marketing-block-2 .marketing-text',
        { opacity: 0, x: 60 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.marketing-block-2',
            start: 'top 78%',
            toggleActions: 'play none none none',
          },
        }
      );

      gsap.fromTo(
        '.scene-step',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.scene-plan',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Block 3 — video aesthetics
      gsap.fromTo(
        '.marketing-block-3 .marketing-text',
        { opacity: 0, x: -60 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.marketing-block-3',
            start: 'top 78%',
            toggleActions: 'play none none none',
          },
        }
      );

      gsap.fromTo(
        '.aesthetic-card',
        { opacity: 0, scale: 0.85 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: '.aesthetics-grid',
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section className="marketing-section" id="marketing" ref={sectionRef}>
      <div className="container">
        <div className="section-heading">
          <div className="underline-bar" />
          <h2>Marketing & Media</h2>
          <p>
            Bridging development and marketing with strategic digital campaigns
            and professional app promo video production.
          </p>
        </div>

        {/* Block 1 — Digital Marketing */}
        <div className="marketing-block marketing-block-1">
          <div className="marketing-text">
            <h3>Digital Marketing Expertise</h3>
            <p>
              Combining deep technical knowledge with marketing acumen to drive app
              visibility, user acquisition, and long-term growth across digital channels.
            </p>
          </div>
          <div className="capabilities-list">
            {marketingCapabilities.map((cap) => (
              <div className="capability-item" key={cap}>
                <span className="check-icon">✓</span>
                {cap}
              </div>
            ))}
          </div>
        </div>

        {/* Block 2 — Video Production */}
        <div className="marketing-block reverse marketing-block-2">
          <div className="marketing-text">
            <h3>Professional App Promo Videos</h3>
            <p>
              End-to-end video production for app promos — from scripting and scene planning
              through to polished post-production. Every frame designed to convert viewers into users.
            </p>
          </div>
          <div className="scene-plan">
            <h4>🎬 Scene Production Plan</h4>
            {videoScenePlan.map((step) => (
              <div className="scene-step" key={step.scene}>
                <div className="step-indicator">
                  <div className="step-number">{step.scene}</div>
                  <div className="step-line" />
                </div>
                <div className="step-content">
                  <h5>{step.title}</h5>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Block 3 — Video Aesthetics */}
        <div className="marketing-block marketing-block-3">
          <div className="marketing-text">
            <h3>Cinematic Video Aesthetics</h3>
            <p>
              Every production element is carefully crafted to maintain visual excellence
              and brand cohesion — from color grading to sound design.
            </p>
          </div>
          <div className="aesthetics-grid">
            {videoAesthetics.map((item) => (
              <div className="aesthetic-card" key={item.title}>
                <span className="aesthetic-icon">{item.icon}</span>
                <h5>{item.title}</h5>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
