import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { cn } from '../utils/cn';
import { Logo } from './Logo';

interface NavigationProps {
  onOpenBooking: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ onOpenBooking }) => {
  const constraintsRef = useRef(null);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (!element) return;
    
    // Calculate the element's actual position relative to the top of the un-translated document
    let topPosition = 0;
    let el: HTMLElement | null = element;
    while(el) {
      topPosition += el.offsetTop;
      el = el.offsetParent as HTMLElement;
    }

    // Scroll the window native bar, the AntiGravity component will catch it and smooth animate!
    window.scrollTo({
      top: topPosition,
      behavior: 'smooth'
    });
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" ref={constraintsRef}>
      <motion.div
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.2}
        dragMomentum={true}
        className={cn(
          "pointer-events-auto absolute top-[clamp(1rem,2vh,2rem)] left-1/2 -translate-x-1/2 lg:left-8 lg:translate-x-0",
          "glassmorphism rounded-full px-4 md:px-[clamp(1rem,2vw,1.5rem)] py-2 md:py-[clamp(0.5rem,0.8vw,1rem)] flex items-center gap-3 md:gap-[clamp(1rem,2vw,2rem)] cursor-grab active:cursor-grabbing",
          "shadow-[0_8px_32px_rgba(31,38,135,0.07)] border border-white/20 bg-white/30 backdrop-blur-xl"
        )}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        <Logo onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />

        <div className="hidden md:block h-[clamp(10px,1.5vh,16px)] w-px bg-salon-charcoal/20"></div>

        <nav className="hidden md:flex items-center gap-[clamp(0.75rem,1.5vw,1.5rem)] select-none">
          {['Services', 'About', 'Contact'].map((item) => {
            const targetId = item.toLowerCase();
            return (
              <a
                key={item}
                href={`#${targetId}`}
                onClick={(e) => handleNavClick(e, targetId)}
                className="uppercase tracking-widest hover:text-salon-gold transition-colors block text-salon-charcoal"
                style={{ fontSize: 'clamp(0.65rem, 0.8vw, 0.875rem)' }}
              >
                {item}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:block h-[clamp(10px,1.5vh,16px)] w-px bg-salon-charcoal/20"></div>

        <button
          onClick={onOpenBooking}
          className="flex items-center gap-[clamp(0.25rem,0.5vw,0.5rem)] uppercase tracking-widest hover:text-salon-gold transition-colors text-salon-charcoal select-none"
          style={{ fontSize: 'clamp(0.65rem, 0.8vw, 0.875rem)' }}
        >
          <Calendar size={14} />
          <span>Book</span>
        </button>
      </motion.div>
    </div>
  );
};
