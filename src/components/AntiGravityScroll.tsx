import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';

interface AntiGravityScrollProps {
  children: React.ReactNode;
}

export const AntiGravityScroll: React.FC<AntiGravityScrollProps> = ({ children }) => {
  const { scrollY } = useScroll();
  
  // Spring to smooth out the scroll value
  const smoothScrollY = useSpring(scrollY, {
    stiffness: 50,
    damping: 15,
    mass: 1.5
  });

  const scrollVelocity = useVelocity(smoothScrollY);
  const reboundVelocity = useSpring(scrollVelocity, {
    stiffness: 100,
    damping: 30,
    mass: 2
  });

  // Calculate skew/rebound effect based on velocity
  const skew = useTransform(reboundVelocity, [-1000, 1000], [5, -5]);
  const yOffset = useTransform(reboundVelocity, [-1000, 1000], [50, -50]);

  // To make the container scrollable, we make it fixed and translate it up by smoothScrollY
  // And set the body height to the container height
  const containerRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setContentHeight(containerRef.current.scrollHeight);
      }
    };
    handleResize();
    
    // observe changes in content height
    const resizeObserver = new ResizeObserver(() => handleResize());
    if (containerRef.current) resizeObserver.observe(containerRef.current);
    
    return () => resizeObserver.disconnect();
  }, []);

  const yTransform = useTransform(smoothScrollY, value => -value);

  return (
    <>
      <div style={{ height: contentHeight }} />
      <motion.div
        ref={containerRef}
        className="fixed top-0 left-0 w-full will-change-transform"
        style={{
          y: yTransform,
        }}
      >
        <motion.div style={{ y: yOffset, skewY: skew }}>
          {children}
        </motion.div>
      </motion.div>
    </>
  );
};
