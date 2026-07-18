import React from 'react';
import { Send } from 'lucide-react';

const TELEGRAM_LINK = "https://t.me/+m0DXznVPd80xNGRl";

export default function FloatingButton() {
  return (
    <a
      href={TELEGRAM_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[90] w-16 h-16 bg-[#0088cc] rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(0,136,204,0.5)] transition-transform duration-300 hover:scale-110 animate-pulse-ring"
      aria-label="Join Telegram"
      style={{ '--primary': '200 100% 40%' } as React.CSSProperties} // Custom pulse color for this button
    >
      <Send className="w-8 h-8 -ml-1 mt-1" />
    </a>
  );
}
