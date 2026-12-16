'use client';

import React from 'react';
import Image from 'next/image';
import { CheckCircle2, MapPin, UtensilsCrossed } from 'lucide-react';
import { BusinessInfo } from '@/types';

interface AboutSectionProps {
  businessInfo: BusinessInfo;
  onOpenBookingModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ businessInfo, onOpenBookingModal }) => {
  const storyParagraphs = (businessInfo.aboutStory || '').split(/\n+/).filter(Boolean);
  const primaryImage = businessInfo.aboutPrimaryImage || '/images/banana-leaf-feast.jpg';
  const secondaryImage = businessInfo.aboutSecondaryImage || '/images/tiffin-reception.jpg';

  return (
    <section id="about" className="relative py-24 sm:py-28 bg-white border-t border-emerald-900/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Lead */}
        <div className="flex items-center space-x-2.5 text-emerald-700 text-sm font-sans font-bold uppercase tracking-wide mb-4">
          <UtensilsCrossed className="w-4 h-4" />
          <span>About {businessInfo.brandName} Service</span>
        </div>

        {/* Catering Story & Motto */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start mb-16">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-sans text-3xl sm:text-5xl font-bold text-slate-900 leading-tight">
              {businessInfo.heroHeadline}
            </h2>

            {storyParagraphs.map((para, idx) => (
              <p key={idx} className="text-base sm:text-lg text-slate-800 font-normal leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          {/* Catering Promise Box */}
          <div className="lg:col-span-5">
            <div className="border-l-4 border-emerald-600 pl-6 py-5 space-y-4 bg-emerald-50/80 rounded-r-2xl p-6 shadow-sm border-t border-b border-r border-emerald-900/10">
              <span className="text-xs uppercase tracking-wider text-emerald-800 font-sans font-bold">
                Our Catering Promise
              </span>
              <blockquote className="font-sans text-xl sm:text-2xl text-slate-900 font-bold leading-snug">
                “{businessInfo.tagline}”
              </blockquote>
              <div className="pt-2 text-sm text-slate-700 font-normal space-y-1.5">
                <p className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                  <span>{businessInfo.address}</span>
                </p>
                <p className="text-emerald-800 font-sans font-semibold">
                  Landmark: {businessInfo.landmark}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Real Catering Photography & Highlights */}
        <div className="relative mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 relative group">
              <div className="relative h-[340px] sm:h-[460px] w-full rounded-2xl overflow-hidden border border-emerald-900/15 shadow-xl">
                <Image
                  src={primaryImage}
                  alt={`Traditional South Indian Wedding Banana Leaf Meal by ${businessInfo.brandName}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <span className="text-xs uppercase tracking-wide text-blue-300 font-sans font-bold">
                      Wedding Banana Leaf Meal
                    </span>
                    <h3 className="font-sans text-xl sm:text-2xl text-white font-bold">
                      24+ Fresh Items Served on Plantain Leaf
                    </h3>
                  </div>
                  <span className="text-xs text-white font-sans font-semibold bg-emerald-800/90 px-3.5 py-1.5 rounded-full border border-emerald-400/40">
                    {businessInfo.brandName} Event
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6 lg:-ml-10 relative z-10">
              <div className="relative h-[220px] sm:h-[260px] w-full rounded-2xl overflow-hidden border border-emerald-900/15 shadow-xl group">
                <Image
                  src={secondaryImage}
                  alt={`Wedding Reception Tiffin Counter by ${businessInfo.brandName}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-xs uppercase tracking-wide text-blue-300 font-sans font-bold">
                    Live Tiffin &amp; Reception Counter
                  </span>
                  <p className="text-base font-sans font-semibold text-white">Hot Idli, Chapathi Kurma &amp; Fresh Chutneys</p>
                </div>
              </div>

              <div className="bg-white border border-emerald-600/25 rounded-2xl p-6 sm:p-7 space-y-4 shadow-lg">
                <h4 className="font-sans text-xl text-slate-900 font-bold">
                  Why Families Trust KR Catering
                </h4>
                <div className="space-y-3">
                  {businessInfo.aboutHighlights.map((hl, idx) => (
                    <div key={idx} className="flex items-start space-x-3 text-sm text-slate-800 font-normal">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-2">
                  <button
                    onClick={onOpenBookingModal}
                    className="text-sm font-sans font-bold text-emerald-700 hover:text-emerald-900 underline underline-offset-4"
                  >
                    Book a Catering Consultation →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Catering Track Record Stats */}
        <div className="border border-emerald-900/10 py-10 bg-emerald-50/50 rounded-2xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center sm:text-left">
            {businessInfo.stats.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <span className="block font-sans text-3xl sm:text-5xl font-extrabold text-emerald-700">
                  {stat.value}
                </span>
                <span className="block font-sans text-sm sm:text-base text-slate-900 font-bold">
                  {stat.label}
                </span>
                <span className="block text-xs sm:text-sm text-slate-700 font-normal leading-snug">
                  {stat.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
