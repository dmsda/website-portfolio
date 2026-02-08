import { projects } from '@/data/projects';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id.toString(),
  }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id.toString() === id);

  if (!project) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-deep-dark text-white">
        <h1 className="font-unbounded text-2xl">Project not found</h1>
      </div>
    );
  }

  const nextProject = projects.find(p => p.id === (project.id % projects.length) + 1) || projects[0];

  return (
    <main className="min-h-screen bg-deep-dark text-white selection:bg-cyber-cyan selection:text-deep-dark pb-24">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 z-50 w-full p-8 md:p-12 flex justify-between items-center mix-blend-difference pointer-events-none">
        <Link href="/#projects" className="pointer-events-auto flex items-center gap-2 text-sm font-mono uppercase tracking-widest hover:text-cyber-cyan transition-colors group">
          <ArrowLeft className="group-hover:-translate-x-1 transition-transform" /> 
          All Projects
        </Link>
        <span className="font-mono text-cyber-cyan">0{project.id} / 0{projects.length}</span>
      </nav>

      {/* Hero Section */}
      <header className="relative w-full px-6 md:px-12 pt-32 md:pt-48 pb-12 md:pb-24 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 border-b border-white/10">
        <div className="md:col-span-8">
           <h1 className="font-unbounded text-5xl md:text-8xl lg:text-9xl font-bold leading-[0.9] mb-8 tracking-tight">
            {project.title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl leading-relaxed">
            {project.description}
          </p>
        </div>
        
        <div className="md:col-span-4 flex flex-col justify-end space-y-8 font-mono text-sm">
            <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
                <span className="text-gray-500 uppercase">Role</span>
                <span>Design & Development</span>
            </div>
            <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
                <span className="text-gray-500 uppercase">Year</span>
                <span>{project.year}</span>
            </div>
             <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
                <span className="text-gray-500 uppercase">Stack</span>
                <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                        <span key={t} className="text-cyber-cyan">{t}</span>
                    ))}
                </div>
            </div>
        </div>
      </header>
      
      {/* Main Feature Image */}
      <section className="w-full h-[60vh] md:h-[90vh] relative overflow-hidden">
         <Image 
            src={project.image} 
            alt={`${project.title} Main View`}
            fill 
            className="object-cover"
            priority
         />
      </section>

      {/* Process & Context */}
      <section className="px-6 md:px-12 py-24 md:py-32 bg-zinc-900/30">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
            <div className="md:col-span-4">
                <h2 className="font-unbounded text-3xl md:text-4xl mb-4">The Challenge</h2>
                <div className="h-1 w-24 bg-cyber-cyan mb-8"></div>
            </div>
            <div className="md:col-span-8">
                <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-12">
                    Our goal was to create a digital experience that transcends traditional static interfaces. 
                    We utilized WebGL to simulate organic motion, reflecting the brand's core identity of "Fluid Intelligence."
                    The feedback loop between user input and visual output creates a sense of tactile connection in a digital space.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white/5 p-8 rounded border border-white/10">
                        <h3 className="font-mono text-cyber-cyan mb-4">[ PERFORMANCE ]</h3>
                        <p className="text-gray-400">Optimized for 60fps on mobile using instanced mesh rendering and texture compression.</p>
                    </div>
                    <div className="bg-white/5 p-8 rounded border border-white/10">
                         <h3 className="font-mono text-cyber-cyan mb-4">[ INTERACTION ]</h3>
                         <p className="text-gray-400">Voice-controlled navigation allows users to explore the content hands-free, a first in its industry.</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Gallery Section - Fixing "Missing Images" */}
      <section className="px-6 md:px-12 py-24">
         <h2 className="font-unbounded text-3xl md:text-5xl mb-16 text-center">Visual Exploration</h2>
         
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {project.gallery?.map((img, index) => (
                <div key={index} className={`relative w-full aspect-[4/3] rounded-lg overflow-hidden group ${index === 2 ? 'md:col-span-2 aspect-[21/9]' : ''}`}>
                    <Image
                        src={img}
                        alt={`${project.title} Gallery ${index + 1}`}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                        <span className="font-mono text-cyber-cyan">View Details 0{index + 1}</span>
                    </div>
                </div>
            ))}
         </div>
      </section>

      {/* Next Project Footer */}
      <Link href={nextProject.link} className="block relative h-[50vh] w-full overflow-hidden group border-t-2 border-cyber-cyan">
         <Image
            src={nextProject.image}
            alt="Next Project"
            fill
            className="object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500"
         />
         <div className="absolute inset-0 flex flex-col items-center justify-center z-10 space-y-4">
            <span className="font-mono text-cyber-cyan text-xl uppercase tracking-widest">Next Case Study</span>
            <h2 className="font-unbounded text-6xl md:text-9xl text-white group-hover:text-cyber-cyan transition-colors text-center">
                {nextProject.title}
            </h2>
             <div className="flex items-center gap-2 mt-4 px-6 py-2 border border-white/20 rounded-full group-hover:bg-cyber-cyan group-hover:text-deep-dark transition-all">
                <span>View Project</span>
                <ArrowUpRight size={20} />
             </div>
         </div>
      </Link>
    </main>
  );
}
