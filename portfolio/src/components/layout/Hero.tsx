import React, { useEffect, useRef } from 'react';
import { ArrowRight } from '@phosphor-icons/react';
import { Button } from '../ui/Button';
import { personal } from '../../data/personal';
import { Container } from './Container';

export function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    const timer = setTimeout(() => {
      el.style.transition = 'opacity 150ms cubic-bezier(0,.9,.1,1), transform 150ms cubic-bezier(0,.9,.1,1)';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  const handleScrollToWork = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-end pb-[80px] pt-[60px] overflow-hidden"
      aria-label="Hero"
    >
      {/* Grid pattern background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
        aria-hidden="true"
      />

      {/* Accent mark top-right */}
      <div
        className="absolute top-[80px] right-[15px] md:right-[60px] pointer-events-none"
        aria-hidden="true"
      >
        <div className="w-[80px] h-[80px] border-2 border-[#FF3B00] opacity-20" />
        <div className="w-[40px] h-[40px] bg-[#FF3B00] opacity-10 mt-[10px] ml-[20px]" />
      </div>

      <Container>
        <div className="max-w-[900px]">
          {/* Overline */}
          <p
            className="text-overline text-[#FF3B00] mb-[24px]"
            style={{
              animation: 'slideUp 150ms cubic-bezier(0,.9,.1,1) 0ms both',
            }}
          >
            Creative Director & Designer
          </p>

          {/* Display heading */}
          <h1
            ref={titleRef}
            className="font-mono font-[700] text-[#eeeee8] mb-[24px]"
            style={{
              fontSize: 'clamp(36px, 6vw, 80px)',
              lineHeight: '1.1',
              letterSpacing: '-0.03em',
            }}
          >
            {personal.name}
          </h1>

          {/* Role */}
          <p
            className="font-mono font-[500] text-[#bbbbb4] mb-[20px]"
            style={{
              fontSize: 'clamp(18px, 2.5vw, 28px)',
              lineHeight: '1.3',
              letterSpacing: '-0.01em',
              animation: 'slideUp 150ms cubic-bezier(0,.9,.1,1) 60ms both',
            }}
          >
            {personal.role}
          </p>

          {/* Tagline */}
          <p
            className="font-mono font-[400] text-[#88887e] mb-[48px]"
            style={{
              fontSize: 'clamp(14px, 1.5vw, 18px)',
              lineHeight: '1.6',
              animation: 'slideUp 150ms cubic-bezier(0,.9,.1,1) 80ms both',
            }}
          >
            {personal.tagline}
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap gap-[15px]"
            style={{ animation: 'slideUp 150ms cubic-bezier(0,.9,.1,1) 100ms both' }}
          >
            <Button
              variant="primary"
              size="lg"
              as="a"
              href="#work"
              onClick={handleScrollToWork}
              className="gap-[8px]"
            >
              View Work
              <ArrowRight size={18} weight="bold" />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              as="a"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Get In Touch
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-[30px] right-[15px] md:right-[60px] flex flex-col items-center gap-[8px]"
          aria-hidden="true"
        >
          <span className="text-overline text-[#55554e] rotate-90 origin-center mb-[20px]">Scroll</span>
          <div className="w-[1px] h-[60px] bg-gradient-to-b from-[rgba(255,255,255,0.3)] to-transparent" />
        </div>
      </Container>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[rgba(255,255,255,0.15)]" />
    </section>
  );
}
