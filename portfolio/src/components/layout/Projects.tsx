import React, { useRef, useEffect, useState } from 'react';
import { ArrowRight, ArrowLeft, ArrowUpRight, X } from '@phosphor-icons/react';
import { Container } from './Container';
import { Section, SectionHeader } from './Section';
import { CategoryBadge } from '../ui/Badge';
import { MetricCard } from '../ui/MetricCard';
import { Button } from '../ui/Button';
import { projects } from '../../data/projects';
import type { Project } from '../../types';

function ProjectCard({ project, onClick, delay = 0 }: { project: Project; onClick: () => void; delay?: number }) {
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

  return (
    <div ref={ref}>
      <article
        className="
          group relative bg-[#1a1a19] border-2 border-[rgba(255,255,255,0.3)] overflow-hidden
          cursor-pointer
          hover:border-[rgba(255,255,255,0.45)] hover:-translate-y-[1px]
          active:scale-[0.99]
          transition-all duration-[40ms] [transition-timing-function:cubic-bezier(0,.9,.1,1)]
          focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF3B00] focus-visible:outline-offset-2
        "
        onClick={onClick}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onClick()}
        tabIndex={0}
        role="button"
        aria-label={`View case study: ${project.title}`}
      >
        {/* Image */}
        <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-[100ms] [transition-timing-function:cubic-bezier(0,.9,.1,1)] group-hover:scale-[1.02]"
            loading="lazy"
          />
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-[rgba(0,0,0,0.35)] opacity-0 group-hover:opacity-100 transition-opacity duration-[40ms] [transition-timing-function:cubic-bezier(0,.9,.1,1)] flex items-center justify-center">
            <span className="flex items-center gap-[8px] font-mono font-[600] text-[14px] text-[#eeeee8] tracking-[0.05em] uppercase border-2 border-[#eeeee8] px-[16px] h-[40px]">
              View Case Study
              <ArrowUpRight size={16} weight="bold" />
            </span>
          </div>
          {/* Category badge */}
          <div className="absolute top-[10px] right-[10px]">
            <CategoryBadge category={project.category} />
          </div>
        </div>

        {/* Separator */}
        <div className="h-[2px] bg-[rgba(255,255,255,0.15)]" />

        {/* Content */}
        <div className="p-[10px] flex items-center justify-between">
          <div>
            <h3 className="font-mono font-[600] text-[16px] leading-[24px] text-[#eeeee8] tracking-[-0.01em]">
              {project.title}
            </h3>
            <p className="font-mono text-[12px] text-[#88887e] mt-[4px]">
              {project.client} · {project.year}
            </p>
          </div>
          <ArrowUpRight
            size={20}
            weight="regular"
            className="text-[#55554e] group-hover:text-[#FF3B00] transition-colors duration-[40ms] flex-shrink-0"
          />
        </div>
      </article>
    </div>
  );
}

