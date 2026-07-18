import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ChevronRight } from 'lucide-react';

const TELEGRAM_LINK = "https://t.me/+m0DXznVPd80xNGRl";

export default function Hero() {
  const titleRef1 = useRef<HTMLHeadingElement>(null);
  const titleRef2 = useRef<HTMLSpanElement>(null);
  const pRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 1.8 }); // Wait for loader

    tl.fromTo(badgeRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "back.out(1.7)" }
    )
    .fromTo(titleRef1.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
      "-=0.4"
    )
    .fromTo(titleRef2.current,
      { opacity: 0, filter: "blur(10px)", x: -20 },
      { opacity: 1, filter: "blur(0px)", x: 0, duration: 0.8, ease: "power2.out" },
      "-=0.5"
    )
    .fromTo(pRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      "-=0.4"
    )
    .fromTo(btnRef.current,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(2)" },
      "-=0.4"
    );
  }, []);

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center pt-20 pb-20 overflow-hidden">
      {/* Soft overlay gradients on top of the ThreeJS background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center text-center">
        
        {/* Badge */}
        <div 
          ref={badgeRef}
          className="opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-8 backdrop-blur-md neon-border"
        >
          <span className="text-base">🔥</span> PREMIUM TRADING COMMUNITY
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-4 tracking-tight">
          <div ref={titleRef1} className="opacity-0">Trade Smarter.</div>
          <div className="mt-2">
            Earn Like A{' '}
            <span ref={titleRef2} className="opacity-0 inline-block text-gradient">Pro Trader.</span>
          </div>
        </h1>

        {/* Subheadline */}
        <p ref={pRef} className="opacity-0 mt-6 mb-10 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
          Join Arman's Premium Telegram Community and get High Accuracy Trading Signals, Market Updates, Risk Management Tips, Educational Content, and Daily Trade Setups.
        </p>

        {/* CTA Button */}
        <a 
          ref={btnRef}
          href={TELEGRAM_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="opacity-0 animate-pulse-ring shimmer-effect relative group inline-flex items-center justify-center gap-3 px-8 py-4 text-lg font-semibold text-black bg-gradient-to-r from-primary to-secondary rounded-full overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(0,191,255,0.8)]"
        >
          <span className="relative z-10 flex items-center gap-2">
            🚀 Join Telegram <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out z-0" />
        </a>

      </div>
    </section>
  );
}
