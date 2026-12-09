import React from 'react';
import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/shared/Breadcrumb';
import { CustomSolutionsSection } from '@/components/sections/CustomSolutionsSection';
import {
  constructMetadata,
  getBreadcrumbJsonLd,
  getCustomServicesJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: 'Solutions Sur Mesure — Cuisines, Portes, Dressings & Placards',
  description:
    "SOCOFEB vous accompagne dans vos projets d'aménagement intérieur sur mesure en Tunisie : cuisines sur mesure, portes intérieures, dressings, placards, meubles personnalisés et solutions de rangement. Contact : Mohamed Amine KLABI — Tél +216 51 625 352 | WhatsApp +216 99 218 866.",
  path: '/sur-mesure',
  image: '/images/realisations/images/2/cuisines/cuis5.jpeg',
});

export default function SurMesurePage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Accueil', path: '/' },
    { name: 'Solutions Sur Mesure', path: '/sur-mesure' },
  ]);
  const customServicesJsonLd = getCustomServicesJsonLd();

  return (
    <div className="bg-[#FAF6EE] min-h-screen py-8 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(customServicesJsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: 'Solutions Sur Mesure' }]} />
      </div>

      <CustomSolutionsSection asPage />
    </div>
  );
}
