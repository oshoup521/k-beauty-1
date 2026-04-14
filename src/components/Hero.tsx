import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });

  const [windowSize, setWindowSize] = useState({ width: 1000, height: 1000 });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
      mouseX.set(window.innerWidth / 2);
      mouseY.set(window.innerHeight / 2);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    
    let animationFrameId: number;
    const handleMouseMove = (e: MouseEvent) => {
      animationFrameId = requestAnimationFrame(() => {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [mouseX, mouseY]);

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden bg-salon-white flex flex-col items-center justify-center pt-24 pb-20">
      
      {/* Dynamic Pearlescent Blobs */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-70 filter blur-[90px]">
        {/* Blob 1 - Follows Mouse slightly offset */}
        <motion.div 
          className="absolute rounded-full mix-blend-multiply"
          style={{
            x: springX,
            y: springY,
            width: '600px',
            height: '600px',
            translateX: '-60%',
            translateY: '-40%',
            background: 'radial-gradient(circle, #D4AF37 0%, rgba(245,245,247,0) 70%)',
          }}
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Blob 2 - Drifts inversely to mouse */}
        <motion.div 
          className="absolute rounded-full mix-blend-multiply"
          style={{
            x: useSpring(useMotionValue(windowSize.width / 2), { stiffness: 20 }),
            y: useSpring(useMotionValue(windowSize.height / 2), { stiffness: 20 }),
            width: '800px',
            height: '800px',
            translateX: '-30%',
            translateY: '-60%',
            background: 'radial-gradient(circle, #DFDFDF 0%, rgba(245,245,247,0) 70%)',
          }}
          animate={{
            x: [windowSize.width/3, windowSize.width/2, windowSize.width/3],
            y: [windowSize.height/3, windowSize.height/2, windowSize.height/3],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Blob 3 - Fixed but animating */}
        <motion.div 
          className="absolute top-1/2 left-1/2 rounded-full mix-blend-multiply"
          style={{
            width: '700px',
            height: '700px',
            translateX: '-20%',
            translateY: '-20%',
            background: 'radial-gradient(circle, #1A1A1B 0%, rgba(245,245,247,0) 70%)',
          }}
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto mix-blend-difference text-salon-white">
        <motion.div
           initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
           animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
           transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="text-xs md:text-sm tracking-[0.4em] uppercase mb-[3vh] font-light text-salon-white/70">
            A New Paradigm of Aesthetics
          </div>
          <h1 className="relative flex flex-col items-center mb-6 pb-2 gap-0">
            {/* Layer 1: Cinzel engraved caps */}
            <motion.span
              className="leading-none text-salon-white z-10 breathing-text block whitespace-nowrap font-display tracking-[0.18em] uppercase"
              style={{ fontSize: 'clamp(1.6rem, min(8vh, 7.5vw), 8rem)' }}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              Avant-Garde
            </motion.span>

            {/* Layer 2: Playwrite Ireland cursive */}
            <motion.span
              className="leading-none z-20 block whitespace-nowrap breathing-text"
              style={{
                fontSize: 'clamp(3rem, min(14vh, 13vw), 14rem)',
                marginTop: '-0.05em',
                fontFamily: '"Pacifico", cursive',
                fontWeight: 300,
                color: '#D4AF37',
              }}
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              Beauty
            </motion.span>
          </h1>
          <p className="font-light tracking-widest max-w-3xl mx-auto leading-relaxed text-salon-white/80" style={{ fontSize: 'clamp(0.75rem, 1.8vh, 1.5rem)', marginTop: '2vh' }}>
            A sanctuary of quiet luxury. We don't just transform your look; we elevate your gravity.
          </p>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4 mix-blend-difference text-salon-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-medium opacity-60">
          Descend
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} className="opacity-60" />
        </motion.div>
      </motion.div>

    </div>
  );
};
