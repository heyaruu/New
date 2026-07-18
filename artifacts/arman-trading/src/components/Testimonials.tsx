import React, { useEffect, useState, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    quote: "The signals have been incredibly accurate. Made back my subscription cost in the first week!",
    author: "Rahul M.",
    role: "Mumbai",
    initials: "RM",
    color: "from-blue-500 to-cyan-400"
  },
  {
    quote: "Best trading community I've ever joined. The analysis is top-notch and the community is so supportive.",
    author: "Sarah K.",
    role: "London",
    initials: "SK",
    color: "from-purple-500 to-pink-500"
  },
  {
    quote: "I was a complete beginner. 3 months in and I'm consistently profitable. This community changed my life.",
    author: "Ahmed Z.",
    role: "Dubai",
    initials: "AZ",
    color: "from-emerald-400 to-teal-500"
  },
  {
    quote: "Daily setups are clear and easy to follow. My portfolio is up 40% since joining!",
    author: "James T.",
    role: "Toronto",
    initials: "JT",
    color: "from-orange-400 to-red-500"
  },
  {
    quote: "The risk management tips alone are worth it. No more panic selling or holding losers.",
    author: "Priya S.",
    role: "Singapore",
    initials: "PS",
    color: "from-indigo-400 to-blue-600"
  }
];

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, setSelectedIndex]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!emblaApi || isPaused) return;
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 4000);
    return () => clearInterval(interval);
  }, [emblaApi, isPaused]);

  return (
    <section className="py-24 relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            What Our Members Say
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto relative" 
             onMouseEnter={() => setIsPaused(true)}
             onMouseLeave={() => setIsPaused(false)}>
          
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((t, idx) => (
                <div key={idx} className="flex-[0_0_100%] min-w-0 px-4 md:px-8">
                  <div className="glass-card rounded-3xl p-8 md:p-12 border-white/10 relative">
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                      ))}
                    </div>
                    
                    <p className="text-xl md:text-3xl font-display font-medium text-white leading-relaxed mb-8">
                      "{t.quote}"
                    </p>
                    
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold bg-gradient-to-br ${t.color}`}>
                        {t.initials}
                      </div>
                      <div>
                        <div className="text-white font-semibold">{t.author}</div>
                        <div className="text-muted-foreground text-sm">{t.role}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button 
              onClick={scrollPrev}
              className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => emblaApi?.scrollTo(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    selectedIndex === idx ? 'bg-primary w-8' : 'bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
            <button 
              onClick={scrollNext}
              className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          
        </div>
      </div>
    </section>
  );
}
