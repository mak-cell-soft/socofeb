import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';
import { Breadcrumb } from '@/components/shared/Breadcrumb';
import { StatsSection } from '@/components/sections/StatsSection';
import { DepotContactCards } from '@/components/ui/DepotContactCards';
import { COMPANY_INFO } from '@/lib/catalog';
import { constructMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import {
  TreePine,
  Award,
  Truck,
  Building,
  Layers,
  Ruler,
  Phone,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react';

export const metadata: Metadata = constructMetadata({
  title: 'À Propos de SOCOFEB — Distribution Bois & Aménagement Sur Mesure',
  description:
    "Découvrez SOCOFEB (Société Commerciale du Fer et du Bois) en Tunisie : distribution de bois massifs et panneaux décoratifs, et solutions d'aménagement intérieur sur mesure (cuisines, portes, dressings, placards et rangements).",
  path: '/a-propos',
});

export default function AProposPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Accueil', path: '/' },
    { name: 'À Propos', path: '/a-propos' },
  ]);

  return (
    <div className="bg-bg-light min-h-screen py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: 'À Propos' }]} />

        {/* Page Header */}
        <div className="my-8 sm:my-12 text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-accent bg-accent/15 px-3 py-1 rounded-full border border-accent/25">
            Historique &amp; Savoir-Faire
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold text-primary mt-3 mb-4">
            L&apos;Histoire &amp; les Activités de SOCOFEB
          </h1>
          <p className="text-charcoal-light text-sm sm:text-base leading-relaxed">
            La <strong>Société Commerciale du Fer et du Bois (SOCOFEB)</strong> allie distribution de matériaux bois et panneaux décoratifs à l&apos;accompagnement de projets d&apos;<strong>aménagement intérieur sur mesure</strong> dans le Grand Tunis et partout en Tunisie.
          </p>
        </div>

        {/* Two-column Story Block */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-wood-border shadow-card mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4 text-charcoal text-sm leading-relaxed">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-primary mb-4">
                Une Expertise Bâtie au Cœur des Métiers du Bois
              </h2>
              <p>
                Depuis plus de 25 ans, SOCOFEB accompagne les artisans menuisiers, ébénistes, décorateurs, cuisinistes, entreprises de construction et particuliers en mettant à leur disposition des matériaux rigoureusement sélectionnés.
              </p>
              <p>
                Avec pour responsable commercial <strong>{COMPANY_INFO.contactPerson}</strong>, l&apos;entreprise s&apos;appuie sur des partenariats avec des fabricants reconnus tels que <strong>STIBOIS</strong>, <strong>MPBS</strong>, <strong>PROPANN</strong>, <strong>STARWOOD</strong>, <strong>AGT</strong>, <strong>PANELIA</strong> et <strong>VENNI</strong>.
              </p>
              <p>
                Grâce à nos deux dépôts situés à l&apos;Ariana (Route de Raoued Km 3 à Jâafer et Route de Gammarth Km 9 à Sidi Amor), nous assurons à la fois la disponibilité permanente des matériaux et l&apos;accompagnement personnalisé de vos projets d&apos;aménagement intérieur sur mesure.
              </p>
            </div>

            <div className="lg:col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden bg-wood-dark border border-wood-border shadow-md">
              <Image
                src="/images/hero/hero-warehouse.webp"
                alt="Dépôt SOCOFEB Ariana — distribution de bois massifs et panneaux décoratifs"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-wood-dark/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-xs font-bold text-accent uppercase tracking-wider block">
                  Dépôts Jâafer &amp; Sidi Amor — Ariana
                </span>
                <p className="text-sm font-semibold">
                  Plus de 180 références de panneaux décoratifs et bois massifs en stock permanent
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Dual Complementary Activities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <section className="bg-white rounded-3xl p-8 border border-wood-border shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-accent/20 flex items-center justify-center text-accent-dark">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                  Activité A
                </span>
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-primary">
                  Distribution de Bois &amp; Panneaux
                </h2>
              </div>
            </div>
            <p className="text-sm text-charcoal-light leading-relaxed mb-4">
              Approvisionnement et stock permanent en bois massifs (Chêne, Hêtre, Bois Rouge, Bois Blanc, Acajou) et panneaux dérivés (MDF brut, mélaminé, stratifié, high gloss, contreplaqué et OSB) pour professionnels et particuliers.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-charcoal mb-6">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                <span>Nuanciers officiels de 7 fabricants partenaires</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                <span>Retrait direct aux dépôts de Jâafer et Sidi Amor (Ariana)</span>
              </li>
            </ul>
            <Link
              href="/produits"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary hover:text-accent transition-colors"
            >
              Découvrir le catalogue produits &rarr;
            </Link>
          </section>

          <section className="bg-white rounded-3xl p-8 border border-wood-border shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-primary text-accent flex items-center justify-center">
                <Ruler className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                  Activité B
                </span>
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-primary">
                  Solutions d&apos;Aménagement Sur Mesure
                </h2>
              </div>
            </div>
            <p className="text-sm text-charcoal-light leading-relaxed mb-4">
              SOCOFEB vous accompagne dans vos projets d&apos;aménagement intérieur en proposant des solutions personnalisées adaptées à vos besoins et à votre espace : cuisines sur mesure, portes intérieures, dressings, placards, meubles personnalisés et solutions de rangement.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-charcoal mb-6">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                <span>De la sélection des matériaux à la réalisation de vos projets</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                <span>Espaces fonctionnels, esthétiques et adaptés à vos dimensions</span>
              </li>
            </ul>
            <Link
              href="/sur-mesure"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary hover:text-accent transition-colors"
            >
              Explorer nos solutions sur mesure &rarr;
            </Link>
          </section>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-2xl border border-wood-border shadow-card text-center">
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mx-auto mb-4 text-primary">
              <Award className="w-6 h-6 text-accent-dark" />
            </div>
            <h3 className="font-heading text-lg font-bold text-primary mb-2">
              Qualité Reconnue
            </h3>
            <p className="text-xs text-charcoal-light leading-relaxed">
              Panneaux conformes aux normes européennes EN 622-5 (MDF) et EN 300 (OSB) issus de fabricants partenaires établis.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-wood-border shadow-card text-center">
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mx-auto mb-4 text-primary">
              <Truck className="w-6 h-6 text-accent-dark" />
            </div>
            <h3 className="font-heading text-lg font-bold text-primary mb-2">
              Stock Permanent
            </h3>
            <p className="text-xs text-charcoal-light leading-relaxed">
              Approvisionnements continus assurant une disponibilité rapide sur les références courantes en bois et panneaux.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-wood-border shadow-card text-center">
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mx-auto mb-4 text-primary">
              <Building className="w-6 h-6 text-accent-dark" />
            </div>
            <h3 className="font-heading text-lg font-bold text-primary mb-2">
              2 Dépôts Ariana
            </h3>
            <p className="text-xs text-charcoal-light leading-relaxed">
              Dépôts faciles d&apos;accès à la Route de Raoued Km 3 (Jâafer) et à la Route de Gammarth Km 9 (Sidi Amor).
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-wood-border shadow-card text-center">
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mx-auto mb-4 text-primary">
              <TreePine className="w-6 h-6 text-accent-dark" />
            </div>
            <h3 className="font-heading text-lg font-bold text-primary mb-2">
              Conseil Personnalisé
            </h3>
            <p className="text-xs text-charcoal-light leading-relaxed">
              Accompagnement dans le choix des essences, décors et finitions pour vos achats de matériaux ou projets sur mesure.
            </p>
          </div>
        </div>

        {/* Depot Teams & Direct Contacts */}
        <DepotContactCards />

        {/* Direct Contact Strip */}
        <div className="bg-wood-dark text-white rounded-3xl p-6 sm:p-8 border border-accent/30 mb-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-accent block mb-1">
              Contact Commercial Direct
            </span>
            <p className="font-heading text-xl sm:text-2xl font-bold text-white">
              {COMPANY_INFO.contactPerson}
            </p>
            <p className="text-xs sm:text-sm text-gray-300 mt-1">
              Pour toute demande de devis matériaux ou projet d&apos;aménagement intérieur sur mesure.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={COMPANY_INFO.phoneUrl}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-accent hover:bg-accent-hover text-wood-dark font-bold text-xs uppercase tracking-wider transition-all"
            >
              <Phone className="w-4 h-4" />
              Tél : {COMPANY_INFO.phoneDisplay}
            </a>
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs uppercase tracking-wider transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              WhatsApp : {COMPANY_INFO.whatsappDisplay}
            </a>
          </div>
        </div>
      </div>

      <StatsSection />
    </div>
  );
}
