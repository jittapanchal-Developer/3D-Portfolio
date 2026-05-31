import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * A field of ~200 floating particles that drift gently,
 * adding depth and atmosphere to the hero 3D scene.
 */
export default function Particles({ count = 200 }) {
  const meshRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Generate random positions, scales, and speeds
  const particles = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        position: [
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
        ],
        scale: Math.random() * 0.5 + 0.1,
        speed: Math.random() * 0.2 + 0.05,
        offset: Math.random() * Math.PI * 2,
      });
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();

    particles.forEach((particle, i) => {
      const { position, scale, speed, offset } = particle;
      dummy.position.set(
        position[0] + Math.sin(time * speed + offset) * 0.5,
        position[1] + Math.cos(time * speed * 0.8 + offset) * 0.4,
        position[2] + Math.sin(time * speed * 0.6 + offset) * 0.3
      );
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <sphereGeometry args={[0.03, 8, 8]} />
      <meshBasicMaterial
        color="#93C5FD"
        transparent
        opacity={0.6}
        toneMapped={false}
      />
    </instancedMesh>
  );
}
