import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import FloatingGeometry from './FloatingGeometry';
import Particles from './Particles';

/**
 * The Three.js Canvas wrapper for the hero section.
 * Contains the floating geometry constellation and ambient particles.
 */
export default function HeroScene({ mouse }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 50 }}
      dpr={[1, 2]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      style={{ background: 'transparent' }}
    >
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#60A5FA" />
      <pointLight position={[-5, -3, 3]} intensity={0.8} color="#3B82F6" />
      <pointLight position={[0, 0, 6]} intensity={0.5} color="#93C5FD" />

      {/* Environment for reflections */}
      <Environment preset="night" />

      {/* 3D objects */}
      <FloatingGeometry mouse={mouse} />
      <Particles count={200} />
    </Canvas>
  );
}
