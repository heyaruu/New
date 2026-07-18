import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import ThreeBackground from '@/components/ThreeBackground';
import PageLoader from '@/components/PageLoader';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Features from '@/components/Features';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import FloatingButton from '@/components/FloatingButton';
import Popup from '@/components/Popup';
import Navbar from '@/components/Navbar';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
      offset: 100,
    });
  }, []);

  // Mouse glow effect for desktop
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans relative selection:bg-primary/30 selection:text-white overflow-x-hidden">
      {/* Mouse Follow Glow */}
      <div 
        className="pointer-events-none fixed inset-0 z-50 hidden md:block"
        style={{
          background: 'radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(0, 191, 255, 0.08), transparent 40%)'
        }}
      />

      <ThreeBackground />

      {loading ? (
        <PageLoader onComplete={() => setLoading(false)} />
      ) : (
        <main className="relative z-10 flex flex-col">
          <Navbar />
          <Hero />
          <Stats />
          <Features />
          <Testimonials />
          <FAQ />
          <FinalCTA />
          <Footer />
          <Popup />
          <FloatingButton />
        </main>
      )}
    </div>
  );
}

export default App;
