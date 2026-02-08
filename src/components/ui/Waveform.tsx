'use client';

import { useEffect, useRef } from 'react';

interface WaveformProps {
  analyzing: boolean;
}

export default function Waveform({ analyzing }: WaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!analyzing || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let t = 0;

    const draw = () => {
      t += 0.1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#00ADB5';
      ctx.beginPath();

      const width = canvas.width;
      const height = canvas.height;
      const amplitude = 10;
      const frequency = 0.05;

      for (let x = 0; x < width; x++) {
        const y = height / 2 + Math.sin(x * frequency + t) * amplitude * Math.sin(t * 0.5);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.stroke();
      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [analyzing]);

  if (!analyzing) return null;

  return (
    <canvas 
      ref={canvasRef} 
      width={100} 
      height={50} 
      className="fixed bottom-8 right-8 z-50 pointer-events-none"
    />
  );
}
