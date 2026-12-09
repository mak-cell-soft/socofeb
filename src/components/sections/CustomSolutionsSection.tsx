'use client';

/**
 * @file CustomSolutionsSection.tsx
 * @description Dedicated homepage section ("Nos solutions sur mesure") presenting
 * SOCOFEB's Activity B — customized interior fitting & bespoke wood/panel solutions
 * alongside its Activity A material distribution.
 *
 * Design Direction:
 * Strictly adheres to SOCOFEB's warm editorial wood aesthetic:
 * - Primary: #4A2C0A | Secondary: #7B4F1E | Accent: #C8922A | BgLight: #F5ECD7
 * - Typography: Playfair Display (headings) & Inter (body)
 * - Uses verified local project photography from public/images/
 * - Semantic, crawlable HTML for traditional SEO & AI search agents
 */

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Ruler,
  Phone,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { COMPANY_INFO } from '@/lib/catalog';

interface CustomServiceItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  whatsappTopic: string;
}

const CUSTOM_SERVICES: CustomServiceItem[] = [
  {
    id: 'cuisines-sur-mesure',
    title: 'Cuisines sur mesure',
    tag: 'Conception & Finitions',
    description:
      "Conception et aménagement de cuisines sur mesure adaptées à vos dimensions, à l'ergonomie de votre espace et au choix de vos façades (MDF high gloss, mat, acrylique ou décors bois).",
    highlights: ['Agencement adapté à vos dimensions', 'Large choix de panneaux décoratifs'],
    image: '/images/realisations/images/2/cuisines/cuis5.jpeg',
    imageAlt: 'Cuisine sur mesure moderne avec façades en panneaux décoratifs SOCOFEB',
    whatsappTopic: 'une cuisine sur mesure',
  },
  {
    id: 'portes-sur-mesure',
    title: 'Portes intérieures sur mesure',
    tag: 'Bois & Finitions',
    description:
      "Portes intérieures personnalisées aux dimensions de vos ouvertures, avec finitions bois massif, plaqué ou panneaux décoratifs en harmonie avec votre intérieur.",
    highlights: ['Dimensions personnalisées', 'Finitions bois et panneaux coordonnés'],
    image: '/images/realisations/images/1/portes/p1.jpeg',
    imageAlt: 'Porte intérieure sur mesure en bois et panneaux décoratifs SOCOFEB',
    whatsappTopic: 'des portes intérieures sur mesure',
  },
  {
    id: 'dressings-penderies',
    title: 'Dressings & penderies sur mesure',
    tag: 'Optimisation d’Espace',
    description:
      "Création de dressings personnalisés et penderies fonctionnelles pensées pour exploiter chaque centimètre de votre chambre ou suite, avec compartiments sur mesure.",
    highlights: ['Configuration intérieure modulable', 'Teintes bois, unies ou minérales'],
    image: '/images/realisations/images/1/dressing/dress1.jpeg',
    imageAlt: 'Dressing personnalisé et penderie sur mesure réalisés avec les matériaux SOCOFEB',
    whatsappTopic: 'un dressing sur mesure',
  },
  {
    id: 'placards-meubles',
    title: 'Placards & meubles personnalisés',
    tag: 'Mobilier Intérieur',
    description:
      "Placards sur mesure, meubles TV, bibliothèques et rangements muraux conçus selon vos besoins quotidiens et l'esthétique de vos pièces de vie.",
    highlights: ['Intégration murale soignée', 'Style contemporain ou classique'],
    image: '/images/realisations/images/1/meubles/meub1.jpeg',
    imageAlt: 'Placard et meuble personnalisé sur mesure — aménagement intérieur SOCOFEB',
    whatsappTopic: 'des placards ou meubles personnalisés',
  },
  {
    id: 'solutions-rangement',
    title: 'Solutions de rangement sur mesure',
    tag: 'Organisation & Praticité',
    description:
      "Aménagements malins pour entrées, couloirs, sous-escaliers, bureaux et espaces professionnels afin de gagner en capacité de rangement sans encombrer vos volumes.",
    highlights: ['Optimisation des niches et angles', 'Rangements durables au quotidien'],
    image: '/images/realisations/images/1/meubles/meub5.jpeg',
    imageAlt: 'Solution de rangement sur mesure et agencement personnalisé SOCOFEB',
    whatsappTopic: 'une solution de rangement sur mesure',
  },
  {
    id: 'amenagement-interieur',
    title: "Aménagement intérieur & optimisation d'espace",
    tag: 'Accompagnement Global',
    description:
      "De la sélection des bois et panneaux décoratifs à la réalisation de votre projet d'aménagement intérieur, nous vous accompagnons pour créer des espaces harmonieux et adaptés à votre quotidien.",
    highlights: ['Conseil sur les matériaux et décors', 'Solutions sur mesure selon vos plans'],
    image: '/images/ui/hero-1.jpg',
    imageAlt: "Aménagement intérieur sur mesure et habillage mural en panneaux décoratifs SOCOFEB",
    whatsappTopic: "un projet d'aménagement intérieur sur mesure",
  },
];

