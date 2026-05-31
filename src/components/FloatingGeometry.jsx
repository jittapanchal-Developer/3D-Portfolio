import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * A constellation of geometric shapes that subtly react
 * to mouse movement, creating an immersive hero backdrop.
 *
 * Receives normalized mouse position (-1 to 1) as props.
 */

const SHAPES = [
  {
    geometry: 'icosahedron',
    args: [1, 0],
    position: [3, 1.2, -2],
    rotationSpeed: { x: 0.003, y: 0.005, z: 0.002 },
    color: '#3B82F6',
    emissive: '#1E3A8A',
    scale: 1.1,
  },
  {
    geometry: 'torus',
    args: [0.7, 0.25, 16, 32],
    position: [-3.5, -0.5, -1],
    rotationSpeed: { x: 0.004, y: 0.003, z: 0.006 },
    color: '#60A5FA',
    emissive: '#2563EB',
    scale: 1.0,
  },
  {
    geometry: 'octahedron',
    args: [0.9, 0],
    position: [1.5, -2, -3],
    rotationSpeed: { x: 0.005, y: 0.004, z: 0.003 },
    color: '#93C5FD',
    emissive: '#3B82F6',
    scale: 0.9,
  },
  {
    geometry: 'dodecahedron',
    args: [0.75, 0],
    position: [-2, 2.5, -2.5],
    rotationSpeed: { x: 0.002, y: 0.006, z: 0.004 },
    color: '#2563EB',
    emissive: '#1E3A8A',
    scale: 0.85,
  },
  {
    geometry: 'torus',
    args: [0.5, 0.15, 16, 32],
    position: [4.5, -1.8, -4],
    rotationSpeed: { x: 0.006, y: 0.002, z: 0.005 },
    color: '#60A5FA',
    emissive: '#2563EB',
    scale: 0.7,
  },
];

function GeometryNode({ geometry, args, position, rotationSpeed, color, emissive, scale }) {
  const meshRef = useRef();

  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color,
        emissive,
        emissiveIntensity: 0.3,
        metalness: 0.8,
        roughness: 0.15,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
        transparent: true,
        opacity: 0.85,
        envMapIntensity: 1.5,
      }),
    [color, emissive]
  );

  return (
    <mesh ref={meshRef} position={position} scale={scale} material={material}>
      {geometry === 'icosahedron' && <icosahedronGeometry args={args} />}
      {geometry === 'torus' && <torusGeometry args={args} />}
      {geometry === 'octahedron' && <octahedronGeometry args={args} />}
      {geometry === 'dodecahedron' && <dodecahedronGeometry args={args} />}
    </mesh>
  );
}

export default function FloatingGeometry({ mouse }) {
  const groupRef = useRef();
  const targetRotation = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Lerp toward the mouse-driven target rotation
    targetRotation.current.x = mouse.y * 0.3;
    targetRotation.current.y = mouse.x * 0.3;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotation.current.x,
      0.02
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotation.current.y,
      0.02
    );

    // Rotate individual children
    groupRef.current.children.forEach((child, i) => {
      const shape = SHAPES[i];
      if (shape && child.isMesh) {
        child.rotation.x += shape.rotationSpeed.x;
        child.rotation.y += shape.rotationSpeed.y;
        child.rotation.z += shape.rotationSpeed.z;

        // Gentle float
        child.position.y =
          shape.position[1] + Math.sin(state.clock.elapsedTime * 0.5 + i) * 0.3;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {SHAPES.map((shape, i) => (
        <GeometryNode key={i} {...shape} />
      ))}
    </group>
  );
}
