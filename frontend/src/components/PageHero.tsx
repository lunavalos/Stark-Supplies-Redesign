import React from 'react';
import Image from 'next/image';

interface PageHeroProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  image?: string;
  imageAlt?: string;
  align?: 'center' | 'left';
}

/**
 * Shared inner-page hero (same style as /nosotros):
 * full-bleed banner flush under the fixed header, masked title reveal, yellow accent.
 */
export default function PageHero({
  title,
  subtitle,
  image = '/images/internal-banner.webp',
  imageAlt = '',
  align = 'center',
}: PageHeroProps) {
  const isCenter = align === 'center';

  return (
    <div className="relative pt-36 pb-20 sm:pt-44 sm:pb-28 overflow-hidden border-b border-stark-dark-border">
      <div className="absolute inset-0 z-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="100vw"
          className="object-cover opacity-25"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070c14] via-[#070c14]/80 to-transparent" />
      </div>

      <div
        className={`max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10 ${
          isCenter ? 'text-center' : 'text-left'
        }`}
      >
        <h1 className="bj-mask text-4xl sm:text-6xl font-black uppercase tracking-tight text-white mb-4">
          <span className="bj-ln">
            <span>{title}</span>
          </span>
        </h1>
        {subtitle && (
          <p
            className={`bj-rev d1 text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed ${
              isCenter ? 'max-w-2xl mx-auto' : 'max-w-3xl'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
