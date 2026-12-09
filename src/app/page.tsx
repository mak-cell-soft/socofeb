import React from 'react';
import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { StatsSection } from '@/components/sections/StatsSection';
import { CustomSolutionsSection } from '@/components/sections/CustomSolutionsSection';
import { DecorGrid } from '@/components/ui/DecorGrid';
import { ProductsSection } from '@/components/sections/ProductsSection';
import { PartnersSection } from '@/components/sections/PartnersSection';
import { PromoSection } from '@/components/sections/PromoSection';
import { GallerySection } from '@/components/sections/GallerySection';
import { ContactSection } from '@/components/sections/ContactSection';
import { constructMetadata, getCustomServicesJsonLd } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: 'SOCOFEB | Bois, Panneaux Décoratifs & Aménagement Intérieur Sur Mesure',
  description:
    "SOCOFEB en Tunisie : distribution de bois massifs et panneaux décoratifs (Starwood, Panelia, AGT, Stibois, MPBS, Propann, Venni) et solutions d'aménagement intérieur sur mesure — cuisines sur mesure, portes, dressings, placards et rangements. Dépôts à Jâafer & Sidi Amor – Ariana.",
  path: '/',
});

export default function HomePage() {
  const customServicesJsonLd = getCustomServicesJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(customServicesJsonLd) }}
      />
      <HeroSection />
      <StatsSection />
      <CustomSolutionsSection />
      <DecorGrid
        title="Nuancier &amp; Galerie des Décors"
        subtitle="Sélectionnez une marque pour explorer nos teintes bois, textures minérales et finitions contemporaines en stock permanent"
      />
      <ProductsSection />
      <PartnersSection />
      <PromoSection />
      <GallerySection />
      <ContactSection />
    </>
  );
}
