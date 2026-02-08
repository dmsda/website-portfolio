'use client';

import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';

export default function KineticText() {
  const { setCursorVariant } = useStore();

  return (
    <div className="relative z-10 flex h-full flex-col items-center justify-center pointer-events-none">
      <div 
        className="pointer-events-auto mix-blend-difference"
        onMouseEnter={() => setCursorVariant('text')}
        onMouseLeave={() => setCursorVariant('default')}
      >
        <motion.h1 
          className="text-center font-unbounded text-6xl font-bold uppercase tracking-tighter text-transparent sm:text-8xl md:text-9xl"
          style={{ 
            WebkitTextStroke: "2px #EEEEEE",
          }}
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          Dimas Aditya
        </motion.h1>
      </div>
      <motion.p 
        className="mt-6 font-inter text-xl font-light text-light-grey sm:text-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        Creative Frontend & UI/UX Designer
      </motion.p>
    </div>
  );
}
