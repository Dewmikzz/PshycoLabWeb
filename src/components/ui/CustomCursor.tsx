"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    // Only run on desktop
    if (window.matchMedia("(max-width: 768px)").matches) return

    const moveMouse = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    const checkHover = (e: MouseEvent) => {
        const target = e.target as HTMLElement
        if (target.tagName.toLowerCase() === "button" || target.tagName.toLowerCase() === "a" || target.closest("button") || target.closest("a")) {
            setIsHovering(true)
        } else {
            setIsHovering(false)
        }
    }

    window.addEventListener("mousemove", moveMouse)
    window.addEventListener("mouseover", checkHover)

    return () => {
      window.removeEventListener("mousemove", moveMouse)
      window.removeEventListener("mouseover", checkHover)
    }
  }, [])

  // Return null if on server or mobile (checked via width initially, but hooks run on client)
  // Logic inside effect handles events, but we should render hidden on mobile.
  
  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 rounded-full border border-primary pointer-events-none z-50 mix-blend-difference hidden md:block"
      animate={{
        x: mousePosition.x - 16,
        y: mousePosition.y - 16,
        scale: isHovering ? 2.5 : 1,
        backgroundColor: isHovering ? "rgba(255, 255, 255, 1)" : "transparent"
      }}
      transition={{
        type: "spring",
        stiffness: 150,
        damping: 15,
        mass: 0.1
      }}
    />
  )
}
