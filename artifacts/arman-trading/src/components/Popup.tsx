import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const TELEGRAM_LINK = "https://t.me/+m0DXznVPd80xNGRl";

export default function Popup() {
  const [isVisible, setIsVisible] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [hasEnded, setHasEnded] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 2000);
    return () => clearTimeout(t);
  }, []);

  // Entrance animation
  useEffect(() => {
    if (isVisible && cardRef.current) {
      gsap.fromTo(cardRef.current,
        { opacity: 0, scale: 0.88, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'back.out(1.4)' }
      );
    }
  }, [isVisible]);

  // Countdown
  useEffect(() => {
    if (!isVisible || hasEnded) return;

    intervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        const next = prev - 1;

        // Animate number change
        if (numRef.current) {
          gsap.fromTo(numRef.current,
            { y: -10, opacity: 0, scale: 0.7 },
            { y: 0, opacity: 1, scale: 1, duration: 0.28, ease: 'back.out(1.7)' }
          );
        }

        if (next <= 0) {
          clearInterval(intervalRef.current!);
          setHasEnded(true);
          window.open(TELEGRAM_LINK, '_blank');
          return 0;
        }
        return next;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isVisible, hasEnded]);

  const handleClose = () => {
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        opacity: 0, scale: 0.9, y: 20, duration: 0.25, ease: 'power2.in',
        onComplete: () => setIsVisible(false)
      });
    } else {
      setIsVisible(false);
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Card */}
      <div
        ref={cardRef}
        className="relative w-full max-w-sm rounded-2xl p-6 text-center"
        style={{
          background: 'linear-gradient(135deg, rgba(13,17,23,0.97) 0%, rgba(5,10,20,0.98) 100%)',
          border: '1px solid rgba(0,191,255,0.3)',
          boxShadow: '0 0 40px rgba(0,191,255,0.15), 0 20px 60px rgba(0,0,0,0.6)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-colors text-lg font-bold"
        >
          ✕
        </button>

        {/* Title */}
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="text-xl">🔥</span>
          <h3
            className="text-xl font-black"
            style={{
              fontFamily: 'Poppins, sans-serif',
              background: 'linear-gradient(90deg, #00BFFF, #00FFA8)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Limited Time Access
          </h3>
        </div>

        {/* Subtitle */}
        <p className="text-white/70 text-sm leading-relaxed mb-5">
          Join Telegram before timer ends and get premium trading signals.
        </p>

        {/* Timer */}
        <div className="mb-5">
          <p className="text-white/60 text-sm mb-1">Offer ends in:</p>
          <span
            ref={numRef}
            className="text-5xl font-black"
            style={{
              fontFamily: 'Poppins, sans-serif',
              color: '#00FFA8',
              textShadow: '0 0 20px rgba(0,255,168,0.6)',
              display: 'inline-block',
            }}
          >
            {timeLeft}s
          </span>
        </div>

        {/* CTA Button */}
        <a
          href={TELEGRAM_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 w-full py-3.5 px-6 rounded-xl font-bold text-white text-base transition-all duration-200 hover:scale-[1.03] hover:brightness-110 active:scale-95"
          style={{
            background: 'linear-gradient(90deg, #00BFFF, #0080FF)',
            boxShadow: '0 4px 20px rgba(0,191,255,0.35)',
          }}
        >
          {/* Telegram icon */}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
            <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
          </svg>
          Join Now
        </a>

        {hasEnded && (
          <p className="mt-3 text-xs text-[#00BFFF] animate-pulse">
            Tap Join Now to continue to Telegram.
          </p>
        )}
      </div>
    </div>
  );
}
