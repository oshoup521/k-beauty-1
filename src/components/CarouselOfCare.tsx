import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Tag } from 'lucide-react';

const services = [
  { 
    id: 1, 
    title: 'Bespoke Coloring', 
    desc: 'Personalized tonal architectures to elevate your natural gravity and frame your features perfectly.', 
    time: '120 Min', 
    price: 'From ₹15,000',
    img: 'https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?auto=format&fit=crop&q=80&w=800'
  },
  { 
    id: 2, 
    title: 'Structural Cut', 
    desc: 'A subtle restructuring of weight and volume, tailored to your bone structure and personal aesthetic.', 
    time: '60 Min', 
    price: 'From ₹6,000',
    img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800'
  },
  { 
    id: 3, 
    title: 'Scalp Detox', 
    desc: 'Purification and deep cellular oxygenation using volcanic clays and botanical essences.', 
    time: '45 Min', 
    price: '₹4,500',
    img: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800'
  },
  { 
    id: 4, 
    title: 'Keratin Infusion', 
    desc: 'Liquid weightlessness and light reflection, sealing the cuticle for months of effortless fluidity.', 
    time: '150 Min', 
    price: 'From ₹18,000',
    img: 'https://images.unsplash.com/photo-1522336572468-97b06e8ef143?auto=format&fit=crop&q=80&w=800'
  },
  { 
    id: 5, 
    title: 'Lash Weighting', 
    desc: 'Avant-garde extension to draw the eye, perfectly balancing drama and natural grace.', 
    time: '90 Min', 
    price: '₹8,000',
    img: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800'
  },
  { 
    id: 6, 
    title: 'Bridal Gravity', 
    desc: 'A full-day sanctuary experience for the bride, encompassing hair, skin, and structural makeup.', 
    time: 'Half Day', 
    price: 'Custom',
    img: 'https://images.unsplash.com/photo-1470259078422-826894b933aa?auto=format&fit=crop&q=80&w=800'
  },
  { 
    id: 7, 
    title: 'Molecular Glossing', 
    desc: 'An microscopic coat of liquid quartz that re-aligns light reflection and adds pure, fluid weightlessness.', 
    time: '45 Min', 
    price: '₹5,500',
    img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=800'
  },
];

export const CarouselOfCare: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prevIdx) => (prevIdx + 1) % services.length);
    }, 4000); // Rotates every 4 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full py-[clamp(2rem,6vh,8rem)] flex flex-col items-center justify-center overflow-hidden bg-salon-white">
      
      <div className="text-center mb-[clamp(1.5rem,4vh,4rem)] z-10 w-full max-w-2xl px-4">
        <h2 className="font-serif text-salon-charcoal breathing-text" style={{ fontSize: 'clamp(2rem, min(5vw, 7vh), 4.5rem)' }}>
          Curated Services
        </h2>
        <p className="font-light text-salon-charcoal/60 mt-6 tracking-[0.3em] uppercase text-sm">
          Select Your Transformation
        </p>
      </div>

      <div className="relative w-full max-w-[1200px] flex items-center justify-center perspective-[1500px]" style={{ height: 'clamp(320px, 52vh, 600px)' }}>
        <AnimatePresence mode="popLayout">
          {services.map((service, idx) => {
            const distance = idx - activeIdx;
            const normalizedDist = Math.abs(distance) > 3 
                                ? (distance > 0 ? distance - services.length : distance + services.length) 
                                : distance;
                                
            const isActive = normalizedDist === 0;
            const zIndex = 20 - Math.abs(normalizedDist);
            const xOffset = normalizedDist * Math.min(220, window.innerWidth * 0.16);
            const zOffset = Math.abs(normalizedDist) * -120;
            const scale = isActive ? 1 : 0.85 - (Math.abs(normalizedDist) * 0.05);
            const opacity = isActive ? 1 : 0.6 - (Math.abs(normalizedDist) * 0.1);
            const blurValue = isActive ? 0 : Math.abs(normalizedDist) * 4;

            return (
              <motion.div
                key={service.id}
                onClick={() => setActiveIdx(idx)}
                className="absolute w-[clamp(200px,22vw,384px)] cursor-pointer group"
                style={{ height: 'clamp(260px,42vh,480px)', zIndex, transformStyle: "preserve-3d" }}
                initial={false}
                animate={{
                  x: xOffset,
                  z: zOffset,
                  scale,
                  opacity,
                  rotateY: normalizedDist * -12,
                  filter: `blur(${blurValue}px)`
                }}
                transition={{
                  type: 'spring',
                  stiffness: 70,
                  damping: 15,
                  mass: 1.5
                }}
              >
                <div 
                  className={`w-full h-full relative overflow-hidden transition-all duration-700 rounded-3xl
                    ${isActive ? 'bg-salon-charcoal text-salon-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]' : 'bg-[#2A2A2B] text-salon-white/60 shadow-2xl'}
                  `}
                >
                  <div className="absolute inset-0">
                    <img 
                      src={service.img} 
                      alt={service.title} 
                      className={`w-full h-full object-cover transition-opacity duration-700 ${isActive ? 'opacity-40 mix-blend-overlay scale-105' : 'opacity-20 grayscale grayscale-100 mix-blend-overlay'}`}
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${isActive ? 'from-salon-charcoal via-salon-charcoal/80 to-transparent' : 'from-[#1A1A1B] via-transparent to-transparent'}`} />
                  </div>

                  <div className="relative z-10 w-full h-full p-8 flex flex-col justify-end">
                    
                    <motion.div
                      layout
                      className="font-serif leading-tight mb-4"
                      style={{ fontSize: 'clamp(1.25rem, min(2.5vw, 4vh), 2.25rem)' }}
                    >
                      {service.title}
                    </motion.div>
                    
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: isActive ? 1 : 0, height: isActive ? 'auto' : 0 }}
                      className="overflow-hidden"
                    >
                      <p className={`font-light text-sm md:text-base leading-relaxed mb-6 ${isActive ? 'text-salon-white/80' : 'text-salon-charcoal/80'}`}>
                        {service.desc}
                      </p>
                      
                      <div className="flex items-center gap-6 text-sm font-light uppercase tracking-widest pt-4 border-t border-current/20">
                        <div className="flex items-center gap-2">
                          <Clock size={14} className={isActive ? "text-salon-gold" : ""} />
                          <span>{service.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Tag size={14} className={isActive ? "text-salon-gold" : ""} />
                          <span>{service.price}</span>
                        </div>
                      </div>
                      
                      <div className="mt-8">
                        <button className={`w-full py-3 rounded text-sm uppercase tracking-widest transition-all
                          ${isActive ? 'bg-salon-white text-salon-charcoal hover:bg-salon-gold hover:text-white' : 'bg-transparent border border-salon-charcoal/20'}
                        `}>
                          Book Now
                        </button>
                      </div>
                    </motion.div>

                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="flex gap-4 mt-8 z-10">
        {services.map((_, idx) => (
          <div 
            key={idx} 
            className={`w-2 h-2 rounded-full cursor-pointer transition-all duration-300 ${activeIdx === idx ? 'w-8 bg-salon-gold' : 'bg-salon-charcoal/20'}`}
            onClick={() => setActiveIdx(idx)}
          />
        ))}
      </div>

    </div>
  );
};
