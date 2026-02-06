"use client"

import { HeroScene } from "@/components/canvas/HeroScene"
import { TypeAnimation } from "react-type-animation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Code, Zap } from "lucide-react"

export function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <HeroScene />
      
      <div className="relative z-10 container px-4 md:px-6 flex flex-col items-center text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.5 }}
           className="space-y-4"
        >
           <motion.h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight">
  {/* Pshyco Lab - Letter by letter */}
  <div className="overflow-hidden">
    {"Pshyco Lab".split("").map((char, i) => (
      <motion.span
        key={i}
        initial={{ opacity: 0, y: 50, rotateX: -90 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ 
          delay: i * 0.08, 
          duration: 0.6,
          type: "spring",
          stiffness: 100
        }}
        className="inline-block bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent"
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    ))}
  </div>
  
  {/* IT Solutions - Blue to Green gradient matching logo */}
  <motion.div
    initial={{ opacity: 0, scale: 0.8, y: 20 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ delay: 1, duration: 0.8, type: "spring", stiffness: 120 }}
    className="relative mt-2 md:mt-4"
  >
    <span className="relative inline-block">
      {/* Blue to Green gradient like your logo */}
      <span className="bg-gradient-to-r from-[#1e40af] via-[#3b82f6] to-[#4ade80] bg-clip-text text-transparent font-black">
        IT Solutions
      </span>
    </span>
  </motion.div>
</motion.h1>
            
            <div className="text-xl md:text-3xl font-mono text-muted-foreground min-h-[50px]">
               <TypeAnimation
                  sequence={[
                    "Dream",
                    1000,
                    "Design",
                    1000,
                    "Build",
                    1000,
                    "Dream Design Build Smart",
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
            </div>
            
            <motion.div 
               className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 1.2, duration: 0.8 }}
            >
                <Button size="lg" className="group text-lg h-14 px-8 rounded-full">
                    Get Started 
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
                 <Button size="lg" variant="outline" className="text-lg h-14 px-8 rounded-full bg-background/80">
                    Our Services
                </Button>
            </motion.div>
        </motion.div>
      </div>
      
      <div className="absolute bottom-10 left-0 right-0 flex justify-center animate-bounce">
         <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-foreground/50 rounded-full animate-scroll" />
         </div>
      </div>
    </section>
  )
}
