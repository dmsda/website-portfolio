'use client';

import { useEffect, useState } from 'react';
import { useStore } from '@/store/useStore';
import Waveform from './Waveform';
import { Mic, MicOff } from 'lucide-react';

// Extend Window interface for Web Speech API
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export default function VoiceCommander() {
  const { isVoiceActive, setVoiceActive, setActiveSection } = useStore();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError('Voice control not supported in this browser.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setVoiceActive(true);
    };

    recognition.onend = () => {
      // Auto restart if it was supposed to be active
      if (isVoiceActive) {
        try {
          recognition.start();
        } catch (e) {
          // ignore already started error
        }
      } else {
        setVoiceActive(false);
      }
    };

    recognition.onresult = (event: any) => {
      const lastResult = event.results[event.results.length - 1];
      const command = lastResult[0].transcript.trim().toLowerCase();
      
      console.log('Voice Command:', command);
      
      // Simple feedback toast could be added here in a real app
      const feedback = document.createElement('div');
      feedback.className = 'fixed bottom-24 right-8 bg-cyber-cyan text-deep-dark px-4 py-2 rounded font-mono text-sm z-50 animate-bounce';
      feedback.innerText = `Command: "${command}"`;
      document.body.appendChild(feedback);
      setTimeout(() => feedback.remove(), 2000);

      if (command.includes('work') || command.includes('project') || command.includes('showcase')) {
        setActiveSection('projects');
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      } else if (command.includes('contact') || command.includes('email') || command.includes('touch')) {
        setActiveSection('contact');
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      } else if (command.includes('story') || command.includes('blog') || command.includes('read')) {
        setActiveSection('stories');
        document.getElementById('stories')?.scrollIntoView({ behavior: 'smooth' });
      } else if (command.includes('top') || command.includes('home') || command.includes('start')) {
        setActiveSection('home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (command.includes('stop listening') || command.includes('mute')) {
        setVoiceActive(false);
        recognition.stop();
      }
    };

    if (isVoiceActive) {
      try {
        recognition.start();
      } catch (e) {
        console.error(e);
      }
    } else {
      recognition.stop();
    }

    return () => {
      recognition.stop();
    };
  }, [isVoiceActive, setVoiceActive, setActiveSection]);

  const toggleVoice = () => {
    setVoiceActive(!isVoiceActive);
  };

  if(!isVoiceActive && error) return null; 

  return (
    <>
      <button
        onClick={toggleVoice}
        className="fixed bottom-8 right-8 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-dark-grey text-cyber-cyan shadow-lg transition-transform hover:scale-110 active:scale-95"
        aria-label="Toggle Voice Control"
      >
        {isVoiceActive ? <Mic className="animate-pulse" /> : <MicOff />}
      </button>
      <Waveform analyzing={isVoiceActive} />
    </>
  );
}
