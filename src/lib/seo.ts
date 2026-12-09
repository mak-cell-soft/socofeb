// src/lib/seo.ts
// Production SEO Architecture & Metadata Source of Truth for SOCOFEB

import type { Metadata } from 'next';
import { COMPANY_INFO } from './catalog';

/**
 * Confirmed Canonical Production Domain
 * Defaults to the verified existing codebase origin (https://www.socofeb-decor.com).
 * Can be explicitly overridden via NEXT_PUBLIC_SITE_URL once DNS/Search Console
 * domain configuration is confirmed.
 */
export const SITE_ORIGIN = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.socofeb-decor.com'
).replace(/\/$/, '');

export const SEO_DEFAULTS = {
  siteName: 'SOCOFEB Tunisie',
  defaultTitle:
    'SOCOFEB | Bois, Panneaux Décoratifs & Aménagement Intérieur Sur Mesure',
  titleTemplate: '%s | SOCOFEB Tunisie',
  defaultDescription:
    "SOCOFEB (Société Commerciale du Fer et du Bois) en Tunisie : distribution de bois massifs et panneaux décoratifs (MDF, contreplaqué, OSB) et solutions d'aménagement intérieur sur mesure — cuisines sur mesure, portes, dressings, placards et rangements. Dépôts à Jâafer & Sidi Amor – Ariana.",
  locale: 'fr_TN',
  defaultOgImage: '/images/hero/hero-wood-workshop.webp',
  keywords: [
    'SOCOFEB',
    'panneaux décoratifs',
    'panneaux décoratifs Tunisie',
    "bois et matériaux d'aménagement",
    'aménagement intérieur',
    'cuisines sur mesure',
    'portes sur mesure',
    'dressing personnalisé',
    'placards sur mesure',
    'solutions de rangement',
    'MDF stratifié',
    'MDF high gloss',
    'bois massifs Tunisie',
    'Starwood Tunisie',
    'Panelia Tunisie',
    'AGT Tunisie',
    'Stibois',
    'MPBS',
    'Propann',
    'Venni',
    'Ariana bois',
  ],
};

/**
 * Resolves a full canonical production URL
 */
export function getCanonicalUrl(path: string = ''): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_ORIGIN}${cleanPath === '/' ? '' : cleanPath}`;
}

/**
 * Builds standard Open Graph, Twitter, and Alternate Canonical metadata
 */
export function constructMetadata({
  title,
  description,
  path = '',
  image,
  noIndex = false,
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
} = {}): Metadata {
  const canonical = getCanonicalUrl(path);
  const metaTitle = title || SEO_DEFAULTS.defaultTitle;
  const metaDesc = description || SEO_DEFAULTS.defaultDescription;
  const ogImgUrl = image
    ? (image.startsWith('http') ? image : `${SITE_ORIGIN}${image.startsWith('/') ? image : `/${image}`}`)
    : `${SITE_ORIGIN}${SEO_DEFAULTS.defaultOgImage}`;

  return {
    title: metaTitle,
    description: metaDesc,
    metadataBase: new URL(SITE_ORIGIN),
    alternates: {
      canonical: canonical,
    },
    openGraph: {
      title: metaTitle,
      description: metaDesc,
      url: canonical,
      siteName: SEO_DEFAULTS.siteName,
      locale: SEO_DEFAULTS.locale,
      type: 'website',
      images: [
        {
          url: ogImgUrl,
          width: 1200,
          height: 630,
          alt: metaTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDesc,
      images: [ogImgUrl],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
  };
}

/**
 * Organization Schema.org Structured Data
 */
export function getOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_ORIGIN}/#organization`,
    name: 'SOCOFEB (Société Commerciale du Fer et du Bois)',
    alternateName: 'SOCOFEB',
    url: SITE_ORIGIN,
    logo: `${SITE_ORIGIN}/images/ui/logo-socofeb.png`,
    description:
      "SOCOFEB (Société Commerciale du Fer et du Bois) distribue des bois massifs et panneaux décoratifs (MDF, contreplaqué, OSB) en Tunisie et accompagne les projets d'aménagement intérieur sur mesure : cuisines sur mesure, portes intérieures, dressings, placards et solutions de rangement.",
    telephone: COMPANY_INFO.phone,
    email: COMPANY_INFO.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Route de Raoued Km 3, Jâafer',
      addressLocality: 'Ariana',
      addressCountry: 'TN',
    },
    knowsAbout: [
      'Distribution de bois massifs',
      'Panneaux décoratifs MDF, Contreplaqué et OSB',
      'Cuisines sur mesure',
      'Portes intérieures sur mesure',
      'Dressings et penderies sur mesure',
      'Placards et meubles personnalisés',
      'Solutions de rangement sur mesure',
      "Aménagement intérieur et optimisation d'espace",
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        name: `${COMPANY_INFO.contactPerson} — Téléphone`,
        telephone: COMPANY_INFO.phone,
        contactType: 'sales',
        areaServed: 'TN',
        availableLanguage: ['French', 'Arabic'],
      },
      {
        '@type': 'ContactPoint',
        name: `${COMPANY_INFO.contactPerson} — WhatsApp`,
        telephone: COMPANY_INFO.whatsappDisplay,
        url: COMPANY_INFO.whatsappUrl,
        contactType: 'customer service',
        areaServed: 'TN',
        availableLanguage: ['French', 'Arabic'],
      },
    ],
  };
}

