'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Eye, Layers } from 'lucide-react';
import { ImageLightbox, LightboxImageItem } from '@/components/ui/ImageLightbox';

const realisations = [
  {
    title: 'Cuisine Contemporaine Sur Mesure',
    category: 'Cuisines & Panneaux Décoratifs',
    src: '/images/realisations/images/2/cuisines/cuis1.jpeg',
    ref: 'REAL-01',
    description: "Conception ergonomique de façades épurées et plans de travail adaptés à l'espace.",
  },
  {
    title: 'Cuisine Moderne Finition Bois & Mat',
    category: 'Cuisines Sur Mesure',
    src: '/images/realisations/images/2/cuisines/cuis5.jpeg',
    ref: 'REAL-02',
    description: "Harmonie entre teintes bois chaleureuses et surfaces modernes faciles d'entretien.",
  },
  {
    title: 'Dressing Sur Mesure & Penderies',
    category: 'Dressings Personnalisés',
    src: '/images/realisations/images/1/dressing/dress2.jpeg',
    ref: 'REAL-03',
    description: 'Rangements optimisés avec aménagements intérieurs conçus selon vos dimensions.',
  },
  {
    title: 'Portes Intérieures Sur Mesure',
    category: 'Menuiserie & Portes',
    src: '/images/realisations/images/1/portes/p2.jpeg',
    ref: 'REAL-04',
    description: 'Portes intérieures aux finitions soignées en bois et panneaux décoratifs coordonnés.',
  },
  {
    title: 'Placards & Mobilier Personnalisé',
    category: 'Rangements & Meubles',
    src: '/images/realisations/images/1/meubles/meub1.jpeg',
    ref: 'REAL-05',
    description: "Mobilier sur mesure et solutions de rangement intégrées pour optimiser chaque pièce.",
  },
  {
    title: 'Agencement Intérieur & Habillage',
    category: 'Panneaux Décoratifs & Bois',
    src: '/images/ui/hero-3.jpg',
    ref: 'REAL-06',
    description: "Association de bois nobles et panneaux décoratifs pour un espace fonctionnel et esthétique.",
  },
];

export function GallerySection() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const lightboxItems: LightboxImageItem[] = realisations.map((r) => ({
    src: r.src,
    label: r.title,
    ref: r.category,
    supplier: 'SOCOFEB Réalisation',
  }));

  const openItem = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-accent bg-accent/15 px-3 py-1 rounded-full border border-accent/25">
            Savoir-Faire &amp; Projets
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mt-3 mb-4">
            Mises en Situation &amp; Réalisations
          </h2>
          <p className="text-charcoal-light text-sm sm:text-base">
            Découvrez nos bois massifs et panneaux décoratifs mis en œuvre par les meilleurs menuisiers, agenceurs et architectes de Tunisie.
          </p>
        </div>

        {/* 6 Realisations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {realisations.map((item, idx) => (
            <motion.div
              key={item.ref}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              onClick={() => openItem(idx)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer shadow-card hover:shadow-card-hover border border-wood-border bg-wood-dark"
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-wood-dark via-wood-dark/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Category chip top left */}
              <div className="absolute top-4 left-4 z-10">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-accent text-wood-dark shadow-sm flex items-center gap-1">
                  <Layers className="w-3 h-3" />
                  {item.category}
                </span>
              </div>

              {/* Zoom eye top right */}
              <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-full bg-white/20 backdrop-blur-md text-white">
                <Eye className="w-4 h-4" />
              </div>

              {/* Text content bottom */}
              <div className="absolute inset-x-0 bottom-0 p-5 z-10 text-white">
                <h3 className="font-heading text-lg sm:text-xl font-bold group-hover:text-accent transition-colors mb-1">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-xs line-clamp-2 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <ImageLightbox
        images={lightboxItems}
        initialIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        supplierName="SOCOFEB Réalisations"
      />
    </section>
  );
}
