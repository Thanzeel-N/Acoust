import React from 'react';
import { motion } from 'framer-motion';

const DolbyAtmosAnimation = () => {
  // Generate concentric rings
  const rings = Array.from({ length: 4 });
  // Generate random particles
  const particles = Array.from({ length: 20 });

  return (
    <div className="relative w-full h-full min-h-[400px] md:min-h-[500px] flex items-center justify-center bg-brand-dark overflow-hidden group">
      
      {/* Base gradient glow */}
      <div className="absolute w-64 h-64 bg-brand-gold rounded-full blur-[100px] opacity-20 group-hover:opacity-40 transition-opacity duration-700" />

      {/* Pulsating Concentric Rings representing 360 Sound */}
      {rings.map((_, index) => (
        <motion.div
          key={`ring-${index}`}
          className="absolute rounded-full border border-brand-gold/30"
          initial={{ width: 0, height: 0, opacity: 1 }}
          animate={{ 
            width: ['0%', '150%'], 
            height: ['0%', '150%'],
            opacity: [0.8, 0]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeOut",
            delay: index * 1, // Stagger rings
          }}
        />
      ))}

      {/* Dolby-esque 3D Sphere / Speaker Core */}
      <div className="relative z-10 w-32 h-32 md:w-48 md:h-48 rounded-full border border-brand-gold/50 flex items-center justify-center bg-brand-black/50 backdrop-blur-sm shadow-[0_0_50px_rgba(212,175,55,0.2)]">
        <div className="text-center">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-gradient-to-tr from-brand-gold/20 to-brand-gold/60 mx-auto flex items-center justify-center shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]"
          >
            {/* Center Core dot */}
            <div className="w-4 h-4 bg-white rounded-full shadow-[0_0_10px_white]" />
          </motion.div>
          <p className="mt-4 text-brand-gold text-xs uppercase tracking-widest font-semibold">360° Atmos</p>
        </div>
      </div>

      {/* Floating Audio Particles */}
      {particles.map((_, index) => {
        // Random starting positions and animations
        const angle = Math.random() * Math.PI * 2;
        const radius = 50 + Math.random() * 150;
        const startX = Math.cos(angle) * radius;
        const startY = Math.sin(angle) * radius;
        const duration = 2 + Math.random() * 3;

        return (
          <motion.div
            key={`particle-${index}`}
            className="absolute w-1 h-1 bg-white rounded-full"
            initial={{ x: 0, y: 0, opacity: 0 }}
            animate={{ 
              x: startX, 
              y: startY,
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0]
            }}
            transition={{
              duration: duration,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut"
            }}
          />
        );
      })}

    </div>
  );
};

export default DolbyAtmosAnimation;
