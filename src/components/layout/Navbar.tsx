"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Work", href: "#work" },
    { name: "Contact", href: "#contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  const pathname = usePathname()

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled ? "bg-background/80 backdrop-blur-md border-b" : "bg-transparent"
      )}
    >
      <div className="container px-4 h-24 flex items-center justify-between">
               <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-14 w-14 transition-transform group-hover:scale-110">
                 <Image 
                    src="/logo.png" 
                    alt="Pshyco Lab Logo" 
                    fill
                    className="object-contain"
                    priority
                 />
            </div>
            <span className="font-bold text-2xl tracking-tight">
              <span className="text-foreground">Pshyco</span>
              <span className="text-primary ml-1">Lab™</span>
            </span>
        </Link>
        

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-lg font-normal hover:text-primary transition-colors"
                >
                    {item.name}
                </Link>
            ))}
            <a href="https://wa.me/94763107113" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="rounded-full text-lg font-normal px-8">Get a Quote</Button>
            </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-4 md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 -mr-2 text-foreground"
              aria-label="Toggle menu"
            >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-background border-b overflow-hidden"
            >
                <nav className="flex flex-col gap-4 p-4">
                    {navItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="text-lg font-medium py-2 border-b border-border/50"
                        >
                            {item.name}
                        </Link>
                    ))}
                    <a href="https://wa.me/94763107113" target="_blank" rel="noopener noreferrer">
                      <Button className="w-full mt-4" onClick={() => setIsOpen(false)}>Get a Quote</Button>
                    </a>
                </nav>
            </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