/**
 * WebSite Schema.org Structured Data with Site Search potential
 */
export function getWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_ORIGIN}/#website`,
    url: SITE_ORIGIN,
    name: 'SOCOFEB',
    description: SEO_DEFAULTS.defaultDescription,
    publisher: {
      '@id': `${SITE_ORIGIN}/#organization`,
    },
    inLanguage: 'fr-TN',
  };
}

/**
 * LocalBusiness Schema.org Structured Data with both Ariana locations
 */
export function getLocalBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeGoodsStore',
    '@id': `${SITE_ORIGIN}/#localbusiness`,
    name: 'SOCOFEB — Bois, Panneaux Décoratifs & Aménagement Sur Mesure',
    description:
      "Distribution de bois massifs et panneaux décoratifs (MDF, contreplaqué, OSB) et solutions d'aménagement intérieur sur mesure (cuisines, portes, dressings, placards et rangements) à l'Ariana, Tunisie.",
    image: `${SITE_ORIGIN}/images/hero/hero-wood-workshop.webp`,
    telephone: COMPANY_INFO.phone,
    email: COMPANY_INFO.email,
    url: SITE_ORIGIN,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Route de Raoued Km 3, Jâafer',
      addressLocality: 'Ariana',
      addressCountry: 'TN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 36.8833,
      longitude: 10.165,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '07:30',
        closes: '17:30',
      },
    ],
    department: [
      {
        '@type': 'LocalBusiness',
        name: 'SOCOFEB Siège & Dépôt Principal Jâafer',
        telephone: COMPANY_INFO.phone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Route de Raoued Km 3, Jâafer',
          addressLocality: 'Ariana',
          addressCountry: 'TN',
        },
      },
      {
        '@type': 'LocalBusiness',
        name: 'SOCOFEB Point de Vente 2 Sidi Amor',
        telephone: COMPANY_INFO.phone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Route de Gammarth Km 9, Sidi Amor',
          addressLocality: 'Ariana',
          addressCountry: 'TN',
        },
      },
    ],
  };
}

/**
 * Service & OfferCatalog Schema.org Structured Data for Custom-Made Interior Solutions
 * Reflects only services genuinely visible on the website.
 */
export function getCustomServicesJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_ORIGIN}/#solutions-sur-mesure`,
    name: "Solutions d'aménagement intérieur sur mesure — SOCOFEB",
    serviceType: 'Aménagement intérieur sur mesure',
    description:
      "SOCOFEB vous accompagne dans vos projets d'aménagement intérieur en proposant des solutions personnalisées adaptées à vos besoins et à votre espace : cuisines sur mesure, portes, dressings, placards et solutions de rangement.",
    provider: {
      '@id': `${SITE_ORIGIN}/#organization`,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Tunisie',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Nos solutions sur mesure',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Cuisines sur mesure',
            description:
              "Conception et aménagement de cuisines sur mesure adaptées à vos dimensions et à votre espace.",
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Portes intérieures sur mesure',
            description:
              "Portes intérieures personnalisées aux dimensions de vos ouvertures avec finitions bois et panneaux décoratifs.",
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Dressings et penderies sur mesure',
            description:
              "Dressings personnalisés et penderies fonctionnelles adaptés à vos dimensions.",
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Placards et meubles personnalisés',
            description:
              "Placards sur mesure, meubles personnalisés et rangements intégrés.",
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Solutions de rangement sur mesure',
            description:
              "Aménagements et solutions de rangement personnalisées pour optimiser vos espaces.",
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: "Aménagement intérieur et optimisation d'espace",
            description:
              "Accompagnement de la sélection des matériaux à la réalisation de vos projets d'aménagement intérieur.",
          },
        },
      ],
    },
  };
}

/**
 * BreadcrumbList Schema.org Structured Data
 */
export function getBreadcrumbJsonLd(
  items: { name: string; path?: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      ...(item.path ? { item: getCanonicalUrl(item.path) } : {}),
    })),
  };
}

/**
 * Product Schema.org Structured Data for individual decors (only real data)
 */
export function getDecorProductJsonLd({
  name,
  description,
  image,
  brand,
  ref,
  path,
}: {
  name: string;
  description: string;
  image: string;
  brand: string;
  ref?: string | null;
  path: string;
}) {
  const fullImageUrl = image.startsWith('http')
    ? image
    : `${SITE_ORIGIN}${image.startsWith('/') ? image : `/${image}`}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: name,
    description: description,
    image: [fullImageUrl],
    url: getCanonicalUrl(path),
    brand: {
      '@type': 'Brand',
      name: brand,
    },
    category: 'Panneaux décoratifs & matériaux de décoration',
    ...(ref ? { mpn: ref } : {}),
    offers: {
      '@type': 'Offer',
      url: getCanonicalUrl(path),
      priceCurrency: 'TND',
      price: '0.00',
      priceSpecification: {
        '@type': 'PriceSpecification',
        priceCurrency: 'TND',
        valueAddedTaxIncluded: true,
      },
      availability: 'https://schema.org/InStock',
      seller: {
        '@id': `${SITE_ORIGIN}/#organization`,
      },
    },
  };
}
