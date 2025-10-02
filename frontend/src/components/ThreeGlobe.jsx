import React from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Earth component using useFrame for animation
function Earth() {
  const mesh = React.useRef();
  useFrame(() => {
    if (mesh.current) {
      mesh.current.rotation.y += 0.001;
    }
  });

  // Create a sphere geometry and a basic material
  const geometry = new THREE.SphereGeometry(2, 32, 32);
  const material = new THREE.MeshBasicMaterial({ color: 0x0077ff, wireframe: true });

  return <mesh ref={mesh} geometry={geometry} material={material} />;
}

// Main component that renders the 3D scene
export default function ThreeGlobe() {
  return (
    <div style={{ width: '100%', height: '80vh' }}>
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <Earth />
        <OrbitControls />
      </Canvas>
    </div>
  );
}