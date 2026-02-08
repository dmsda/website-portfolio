'use client';

import { stories } from '@/data/stories';
import { useStore } from '@/store/useStore';
import { motion } from 'framer-motion';

export default function Stories() {
  const { setCursorVariant } = useStore();

  return (
    <section id="stories" className="relative min-h-screen w-full bg-deep-dark py-24 px-8 md:px-24">
      <div className="max-w-4xl mx-auto space-y-32">
        <div className="text-center space-y-4 mb-24">
          <h2 className="font-unbounded text-4xl md:text-6xl text-white">Behind the Code</h2>
          <p className="text-gray-400">Thoughts, philosophies, and experiments.</p>
        </div>

        {stories.map((story, index) => (
          <motion.div 
            key={story.id} 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="border-l-2 border-white/10 pl-8 md:pl-16 py-4 relative group"
            onMouseEnter={() => setCursorVariant('text')}
            onMouseLeave={() => setCursorVariant('default')}
          >
            <span className="absolute -left-[9px] top-4 h-4 w-4 rounded-full bg-deep-dark border-2 border-cyber-cyan group-hover:bg-cyber-cyan transition-colors" />
            <div className="flex flex-col gap-4">
              <span className="text-cyber-cyan font-mono text-sm">{story.date}</span>
              <h3 className="font-unbounded text-2xl md:text-4xl text-white group-hover:text-cyber-cyan transition-colors">
                {story.title}
              </h3>
              <p className="font-inter text-lg text-gray-400 leading-relaxed max-w-2xl">
                {story.content}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
