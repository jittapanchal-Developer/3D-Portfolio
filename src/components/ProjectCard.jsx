import { useRef, useState, useCallback } from 'react';

/**
 * A glassmorphism project card with cursor-reactive 3D tilt effect.
 */
export default function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    setTilt({ rotateX, rotateY });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ rotateX: 0, rotateY: 0 });
  }, []);

  return (
    <div
      ref={cardRef}
      className="project-card glass-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
      }}
      id={`project-${project.id}`}
    >
      <div className="card-header">
        <div className="card-icon">{project.icon}</div>
      </div>

      <h3>{project.title}</h3>
      <p className="card-description">{project.description}</p>

      <ul className="card-features">
        {project.features.map((feature, i) => (
          <li key={i}>{feature}</li>
        ))}
      </ul>

      <div className="card-tags">
        {project.tags.map((tag) => (
          <span className="tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>

      <div className="card-stores">
        {project.stores.map((store) => (
          <span className="store-badge" key={store.platform}>
            <span className="store-icon">{store.icon}</span>
            {store.name}
          </span>
        ))}
      </div>
    </div>
  );
}
