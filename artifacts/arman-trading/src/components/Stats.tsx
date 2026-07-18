import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StatCardProps {
  finalValue: number;
  suffix: string;
  label: string;
  delay: number;
}

function StatCard({ finalValue, suffix, label, delay }: StatCardProps) {
  const numRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!numRef.current || !cardRef.current) return;

    const obj = { val: 0 };
    
    gsap.to(obj, {
      val: finalValue,
      duration: 2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: cardRef.current,
        start: "top 85%",
        once: true
      },
      onUpdate: () => {
        if (numRef.current) {
          numRef.current.innerText = Math.floor(obj.val).toString();
        }
      }
    });

  }, [finalValue]);

  return (
    <div 
      ref={cardRef}
      className="glass-card rounded-2xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden group"
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      {/* Neon glow effect on hover */}
      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500" />
      <div className="absolute -inset-[100%] bg-gradient-to-r from-transparent via-white/5 to-transparent rotate-45 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
      
      <div className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-2 tracking-tighter">
        <span ref={numRef}>0</span>
        <span className="text-primary">{suffix}</span>
      </div>
      <div className="text-muted-foreground font-medium tracking-wide uppercase text-sm">
        {label}
      </div>
    </div>
  );
}

export default function Stats() {
  const stats = [
    { value: 98, suffix: '%', label: 'Accuracy' },
    { value: 15, suffix: 'K+', label: 'Members' },
    { value: 24, suffix: '/7', label: 'Support' },
    { value: 5, suffix: '+', label: 'Daily Signals' },
  ];

  return (
    <section className="py-20 relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center mb-12" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 mb-4">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-green-400 text-xs font-semibold tracking-wider uppercase">Live</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white">
            Performance Stats
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              finalValue={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
