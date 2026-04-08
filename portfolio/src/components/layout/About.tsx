import React, { useRef, useEffect } from 'react';
import { ArrowDown, ArrowUpRight } from '@phosphor-icons/react';
import { Container } from './Container';
import { Section, SectionHeader } from './Section';
import { Button } from '../ui/Button';
import { personal, skills, experience } from '../../data/personal';

function RevealItem({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            el.style.transition = 'opacity 150ms cubic-bezier(0,.9,.1,1), transform 150ms cubic-bezier(0,.9,.1,1)';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
          }, delay);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return <div ref={ref} className={className}>{children}</div>;
}

export function About() {
  return (
    <Section id="about" paddingY="lg" className="border-b-2 border-[rgba(255,255,255,0.15)]">
      <Container>
        <SectionHeader overline="About Me" title="Background" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[40px] lg:gap-[60px]">

          {/* Left col: portrait + quick stats */}
          <RevealItem delay={0} className="lg:col-span-4">
            {/* Portrait */}
            <div className="relative mb-[30px]">
              <div className="overflow-hidden border-2 border-[rgba(255,255,255,0.3)]" style={{ aspectRatio: '1/1', maxWidth: '360px' }}>
                <img
                  src={personal.portrait}
                  alt={`Portrait of ${personal.name}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              {/* Accent border decoration */}
              <div className="absolute -bottom-[8px] -right-[8px] w-full max-w-[360px] h-full border-2 border-[#FF3B00] opacity-30 pointer-events-none" style={{ aspectRatio: '1/1' }} />
            </div>

            {/* Status */}
            <div className="flex flex-col gap-[12px] mb-[30px]">
              <div className="flex items-center gap-[10px]">
                <span className="w-[8px] h-[8px] bg-[#22C55E] flex-shrink-0" aria-hidden="true" />
                <span className="font-mono text-[13px] text-[#bbbbb4]">{personal.availability}</span>
              </div>
              <div className="flex items-center gap-[10px]">
                <span className="font-mono text-[13px] text-[#55554e]">📍</span>
                <span className="font-mono text-[13px] text-[#bbbbb4]">{personal.location}</span>
              </div>
            </div>

            {/* Download CV */}
            <Button
              variant="secondary"
              as="a"
              href={personal.cvUrl}
              className="w-full justify-center gap-[8px]"
            >
              <ArrowDown size={16} weight="bold" />
              Download CV
            </Button>
          </RevealItem>

          {/* Right col: bio + skills + experience */}
          <div className="lg:col-span-8 flex flex-col gap-[40px]">

            {/* Bio */}
            <RevealItem delay={60}>
              <h3 className="text-subhead font-[600] text-[#eeeee8] mb-[20px]">{personal.name}</h3>
              <div className="flex flex-col gap-[16px]">
                {personal.bio.map((para, i) => (
                  <p key={i} className="text-body text-[#bbbbb4]">{para}</p>
                ))}
              </div>
            </RevealItem>

            {/* Skills */}
            <RevealItem delay={80} className="pt-[40px] border-t-2 border-[rgba(255,255,255,0.15)]">
              <p className="text-overline text-[#FF3B00] mb-[20px]">Skills & Tools</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-[20px]">
                {skills.map((skillGroup) => (
                  <div key={skillGroup.category}>
                    <p className="text-overline text-[#88887e] mb-[12px]">{skillGroup.category}</p>
                    <div className="flex flex-col gap-[6px]">
                      {skillGroup.items.map((item) => (
                        <span
                          key={item}
                          className="font-mono text-[13px] text-[#bbbbb4] flex items-center gap-[8px]"
                        >
                          <span className="w-[4px] h-[4px] bg-[#FF3B00] flex-shrink-0" aria-hidden="true" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </RevealItem>

            {/* Experience */}
            <RevealItem delay={100} className="pt-[40px] border-t-2 border-[rgba(255,255,255,0.15)]">
              <p className="text-overline text-[#FF3B00] mb-[20px]">Experience</p>
              <div className="flex flex-col gap-[0px]">
                {experience.map((exp, i) => (
                  <div
                    key={i}
                    className={`py-[20px] ${i < experience.length - 1 ? 'border-b-2 border-[rgba(255,255,255,0.15)]' : ''}`}
                  >
                    <div className="flex flex-wrap justify-between items-start gap-[8px] mb-[8px]">
                      <div>
                        <h4 className="font-mono font-[600] text-[15px] text-[#eeeee8] leading-[24px]">
                          {exp.title}
                        </h4>
                        <p className="font-mono text-[13px] text-[#FF3B00]">{exp.company}</p>
                      </div>
                      <span className="font-mono text-[12px] text-[#55554e] flex-shrink-0">{exp.period}</span>
                    </div>
                    <p className="text-caption text-[#88887e]">{exp.description}</p>
                  </div>
                ))}
              </div>
            </RevealItem>

          </div>
        </div>
      </Container>
    </Section>
  );
}
