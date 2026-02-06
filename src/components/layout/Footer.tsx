"use client"

import Link from "next/link"
import Image from "next/image"
import { Github, Twitter, Linkedin, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-background border-t border-border/50 py-12">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
 <div className="space-y-4">
    <Link href="/" className="flex items-center gap-3 group">
        <div className="relative h-20 w-20 transition-transform group-hover:scale-110">
             <Image 
                src="/logo.png" 
                alt="Pshyco Lab Logo" 
                fill
                className="object-contain"
             />
        </div>
        <span className="font-bold text-2xl tracking-tight">
          <span className="text-foreground">Pshyco</span>
          <span className="text-primary ml-1">Lab™</span>
        </span>
    </Link>
    <p className="text-sm text-muted-foreground">
        Dream Design Build Smart. <br />
        Creating digital experiences that matter.
    </p>
</div>
            
            {/* ... rest of the footer sections ... */}
            <div>
                <h4 className="font-semibold mb-4">Services</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                    <li><Link href="#" className="hover:text-primary">Web Development</Link></li>
                    <li><Link href="#" className="hover:text-primary">Mobile Apps</Link></li>
                    <li><Link href="#" className="hover:text-primary">IT Consultancy</Link></li>
                    <li><Link href="#" className="hover:text-primary">Cloud Solutions</Link></li>
                </ul>
            </div>
            
            <div>
                <h4 className="font-semibold mb-4">Company</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                    <li><Link href="#about" className="hover:text-primary">About Us</Link></li>
                    <li><Link href="#work" className="hover:text-primary">Portfolio</Link></li>
                    <li><Link href="#" className="hover:text-primary">Careers</Link></li>
                    <li><Link href="#contact" className="hover:text-primary">Contact</Link></li>
                </ul>
            </div>
            
            <div>
                <h4 className="font-semibold mb-4">Connect</h4>
                <div className="flex gap-4">
                    <Link href="#" className="text-muted-foreground hover:text-primary"><Github className="h-5 w-5" /></Link>
                    <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter className="h-5 w-5" /></Link>
                    <Link href="#" className="text-muted-foreground hover:text-primary"><Linkedin className="h-5 w-5" /></Link>
                     <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram className="h-5 w-5" /></Link>
                </div>
            </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p> {new Date().getFullYear()} Pshyco Lab. All rights reserved.</p>
            <div className="flex gap-6">
                <Link href="#" className="hover:text-foreground">Privacy Policy</Link>
                <Link href="#" className="hover:text-foreground">Terms of Service</Link>
            </div>
        </div>
      </div>
    </footer>
  )
}