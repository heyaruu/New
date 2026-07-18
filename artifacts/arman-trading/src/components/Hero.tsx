import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const TELEGRAM_LINK = "https://t.me/+m0DXznVPd80xNGRl";

export default function Hero() {
  const badgeRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const subRef   = useRef<HTMLParagraphElement>(null);
  const btnRef   = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    // No delay — animate immediately on mount (loader already faded out)
    const tl = gsap.timeline({ delay: 0.05 });

    tl.fromTo(
      [badgeRef.current, line1Ref.current, line2Ref.current, subRef.current, btnRef.current],
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: 'power3.out',
        stagger: 0.07,
      }
    );
  }, []);

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center px-4 pb-20 overflow-hidden">
      {/* Soft vignette overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/80 pointer-events-none" />

      <div className="relative z-10 w-full max-w-lg mx-auto flex flex-col items-center text-center">

        {/* Badge */}
        <div
          ref={badgeRef}
          className="opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
          style={{
            border: '1px solid rgba(0,255,168,0.35)',
            background: 'rgba(0,255,168,0.08)',
            color: '#00FFA8',
            fontSize: '0.78rem',
            fontWeight: 600,
            letterSpacing: '0.06em',
          }}
        >
          {/* Chart icon */}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
          </svg>
          PREMIUM TRADING COMMUNITY
        </div>

        {/* Headline */}
        <h1
          className="text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.1] mb-6"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          <div ref={line1Ref} className="opacity-0">Trade Smarter.</div>
          <div ref={line2Ref} className="opacity-0 mt-1">
            Earn Like A{' '}
            <span
              style={{
                background: 'linear-gradient(90deg, #00BFFF, #00FFA8)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 10px rgba(0,191,255,0.45))',
              }}
            >
              Pro
            </span>
            <br />
            <span
              style={{
                background: 'linear-gradient(90deg, #00BFFF, #00FFA8)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 10px rgba(0,255,168,0.45))',
              }}
            >
              Trader
            </span>
          </div>
        </h1>

        {/* Subheadline — matches reference screenshot */}
        <p
          ref={subRef}
          className="opacity-0 text-base md:text-lg text-white/60 leading-relaxed mb-10 max-w-sm"
        >
          Join our private trading community and get simple trade ideas, helpful updates, and real market insights.
        </p>

        {/* CTA Button — matches reference screenshot */}
        <a
          ref={btnRef}
          href={TELEGRAM_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="opacity-0 w-full max-w-sm flex items-center justify-center gap-3 py-4 px-8 rounded-2xl font-bold text-white text-base transition-all duration-200 hover:scale-[1.03] hover:brightness-110 active:scale-95"
          style={{
            background: 'linear-gradient(90deg, #00BFFF 0%, #0080FF 100%)',
            boxShadow: '0 8px 30px rgba(0,191,255,0.35)',
          }}
        >
          {/* Telegram icon */}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
            <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
          </svg>
          Join Telegram
        </a>

      </div>
    </section>
  );
}
