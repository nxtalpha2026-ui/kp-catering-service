'use client';

import React from 'react';
import { Phone, MessageCircle, ArrowRight, MapPin, ChevronDown, Sparkles } from 'lucide-react';
import { BusinessInfo } from '@/types';

interface HeroSectionProps {
  businessInfo: BusinessInfo;
  onOpenBookingModal: (service?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ businessInfo }) => {
  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello ${businessInfo.brandName}, I would like to book catering for an upcoming celebration in Puducherry.`
    );
    window.open(`https://wa.me/91${businessInfo.whatsapp.replace(/[^0-9]/g, '')}?text=${text}`, '_blank');
  };

  const marqueePhrase =
    businessInfo.name === 'Kamalapriya Catering'
      ? 'Kamalapriya Catering Service'
      : businessInfo.name;
  const heroVideoSrc = businessInfo.heroVideoUrl || '/videos/kp-catering-video-6.mp4';

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between pt-28 sm:pt-32 pb-10 sm:pb-14 overflow-hidden bg-forest-950">
      {/* Background Video of Traditional Catering Feast */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          key={heroVideoSrc}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-80 sm:opacity-85 filter brightness-95 contrast-105 saturate-120"
        >
          <source src={heroVideoSrc} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-forest-950/50 to-black/85 pointer-events-none" />
      </div>

      {/* Hero Centerpiece - Edge-to-Edge Rolling Catering Title */}
      <div className="relative z-20 w-full flex-1 flex flex-col items-center justify-center text-center my-auto">
        <div className="w-full space-y-6 sm:space-y-8 flex flex-col items-center">
          {/* Catering Location Pill */}
          <div className="inline-flex items-center space-x-2.5 bg-forest-950/85 backdrop-blur-md border border-emerald-400/40 px-4 py-2 rounded-full shadow-lg mx-4">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-xs sm:text-sm font-semibold text-emerald-300 tracking-wide">
              {businessInfo.brandName} • Puducherry
            </span>
            <span className="text-white/40">|</span>
            <span className="text-xs sm:text-sm text-white font-medium flex items-center space-x-1">
              <MapPin className="w-3.5 h-3.5 text-blue-400" />
              <span>Kathirkamam</span>
            </span>
          </div>

          {/* FULL-WIDTH ROLLING "KAMALAPRIYA CATERING SERVICE" BANNER */}
          <div className="w-full overflow-hidden">
            <h1 className="sr-only">Kamalapriya Catering Service — KR Catering, Puducherry</h1>
            <div className="relative w-full py-3 sm:py-4 overflow-hidden border-y border-blue-400/40 bg-black/40 backdrop-blur-sm shadow-xl">
              <div className="animate-marquee-roll items-center">
                {[0, 1].map((dupIdx) => (
                  <div key={dupIdx} className="flex items-center shrink-0">
                    {[0, 1, 2, 3].map((idx) => (
                      <div key={`${dupIdx}-${idx}`} className="flex items-center shrink-0">
                        <span
                          className={`whitespace-nowrap px-5 sm:px-8 font-sans uppercase tracking-wide leading-none select-none drop-shadow-[0_3px_12px_rgba(0,0,0,0.75)] font-extrabold ${
                            idx % 2 === 0
                              ? 'text-2xl sm:text-4xl lg:text-5xl text-white'
                              : 'text-2xl sm:text-4xl lg:text-5xl text-sky-300'
                          }`}
                        >
                          {marqueePhrase}
                        </span>
                        <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 shrink-0" />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Catering Tagline & Description - Clear, Readable Fonts */}
          <div className="max-w-3xl px-4 space-y-3">
            <p className="font-sans text-2xl sm:text-3xl lg:text-4xl text-white font-bold leading-snug drop-shadow-md">
              “{businessInfo.tagline}”
            </p>
            <p className="text-sm sm:text-base text-white/95 font-normal leading-relaxed max-w-2xl mx-auto drop-shadow">
              {businessInfo.heroSubheadline}
            </p>
          </div>

          {/* Primary Catering Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2 px-4">
            <a
              href={`tel:${businessInfo.phone}`}
              className="flex items-center space-x-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-sm font-bold px-7 py-3.5 rounded-full transition-all duration-300 shadow-xl hover:scale-105 border border-blue-300/50"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>Call for Catering: {businessInfo.phone}</span>
            </a>

            <button
              onClick={handleWhatsApp}
              className="flex items-center space-x-2 bg-white hover:bg-emerald-50 text-emerald-900 border border-white px-6 py-3.5 rounded-full font-sans text-sm font-bold transition-all duration-300 shadow-lg hover:scale-105"
            >
              <MessageCircle className="w-4 h-4 text-emerald-700" />
              <span>WhatsApp Enquiry</span>
            </button>

            <a
              href="#services"
              className="flex items-center space-x-2 text-white hover:text-blue-300 font-sans text-sm font-semibold px-5 py-3.5 rounded-full border border-white/30 hover:border-blue-300 bg-black/50 backdrop-blur-md transition-colors"
            >
              <span>Catering Services</span>
              <ArrowRight className="w-4 h-4 text-blue-300" />
            </a>

            <a
              href="#gallery"
              className="text-sm font-sans text-blue-300 hover:text-blue-200 px-4 py-3.5 transition-colors underline underline-offset-4 font-bold"
            >
              View Food Gallery
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="relative z-20 flex justify-center mt-8">
        <a
          href="#about"
          className="text-white/90 hover:text-blue-300 transition-colors flex flex-col items-center space-y-1"
          aria-label="Scroll to About Catering"
        >
          <span className="text-xs font-sans font-semibold tracking-wide">Scroll Down</span>
          <ChevronDown className="w-5 h-5 animate-bounce text-emerald-400" />
        </a>
      </div>
    </section>
  );
};
