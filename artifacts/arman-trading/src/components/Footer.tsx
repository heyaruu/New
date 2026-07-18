import React from 'react';
import { Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-8 relative z-10 border-t border-white/5 bg-black/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 flex flex-col items-center justify-center gap-4">
        <a 
          href="https://t.me/+m0DXznVPd80xNGRl" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-white/50 hover:text-primary transition-colors"
          aria-label="Telegram"
        >
          <Send className="w-5 h-5" />
        </a>
        <p className="text-white/40 text-sm text-center" style={{ textShadow: '0 0 10px rgba(0,191,255,0.1)' }}>
          © 2026 Arman Trading Community. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
