'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Utensils, Check, ChevronDown, ChevronUp, Users } from 'lucide-react';
import { CateringService } from '@/types';

interface ServicesSectionProps {
  services: CateringService[];
  onOpenBookingModal: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ services, onOpenBookingModal }) => {
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedServiceId(expandedServiceId === id ? null : id);
  };

  return (
    <section id="services" className="relative py-24 sm:py-28 bg-emerald-50/35 border-t border-emerald-900/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center space-x-2.5 text-emerald-700 text-sm font-sans uppercase tracking-wide font-bold">
            <Utensils className="w-4 h-4" />
            <span>Our Catering Services</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8">
              <h2 className="font-sans text-3xl sm:text-5xl font-bold text-slate-900 leading-tight">
                Complete Event Catering for <br />
                <span className="text-emerald-700">
                  Weddings, Parties &amp; Functions
                </span>
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base text-slate-700 font-normal leading-relaxed">
                Customized South Indian vegetarian and non-vegetarian menus for weddings, birthdays, engagements, corporate lunches, and housewarming ceremonies in Puducherry.
              </p>
            </div>
          </div>
        </div>

        {/* Alternating Catering Service Blocks */}
        <div className="space-y-20 sm:space-y-24">
          {services.map((service, index) => {
            const isEven = index % 2 === 0;
            const isExpanded = expandedServiceId === service.id;
            const chapterNumber = String(index + 1).padStart(2, '0');

            return (
              <div key={service.id} className="relative group">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Image Column */}
                  <div className={`lg:col-span-7 relative ${isEven ? 'order-1' : 'order-1 lg:order-2'}`}>
                    <div className="relative h-[320px] sm:h-[420px] w-full rounded-2xl overflow-hidden border border-emerald-900/15 shadow-xl">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-70" />

                      <span className="absolute top-5 left-5 font-sans text-4xl sm:text-6xl font-extrabold text-white/40 select-none">
                        {chapterNumber}
                      </span>

                      {service.badge && (
                        <div className="absolute top-5 right-5 bg-emerald-900/95 border border-emerald-400/50 text-white font-sans text-xs font-bold px-3.5 py-1.5 rounded-full shadow-sm">
                          {service.badge}
                        </div>
                      )}

                      <div className="absolute bottom-5 left-5 flex items-center space-x-2 text-xs sm:text-sm text-white bg-black/70 px-3.5 py-1.5 rounded-full border border-white/20 font-medium">
                        <Users className="w-4 h-4 text-blue-300" />
                        <span>Capacity: {service.guestCapacity}</span>
                      </div>
                    </div>
                  </div>

                  {/* Text Details Column */}
                  <div className={`lg:col-span-5 space-y-5 ${isEven ? 'order-2' : 'order-2 lg:order-1'}`}>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3">
                        <span className="font-sans text-emerald-700 text-xs font-bold uppercase tracking-wide">
                          Service {chapterNumber}
                        </span>
                        <div className="h-[2px] w-10 bg-emerald-500/50" />
                      </div>
                      <h3 className="font-sans text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                        {service.title}
                      </h3>
                    </div>

                    <p className="text-sm sm:text-base text-slate-700 font-normal leading-relaxed">
                      {service.description}
                    </p>

                    <div className="space-y-2.5 pt-1">
                      {service.features.slice(0, 3).map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start space-x-2.5 text-sm text-slate-800 font-normal">
                          <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-3">
                      <button
                        onClick={() => onOpenBookingModal(service.title)}
                        className="bg-emerald-700 hover:bg-emerald-800 text-white font-sans text-xs sm:text-sm font-bold px-6 py-3 rounded-full transition-all shadow-md hover:scale-105"
                      >
                        Book {service.title}
                      </button>

                      <button
                        onClick={() => toggleExpand(service.id)}
                        className="flex items-center space-x-2 text-xs sm:text-sm font-sans text-slate-900 hover:text-emerald-800 py-3 px-4 rounded-full border border-emerald-900/20 hover:border-emerald-600 transition-colors bg-white shadow-sm font-semibold"
                      >
                        <span>{isExpanded ? 'Hide Sample Menu' : 'View Sample Menu'}</span>
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expandable Sample Menus */}
                {isExpanded && (
                  <div className="mt-8 bg-white border border-emerald-500/30 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl animate-fadeIn">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      <div className="lg:col-span-4 space-y-3 border-b lg:border-b-0 lg:border-r border-emerald-900/10 pb-6 lg:pb-0 lg:pr-8">
                        <span className="text-xs uppercase tracking-wide text-emerald-700 font-sans font-bold">
                          Catering Overview
                        </span>
                        <h4 className="font-sans text-xl text-slate-900 font-bold">
                          About {service.title}
                        </h4>
                        <p className="text-sm text-slate-700 font-normal leading-relaxed">
                          {service.longDescription}
                        </p>
                        <div className="pt-2">
                          <button
                            onClick={() => onOpenBookingModal(service.title)}
                            className="text-sm font-sans font-bold text-emerald-700 hover:text-emerald-900 underline underline-offset-4"
                          >
                            Request Custom Menu Quote →
                          </button>
                        </div>
                      </div>

                      <div className="lg:col-span-8 space-y-4">
                        <span className="text-xs uppercase tracking-wide text-emerald-700 font-sans font-bold">
                          Sample Catering Menu Items
                        </span>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          {service.sampleMenu.map((menuCat, mIdx) => (
                            <div key={mIdx} className="bg-emerald-50/70 p-4 rounded-xl border border-emerald-900/10 space-y-2.5">
                              <h5 className="font-sans text-sm text-emerald-900 font-bold border-b border-emerald-400/30 pb-1.5">
                                {menuCat.category}
                              </h5>
                              <ul className="space-y-1.5">
                                {menuCat.items.map((item, itemIdx) => (
                                  <li key={itemIdx} className="text-sm text-slate-800 font-normal flex items-center space-x-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
