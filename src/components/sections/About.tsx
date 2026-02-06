"use client"

import { stats } from "@/data/stats"
import { motion, useInView, useMotionValue, useSpring } from "framer-motion"
import { useRef, useEffect, useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import createGlobe from "cobe"

/* -------------------------------------------------------------------------------------------------
 * Animated Counter
 * -----------------------------------------------------------------------------------------------*/
function Counter({ value, suffix }: { value: number, suffix: string }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })
    const motionValue = useMotionValue(0)
    const springValue = useSpring(motionValue, { duration: 2000 })
    const [displayValue, setDisplayValue] = useState(0)
    
    useEffect(() => {
        if (isInView) motionValue.set(value)
    }, [isInView, value, motionValue])
    
    useEffect(() => {
        return springValue.on("change", (latest) => setDisplayValue(Math.floor(latest)))
    }, [springValue])
    
    return (
        <span ref={ref} className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-blue-500 to-primary bg-clip-text text-transparent">
            {displayValue}{suffix}
        </span>
    )
}

/* -------------------------------------------------------------------------------------------------
 * Interactive Globe (Theme Aware)
 * -----------------------------------------------------------------------------------------------*/
function InteractiveGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointerInteracting = useRef<number | null>(null)
  const pointerInteractionMovement = useRef(0)
  const [rotation, setRotation] = useState(0)
  const [isDarkMode, setIsDarkMode] = useState(true)

  // Detect Dark Mode
  useEffect(() => {
    const checkDarkMode = () => {
      const isDark = document.documentElement.classList.contains("dark")
      setIsDarkMode(isDark)
    }
    
    checkDarkMode()
    
    const observer = new MutationObserver(checkDarkMode)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    
    return () => observer.disconnect()
  }, [])

  // Connection locations - Updated with Malaysia and China
  const locations = useMemo(() => [
    { lat: 7.8731, lon: 80.7718, name: "Sri Lanka" },
    { lat: 51.5074, lon: -0.1278, name: "UK" },
    { lat: 1.3521, lon: 103.8198, name: "Singapore" },
    { lat: 3.1390, lon: 101.6869, name: "Malaysia" },
    { lat: 39.9042, lon: 116.4074, name: "China" },
  ], [])

  useEffect(() => {
    let phi = 0
    let width = 0
    const onResize = () => canvasRef.current && (width = canvasRef.current.offsetWidth)
    window.addEventListener('resize', onResize)
    onResize()

    // Theme-based configuration
    const darkConfig = {
        dark: 1,
        baseColor: [0.3, 0.3, 1],
        markerColor: [0.55, 0.8, 0.3],
        glowColor: [0, 0, 0],
        mapBrightness: 6,
    }

    const lightConfig = {
        dark: 0,
        baseColor: [0.2, 0.4, 0.9],      // Deep Blue dots (like the image)
        markerColor: [1, 0.3, 0.6],      // Pink markers (like the image)
        glowColor: [0.4, 0.6, 1],        // Blue glow
        mapBrightness: 5,
    }

    // WHITE & LIME THEME ⚪🟢
    const config = {
        dark: 1 as const,
        // Pure White Base
        baseColor: [1, 1, 1] as [number, number, number], 
        // Lime Green Markers
        markerColor: [0.55, 0.8, 0.29] as [number, number, number], 
        // Royal Blue Glow (for contrast)
        glowColor: [0, 0.4, 0.8] as [number, number, number], 
        mapBrightness: 1.2,
    }

    const globe = createGlobe(canvasRef.current!, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: 0,
      theta: 0.3,
      dark: config.dark,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: config.mapBrightness,
      baseColor: config.baseColor,
      markerColor: config.markerColor,
      glowColor: config.glowColor,
      markers: locations.map(loc => ({
        location: [loc.lat, loc.lon],
        size: 0.1
      })),
      onRender: (state) => {
        if (!pointerInteracting.current) {
          phi += 0.005
        }
        state.phi = phi + rotation
        state.width = width * 2
        state.height = width * 2
        
        // Pulsing markers animation 💓
        state.markers = locations.map(loc => ({
          location: [loc.lat, loc.lon],
          size: 0.1 + Math.sin(Date.now() / 500) * 0.05
        }))
      }
    })

    setTimeout(() => canvasRef.current!.style.opacity = '1')
    return () => {
      globe.destroy()
      window.removeEventListener('resize', onResize)
    }
  }, [rotation, isDarkMode, locations])

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <canvas
        ref={canvasRef}
        className="w-full h-full max-w-[600px] max-h-[600px] opacity-0 transition-opacity duration-1000"
        style={{
          cursor: pointerInteracting.current !== null ? 'grabbing' : 'grab'
        }}
        onPointerDown={(e) => {
          pointerInteracting.current = e.clientX - pointerInteractionMovement.current
          if (canvasRef.current) canvasRef.current.style.cursor = 'grabbing'
        }}
        onPointerUp={() => {
          pointerInteracting.current = null
          if (canvasRef.current) canvasRef.current.style.cursor = 'grab'
        }}
        onPointerOut={() => {
          pointerInteracting.current = null
          if (canvasRef.current) canvasRef.current.style.cursor = 'grab'
        }}
        onMouseMove={(e) => {
          if (pointerInteracting.current !== null) {
            const delta = e.clientX - pointerInteracting.current
            pointerInteractionMovement.current = delta
            setRotation(delta / 150)
          }
        }}
        onTouchMove={(e) => {
          if (pointerInteracting.current !== null && e.touches[0]) {
            const delta = e.touches[0].clientX - pointerInteracting.current
            pointerInteractionMovement.current = delta
            setRotation(delta / 150)
          }
        }}
      />
      
      {/* City Labels */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 flex-wrap justify-center w-full px-4">
        {locations.map((loc) => (
          <span key={loc.name} className="px-3 py-1 text-[10px] uppercase tracking-widest font-bold rounded-full bg-white/10 dark:bg-black/40 text-primary dark:text-cyan-400 border border-primary/20 dark:border-cyan-500/30 backdrop-blur-md shadow-lg">
            {loc.name}
          </span>
        ))}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------------------------------
 * Main About Section
 * -----------------------------------------------------------------------------------------------*/
export function About() {
  return (
    <section id="about" className="relative py-32 overflow-hidden bg-white dark:bg-black/95">
      {/* Background Effects */}
      <div className="absolute inset-0 dark:bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,50,0.5),transparent_80%)]" />
      
      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-tight text-foreground">
              Transforming Ideas into{" "}
              <span className="bg-gradient-to-r from-primary via-blue-500 to-purple-500 bg-clip-text text-transparent">
                Digital Reality
              </span>
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
              At Pshyco Lab, we do not just build software - we craft digital experiences that push boundaries. Founded on the principle of &quot;Dream Design Build Smart,&quot; we are a global technology partner dedicated to turning ambitious visions into innovative solutions that drive real business growth.
            </p>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-8 pt-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="group relative p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(74,222,128,0.15)]"
                >
                  <div className="space-y-2">
                    <Counter value={stat.value} suffix={stat.suffix} />
                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative h-[500px] lg:h-[700px] flex items-center justify-center"
          >
            <InteractiveGlobe />
            
            <div className="absolute top-10 right-0 px-3 py-1 rounded border border-primary/30 bg-background/60 backdrop-blur text-[10px] text-primary font-mono tracking-wider">
              ⚡ SERVICE INITIALIZED WORLDWIDE
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  )
}