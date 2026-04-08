import { useEffect, useRef } from 'react';

export function useScrollReveal(threshold = 0.1) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    const children = el.querySelectorAll('.reveal');
    if (children.length > 0) {
      children.forEach((child, i) => {
        (child as HTMLElement).style.transitionDelay = `${i * 20}ms`;
        observer.observe(child);
      });
    } else {
      el.classList.add('reveal');
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}

export function useActiveSection() {
  const sectionsRef = useRef<Map<string, IntersectionObserverEntry>>(new Map());

  return sectionsRef;
}
