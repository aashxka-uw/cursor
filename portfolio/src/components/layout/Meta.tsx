import React from 'react';
import { Helmet } from 'react-helmet-async';

interface MetaProps {
  title?: string;
  description?: string;
  ogImage?: string;
  canonical?: string;
}

const SITE_NAME = 'Alex Mercer — Creative Director & Designer';
const BASE_URL = 'https://alexmercer.design';

export function Meta({
  title = SITE_NAME,
  description = 'Berlin-based creative director and product designer. 10 years of brand identity, product design, and motion work for startups and established companies.',
  ogImage = `${BASE_URL}/og-image.jpg`,
  canonical = BASE_URL,
}: MetaProps) {
  const fullTitle = title === SITE_NAME ? title : `${title} — Alex Mercer`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="Alex Mercer" />
      <meta property="og:locale" content="en_US" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:creator" content="@alexmercer" />

      {/* Other SEO */}
      <meta name="robots" content="index, follow" />
      <meta name="author" content="Alex Mercer" />
      <meta name="theme-color" content="#111110" />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "name": "Alex Mercer",
          "url": BASE_URL,
          "jobTitle": "Creative Director & Product Designer",
          "description": description,
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Berlin",
            "addressCountry": "DE"
          },
          "sameAs": [
            "https://twitter.com/alexmercer",
            "https://linkedin.com/in/alexmercer",
            "https://dribbble.com/alexmercer",
          ]
        })}
      </script>
    </Helmet>
  );
}
