"use client"
import { Canvas } from "@react-three/fiber"
import { Float, Torus, Icosahedron, MeshTransmissionMaterial, Environment } from "@react-three/drei"
import { Suspense } from "react"

function FloatingShapes() {
  return (
    <group>
      {/* 1. The Main Ring (Donut) */}
      <Float speed={1.5} rotationIntensity={1} floatIntensity={1}>
        <Torus args={[1.8, 0.4, 16, 32]} position={[2, 1, -1]} rotation={[0.5, 0.5, 0]}>
          <MeshTransmissionMaterial 
            backside
            thickness={0.5}
            roughness={0.1}
            transmission={1}
            ior={1.5}
            chromaticAberration={0.3}
            anisotropy={0.3}
            color="#a5f3fc"
          />
        </Torus>
      </Float>

      {/* 2. The Abstract Gem (Icosahedron) */}
      <Float speed={1} rotationIntensity={1.5} floatIntensity={0.8}>
        <Icosahedron args={[1.2, 0]} position={[-2.5, -0.5, -2]}>
          <MeshTransmissionMaterial 
            backside
            thickness={1}
            roughness={0.1}
            transmission={1}
            ior={1.2}
            chromaticAberration={0.2}
            color="#e0f2fe"
          />
        </Icosahedron>
      </Float>
      
      {/* Lighting environment */}
      <Environment preset="city" />
    </group>
  )
}

export function Service3D() {
  return (
    <div className="absolute inset-0 z-0 h-full w-full pointer-events-none opacity-40">
      <Canvas 
        camera={{ position: [0, 0, 8], fov: 40 }} 
        gl={{ 
          alpha: true,
          antialias: false,
          powerPreference: "high-performance"
        }} 
        dpr={[1, 1.5]}
        performance={{ min: 0.5 }}
      >
        <Suspense fallback={null}>
          <FloatingShapes />
        </Suspense>
      </Canvas>
    </div>
  )
}
