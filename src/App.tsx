import { useState } from 'react';
import { Hero } from './components/Hero';
import { Navigation } from './components/Navigation';
import { AntiGravityScroll } from './components/AntiGravityScroll';
import { CarouselOfCare } from './components/CarouselOfCare';
import { BookingPanel } from './components/BookingPanel';
import { Logo } from './components/Logo';

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <>
      <Navigation onOpenBooking={() => setIsBookingOpen(true)} />
      <BookingPanel isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      
      <AntiGravityScroll>
        <main className="w-full flex flex-col bg-salon-white overflow-hidden">
          <section id="hero">
            <Hero />
          </section>

          {/* Parallax Interlude Section */}
          <section id="about" className="relative w-full min-h-[150vh] flex flex-col items-center justify-center bg-salon-charcoal text-salon-white py-[clamp(3rem,8vh,8rem)] mt-[clamp(1rem,3vh,5rem)]">
            <div className="absolute inset-0 z-0 opacity-30">
              <img 
                src="https://images.unsplash.com/photo-1620331311520-246422fd82f9?auto=format&fit=crop&q=80" 
                alt="Abstract Avant Garde Beauty" 
                className="w-full h-full object-cover grayscale mix-blend-overlay"
              />
            </div>
            
            <div className="z-10 text-center max-w-5xl px-4 flex flex-col gap-16 sticky top-1/4">
              <h2 className="font-serif leading-none tracking-tight" style={{ fontSize: 'clamp(2.5rem, min(6vw, 8vh), 6rem)' }}>
                Embrace<br/>
                <span className="italic text-salon-gold font-light">Weightlessness</span>
              </h2>
              <div className="grid md:grid-cols-2 gap-12 text-left">
                <p className="font-light opacity-90 leading-relaxed" style={{ fontSize: 'clamp(0.9rem, min(2vw, 2.5vh), 1.5rem)' }}>
                  Our philosophy transcends traditional styling. We sculpt fluid forms that respond to movement, 
                  creating an effortless elegance that defies the ordinary constraints of beauty.
                </p>
                <div className="flex flex-col gap-6 text-sm md:text-base uppercase tracking-widest font-light opacity-70 justify-end">
                  <p>01. Spatial Awareness in Cut</p>
                  <p>02. Chromatic Light Reflection</p>
                  <p>03. Cellular Scalp Harmony</p>
                </div>
              </div>
            </div>
            
            {/* Added floating images for visual interest */}
            <div className="absolute left-10 top-1/4 w-64 h-96 opacity-60 mix-blend-screen hidden lg:block">
               <img src="https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?auto=format&fit=crop&q=80" className="w-full h-full object-cover rounded-full filter grayscale" />
            </div>
            <div className="absolute right-10 bottom-1/4 w-80 h-80 opacity-60 mix-blend-screen hidden lg:block">
               <img src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6ece?auto=format&fit=crop&q=80" className="w-full h-full object-cover rounded-t-full filter grayscale" />
            </div>
          </section>

          <section id="services" className="bg-salon-white">
            <CarouselOfCare />
          </section>

          {/* Testimonial / Philosophy Quote */}
          <section className="py-[clamp(3rem,8vh,10rem)] px-4 bg-salon-white flex items-center justify-center">
            <div className="max-w-4xl text-center">
              <div className="text-salon-gold mb-10">
                <svg className="w-12 h-12 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <h3 className="font-serif text-salon-charcoal leading-relaxed mb-8" style={{ fontSize: 'clamp(1.25rem, min(3.5vw, 4vh), 3rem)' }}>
                "K's Salon doesn’t just cut hair; they design a gravitational aura around you. It's a sanctuary of silence and precision."
              </h3>
              <p className="tracking-widest uppercase text-sm font-light text-salon-charcoal/60">
                — L'Officiel Magazine
              </p>
            </div>
          </section>

          {/* Footer */}
          <footer id="contact" className="w-full py-[clamp(2rem,5vh,5rem)] px-8 bg-salon-charcoal text-salon-white flex flex-col md:flex-row justify-between items-center gap-[clamp(1.5rem,3vh,3rem)] rounded-t-[3rem]">
            <Logo
              variant="dark"
              scale={2}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            />
            <div className="flex flex-col items-center md:items-start gap-4">
              <h4 className="font-serif text-2xl italic text-salon-gold">Visit the Sanctuary</h4>
              <p className="text-sm font-light text-white/60 uppercase tracking-widest text-center md:text-left leading-loose">
                100 Hazratganj Boulevard<br/>
                Lucknow, Uttar Pradesh<br/>
                contact@ksgravity.in
              </p>
            </div>
            <div className="flex gap-8">
              {['Instagram', 'Editorial', 'Careers'].map(link => (
                <a key={link} href="#" className="uppercase text-xs tracking-widest hover:text-salon-gold transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </footer>
        </main>
      </AntiGravityScroll>
    </>
  );
}

export default App;
