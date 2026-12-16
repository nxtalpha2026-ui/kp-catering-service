'use client';

import React from 'react';
import { Utensils, HeartHandshake, ShieldCheck, Leaf, Flame, Star, Coffee } from 'lucide-react';
import { BusinessInfo } from '@/types';

interface WhyChooseSectionProps {
  businessInfo: BusinessInfo;
  onOpenBookingModal: () => void;
}

export const WhyChooseSection: React.FC<WhyChooseSectionProps> = ({ businessInfo, onOpenBookingModal }) => {
  const highlights = [
    {
      num: '01',
      title: 'Freshly Cooked Event Meals',
      desc: 'Prepared fresh on the day of your function with zero artificial additives. Every course is served piping hot and full of natural flavor.',
      icon: Flame,
    },
    {
      num: '02',
      title: 'Pure Oils & Farm-Fresh Ingredients',
      desc: 'We use pure cold-pressed cooking oils, real cow ghee, fresh local vegetables, and freshly ground spices for traditional home-style taste.',
      icon: Leaf,
    },
    {
      num: '03',
      title: 'Separate Vegetarian & Non-Veg Kitchens',
      desc: 'Dedicated cooking teams, separate vessels, and clean prep stations to maintain strict purity for pure vegetarian and non-veg menus.',
      icon: ShieldCheck,
    },
    {
      num: '04',
      title: 'Authentic South Indian Specialties',
      desc: 'From temple-style sakkarai pongal and traditional banana leaf wedding sambar to rich Chettinad biryani and Puducherry seafood.',
      icon: Utensils,
    },
    {
      num: '05',
      title: 'Experienced Serving & Hospitality Team',
      desc: 'Polite, uniformed catering servers trained to handle dining halls smoothly so every guest is served on time with warmth.',
      icon: HeartHandshake,
    },
    {
      num: '06',
      title: 'Custom Menus for Every Budget',
      desc: 'Tailored breakfast, muhurtham lunch, evening snacks, and reception dinner menus planned around your family taste and guest count.',
      icon: Star,
    },
    {
      num: '07',
      title: 'Complete Dining Hall & Hygiene Care',
      desc: 'Organized banana leaf seating, clean serving counters, drinking water setup, and thorough post-meal hall cleanup.',
      icon: Coffee,
    },
  ];

  return (
    <section id="why-us" className="relative py-24 sm:py-28 bg-emerald-50/30 border-t border-emerald-900/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 text-emerald-700 text-sm font-sans uppercase tracking-wide font-bold">
            <Utensils className="w-4 h-4" />
            <span>The KR Catering Standard</span>
          </div>
          <h2 className="font-sans text-3xl sm:text-5xl font-bold text-slate-900 leading-tight">
            Why Choose Kamalapriya <br />
            <span className="text-emerald-700">
              Catering Service (KR Catering)?
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-700 font-normal leading-relaxed">
            Across Puducherry and Tamil Nadu, families choose KR Catering because we deliver delicious food, clean preparation, and punctual hall service for every celebration.
          </p>
        </div>

        {/* Highlight Banner */}
        <div className="mb-16 py-8 px-6 sm:px-12 bg-gradient-to-r from-emerald-100/70 via-white to-emerald-100/70 border-y border-emerald-500/40 rounded-2xl shadow-sm text-center">
          <p className="font-sans text-2xl sm:text-3xl lg:text-4xl text-emerald-900 font-bold leading-snug">
            “{businessInfo.tagline}”
          </p>
          <span className="block mt-2 font-sans text-xs sm:text-sm uppercase tracking-wide text-emerald-800 font-semibold">
            Our Promise for Every Wedding &amp; Family Function
          </span>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="space-y-3 pb-7 border-b border-emerald-900/15 group hover:border-emerald-600 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-sans text-2xl sm:text-3xl text-emerald-700 font-extrabold">
                    {item.num}
                  </span>
                  <div className="p-2.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 group-hover:bg-emerald-700 group-hover:text-white transition-all duration-300 shadow-sm">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="font-sans text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-700 font-normal leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center space-y-4">
          <p className="text-sm text-emerald-800 font-sans font-bold">
            Ready to book KR Catering for your upcoming function?
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`tel:${businessInfo.phone}`}
              className="bg-emerald-700 hover:bg-emerald-800 text-white font-sans text-sm font-bold px-8 py-3.5 rounded-full transition-all shadow-md hover:scale-105"
            >
              Call For Booking: {businessInfo.phone}
            </a>
            <button
              onClick={onOpenBookingModal}
              className="border border-emerald-700/30 bg-white hover:bg-emerald-50 text-slate-900 hover:text-emerald-800 font-sans text-sm px-8 py-3.5 rounded-full transition-colors shadow-sm font-bold"
            >
              Request Custom Menu Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
