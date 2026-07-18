import React from 'react';

const TELEGRAM_LINK = "https://t.me/+m0DXznVPd80xNGRl";

export default function Navbar() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-5 py-3"
      style={{
        background: 'rgba(5,5,5,0.75)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: '1px solid rgba(0,191,255,0.12)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2">
        <img
          src="/atc-logo.jpg"
          alt="ATC Logo"
          className="h-10 w-10 rounded-lg object-cover"
          style={{ border: '1px solid rgba(0,191,255,0.3)' }}
        />
        <div className="flex flex-col leading-none">
          <span
            className="font-black text-sm tracking-widest"
            style={{
              background: 'linear-gradient(90deg, #00BFFF, #00FFA8)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            ATC
          </span>
          <span className="text-white/50 text-[10px] tracking-wide font-medium">
            Arman Trading
          </span>
        </div>
      </div>

      {/* Join button */}
      <a
        href={TELEGRAM_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-white text-sm transition-all duration-200 hover:brightness-110 active:scale-95"
        style={{
          background: 'linear-gradient(90deg, #00BFFF, #0060FF)',
          boxShadow: '0 4px 18px rgba(0,191,255,0.3)',
        }}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="white">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
        </svg>
        Join
      </a>
    </nav>
  );
}
