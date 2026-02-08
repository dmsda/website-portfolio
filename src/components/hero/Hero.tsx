'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { useRef } from 'react';

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative w-full h-screen bg-deep-dark overflow-hidden flex items-center">
      
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(0,173,181,0.08),transparent_50%)]" />

      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10 h-full pt-20 md:pt-0">
        
        {/* Text Content */}
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-7 flex flex-col justify-center"
        >
            <div className="flex items-center gap-4 mb-6">
                <div className="h-[1px] w-12 bg-cyber-cyan"></div>
                <span className="font-mono text-cyber-cyan text-sm tracking-widest uppercase">
                    Digital Craftsman
                </span>
            </div>
            
            <h1 className="font-unbounded font-bold text-5xl md:text-8xl leading-[1.1] text-white mb-8">
                DIMAS <br />
                <span className="text-gray-500">ADITYA.</span>
            </h1>
            
            <p className="font-inter text-gray-400 text-lg md:text-xl leading-relaxed max-w-xl mb-10">
                I engineer immersive digital experiences that blend high-performance code with distinctive interactive design.
            </p>

            <div className="flex flex-wrap gap-6">
                <Link href="#projects" className="group flex items-center gap-3 bg-cyber-cyan text-deep-dark px-8 py-4 font-mono font-bold text-sm uppercase tracking-widest rounded-sm border border-cyber-cyan hover:bg-transparent hover:text-cyber-cyan transition-all duration-300">
                    <span>View Work</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <div className="flex items-center gap-6 px-4">
                     <a href="#" className="text-gray-500 hover:text-white transition-colors"><Github size={24} /></a>
                     <a href="#" className="text-gray-500 hover:text-white transition-colors"><Linkedin size={24} /></a>
                     <a href="#" className="text-gray-500 hover:text-white transition-colors"><Mail size={24} /></a>
                </div>
            </div>
        </motion.div>

        {/* Image / Visual */}
        <div className="md:col-span-5 h-[50vh] md:h-[70vh] relative w-full hidden md:block">
            <motion.div style={{ y, opacity }} className="relative w-full h-full">
                <div className="absolute inset-0 border border-white/10 translate-x-4 translate-y-4 z-0"></div>
                <div className="absolute inset-0 bg-gray-800 overflow-hidden z-10 grayscale hover:grayscale-0 transition-all duration-700">
                     <Image 
                        src="/assets/dimas-aditya-photo.jpg" 
                        alt="Dimas Aditya"
                        fill
                        className="object-cover"
                        priority
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-deep-dark/80 to-transparent opacity-60"></div>
                </div>
            </motion.div>
        </div>
      </div>
      
      {/* Mobile Image Fallback */}
      <div className="absolute top-0 right-0 w-full h-full md:hidden z-0 opacity-20 pointer-events-none">
            <Image 
                src="/assets/dimas-aditya-photo.jpg" 
                alt="Background"
                fill
                className="object-cover"
            />
             <div className="absolute inset-0 bg-gradient-to-t from-deep-dark via-deep-dark/90 to-transparent"></div>
      </div>

    </section>
  );
}
