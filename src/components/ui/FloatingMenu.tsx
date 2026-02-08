'use client';

import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Work' },
  { id: 'stories', label: 'Stories' },
  { id: 'contact', label: 'Contact' },
];

export default function FloatingMenu() {
  const { activeSection, setActiveSection, setCursorVariant } = useStore();

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else if (id === 'home') {
       window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed left-8 top-1/2 z-40 -translate-y-1/2 hidden md:block">
      <ul className="flex flex-col gap-8">
        {navItems.map((item) => (
          <li key={item.id} className="relative">
            <button
              onClick={() => handleNavClick(item.id)}
              onMouseEnter={() => setCursorVariant('button')}
              onMouseLeave={() => setCursorVariant('default')}
              className={`text-sm uppercase tracking-widest transition-colors duration-300 ${
                activeSection === item.id ? 'text-cyber-cyan font-bold' : 'text-zinc-500 hover:text-white'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div
                  layoutId="active-nav-indicator"
                  className="absolute -left-4 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-cyber-cyan"
                />
              )}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
