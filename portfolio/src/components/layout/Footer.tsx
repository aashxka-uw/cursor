import React from 'react';
import { ArrowUp, TwitterLogo, LinkedinLogo, GithubLogo, DribbbleLogo } from '@phosphor-icons/react';
import { Container } from './Container';
import { personal, socialLinks } from '../../data/personal';

const socialIcons: Record<string, React.ElementType> = {
  Twitter: TwitterLogo,
  LinkedIn: LinkedinLogo,
  GitHub: GithubLogo,
  Dribbble: DribbbleLogo,
};

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0d0d0c] border-t-2 border-[rgba(255,255,255,0.15)]" role="contentinfo">
      <Container>
        <div className="py-[40px]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-[20px]">

            {/* Left: Name + copyright */}
            <div>
              <p className="font-mono font-[700] text-[16px] text-[#eeeee8] mb-[4px]">
                {personal.name.split(' ')[0]}<span className="text-[#FF3B00]">.</span>
              </p>
              <p className="font-mono text-[12px] text-[#55554e]">
                © {new Date().getFullYear()} {personal.name}. All rights reserved.
              </p>
            </div>

            {/* Center: social icons */}
            <div className="flex items-center gap-[8px]">
              {socialLinks.filter(s => socialIcons[s.platform]).map(({ platform, url, label }) => {
                const Icon = socialIcons[platform];
                return (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="
                      w-[40px] h-[40px] flex items-center justify-center
                      border-2 border-[rgba(255,255,255,0.15)]
                      text-[#55554e]
                      hover:border-[rgba(255,255,255,0.3)] hover:text-[#eeeee8]
                      transition-all duration-[40ms] [transition-timing-function:cubic-bezier(0,.9,.1,1)]
                      focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF3B00] focus-visible:outline-offset-2
                    "
                  >
                    <Icon size={16} weight="fill" />
                  </a>
                );
              })}
            </div>

            {/* Right: back to top */}
            <button
              onClick={scrollToTop}
              className="
                flex items-center gap-[8px]
                h-[40px] px-[16px]
                border-2 border-[rgba(255,255,255,0.3)]
                font-mono text-[12px] text-[#bbbbb4] tracking-[0.05em] uppercase
                hover:border-[rgba(255,255,255,0.45)] hover:text-[#eeeee8]
                transition-all duration-[40ms] [transition-timing-function:cubic-bezier(0,.9,.1,1)]
                focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF3B00] focus-visible:outline-offset-2
              "
              aria-label="Back to top"
            >
              <ArrowUp size={14} weight="bold" />
              Top
            </button>

          </div>
        </div>
      </Container>
    </footer>
  );
}
