'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '@/data/projects';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useStore } from '@/store/useStore';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const { setCursorVariant } = useStore();

  useEffect(() => {
    const section = sectionRef.current;
    const trigger = triggerRef.current;

    if (!section || !trigger) return;

    let ctx = gsap.context(() => {
      gsap.fromTo(
        section,
        {
          translateX: 0,
        },
        {
          translateX: "-300vw",
          ease: "none",
          duration: 1,
          scrollTrigger: {
            trigger: trigger,
            start: "top top",
            end: "2000 top",
            scrub: 0.6,
            pin: true,
          },
        }
      );
    }, trigger);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" className="overflow-hidden bg-deep-dark text-white">
      <div ref={triggerRef}>
        <div
          ref={sectionRef}
          className="flex h-screen w-[400vw] flex-row relative"
        >
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="relative flex h-screen w-screen items-center justify-center p-8 md:p-24 border-r border-white/10"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-7xl items-center">
                <div className="space-y-6 order-2 md:order-1">
                  <span className="text-cyber-cyan font-mono text-xl">0{index + 1} / {project.category}</span>
                  <h2 
                    className="font-unbounded text-5xl md:text-7xl font-bold leading-tight"
                    onMouseEnter={() => setCursorVariant('text')}
                    onMouseLeave={() => setCursorVariant('default')}
                  >
                    {project.title}
                  </h2>
                  <p className="text-xl text-gray-400 max-w-lg">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-4 pt-4">
                    {project.tech.map(t => (
                      <span key={t} className="px-4 py-2 border border-white/20 rounded-full text-sm hover:bg-cyber-cyan hover:border-cyber-cyan hover:text-deep-dark transition-colors cursor-default">
                        {t}
                      </span>
                    ))}
                  </div>

                  <Link 
                    href={project.link}
                    onMouseEnter={() => setCursorVariant('button')}
                    onMouseLeave={() => setCursorVariant('default')}
                    className="inline-flex items-center gap-2 text-cyber-cyan text-lg hover:underline underline-offset-8 mt-8"
                  >
                    View Case Study <ArrowUpRight />
                  </Link>
                </div>

                <Link
                  href={project.link}
                  className="relative aspect-video w-full overflow-hidden rounded-lg bg-gray-800 order-1 md:order-2 group cursor-none"
                  onMouseEnter={() => setCursorVariant('magnet')}
                  onMouseLeave={() => setCursorVariant('default')}
                >
                   <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black transition-transform duration-700" />
                   
                   <Image 
                      src={project.image} 
                      alt={project.title} 
                      fill 
                      className="object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                    />

                   <div className="absolute inset-0 flex items-center justify-center flex-col gap-4 pointer-events-none">
                      <h3 className="text-4xl font-bold text-white/90 uppercase drop-shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
                        {project.title}
                      </h3>
                      <div className="absolute bottom-4 right-4 flex gap-2">
                        <span className="text-xs font-mono text-cyber-cyan bg-deep-dark/80 px-2 py-1 rounded backdrop-blur-sm">
                          Click for Details
                        </span>
                      </div>
                   </div>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
