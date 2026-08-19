/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAudio } from './AudioContext';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

export const BackgroundParticles: React.FC = () => {
  const { theme, isPlaying } = useAudio();
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);
  const rippleIdRef = useRef(0);

  // --- Generate Floating Particles ---
  useEffect(() => {
    const generated: Particle[] = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage width
      y: Math.random() * 100, // percentage height
      size: Math.random() * 6 + 2, // 2px to 8px
      duration: Math.random() * 20 + 15, // 15s to 35s speed
      delay: Math.random() * -20 // negative delay for pre-warmed state
    }));
    setParticles(generated);
  }, []);

  // --- Handle Mouse Move for Glow Shift ---
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // --- Handle Click/Touch for Ripples ---
  const handleInteraction = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    let clientX = 0;
    let clientY = 0;

    if ('touches' in e) {
      if (e.touches.length === 0) return;
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const id = rippleIdRef.current++;
    const newRipple: Ripple = {
      id,
      x: clientX,
      y: clientY,
    };

    setRipples(prev => [...prev, newRipple]);

    // Cleanup after animation completes
    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== id));
    }, 1200);
  };

  // --- Custom Radial Gradients ---
  const isDark = theme === 'dark';
  
  // Custom interactive background styles
  const darkBackground = {
    backgroundImage: `
      radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(168, 85, 247, 0.15) 0%, rgba(0, 0, 0, 0) 50%),
      radial-gradient(circle at ${100 - mousePos.x}% ${100 - mousePos.y}%, rgba(6, 182, 212, 0.12) 0%, rgba(0, 0, 0, 0) 50%),
      radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.08) 0%, rgba(10, 10, 12, 1) 100%)
    `,
    backgroundColor: '#0a0a0c'
  };

  const lightBackground = {
    backgroundImage: `
      radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(168, 85, 247, 0.12) 0%, rgba(255, 255, 255, 0) 50%),
      radial-gradient(circle at ${100 - mousePos.x}% ${100 - mousePos.y}%, rgba(6, 182, 212, 0.1) 0%, rgba(255, 255, 255, 0) 50%),
      radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.06) 0%, rgba(248, 249, 250, 1) 100%)
    `,
    backgroundColor: '#f8f9fa'
  };

  return (
    <div 
      className="fixed inset-0 w-full h-full overflow-hidden select-none z-0 pointer-events-auto"
      style={isDark ? darkBackground : lightBackground}
      onMouseDown={handleInteraction}
      onTouchStart={handleInteraction}
    >
      {/* Floating Animated Ambient Particles */}
      <div className="absolute inset-0 opacity-40 mix-blend-screen pointer-events-none">
        {particles.map(p => (
          <motion.div
            key={p.id}
            className={`absolute rounded-full filter blur-[1px] ${
              p.id % 3 === 0 
                ? 'bg-purple-500' 
                : p.id % 3 === 1 
                  ? 'bg-cyan-400' 
                  : 'bg-pink-500'
            }`}
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: isDark ? 0.35 : 0.25,
            }}
            animate={{
              y: ['0vh', '-110vh'],
              x: ['0px', p.id % 2 === 0 ? '40px' : '-40px', '0px'],
              scale: [1, 1.5, 0.8, 1.2, 1]
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: 'linear',
              delay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Touch/Click Ripple Elements */}
      <AnimatePresence>
        {ripples.map(ripple => (
          <motion.span
            key={ripple.id}
            className="absolute rounded-full border pointer-events-none mix-blend-screen"
            style={{
              left: ripple.x,
              top: ripple.y,
              transform: 'translate(-50%, -50%)',
              borderColor: isDark ? 'rgba(168, 85, 247, 0.4)' : 'rgba(168, 85, 247, 0.25)',
              backgroundImage: isDark 
                ? 'radial-gradient(circle, rgba(168, 85, 247, 0.2) 0%, rgba(6, 182, 212, 0.03) 60%, rgba(0,0,0,0) 100%)'
                : 'radial-gradient(circle, rgba(168, 85, 247, 0.12) 0%, rgba(6, 182, 212, 0.02) 60%, rgba(0,0,0,0) 100%)',
              boxShadow: isDark
                ? '0 0 30px rgba(168, 85, 247, 0.25), inset 0 0 20px rgba(6, 182, 212, 0.15)'
                : '0 0 20px rgba(168, 85, 247, 0.15), inset 0 0 15px rgba(6, 182, 212, 0.08)',
            }}
            initial={{ width: 0, height: 0, opacity: 0.8 }}
            animate={{ width: 350, height: 350, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
        ))}
      </AnimatePresence>

      {/* Decorative Grid Lines with Neon Accents */}
      <div 
        className={`absolute inset-0 opacity-[0.015] pointer-events-none ${
          isDark 
            ? 'bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)]' 
            : 'bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)]'
        }`}
        style={{ backgroundSize: '60px 60px' }}
      />
    </div>
  );
};
