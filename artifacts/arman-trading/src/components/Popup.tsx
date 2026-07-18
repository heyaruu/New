import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const TELEGRAM_LINK = "https://t.me/+m0DXznVPd80xNGRl";

export default function Popup() {
  const [isVisible, setIsVisible] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [hasEnded, setHasEnded] = useState(false);
  const [numKey, setNumKey] = useState(0); // triggers CSS re-animation
  const cardRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Show after 2s
  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 2000);
    return () => clearTimeout(t);
  }, []);

  // Entrance animation
  useEffect(() => {
    if (isVisible && cardRef.current) {
      gsap.fromTo(cardRef.current,
        { opacity: 0, scale: 0.88, y: 24 },
        { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: 'back.out(1.5)' }
      );
    }
  }, [isVisible]);

  // Countdown — uses requestAnimationFrame-based approach via setInterval at exactly 1000ms
  useEffect(() => {
    if (!isVisible || hasEnded) return;

    intervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        const next = prev - 1;
        setNumKey(k => k + 1); // trigger CSS animation
        if (next <= 0) {
          clearInterval(intervalRef.current!);
          setHasEnded(true);
          try { window.open(TELEGRAM_LINK, '_blank'); } catch (_) {}
          return 0;
        }
        return next;
      });
    }, 1000);

    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isVisible, hasEnded]);

  const handleClose = () => {
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        opacity: 0, scale: 0.92, y: 16, duration: 0.22, ease: 'power2.in',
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
          background: 'linear-gradient(135deg, rgba(13,17,23,0.98) 0%, rgba(5,10,20,0.99) 100%)',
          border: '1px solid rgba(0,191,255,0.25)',
          boxShadow: '0 0 50px rgba(0,191,255,0.12), 0 24px 60px rgba(0,0,0,0.7)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={handleClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-colors text-base font-bold leading-none"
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
        <p className="text-white/65 text-sm leading-relaxed mb-5 px-2">
          Join Telegram before timer ends and get premium trading signals.
        </p>

        {/* Timer */}
        <div className="mb-6">
          <p className="text-white/50 text-sm mb-2">Offer ends in:</p>
          {/* CSS keyframe pop on each tick via key change */}
          <span
            key={numKey}
            className="text-6xl font-black inline-block"
            style={{
              fontFamily: 'Poppins, sans-serif',
              color: '#00FFA8',
              textShadow: '0 0 24px rgba(0,255,168,0.55)',
              animation: 'timerPop 0.35s cubic-bezier(0.34,1.56,0.64,1) both',
            }}
          >
            {timeLeft}s
          </span>
        </div>

        {/* CTA */}
        <a
          href={TELEGRAM_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 w-full py-3.5 px-6 rounded-xl font-bold text-white text-base transition-all duration-200 hover:scale-[1.03] hover:brightness-110 active:scale-95"
          style={{
            background: 'linear-gradient(90deg, #00BFFF 0%, #0080FF 100%)',
            boxShadow: '0 6px 24px rgba(0,191,255,0.35)',
          }}
        >
          <svg width="21" height="21" viewBox="0 0 24 24" fill="white">
            <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
          </svg>
          Join Now
        </a>

        {hasEnded && (
          <p className="mt-3 text-xs text-[#00BFFF]" style={{ animation: 'fadeIn 0.4s ease both' }}>
            Tap Join Now to continue to Telegram.
          </p>
        )}
      </div>

      {/* CSS keyframe for timer pop */}
      <style>{`
        @keyframes timerPop {
          0%   { transform: scale(0.72) translateY(-8px); opacity: 0.3; }
          100% { transform: scale(1)    translateY(0);    opacity: 1;   }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
