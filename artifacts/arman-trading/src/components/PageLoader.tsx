import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface PageLoaderProps {
  onComplete: () => void;
}

export default function PageLoader({ onComplete }: PageLoaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 0.4,
          ease: 'power2.inOut',
          onComplete: () => {
            if (containerRef.current) containerRef.current.style.display = 'none';
            onComplete();
          }
        });
      }
    });

    tl.fromTo(line1Ref.current,
      { opacity: 0, y: 20, filter: 'blur(8px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.5, ease: 'power3.out' }
    );
    tl.fromTo(line2Ref.current,
      { opacity: 0, y: 14, filter: 'blur(6px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.4, ease: 'power3.out' },
      '-=0.2'
    );
    tl.to(progressRef.current, {
      width: '100%',
      duration: 0.7,
      ease: 'power2.inOut'
    }, '-=0.2');
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505]"
    >
      {/* Glow blobs */}
      <div className="absolute w-72 h-72 rounded-full blur-[120px] opacity-20 bg-[#00BFFF] top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="flex flex-col items-center gap-3 mb-8">
        <span
          ref={line1Ref}
          className="text-3xl md:text-4xl font-bold tracking-tight text-white opacity-0"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          Arman Trading
        </span>
        <span
          ref={line2Ref}
          className="text-3xl md:text-4xl font-black tracking-tight opacity-0"
          style={{
            fontFamily: 'Poppins, sans-serif',
            background: 'linear-gradient(90deg, #00BFFF, #00FFA8)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 0 12px rgba(0,191,255,0.5))',
          }}
        >
          Community
        </span>
      </div>

      <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
        <div
          ref={progressRef}
          className="h-full w-0 rounded-full"
          style={{ background: 'linear-gradient(90deg, #00BFFF, #00FFA8)', boxShadow: '0 0 8px #00BFFF' }}
        />
      </div>
    </div>
  );
}
