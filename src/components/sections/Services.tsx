"use client"

import { services } from "@/data/services"
import { motion } from "framer-motion"
import { ArrowRight, Sparkles, Layers } from "lucide-react"
import Image from "next/image"

function ServiceCard({ service, index }: { service: any, index: number }) {
  return (
    <motion.div
      className="group relative h-full"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="relative h-full rounded-2xl border border-gray-200/60 dark:border-white/8 bg-white/80 dark:bg-gray-900/60 px-6 py-8 overflow-hidden transition-all duration-300 ease-out hover:border-gray-300 dark:hover:border-white/15 hover:shadow-lg hover:-translate-y-1">
        <div className="relative z-10 flex flex-col h-full">
          {/* Icon Container - Smooth */}
          <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 border border-gray-200/50 dark:border-white/10 transition-all duration-300 ease-out group-hover:bg-gray-200/50 dark:group-hover:bg-white/8 group-hover:scale-105">
            <service.icon className="h-7 w-7" />
          </div>
          
          {/* Title */}
          <h3 className="mb-3 text-xl font-bold text-gray-900 dark:text-white transition-colors duration-300 ease-out group-hover:text-gray-700 dark:group-hover:text-gray-100">
            {service.title}
          </h3>
          
          {/* Description */}
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm flex-grow transition-colors duration-300 ease-out group-hover:text-gray-700 dark:group-hover:text-gray-300">
            {service.description}
          </p>

          {/* CTA Arrow */}
          <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 opacity-0 translate-x-0 group-hover:opacity-100 transition-all duration-300 ease-out">
            <span>Explore</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function Services() {
  return (
    <section id="services" className="relative py-32 overflow-hidden bg-white">
      
      {/* Lightweight Grid Background */}
      <div className="absolute inset-0 w-full h-full bg-white">
        <div className="absolute h-full w-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-50" />
      </div>

      <div className="container px-4 md:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 scroll-mt-28">
           <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-300 dark:border-white/20 bg-white/80 dark:bg-white/5 text-gray-700 dark:text-gray-300 text-xs font-bold uppercase tracking-widest mb-8 shadow-sm">
            <Layers className="h-3 w-3" />
            <span>Our Expertise</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 dark:from-white dark:via-cyan-400 dark:to-white pb-4 tracking-tight">
            Comprehensive <br/> Digital Solutions
          </h2>
          
          <p className="text-lg text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            We transform complex challenges into elegant, scalable digital ecosystems. Designed for speed, built for scale.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24 cursor-default">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>

        {/* 3D Glass CTA Section */}
        <div className="relative group rounded-3xl p-1">
           <div className="relative rounded-[22px] overflow-hidden bg-white dark:bg-gray-900 border border-gray-100 dark:border-white/10 shadow-xl">
             <div className="grid grid-cols-1 lg:grid-cols-5 min-h-[400px]">
                
                {/* Content Side */}
                <div className="lg:col-span-3 p-10 md:p-16 flex flex-col justify-center relative z-10">
                  <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                    Ready to scale your vision?
                  </h3>
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-10 max-w-md">
                    Stop settling for average. Partner with a team that builds the future of the web every single day.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a 
                      href="https://wa.me/94763107113" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="px-8 py-4 bg-blue-600 dark:bg-cyan-500 text-white dark:text-black font-bold rounded-full hover:scale-105 hover:shadow-lg hover:shadow-blue-600/25 dark:hover:shadow-cyan-500/25 transition-all duration-200 inline-block"
                    >
                      Brand Your Company with PshycoLab
                    </a>
                  </div>
                </div>

                {/* Visual Side - Laptop Mockup with Website Preview */}
                <div className="lg:col-span-2 relative bg-gradient-to-br from-gray-50 to-blue-50/30 dark:from-black/50 dark:to-cyan-900/10 overflow-hidden flex items-center justify-center p-8">
                   <div className="relative w-full max-w-md" style={{ perspective: '1200px' }}>
                     {/* Laptop Container */}
                     <div 
                       className="relative"
                       style={{ 
                         transform: 'rotateX(10deg) rotateY(-5deg)',
                         transformStyle: 'preserve-3d'
                       }}
                     >
                       {/* Laptop Screen */}
                       <div className="relative bg-gray-900 rounded-t-2xl p-3 shadow-2xl border-4 border-gray-800">
                         {/* Screen bezel */}
                         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[55%] w-1.5 h-1.5 bg-gray-700 rounded-full" />
                         
                         {/* Screen content with website preview */}
                         <div className="relative aspect-video bg-white rounded-lg overflow-hidden shadow-inner">
                           {/* Browser Chrome */}
                           <div className="bg-gray-100 px-3 py-2 flex items-center gap-2 border-b">
                             <div className="flex gap-1.5">
                               <div className="w-2 h-2 rounded-full bg-red-400" />
                               <div className="w-2 h-2 rounded-full bg-yellow-400" />
                               <div className="w-2 h-2 rounded-full bg-green-400" />
                             </div>
                             <div className="flex-1 bg-white rounded px-2 py-0.5 text-[8px] text-gray-500 font-mono">
                               pshycolab.com
                             </div>
                           </div>
                           
                           {/* Website Screenshot/Preview */}
                           <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 h-full flex flex-col items-center justify-center gap-3">
                             <Image src="/logo.png" alt="Pshycolab" width={64} height={64} className="object-contain animate-pulse" />
                             <div className="text-center space-y-1">
                               <div className="text-xs font-bold text-gray-800">Pshyco Lab</div>
                               <div className="text-[10px] text-gray-600">IT Solutions</div>
                             </div>
                             <div className="flex gap-1 mt-2">
                               <div className="w-12 h-2 bg-blue-400 rounded-full" />
                               <div className="w-8 h-2 bg-cyan-400 rounded-full" />
                               <div className="w-10 h-2 bg-purple-400 rounded-full" />
                             </div>
                           </div>
                         </div>
                       </div>
                       
                       {/* Laptop Base/Keyboard */}
                       <div 
                         className="relative bg-gradient-to-b from-gray-800 to-gray-900 rounded-b-2xl h-3 shadow-xl"
                         style={{ transform: 'translateZ(-10px) rotateX(-85deg)', transformOrigin: 'top' }}
                       >
                         <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                       </div>
                       
                       {/* Shadow */}
                       <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-4/5 h-8 bg-black/20 rounded-full blur-xl" />
                     </div>
                   </div>
                </div>

             </div>
           </div>
        </div>

      </div>
    </section>
  )
}