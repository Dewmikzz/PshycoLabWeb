"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, Sphere, MeshDistortMaterial } from "@react-three/drei"
import { useTheme } from "next-themes"

function Loader3D() {
    const { theme } = useTheme()
    return (
        <Canvas>
            <ambientLight intensity={1} />
            <directionalLight position={[2, 2, 5]} />
            <Sphere args={[1, 32, 32]} scale={1.5}>
                <MeshDistortMaterial
                    color={theme === "dark" ? "#3b82f6" : "#000000"}
                    attach="material"
                    distort={0.4}
                    speed={2}
                />
            </Sphere>
        </Canvas>
    )
}

export function Preloader() {
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
        setProgress((prev) => {
            if (prev >= 100) {
                clearInterval(timer)
                setTimeout(() => setLoading(false), 500)
                return 100
            }
            return prev + 1
        })
    }, 20)
    return () => clearInterval(timer)
  }, [])

  return (
    <AnimatePresence mode="wait">
      {loading && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <div className="h-64 w-64">
             <Loader3D />
          </div>
          <motion.div
            className="mt-8 text-4xl font-bold font-mono tracking-widest text-primary"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {progress}%
          </motion.div>
          <p className="mt-2 text-sm text-muted-foreground uppercase tracking-[0.3em]">
             Dream Design Build
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