export function CustomSolutionsSection({
  asPage = false,
}: {
  asPage?: boolean;
} = {}) {
  const HeadingTag = asPage ? 'h1' : 'h2';
  const generalWhatsappUrl = `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(
    "Bonjour SOCOFEB, je souhaite discuter d'un projet d'aménagement intérieur sur mesure (cuisine, portes, dressing, placards ou rangement)."
  )}`;

  return (
    <section
      id="sur-mesure"
      aria-labelledby="custom-solutions-heading"
      className={
        asPage
          ? 'py-10 lg:py-16 bg-[#FAF6EE]'
          : 'py-20 lg:py-24 bg-[#FAF6EE] border-y border-wood-border scroll-mt-24'
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Editorial Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 lg:mb-16">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-accent bg-accent/15 px-3.5 py-1 rounded-full border border-accent/25">
            <Ruler className="w-3.5 h-3.5 text-accent-dark" />
            Nos solutions sur mesure
          </span>

          <HeadingTag
            id="custom-solutions-heading"
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mt-4 mb-5 leading-tight"
          >
            Vos projets d&apos;aménagement intérieur, entièrement sur mesure.
          </HeadingTag>

          <p className="text-charcoal text-sm sm:text-base lg:text-lg leading-relaxed mb-4">
            SOCOFEB vous accompagne dans vos projets d&apos;aménagement intérieur en proposant des solutions personnalisées adaptées à vos besoins et à votre espace : cuisines sur mesure, portes, dressings, placards et solutions de rangement.
          </p>

          <p className="text-charcoal-light text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto">
            De la sélection des matériaux à la réalisation de vos projets, nous vous accompagnons pour créer des espaces fonctionnels, esthétiques et adaptés à votre quotidien.
          </p>
        </div>

        {/* 6 Custom-Made Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-14">
          {CUSTOM_SERVICES.map((service, idx) => {
            const serviceWaUrl = `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(
              `Bonjour SOCOFEB, je souhaite des informations pour ${service.whatsappTopic}.`
            )}`;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group bg-white rounded-3xl overflow-hidden border border-wood-border shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col"
              >
                {/* Service Visual */}
                <div className="relative aspect-[16/10] bg-wood-dark overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-wood-dark/70 via-wood-dark/15 to-transparent" />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-wood-dark/85 text-accent border border-accent/30 backdrop-blur-sm">
                    <Sparkles className="w-3 h-3" />
                    {service.tag}
                  </span>
                </div>

                {/* Service Details */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-primary group-hover:text-secondary transition-colors mb-2.5">
                      {service.title}
                    </h3>
                    <p className="text-charcoal-light text-xs sm:text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <ul className="space-y-1.5 mb-6">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs text-charcoal font-medium"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Footer Action */}
                  <div className="pt-4 border-t border-wood-border/60 flex items-center justify-between gap-3">
                    <a
                      href={serviceWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803d] hover:underline"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      Discuter sur WhatsApp
                    </a>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-accent transition-colors"
                    >
                      Devis
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Dedicated Conversion & Contact Banner */}
        <div className="bg-wood-dark text-white rounded-3xl p-6 sm:p-10 border border-accent/30 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-accent mb-2">
                Distribution &amp; Projets Sur Mesure &bull; Ariana, Tunisie
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-2.5">
                Un projet de cuisine, porte, dressing ou rangement sur mesure ?
              </h3>
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                Échangez directement avec <strong className="text-white">{COMPANY_INFO.contactPerson}</strong> pour définir les matériaux adaptés à vos dimensions et obtenir un accompagnement personnalisé.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
              <a
                href={generalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all hover:scale-[1.02]"
              >
                <MessageSquare className="w-4 h-4" />
                WhatsApp : {COMPANY_INFO.whatsappDisplay}
              </a>

              <a
                href={COMPANY_INFO.phoneUrl}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-wood-dark font-black text-xs uppercase tracking-wider shadow-md transition-all hover:scale-[1.02]"
              >
                <Phone className="w-4 h-4" />
                Tél : {COMPANY_INFO.phoneDisplay}
              </a>

              <Link
                href="/realisations"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider border border-white/20 transition-all"
              >
                Voir les réalisations
                <ArrowRight className="w-3.5 h-3.5 text-accent" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
