import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

interface BookingPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingPanel: React.FC<BookingPanelProps> = ({ isOpen, onClose }) => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({ date: '', time: '', name: '', email: '' });
  const [validationError, setValidationError] = useState(false);
  const [baseMonth, setBaseMonth] = useState(new Date());

  const handlePrevMonth = () => {
    const now = new Date();
    if (baseMonth.getMonth() === now.getMonth() && baseMonth.getFullYear() === now.getFullYear()) return; 
    setBaseMonth(new Date(baseMonth.getFullYear(), baseMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setBaseMonth(new Date(baseMonth.getFullYear(), baseMonth.getMonth() + 1, 1));
  };

  const daysArray = useMemo(() => {
    const now = new Date();
    const isCurrentMonth = baseMonth.getMonth() === now.getMonth() && baseMonth.getFullYear() === now.getFullYear();
    const startDay = isCurrentMonth ? now.getDate() : 1;
    const daysInMonth = new Date(baseMonth.getFullYear(), baseMonth.getMonth() + 1, 0).getDate();
    
    return Array.from({ length: daysInMonth - startDay + 1 }).map((_, i) => {
      // Need precise local time representation to avoid UTC shift errors in getUTCDate()
      const d = new Date(baseMonth.getFullYear(), baseMonth.getMonth(), startDay + i, 12);
      return d;
    });
  }, [baseMonth]);

  // Reset states when panel closes
  useEffect(() => {
    if (!isOpen) {
      const timer = setTimeout(() => {
        setIsSuccess(false);
        setFormData({ date: '', time: '', name: '', email: '' });
        setValidationError(false);
      }, 500); // Wait for exit animation
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleConfirm = () => {
    if (!formData.date || !formData.time || !formData.name.trim() || !formData.email.trim()) {
      setValidationError(true);
      return;
    }
    setValidationError(false);
    setIsSuccess(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-salon-white/80 backdrop-blur-sm z-[60]"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%', skewX: -5 }}
            animate={{ x: 0, skewX: 0 }}
            exit={{ x: '100%', skewX: -5 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200, mass: 0.8 }}
            className="fixed top-0 right-0 w-full md:w-[500px] h-full bg-salon-charcoal text-salon-white z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-8 flex justify-between items-center border-b border-salon-white/10">
              <h2 className="text-3xl font-serif tracking-wide">Reserve</h2>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-salon-white/10 rounded-full transition-colors"
                aria-label="Close panel"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 flex flex-col relative overflow-hidden">
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.div 
                    key="form"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex flex-col gap-8 flex-1"
                  >
                    <div className="flex flex-col gap-2">
                      <label className="text-xs uppercase tracking-widest text-salon-white/50">Service Selection</label>
                      <select className="bg-transparent border-b border-salon-white/30 pb-2 text-xl outline-none focus:border-salon-gold transition-colors appearance-none cursor-pointer">
                        <option className="bg-salon-charcoal">Structural Cut</option>
                        <option className="bg-salon-charcoal">Bespoke Coloring</option>
                        <option className="bg-salon-charcoal">Scalp Detox</option>
                        <option className="bg-salon-charcoal">Keratin Infusion</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-3">
                      <div className="flex justify-between items-center">
                        <label className="text-xs uppercase tracking-widest text-salon-white/50">Date</label>
                        <div className="flex items-center gap-2 text-sm font-serif">
                          <button 
                            onClick={handlePrevMonth} 
                            disabled={baseMonth.getMonth() === new Date().getMonth() && baseMonth.getFullYear() === new Date().getFullYear()}
                            className="hover:text-salon-gold transition-colors text-salon-white/50 disabled:opacity-30 disabled:cursor-not-allowed p-1"
                          >
                              <ChevronLeft size={16} />
                          </button>
                          <span className="w-28 text-center tracking-widest uppercase text-xs font-light text-salon-white">
                            {baseMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                          </span>
                          <button onClick={handleNextMonth} className="hover:text-salon-gold transition-colors text-salon-white/50 p-1">
                              <ChevronRight size={16} />
                          </button>
                        </div>
                      </div>

                      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none items-center shadow-inner">
                        <AnimatePresence mode="popLayout">
                          {daysArray.map((dateObj) => {
                            const dateString = dateObj.toISOString().split('T')[0];
                            const isSelected = formData.date === dateString;
                            return (
                              <motion.div
                                key={dateString}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => { setFormData({...formData, date: dateString}); setValidationError(false); }}
                                className={`flex-shrink-0 flex flex-col items-center justify-center w-16 h-20 rounded-2xl cursor-pointer transition-all duration-300 border
                                  ${isSelected 
                                      ? 'bg-salon-gold border-salon-gold text-salon-charcoal shadow-[0_0_20px_rgba(212,175,55,0.3)]' 
                                      : 'border-salon-white/10 text-salon-white/50 hover:border-salon-gold/50 hover:text-salon-white bg-[#2A2A2B]'
                                  }
                                  ${validationError && !formData.date ? 'border-red-500/50' : ''}
                                `}
                              >
                                <span className="text-[10px] uppercase tracking-widest font-medium opacity-80 mb-1">
                                  {dateObj.toLocaleDateString('en-US', { weekday: 'short' })}
                                </span>
                                <span className="text-2xl font-serif">
                                  {dateObj.getDate()}
                                </span>
                              </motion.div>
                            );
                          })}
                        </AnimatePresence>
                      </div>

                      {/* Progressive Time Slot Reveal */}
                      <AnimatePresence>
                        {formData.date && (
                          <motion.div 
                            initial={{ opacity: 0, height: 0, marginTop: 0 }}
                            animate={{ opacity: 1, height: 'auto', marginTop: 12 }}
                            exit={{ opacity: 0, height: 0, marginTop: 0 }}
                            className="flex flex-col gap-3 overflow-hidden"
                          >
                            <label className="text-xs uppercase tracking-widest text-salon-white/50">Select Target Time</label>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pb-1 max-h-48 overflow-y-auto custom-scrollbar pr-2">
                              {['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM'].map((time) => {
                                const isSelected = formData.time === time;
                                return (
                                  <motion.button
                                    key={time}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => { setFormData({...formData, time}); setValidationError(false); }}
                                    className={`py-3 text-sm font-serif rounded-xl border transition-all duration-300
                                      ${isSelected 
                                        ? 'bg-salon-gold border-salon-gold text-salon-charcoal shadow-[0_0_15px_rgba(212,175,55,0.3)]' 
                                        : 'border-salon-white/10 text-salon-white/50 hover:border-salon-gold/50 hover:text-salon-white bg-[#2A2A2B]'
                                      }
                                    `}
                                  >
                                    {time}
                                  </motion.button>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs uppercase tracking-widest text-salon-white/50">Your Details</label>
                      <input 
                        type="text" 
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={(e) => { setFormData({...formData, name: e.target.value}); setValidationError(false); }}
                        className={`bg-transparent border-b pb-2 text-xl outline-none transition-colors
                           ${validationError && !formData.name.trim() ? 'border-red-500/50 placeholder-red-300/30' : 'border-salon-white/30 focus:border-salon-gold'}
                        `}
                      />
                      <input 
                        type="email" 
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={(e) => { setFormData({...formData, email: e.target.value}); setValidationError(false); }}
                        className={`bg-transparent border-b pb-2 text-xl outline-none transition-colors mt-4
                           ${validationError && !formData.email.trim() ? 'border-red-500/50 placeholder-red-300/30' : 'border-salon-white/30 focus:border-salon-gold'}
                        `}
                      />
                    </div>

                    {validationError && (
                      <motion.p 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-400 text-xs tracking-widest uppercase mt-4 text-center"
                      >
                        * Please fill out all required fields to book.
                      </motion.p>
                    )}
                  </motion.div>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center flex-1 text-center gap-6 h-full absolute inset-0 p-8 overflow-hidden"
                  >
                     {/* Avant-Garde Abstract Success Animation */}
                    <div className="relative w-32 h-32 mb-10">
                      {/* Expanding gravity ripples */}
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="absolute inset-0 border border-salon-gold rounded-full mix-blend-screen"
                          initial={{ scale: 0, opacity: 1 }}
                          animate={{ scale: 3.5, opacity: 0 }}
                          transition={{ duration: 3, repeat: Infinity, delay: i * 1, ease: 'easeOut' }}
                        />
                      ))}
                      {/* Floating core */}
                      <motion.div 
                        className="absolute inset-0 bg-salon-gold blur-2xl opacity-40 rounded-full mix-blend-screen"
                        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                      />
                      <motion.div 
                        className="absolute inset-6 bg-gradient-to-tr from-salon-gold to-white rounded-full shadow-[0_0_40px_rgba(212,175,55,0.8)]"
                        initial={{ scale: 0 }}
                        animate={{ scale: [0, 1.2, 1], rotate: [0, 90, 180] }}
                        transition={{ duration: 2, ease: "circOut" }}
                      />
                    </div>

                    <h3 className="text-3xl font-serif text-salon-gold uppercase tracking-[0.2em] mb-2 leading-tight">
                      Booking<br/>Confirmed
                    </h3>
                    <p className="text-salon-white/60 font-light leading-relaxed text-sm uppercase tracking-widest">
                      Your appointment has been successfully secured.<br/><br/>
                      <span className="text-salon-white">We look forward to having you.</span>
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="p-8 bg-salon-charcoal border-t border-salon-white/10 relative z-10">
              {!isSuccess ? (
                <button 
                  onClick={handleConfirm}
                  className="w-full group py-4 flex items-center justify-between text-xl font-serif bg-salon-white text-salon-charcoal px-6 rounded hover:bg-salon-gold hover:text-white transition-colors"
                >
                  <span>Confirm Booking</span>
                  <ArrowRight className="transform group-hover:translate-x-2 transition-transform" />
                </button>
              ) : (
                <button 
                  onClick={onClose}
                  className="w-full py-4 text-xl font-serif border border-salon-white/20 text-salon-white px-6 rounded hover:bg-salon-white/10 transition-colors tracking-widest uppercase text-sm"
                >
                  Return to Home
                </button>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
