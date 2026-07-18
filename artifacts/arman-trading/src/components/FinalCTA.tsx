import React from 'react';
import { ChevronRight } from 'lucide-react';

const TELEGRAM_LINK = "https://t.me/+m0DXznVPd80xNGRl";

export default function FinalCTA() {
  return (
    <section className="py-24 relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        <div 
          className="glass-panel relative rounded-3xl p-8 md:p-16 text-center overflow-hidden border border-white/10 group"
          data-aos="zoom-in"
        >
          {/* Animated gradient border background (pseudo-element style implemented via divs) */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl z-0" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
              Ready to <span className="text-gradient">Dominate</span> the Markets?
            </h2>
            <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
              Get daily trade setups, institutional-grade market analysis, and join 15,000+ consistently profitable traders in our premium community.
            </p>
            
            <a 
              href={TELEGRAM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-10 py-5 text-xl font-bold text-black bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(0,191,255,0.6)] animate-pulse-ring"
            >
              <span>🚀 Join Telegram Now</span>
              <ChevronRight className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
