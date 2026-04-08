import React, { useState, useEffect } from 'react';
import { List, X } from '@phosphor-icons/react';
import { useActiveSection } from '../../hooks/useActiveSection';
import { personal } from '../../data/personal';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const SECTION_IDS = ['hero', 'work', 'about', 'contact'];

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`
          fixed top-0 left-0 right-0 z-50
          transition-all duration-[60ms] [transition-timing-function:cubic-bezier(0,.9,.1,1)]
          ${scrolled
            ? 'bg-[#111110] border-b-2 border-[rgba(255,255,255,0.15)]'
            : 'bg-transparent border-b-2 border-transparent'
          }
        `}
        role="banner"
      >
        <div className="max-w-[1200px] mx-auto px-[15px]">
          <div className="flex items-center justify-between h-[60px]">
            {/* Logo / Name */}
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero')}
              className="font-mono font-[700] text-[16px] tracking-[-0.01em] text-[#eeeee8] hover:text-[#FF3B00] transition-colors duration-[40ms] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF3B00] focus-visible:outline-offset-2"
              aria-label="Alex Mercer — back to top"
            >
              {personal.name.split(' ')[0]}<span className="text-[#FF3B00]">.</span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-[30px]" aria-label="Main navigation">
              {NAV_LINKS.map(({ label, href }) => {
                const sectionId = href.replace('#', '');
                const isActive = activeSection === sectionId;
                return (
                  <a
                    key={href}
                    href={href}
                    onClick={(e) => handleNavClick(e, href)}
                    className={`
                      relative font-mono text-[13px] font-[500] tracking-[0.05em] uppercase
                      transition-colors duration-[40ms] [transition-timing-function:cubic-bezier(0,.9,.1,1)]
                      focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF3B00] focus-visible:outline-offset-2
                      ${isActive ? 'text-[#FF3B00]' : 'text-[#bbbbb4] hover:text-[#eeeee8]'}
                    `}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    {label}
                    {isActive && (
                      <span className="absolute -bottom-[4px] left-0 right-0 h-[2px] bg-[#FF3B00]" />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Mobile hamburger */}
            <button
              className="md:hidden flex items-center justify-center w-[44px] h-[44px] text-[#eeeee8] hover:text-[#FF3B00] transition-colors duration-[40ms] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF3B00] focus-visible:outline-offset-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen
                ? <X size={24} weight="bold" />
                : <List size={24} weight="bold" />
              }
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-40 bg-[#111110] flex flex-col pt-[60px]"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <nav className="flex flex-col px-[15px] pt-[40px] gap-[0px]">
            {NAV_LINKS.map(({ label, href }, i) => {
              const sectionId = href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={href}
                  href={href}
                  onClick={(e) => handleNavClick(e, href)}
                  className={`
                    py-[20px] border-b-2 border-[rgba(255,255,255,0.15)]
                    font-mono text-[28px] font-[700] tracking-[-0.01em]
                    transition-colors duration-[40ms]
                    focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF3B00] focus-visible:outline-offset-2
                    ${isActive ? 'text-[#FF3B00]' : 'text-[#eeeee8] hover:text-[#FF3B00]'}
                  `}
                  style={{ animationDelay: `${i * 40}ms` }}
                >
                  <span className="text-[#55554e] text-[14px] mr-[12px]">0{i + 1}</span>
                  {label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
