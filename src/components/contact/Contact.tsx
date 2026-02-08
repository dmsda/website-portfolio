'use client';

import { useStore } from '@/store/useStore';
import { Mail, Github, Linkedin, Twitter } from 'lucide-react';

export default function Contact() {
  const { setCursorVariant } = useStore();

  return (
    <section id="contact" className="flex min-h-[70vh] flex-col items-center justify-center bg-deep-dark px-4 text-center">
      <h2 className="font-unbounded text-5xl font-bold text-white md:text-8xl mb-12">
        Let's <span className="text-cyber-cyan">Create</span>
      </h2>
      
      <a 
        href="mailto:dimas@example.com"
        className="font-inter text-xl md:text-3xl text-gray-300 hover:text-cyber-cyan transition-colors mb-24"
        onMouseEnter={() => setCursorVariant('magnet')}
        onMouseLeave={() => setCursorVariant('default')}
      >
        hello@dimasaditya.dev
      </a>

      <div className="flex gap-8">
        {[
            { Icon: Github, href: "#" },
            { Icon: Linkedin, href: "#" },
            { Icon: Twitter, href: "#" }
        ].map(({ Icon, href }, i) => (
            <a 
                key={i} 
                href={href} 
                className="text-white hover:text-cyber-cyan transition-colors transform hover:-translate-y-2 duration-300"
                onMouseEnter={() => setCursorVariant('button')}
                onMouseLeave={() => setCursorVariant('default')}
            >
                <Icon size={32} />
            </a>
        ))}
      </div>

      <footer className="absolute bottom-8 text-gray-600 font-mono text-sm">
        © 2026 Dimas Aditya. Built with Next.js & WebGL.
      </footer>
    </section>
  );
}