function CaseStudyModal({ project, onClose, onPrev, onNext, hasPrev, hasNext }: {
  project: Project;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev) onPrev();
      if (e.key === 'ArrowRight' && hasNext) onNext();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext, hasPrev, hasNext]);

  return (
    <div
      className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.6)] overflow-y-auto"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="dialog"
      aria-modal="true"
      aria-label={`Case study: ${project.title}`}
    >
      <div className="min-h-full flex items-start justify-center py-[20px] px-[15px]">
        <div
          className="
            w-full max-w-[960px] bg-[#111110]
            border-2 border-[rgba(255,255,255,0.3)]
            animate-[modalIn_100ms_cubic-bezier(0,.9,.1,1)_both]
          "
          style={{ animation: 'modalIn 100ms cubic-bezier(0,.9,.1,1) both' }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <div className="flex justify-between items-center p-[15px] border-b-2 border-[rgba(255,255,255,0.15)]">
            <p className="text-overline text-[#88887e]">Case Study</p>
            <button
              onClick={onClose}
              className="w-[44px] h-[44px] flex items-center justify-center text-[#bbbbb4] hover:text-[#eeeee8] hover:bg-[rgba(255,255,255,0.08)] transition-all duration-[40ms] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF3B00] focus-visible:outline-offset-2"
              aria-label="Close case study"
            >
              <X size={20} weight="bold" />
            </button>
          </div>

          {/* Hero image */}
          <div style={{ aspectRatio: '16/9' }} className="overflow-hidden">
            <img
              src={project.heroImage}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="p-[30px]">
            {/* Header */}
            <div className="flex flex-wrap gap-[15px] items-start justify-between mb-[30px]">
              <div>
                <CategoryBadge category={project.category} />
                <h2 className="text-title font-[700] text-[#eeeee8] mt-[12px] mb-[8px]">
                  {project.title}
                </h2>
                <p className="text-caption text-[#88887e]">
                  {project.client} · {project.year}
                </p>
              </div>
              <div className="flex flex-wrap gap-[8px]">
                {project.role.map((r) => (
                  <span key={r} className="px-[10px] py-[5px] border-2 border-[rgba(255,255,255,0.3)] font-mono text-[11px] text-[#bbbbb4] tracking-[0.05em] uppercase">
                    {r}
                  </span>
                ))}
              </div>
            </div>

            {/* Brief */}
            <div className="mb-[40px] pb-[40px] border-b-2 border-[rgba(255,255,255,0.15)]">
              <p className="text-overline text-[#FF3B00] mb-[12px]">Brief</p>
              <p className="text-body text-[#bbbbb4] leading-[28px]">{project.brief}</p>
            </div>

            {/* Process */}
            <div className="mb-[40px] pb-[40px] border-b-2 border-[rgba(255,255,255,0.15)]">
              <p className="text-overline text-[#FF3B00] mb-[20px]">Process</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-[10px]">
                {project.process.map((img, i) => (
                  <div key={i} className="overflow-hidden border-2 border-[rgba(255,255,255,0.15)]" style={{ aspectRatio: '4/3' }}>
                    <img
                      src={img}
                      alt={`Process step ${i + 1}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Metrics */}
            <div className="mb-[40px]">
              <p className="text-overline text-[#FF3B00] mb-[20px]">Results</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-[10px]">
                {project.metrics.map((m) => (
                  <MetricCard key={m.label} label={m.label} value={m.value} />
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex gap-[10px] pt-[20px] border-t-2 border-[rgba(255,255,255,0.15)]">
              <button
                onClick={onPrev}
                disabled={!hasPrev}
                className="flex items-center gap-[8px] h-[40px] px-[16px] border-2 border-[rgba(255,255,255,0.3)] font-mono text-[13px] text-[#bbbbb4] hover:border-[rgba(255,255,255,0.45)] hover:text-[#eeeee8] disabled:opacity-40 disabled:pointer-events-none transition-all duration-[40ms] [transition-timing-function:cubic-bezier(0,.9,.1,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF3B00] focus-visible:outline-offset-2"
                aria-label="Previous project"
              >
                <ArrowLeft size={16} weight="bold" />
                Prev
              </button>
              <button
                onClick={onNext}
                disabled={!hasNext}
                className="flex items-center gap-[8px] h-[40px] px-[16px] border-2 border-[rgba(255,255,255,0.3)] font-mono text-[13px] text-[#bbbbb4] hover:border-[rgba(255,255,255,0.45)] hover:text-[#eeeee8] disabled:opacity-40 disabled:pointer-events-none transition-all duration-[40ms] [transition-timing-function:cubic-bezier(0,.9,.1,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF3B00] focus-visible:outline-offset-2"
                aria-label="Next project"
              >
                Next
                <ArrowRight size={16} weight="bold" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openProject = (index: number) => setSelectedIndex(index);
  const closeProject = () => setSelectedIndex(null);
  const goPrev = () => setSelectedIndex((i) => (i !== null && i > 0 ? i - 1 : i));
  const goNext = () => setSelectedIndex((i) => (i !== null && i < projects.length - 1 ? i + 1 : i));

  return (
    <>
      <Section id="work" paddingY="lg" className="border-b-2 border-[rgba(255,255,255,0.15)]">
        <Container>
          <SectionHeader
            overline="Selected Work"
            title="Projects"
            description="A selection of client work and independent projects across branding, product design, motion, and editorial."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-[15px]">
            {projects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => openProject(i)}
                delay={i * 40}
              />
            ))}
          </div>
        </Container>
      </Section>

      {selectedIndex !== null && (
        <CaseStudyModal
          project={projects[selectedIndex]}
          onClose={closeProject}
          onPrev={goPrev}
          onNext={goNext}
          hasPrev={selectedIndex > 0}
          hasNext={selectedIndex < projects.length - 1}
        />
      )}
    </>
  );
}
