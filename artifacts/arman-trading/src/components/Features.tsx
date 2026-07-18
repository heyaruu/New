import React, { useEffect, useRef, useState } from 'react';
import { Target, TrendingUp, ShieldCheck, Zap, BookOpen, Crown } from 'lucide-react';

interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  delay: number;
}

function FeatureCard({ icon: Icon, title, description, delay }: FeatureCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <div
      ref={cardRef}
      className="glass-card rounded-2xl p-6 transition-all duration-300 ease-out flex flex-col relative group overflow-hidden"
      data-aos="fade-up"
      data-aos-delay={delay}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{
        transition: 'transform 0.1s ease-out, box-shadow 0.3s ease-out',
        boxShadow: isHovered ? '0 10px 30px -10px rgba(0, 191, 255, 0.3)' : 'none'
      }}
    >
      {/* Background glow that follows slightly or just exists on hover */}
      <div 
        className={`absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 transition-opacity duration-500 ${isHovered ? 'opacity-100' : ''}`}
        style={{ pointerEvents: 'none' }}
      />
      
      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:border-primary/50 transition-colors relative z-10 group-hover:shadow-[0_0_15px_rgba(0,191,255,0.3)]">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <h3 className="text-xl font-display font-semibold text-white mb-3 relative z-10 group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-muted-foreground leading-relaxed relative z-10 group-hover:text-white/80 transition-colors">{description}</p>
    </div>
  );
}

export default function Features() {
  const features = [
    {
      icon: Target,
      title: "🎯 High Accuracy Signals",
      description: "Precise entry, stop-loss, and take-profit levels for every trade. Backed by institutional-grade analysis."
    },
    {
      icon: TrendingUp,
      title: "📊 Daily Market Analysis",
      description: "In-depth technical and fundamental analysis delivered every morning before the market opens."
    },
    {
      icon: ShieldCheck,
      title: "🛡️ Risk Management",
      description: "Learn to protect your capital with proven risk strategies. Never blow an account again."
    },
    {
      icon: Zap,
      title: "⚡ Instant Telegram Alerts",
      description: "Real-time notifications straight to your phone so you never miss a profitable trade setup."
    },
    {
      icon: BookOpen,
      title: "🎓 Beginner Friendly",
      description: "Structured learning path for traders at every level. We explain the 'why' behind every trade."
    },
    {
      icon: Crown,
      title: "👑 Premium Community",
      description: "Connect with serious, like-minded traders, share ideas, and grow your portfolio together."
    }
  ];

  return (
    <section className="py-24 relative z-10 bg-black/40">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            Why Join Us
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
