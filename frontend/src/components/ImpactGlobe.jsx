// frontend/src/components/ImpactGlobe.jsx
import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import * as THREE from 'three';

// Component to load and display the 3D Earth model
const EarthModel = () => {
  // Use GLTFLoader to load the model
  const gltf = useLoader(GLTFLoader, 'https://threejs.org/examples/models/gltf/RobotExpressive/RobotExpressive.gltf');
  return <primitive object={gltf.scene} scale={0.005} />;
};

// Component to draw the impact zone circles on the globe surface
function ImpactZones({ impactData }) {
    // You'll need to use the impactData (latitude, longitude, radii)
    // to position and scale 3D objects (e.g., spheres or circles)
    // on the globe surface. This is a placeholder for that logic.
    const { latitude, longitude, danger_radius_km, warning_radius_km, safe_radius_km } = impactData;
    // ... conversion of lat/long to 3D coordinates and radius to scale
    return (
        <group>
            {/* Example: A simple sphere for the impact point */}
            <mesh position={[0, 0, 1.01]}>
                <sphereGeometry args={[0.01, 32, 32]} />
                <meshBasicMaterial color="red" />
            </mesh>
            {/* Here you would add the 3D representations of your concentric zones */}
        </group>
    );
}

// Main 3D Globe Component
const ImpactGlobe = ({ impactData }) => {
    // Assume `impactData` is passed as a prop from the parent component
    // that fetches it from the backend.
    
    return (
        <div style={{ height: '80vh', width: '100%' }}>
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} />
                <Suspense fallback={null}>
                    <EarthModel />
                </Suspense>
                {impactData && <ImpactZones impactData={impactData} />}
                <OrbitControls />
            </Canvas>
        </div>
    );
};

export default ImpactGlobe;