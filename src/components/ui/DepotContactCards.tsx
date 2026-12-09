'use client';

import React from 'react';
import { Phone, MapPin, Building2, Crown, Clock, ArrowUpRight, MessageSquare } from 'lucide-react';
import { DEPOT_CONTACTS, DepotContact, COMPANY_INFO } from '@/lib/catalog';
import { cn } from '@/lib/utils';

/**
 * DepotContactCards Component
 *
 * Presents SOCOFEB's two Ariana locations (Dépôt Jâafer & Dépôt Sidi Amor)
 * alongside the official responsible contact Mohamed Amine KLABI with
 * distinct Telephone (+216 51 625 352) and WhatsApp (+216 99 218 866) CTAs.
 */
export function DepotContactCards() {
  const jaaferContacts = DEPOT_CONTACTS.filter(
    (c) => c.depotGroup === 'Dépôt Jâafer'
  );
  const sidiAmorContacts = DEPOT_CONTACTS.filter(
    (c) => c.depotGroup === 'Dépôt Sidi Amor'
  );

  const jaaferInfo = COMPANY_INFO.locations.find((l) => l.id === 'siege-jaafer');
  const sidiAmorInfo = COMPANY_INFO.locations.find((l) => l.id === 'point-sidi-amor');

  return (
    <section
      aria-labelledby="depot-contacts-heading"
      className="my-12 sm:my-16"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
        <span className="text-xs font-bold uppercase tracking-widest text-accent bg-accent/15 px-3.5 py-1 rounded-full border border-accent/25">
          Interlocuteur Direct
        </span>
        <h2
          id="depot-contacts-heading"
          className="font-heading text-2xl sm:text-4xl font-bold text-primary mt-3 mb-3"
        >
          Nos Dépôts &amp; Contact Responsable
        </h2>
        <p className="text-charcoal-light text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto">
          Pour vos demandes de prix, approvisionnements en bois et panneaux décoratifs ou projets d&apos;aménagement intérieur sur mesure, contactez directement <strong>{COMPANY_INFO.contactPerson}</strong> par téléphone ou sur WhatsApp.
        </p>
      </div>

      {/* Main Depots Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* GROUP 1: DÉPÔT JÂAFER (Siège & Dépôt Principal) */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-wood-border shadow-card flex flex-col justify-between">
          <div className="pb-6 mb-6 border-b border-wood-border">
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-primary text-accent flex items-center justify-center shadow-md shrink-0">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-primary">
                    Dépôt Jâafer
                  </h3>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider bg-accent/20 text-wood-dark px-2.5 py-0.5 rounded-full border border-accent/30">
                    Siège Principal
                  </span>
                </div>
                <div className="flex flex-col gap-1 text-xs text-charcoal-light mt-1.5">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                    {jaaferInfo?.address || 'Route de Raoued Km 3, Jâafer – Ariana'}
                  </span>
                  <span className="flex items-center gap-1.5 text-gray-500">
                    <Clock className="w-3.5 h-3.5 text-accent/70 shrink-0" />
                    {jaaferInfo?.hours || 'Lundi – Samedi : 07h30 – 17h30'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {jaaferContacts.map((contact) => (
              <ContactCard key={contact.id} contact={contact} />
            ))}
          </div>
        </div>

        {/* GROUP 2: DÉPÔT SIDI AMOR (Point de Vente 2) */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-wood-border shadow-card flex flex-col justify-between">
          <div className="pb-6 mb-6 border-b border-wood-border">
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-secondary text-white flex items-center justify-center shadow-md shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-primary">
                    Dépôt Sidi Amor
                  </h3>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider bg-secondary/15 text-secondary px-2.5 py-0.5 rounded-full border border-secondary/25">
                    Point de Vente 2
                  </span>
                </div>
                <div className="flex flex-col gap-1 text-xs text-charcoal-light mt-1.5">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                    {sidiAmorInfo?.address || 'Route de Gammarth Km 9, Sidi Amor – Ariana'}
                  </span>
                  <span className="flex items-center gap-1.5 text-gray-500">
                    <Clock className="w-3.5 h-3.5 text-accent/70 shrink-0" />
                    {sidiAmorInfo?.hours || 'Lundi – Samedi : 08h00 – 17h00'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {sidiAmorContacts.map((contact) => (
              <ContactCard key={contact.id} contact={contact} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Official Contact Card with clear separation between Telephone and WhatsApp actions.
 */
function ContactCard({ contact }: { contact: DepotContact }) {
  return (
    <div
      className={cn(
        'group relative rounded-2xl p-5 sm:p-6 transition-all duration-300 flex flex-col justify-between',
        'bg-gradient-to-b from-[#FFFDF9] to-[#FAF5EB] border-2 border-accent/40 shadow-card hover:shadow-card-hover hover:border-accent'
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="w-11 h-11 rounded-xl bg-accent/20 text-accent-dark ring-2 ring-accent/30 flex items-center justify-center shrink-0">
            <Crown className="w-5 h-5 text-accent" />
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-gradient-to-r from-accent/25 to-amber-500/20 text-primary border border-accent/40 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            {contact.role || 'Responsable'}
          </span>
        </div>

        <h4 className="font-heading text-lg sm:text-xl font-bold text-primary group-hover:text-secondary transition-colors mb-1">
          {contact.name}
        </h4>

        <div className="flex items-center gap-1.5 text-xs text-charcoal-light mb-5">
          <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
          <span className="font-medium">{contact.location}</span>
        </div>
      </div>

      {/* Distinct Telephone and WhatsApp CTAs */}
      <div className="pt-4 border-t border-wood-border/60 space-y-2.5">
        <a
          href={`tel:${contact.phoneRaw}`}
          aria-label={`Appeler ${contact.name} par téléphone au ${contact.phone}`}
          className="w-full flex items-center justify-between px-4 py-3 rounded-xl font-bold text-sm transition-all duration-200 group/btn bg-primary hover:bg-wood-dark text-white shadow-md hover:shadow-lg"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-accent/25 text-accent flex items-center justify-center shrink-0">
              <Phone className="w-3.5 h-3.5" />
            </div>
            <div className="text-left">
              <span className="block text-[10px] uppercase tracking-wider text-accent font-bold leading-none mb-0.5">
                Téléphone
              </span>
              <span className="tracking-wide font-mono text-xs sm:text-sm">
                {contact.phone}
              </span>
            </div>
          </div>

          <ArrowUpRight className="w-4 h-4 text-accent transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        </a>

        {contact.whatsapp && contact.whatsappUrl && (
          <a
            href={contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Contacter ${contact.name} sur WhatsApp au ${contact.whatsapp}`}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl font-bold text-sm transition-all duration-200 group/wa bg-[#25D366]/10 hover:bg-[#25D366] text-primary hover:text-white border border-[#25D366]/40"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#25D366] text-white flex items-center justify-center shrink-0">
                <MessageSquare className="w-3.5 h-3.5" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] uppercase tracking-wider text-[#15803d] group-hover/wa:text-white/90 font-bold leading-none mb-0.5">
                  WhatsApp
                </span>
                <span className="tracking-wide font-mono text-xs sm:text-sm">
                  {contact.whatsapp}
                </span>
              </div>
            </div>

            <ArrowUpRight className="w-4 h-4 text-[#15803d] group-hover/wa:text-white transition-transform group-hover/wa:translate-x-0.5 group-hover/wa:-translate-y-0.5" />
          </a>
        )}
      </div>
    </div>
  );
}
