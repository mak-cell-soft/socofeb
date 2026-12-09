'use client';

import React from 'react';
import { Phone, MapPin, MessageSquare } from 'lucide-react';
import { DEPOT_CONTACTS, DepotContact } from '@/lib/catalog';
import { cn } from '@/lib/utils';

/**
 * DepotMarqueeBanner
 * 
 * Aesthetic Direction & Intent:
 * Refined editorial luxury ticker adhering strictly to the SOCOFEB design tokens
 * (#241402 wood-dark background, #C8922A rich gold accents, Inter body font).
 * 
 * Key Features:
 * - Continuous, GPU-accelerated horizontal scrolling marquee.
 * - Mathematically seamless loop (dual identical segments shifted by -50%).
 * - Distinct luxury badge for company Owners / Direction (Mohamed Amine KLABI, Hassen KLABI).
 * - Interactive hover & focus-within pause to allow effortless clicking of tel: links.
 * - Accessible aria-labels and semantic tel: links for mobile & desktop dialers.
 * - Fallback for prefers-reduced-motion allowing static, accessible browsing.
 * - Soft edge vignettes for smooth entrance/exit without visual pop-in.
 */
export function DepotMarqueeBanner() {
  // Repeat items per segment to guarantee seamless visual density across ultra-wide desktop monitors
  const segmentItems: DepotContact[] = [
    ...DEPOT_CONTACTS,
    ...DEPOT_CONTACTS,
    ...DEPOT_CONTACTS,
  ];

  return (
    <aside
      aria-label="Contacts directs des dépôts et direction SOCOFEB"
      className="relative w-full bg-wood-dark text-white/90 border-b border-accent/25 overflow-hidden z-30 select-none"
    >
      <div className="relative flex items-center h-9 sm:h-10">
        {/* Pinned Left Badge: Identifies the purpose of the ticker on medium+ screens */}
        <div className="hidden lg:flex items-center gap-1.5 pl-4 pr-3 py-1 bg-wood-dark/95 z-20 shrink-0 border-r border-accent/20">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
          </span>
          <span className="text-[11px] font-bold text-accent tracking-wider uppercase">
            Contacts Dépôts
          </span>
        </div>

        {/* Soft edge gradients for a luxurious cinematic fade on the edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 lg:left-[140px] top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-wood-dark to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-wood-dark to-transparent z-10"
        />

        {/* Scrolling Track: Contains two identical halves moving continuously */}
        <div
          className="animate-depot-marquee flex items-center"
          role="region"
          aria-live="off"
        >
          {/* Half 1 */}
          <div className="flex items-center shrink-0">
            {segmentItems.map((contact, index) => (
              <MarqueeItem
                key={`segment-1-${contact.id}-${index}`}
                contact={contact}
              />
            ))}
          </div>

          {/* Half 2 (Exact duplicate for seamless looping without jumps) */}
          <div className="flex items-center shrink-0" aria-hidden="true">
            {segmentItems.map((contact, index) => (
              <MarqueeItem
                key={`segment-2-${contact.id}-${index}`}
                contact={contact}
                isAriaHidden={true}
              />
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}

interface MarqueeItemProps {
  contact: DepotContact;
  isAriaHidden?: boolean;
}

/**
 * Single Depot Contact item inside the scrolling track.
 * Visual structure: Name [Badge: Propriétaire?]  •  Phone (direct link)  •  Location  |
 */
function MarqueeItem({ contact, isAriaHidden = false }: MarqueeItemProps) {
  return (
    <div className="inline-flex items-center gap-2 sm:gap-2.5 px-4 sm:px-6 shrink-0 text-[11px] sm:text-xs">
      {/* Contact Person Name + Owner Badge */}
      <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
        <span
          className={cn(
            "font-semibold tracking-wide",
            contact.isOwner ? "text-white font-bold" : "text-white/95"
          )}
        >
          {contact.name}
        </span>

        {contact.isOwner && (
          <span
            className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-extrabold tracking-wider bg-gradient-to-r from-accent/30 to-amber-500/20 text-amber-300 border border-accent/50 uppercase shadow-sm"
            title="Responsable SOCOFEB"
          >
            {contact.role || 'Responsable'}
          </span>
        )}
      </div>

      {/* Bullet separator */}
      <span className="text-accent/60 text-[10px]" aria-hidden="true">
        •
      </span>

      {/* Clickable Telephone Link */}
      <a
        href={`tel:${contact.phoneRaw}`}
        tabIndex={isAriaHidden ? -1 : 0}
        aria-label={
          isAriaHidden
            ? undefined
            : `Appeler ${contact.name} (${contact.location}) par téléphone au ${contact.phone}`
        }
        className={cn(
          "inline-flex items-center gap-1.5 font-bold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded px-1 py-0.5",
          contact.isOwner
            ? "text-amber-300 hover:text-amber-200 underline decoration-accent/60 underline-offset-2"
            : "text-accent hover:text-accent-light hover:underline"
        )}
      >
        <Phone className="w-3 h-3 text-accent shrink-0" aria-hidden="true" />
        <span className="whitespace-nowrap tracking-wider">Tél : {contact.phone}</span>
      </a>

      {/* Optional Clickable WhatsApp Link */}
      {contact.whatsapp && contact.whatsappUrl && (
        <>
          <span className="text-accent/60 text-[10px]" aria-hidden="true">
            •
          </span>
          <a
            href={contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isAriaHidden ? -1 : 0}
            aria-label={
              isAriaHidden
                ? undefined
                : `Écrire à ${contact.name} sur WhatsApp au ${contact.whatsapp}`
            }
            className="inline-flex items-center gap-1.5 font-bold text-[#4ade80] hover:text-[#86efac] hover:underline transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#4ade80] rounded px-1 py-0.5"
          >
            <MessageSquare className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap tracking-wider">WhatsApp : {contact.whatsapp}</span>
          </a>
        </>
      )}

      {/* Bullet separator */}
      <span className="text-accent/60 text-[10px]" aria-hidden="true">
        •
      </span>

      {/* Depot Location */}
      <span className="inline-flex items-center gap-1 text-gray-300 font-medium whitespace-nowrap">
        <MapPin className="w-3 h-3 text-accent/80 shrink-0" aria-hidden="true" />
        <span>{contact.location}</span>
      </span>

      {/* Trailing item divider */}
      <span className="text-white/20 ml-3 sm:ml-4" aria-hidden="true">
        |
      </span>
    </div>
  );
}
