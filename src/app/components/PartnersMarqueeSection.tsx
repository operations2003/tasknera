import React from 'react';

interface PartnerLogo {
  name: string;
  src: string;
  imgClass: string;
}

const partnerLogos: PartnerLogo[] = [
  {
    name: 'Tech Mahindra',
    src: '/assets/partners/tech-mahindra.svg',
    imgClass: 'max-h-9 sm:max-h-10 max-w-[144px] w-auto object-contain',
  },
  {
    name: 'Shree Rakhi',
    src: '/assets/partners/shree-rakhi.png',
    imgClass: 'max-h-11 sm:max-h-12 max-w-[118px] w-auto object-contain',
  },
  {
    name: 'Globiz',
    src: '/assets/partners/globiz.png',
    imgClass: 'max-h-10 sm:max-h-11 max-w-[146px] w-auto object-contain',
  },
  {
    name: 'Accenture',
    src: '/assets/partners/accenture.svg',
    imgClass: 'max-h-8 sm:max-h-9 max-w-[142px] w-auto object-contain',
  },
  {
    name: 'Concentrix',
    src: '/assets/partners/concentrix.svg',
    imgClass: 'max-h-6 sm:max-h-7 max-w-[154px] w-auto object-contain',
  },
  {
    name: 'Jio',
    src: '/assets/partners/jio.svg',
    imgClass: 'h-10 w-10 sm:h-11 sm:w-11 object-contain',
  },
  {
    name: 'Capgemini',
    src: '/assets/partners/capgemini.svg',
    imgClass: 'max-h-8 sm:max-h-9 max-w-[146px] w-auto object-contain',
  },
];

function PartnerStripGroup({
  items,
  isDuplicate = false,
}: {
  items: PartnerLogo[];
  isDuplicate?: boolean;
}) {
  return (
    <ul
      className="flex shrink-0 items-center"
      aria-hidden={isDuplicate || undefined}
    >
      {items.map((partner, idx) => (
        <li key={`${partner.name}-${idx}`} className="pr-4 sm:pr-5">
          <div
            title={partner.name}
            className="flex h-[74px] w-[168px] sm:h-[82px] sm:w-[192px] items-center justify-center rounded-xl border border-brand-navy/10 bg-white px-4 py-3 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-navy/25 hover:shadow-md"
          >
            <img
              src={partner.src}
              alt={isDuplicate ? '' : `${partner.name} logo`}
              loading="lazy"
              decoding="async"
              className={partner.imgClass}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

/**
 * Compact horizontal marquee showcasing key client and enterprise partners.
 */
export default function PartnersMarqueeSection() {
  return (
    <section
      aria-label="Companies we partner with"
      className="border-t border-brand-navy/10 bg-[#F2EDE4] py-10 sm:py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center sm:flex-row sm:items-end sm:justify-between sm:text-left gap-2 mb-7">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-blue">
              Trusted collaborations
            </span>
            <h2 className="mt-2 font-heading text-2xl sm:text-3xl text-brand-navy tracking-tight">
              Companies we partner with
            </h2>
          </div>
          <p className="text-[13px] text-brand-ink/65 max-w-[42ch]">
            Supporting talent, technology, and operational delivery across leading enterprises and growth brands.
          </p>
        </div>
      </div>

      {/* Sliding Horizontal Bar */}
      <div className="partners-marquee-viewport relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-24 bg-gradient-to-r from-[#F2EDE4] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-24 bg-gradient-to-l from-[#F2EDE4] to-transparent"
          aria-hidden="true"
        />

        <div className="partners-marquee-track">
          <div className="flex shrink-0 items-center">
            <PartnerStripGroup items={partnerLogos} />
            <PartnerStripGroup items={partnerLogos} isDuplicate />
          </div>
          <div className="flex shrink-0 items-center" aria-hidden="true">
            <PartnerStripGroup items={partnerLogos} isDuplicate />
            <PartnerStripGroup items={partnerLogos} isDuplicate />
          </div>
        </div>
      </div>
    </section>
  );
}
