import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ChevronRight } from 'lucide-react';

const TELEGRAM_LINK = "https://t.me/+m0DXznVPd80xNGRl";

export default function Hero() {
  const badgeRef  = useRef<HTMLDivElement>(null);
  const line1Ref  = useRef<HTMLDivElement>(null);
  const line2Ref  = useRef<HTMLDivElement>(null);
  const subRef    = useRef<HTMLParagraphElement>(null);
  const btnRef    = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    // Delay only slightly past loader (loader is ~1.2s + 0.4s fade = 1.6s)
    const tl = gsap.timeline({ delay: 1.65 });

    tl.fromTo(
      [badgeRef.current, line1Ref.current, line2Ref.current, subRef.current, btnRef.current],
      { opacity: 0, y: 22 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power3.out',
        stagger: 0.08,  // very short stagger — all appear almost together
      }
    );
  }, []);

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center pt-20 pb-20 overflow-hidden">
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center text-center">

        {/* Badge */}
        <div
          ref={badgeRef}
          className="opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-8 backdrop-blur-md"
          style={{ boxShadow: '0 0 12px rgba(0,191,255,0.15)' }}
        >
          <span className="text-base">🔥</span> PREMIUM TRADING COMMUNITY
        </div>

        {/* Headline — ALL wrapped in refs so nothing shows before animation */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-4 tracking-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
          <div ref={line1Ref} className="opacity-0">Trade Smarter.</div>
          <div ref={line2Ref} className="opacity-0 mt-2">
            Earn Like A{' '}
            <span
              className="inline-block"
              style={{
                background: 'linear-gradient(90deg, #00BFFF, #00FFA8)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 12px rgba(0,191,255,0.5))',
              }}
            >
              Pro Trader.
            </span>
          </div>
        </h1>

        {/* Subheadline */}
        <p
          ref={subRef}
          className="opacity-0 mt-6 mb-10 text-lg md:text-xl text-white/60 max-w-2xl leading-relaxed"
        >
          Join Arman's Premium Telegram Community and get High Accuracy Trading Signals, Market Updates, Risk Management Tips, Educational Content, and Daily Trade Setups.
        </p>

        {/* CTA Button */}
        <a
          ref={btnRef}
          href={TELEGRAM_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="opacity-0 relative group inline-flex items-center justify-center gap-3 px-8 py-4 text-lg font-semibold text-black rounded-full overflow-hidden transition-all duration-300 hover:-translate-y-1"
          style={{
            background: 'linear-gradient(90deg, #00BFFF, #00FFA8)',
            boxShadow: '0 0 24px rgba(0,191,255,0.4)',
          }}
        >
          {/* Pulse ring */}
          <span
            className="absolute inset-0 rounded-full animate-ping opacity-20"
            style={{ background: 'rgba(0,191,255,0.5)' }}
          />
          <span className="relative z-10 flex items-center gap-2 font-bold">
            🚀 Join Telegram
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
        </a>

      </div>
    </section>
  );
}
