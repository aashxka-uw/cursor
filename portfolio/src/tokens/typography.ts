export const typography = {
  fontFamily: {
    heading: "'JetBrains Mono', 'SF Mono', 'Fira Code', monospace",
    body: "'JetBrains Mono', 'SF Mono', 'Fira Code', monospace",
  },
  scale: {
    overline: { fontSize: '10px', fontWeight: 500, lineHeight: '12px', letterSpacing: '0.1em', textTransform: 'uppercase' as const },
    caption: { fontSize: '12px', fontWeight: 400, lineHeight: '20px', letterSpacing: '0.01em' },
    body: { fontSize: '16px', fontWeight: 400, lineHeight: '28px', letterSpacing: '0em' },
    subhead: { fontSize: '22px', fontWeight: 500, lineHeight: '32px', letterSpacing: '0em' },
    title: { fontSize: '28px', fontWeight: 600, lineHeight: '36px', letterSpacing: '-0.01em' },
    headline: { fontSize: '38px', fontWeight: 700, lineHeight: '48px', letterSpacing: '-0.015em' },
    display: { fontSize: '50px', fontWeight: 700, lineHeight: '60px', letterSpacing: '-0.02em' },
  },
} as const;
