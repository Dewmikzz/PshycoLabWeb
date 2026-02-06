"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState, Suspense } from "react"
import Image from "next/image"
import logo from "@/logo.png"
import { Canvas, useFrame } from "@react-three/fiber"
import { useRef } from "react"
import * as THREE from "three"

// 3D Background Animation - Floating Particles
function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null)
  const particleCount = 1000
  
  const positions = new Float32Array(particleCount * 3)
  for (let i = 0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 20
  }
  
  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.05
      pointsRef.current.rotation.x = state.clock.getElapsedTime() * 0.03
    }
  })
  
  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#4ade80"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

// Rotating wireframe sphere
function WireframeSphere() {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.2
      meshRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.3
    }
  })
  
  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[3, 32, 32]} />
      <meshStandardMaterial 
        color="#4ade80" 
        wireframe 
        transparent
        opacity={0.15}
      />
    </mesh>
  )
}

export function Preloader() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => setIsLoading(false), 500)
          return 100
        }
        return prev + Math.random() * 10
      })
    }, 100)

    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[9999] bg-background"
        >
          {/* 3D Background Canvas */}
          <div className="absolute inset-0 opacity-40">
            <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1} />
              <Suspense fallback={null}>
                <ParticleField />
                <WireframeSphere />
              </Suspense>
            </Canvas>
          </div>

          {/* Foreground Content */}
          <div className="relative z-10 flex items-center justify-center h-full">
            <div className="flex flex-col items-center gap-8">
              
              {/* Logo with glow */}
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, type: "spring" }}
                className="relative"
              >
                {/* Pulsing glow */}
                <motion.div
                  animate={{ 
                    scale: [1, 1.3, 1],
                    opacity: [0.2, 0.4, 0.2]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 -m-6 bg-primary/30 blur-3xl rounded-full"
                />
                
                {/* Logo */}
                <div className="relative h-24 w-24">
                  <Image
                    src={logo}
                    alt="Pshyco Lab"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </motion.div>

              {/* Brand name */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-center"
              >
                <div className="font-bold text-3xl tracking-tight mb-2">
                  <span className="text-foreground">Pshyco Lab</span>
                  <span className="text-primary ml-2">IT</span>
                </div>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-sm text-muted-foreground font-medium"
                >
                  Onboarding to <span className="text-primary font-semibold">PshycoWorld</span>
                </motion.div>
              </motion.div>

              {/* Progress bar */}
              <div className="w-80 space-y-2">
                <div className="relative h-1.5 bg-border/30 rounded-full overflow-hidden backdrop-blur-sm">
                  <motion.div
                    animate={{ width: `${progress}%` }}
                    className="h-full bg-gradient-to-r from-primary via-blue-500 to-primary relative"
                  >
                    <motion.div
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    />
                  </motion.div>
                </div>
                
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-muted-foreground">LOADING SYSTEM</span>
                  <span className="text-primary font-bold">{Math.floor(progress)}%</span>
                </div>
              </div>

              {/* Status */}
              <motion.div
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-[10px] font-mono text-muted-foreground tracking-widest"
              >
                {progress < 30 && "INITIALIZING..."}
                {progress >= 30 && progress < 60 && "LOADING AI MODULES..."}
                {progress >= 60 && progress < 90 && "CONNECTING..."}
                {progress >= 90 && "READY"}
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}