'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useStore } from '@/store/useStore';

const navLinks = [
  { name: 'Work', href: '#projects' },
  { name: 'About', href: '#skills' },
  { name: 'Stories', href: '#stories' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { activeSection } = useStore();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const headerClass = isOpen 
    ? 'py-6 md:py-8 bg-transparent border-none' 
    : scrolled 
        ? 'py-4 bg-deep-dark/95 backdrop-blur-md border-b border-white/5' 
        : 'py-6 md:py-8 bg-transparent';

  const drawerVars = {
    initial: { x: '100%' },
    animate: { x: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as any } },
    exit: { x: '100%', transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] as any } },
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-[9999] transition-all duration-300 ${headerClass}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="font-unbounded font-bold text-xl md:text-2xl text-white z-[10000] mix-blend-difference">
            DIMAS<span className="text-cyber-cyan">.</span>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
                <Link 
                    key={link.name} 
                    href={link.href}
                    className={`font-mono text-sm uppercase tracking-widest hover:text-cyber-cyan transition-colors ${activeSection === link.name.toLowerCase() ? 'text-cyber-cyan' : 'text-gray-400'}`}
                >
                    {link.name}
                </Link>
            ))}
            <button className="px-6 py-2 border border-cyber-cyan text-cyber-cyan font-mono text-sm rounded hover:bg-cyber-cyan hover:text-deep-dark transition-all">
                RESUME
            </button>
        </nav>

        {/* Mobile Toggle */}
        <button 
            className="md:hidden z-[10000] text-white p-2 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
        >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
            <>
                {/* Backdrop */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsOpen(false)}
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998]"
                />
                
                {/* Drawer Panel */}
                <motion.div 
                    variants={drawerVars}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="fixed top-0 right-0 h-[100dvh] w-[80%] max-w-sm bg-[#1a1f26] border-l border-white/10 z-[9999] p-8 flex flex-col shadow-2xl"
                >
                    <div className="mt-20 flex flex-col space-y-2">
                        {navLinks.map((link, i) => (
                            <Link 
                                key={link.name} 
                                href={link.href} 
                                onClick={() => setIsOpen(false)}
                                className="group flex items-center justify-between py-5 border-b border-white/5"
                            >
                                <span className="font-unbounded text-2xl text-white group-hover:text-cyber-cyan transition-colors">
                                    {link.name}
                                </span>
                                <ArrowRight className="text-gray-600 group-hover:text-cyber-cyan -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" size={20} />
                            </Link>
                        ))}
                    </div>

                    <div className="mt-auto">
                        <button className="w-full py-4 bg-cyber-cyan text-deep-dark font-bold font-mono uppercase tracking-widest hover:bg-white transition-colors">
                            Download CV
                        </button>
                        <p className="mt-6 text-center text-gray-500 text-xs font-mono">
                            DESIGNED BY DIMAS ADITYA
                        </p>
                    </div>
                </motion.div>
            </>
        )}
      </AnimatePresence>
    </header>
  );
}
