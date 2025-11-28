// components/Shirt3D.jsx
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

function ShirtModel(props) {
  const group = useRef();
  
  // Usar useFrame para la animación de rotación
  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.5; // Gira 360 grados continuamente
    }
  });

  return (
    <group ref={group} {...props} dispose={null}>
      {/* Crearemos una camisa básica con geometrías primitivas */}
      <mesh position={[0, 0, 0]} castShadow>
        {/* Cuerpo de la camisa */}
        <boxGeometry args={[1.2, 1.6, 0.1]} />
        <meshStandardMaterial color="#4f46e5" />
      </mesh>
      
      {/* Manga izquierda */}
      <mesh position={[-0.8, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.12, 0.8, 8]} />
        <meshStandardMaterial color="#4f46e5" />
      </mesh>
      
      {/* Manga derecha */}
      <mesh position={[0.8, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.12, 0.8, 8]} />
        <meshStandardMaterial color="#4f46e5" />
      </mesh>
      
      {/* Cuello */}
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.25, 0.3, 0.2, 8]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

export default function Shirt3D(props) {
  return (
    <Float
      speed={1.5}
      rotationIntensity={0.5}
      floatIntensity={0.5}
    >
      <ShirtModel {...props} />
    </Float>
  );
}