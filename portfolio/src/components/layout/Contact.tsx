import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpRight, TwitterLogo, LinkedinLogo, GithubLogo, DribbbleLogo, PaperPlane } from '@phosphor-icons/react';
import { Container } from './Container';
import { Section, SectionHeader } from './Section';
import { Input, Textarea } from '../ui/Input';
import { Button } from '../ui/Button';
import { personal, socialLinks } from '../../data/personal';

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const socialIcons: Record<string, React.ElementType> = {
  Twitter: TwitterLogo,
  LinkedIn: LinkedinLogo,
  GitHub: GithubLogo,
  Dribbble: DribbbleLogo,
};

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

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = 'Name is required.';
  if (!form.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!form.message.trim()) {
    errors.message = 'Message is required.';
  } else if (form.message.trim().length < 20) {
    errors.message = 'Message must be at least 20 characters.';
  }
  return errors;
}

export function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate(form);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <Section id="contact" paddingY="lg" className="border-b-2 border-[rgba(255,255,255,0.15)]">
      <Container>
        <SectionHeader
          overline="Get In Touch"
          title="Contact"
          description="Have a project in mind? I'd love to hear about it."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[40px] lg:gap-[60px]">

          {/* Left: Form */}
          <RevealItem delay={0} className="lg:col-span-7">
            {submitted ? (
              <div className="p-[30px] border-2 border-[#22C55E] bg-[#1a1a19]">
                <p className="text-overline text-[#22C55E] mb-[12px]">Message Sent</p>
                <h3 className="text-title font-[600] text-[#eeeee8] mb-[12px]">Got it. I'll be in touch.</h3>
                <p className="text-body text-[#bbbbb4]">
                  Thanks for reaching out, {form.name.split(' ')[0]}. I typically respond within 24–48 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
                <div className="flex flex-col gap-[20px]">
                  <Input
                    label="Name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    error={errors.name}
                    placeholder="Your full name"
                    autoComplete="name"
                    required
                    aria-required="true"
                  />
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    error={errors.email}
                    placeholder="your@email.com"
                    autoComplete="email"
                    required
                    aria-required="true"
                  />
                  <Textarea
                    label="Message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    error={errors.message}
                    placeholder="Tell me about your project..."
                    rows={6}
                    required
                    aria-required="true"
                  />
                  <div>
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={submitting}
                      className="gap-[8px]"
                    >
                      {submitting ? 'Sending...' : 'Send Message'}
                      {!submitting && <PaperPlane size={18} weight="fill" />}
                    </Button>
                  </div>
                </div>
              </form>
            )}
          </RevealItem>

          {/* Right: Info */}
          <RevealItem delay={60} className="lg:col-span-5 flex flex-col gap-[30px]">

            {/* Direct email */}
            <div>
              <p className="text-overline text-[#FF3B00] mb-[12px]">Email</p>
              <a
                href={`mailto:${personal.email}`}
                className="flex items-center gap-[8px] font-mono font-[600] text-[16px] text-[#eeeee8] hover:text-[#FF3B00] transition-colors duration-[40ms] group"
              >
                {personal.email}
                <ArrowUpRight size={16} weight="bold" className="opacity-50 group-hover:opacity-100 transition-opacity duration-[40ms]" />
              </a>
            </div>

            {/* Availability */}
            <div className="p-[15px] border-2 border-[rgba(255,255,255,0.3)] bg-[#1a1a19]">
              <div className="flex items-center gap-[10px] mb-[8px]">
                <span className="w-[8px] h-[8px] bg-[#22C55E]" aria-hidden="true" />
                <p className="text-overline text-[#22C55E]">Available</p>
              </div>
              <p className="text-caption text-[#bbbbb4]">{personal.availability}</p>
            </div>

            {/* Social links */}
            <div>
              <p className="text-overline text-[#88887e] mb-[16px]">Social</p>
              <div className="flex flex-wrap gap-[10px]">
                {socialLinks.map(({ platform, url, label }) => {
                  const Icon = socialIcons[platform];
                  return (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="
                        flex items-center gap-[8px]
                        px-[12px] h-[40px]
                        border-2 border-[rgba(255,255,255,0.3)]
                        font-mono text-[12px] text-[#bbbbb4]
                        hover:border-[rgba(255,255,255,0.45)] hover:text-[#eeeee8]
                        transition-all duration-[40ms] [transition-timing-function:cubic-bezier(0,.9,.1,1)]
                        focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF3B00] focus-visible:outline-offset-2
                      "
                    >
                      {Icon && <Icon size={16} weight="fill" />}
                      {platform}
                    </a>
                  );
                })}
              </div>
            </div>

          </RevealItem>
        </div>
      </Container>
    </Section>
  );
}
