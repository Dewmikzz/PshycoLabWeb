"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { Points, PointMaterial } from "@react-three/drei"
import * as random from "maath/random/dist/maath-random.cjs"
import { useState, useRef, Suspense } from "react"
import { useTheme } from "next-themes"
import { useIsMobile } from "@/hooks/use-mobile"

/* -------------------------------------------------------------------------------------------------
 * 3D Globe Component
 * -----------------------------------------------------------------------------------------------*/
function Globe() {
  const ref = useRef<any>()
  
  useFrame((state, delta) => {
    if (ref.current) {
        ref.current.rotation.y += delta / 20
    }
  })

  const { theme } = useTheme()
  const isLight = theme === "light"
  const color = isLight ? "#000000" : "#4ade80" 

  return (
    <group rotation={[0.2, 0, 0]}>
        <mesh ref={ref}>
            <sphereGeometry args={[2.5, 32, 32]} />
            <meshBasicMaterial 
                color={color} 
                wireframe 
                transparent 
                opacity={isLight ? 0.03 : 0.05} 
            />
        </mesh>
    </group>
  )
}

/* -------------------------------------------------------------------------------------------------
 * Stars Component
 * -----------------------------------------------------------------------------------------------*/
function Stars({ count = 5000, ...props }: any) {
  const ref = useRef<any>()
  const [sphere] = useState(() => random.inSphere(new Float32Array(count * 3), { radius: 1.5 }))
  
  useFrame((state, delta) => {
    if (ref.current) {
        ref.current.rotation.x -= delta / 15
        ref.current.rotation.y -= delta / 20
    }
  })

  const { theme } = useTheme()

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color={theme === "light" ? "#000000" : "#ffffff"}
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  )
}

/* -------------------------------------------------------------------------------------------------
 * Scene Composition
 * -----------------------------------------------------------------------------------------------*/
function SceneContent() {
    const isMobile = useIsMobile()
    return (
        <>
            <Stars key={isMobile ? "mobile" : "desktop"} count={isMobile ? 500 : 2000} />
            <Globe />
        </>
    )
}

export function HeroScene() {
    return (
        <div className="absolute inset-0 z-0 h-full w-full pointer-events-none">
            <Canvas 
                camera={{ position: [0, 0, 1] }}
                gl={{ 
                    antialias: false,
                    powerPreference: "high-performance"
                }}
                dpr={[1, 1.5]}
            >
                <Suspense fallback={null}>
                    <SceneContent />
                </Suspense>
            </Canvas>
        </div>
    )
}