import React from 'react';
import * as Accordion from '@radix-ui/react-accordion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "How do I join?",
    answer: "Simply click the \"Join Telegram\" button anywhere on this page. You'll be directed to our private Telegram group instantly. Welcome to the community!"
  },
  {
    question: "Is it free?",
    answer: "We offer a free trial period so you can experience the quality of our signals. Premium membership unlocks daily setups, full analysis, and priority support."
  },
  {
    question: "How many signals daily?",
    answer: "We provide 3-5 high-quality trading signals per day across Forex, Crypto, and Indices. Quality over quantity — every signal is thoroughly analyzed before sharing."
  },
  {
    question: "Can beginners join?",
    answer: "Absolutely! We have structured educational content specifically for beginners. Our community is supportive and our analysts explain every trade in simple terms."
  }
];

export default function FAQ() {
  return (
    <section className="py-24 relative z-10 bg-card/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            Frequently Asked Questions
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        <div className="max-w-3xl mx-auto" data-aos="fade-up" data-aos-delay="200">
          <Accordion.Root type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <Accordion.Item 
                key={index} 
                value={`item-${index}`}
                className="glass-card rounded-2xl overflow-hidden border border-white/5 data-[state=open]:border-primary/30 transition-colors"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="w-full flex items-center justify-between p-6 text-left group">
                    <span className="text-lg font-medium text-white group-hover:text-primary transition-colors">
                      {faq.question}
                    </span>
                    <div className="relative w-6 h-6 flex items-center justify-center text-muted-foreground group-hover:text-primary transition-colors">
                      <Plus className="absolute w-5 h-5 transition-transform duration-300 group-data-[state=open]:rotate-90 group-data-[state=open]:opacity-0" />
                      <Minus className="absolute w-5 h-5 opacity-0 transition-transform duration-300 -rotate-90 group-data-[state=open]:rotate-0 group-data-[state=open]:opacity-100" />
                    </div>
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden data-[state=closed]:animate-[slideUp_300ms_ease-out] data-[state=open]:animate-[slideDown_300ms_ease-out]">
                  <div className="p-6 pt-0 text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      </div>
    </section>
  );
}

// Add these keyframes to the global CSS or handle them via Tailwind arbitrary values in a plugin.
// For simplicity we will rely on standard tailwind if needed, but Radix often needs custom keyframes.
// Actually, let's make sure tailwind config has slideUp/slideDown or just use basic transition.
