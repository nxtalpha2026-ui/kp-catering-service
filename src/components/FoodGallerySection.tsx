'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Camera, Maximize2, X, ChevronLeft, ChevronRight, Utensils } from 'lucide-react';
import { GalleryItem, GalleryCategory } from '@/types';

interface FoodGallerySectionProps {
  gallery: GalleryItem[];
  onOpenBookingModal: (service?: string) => void;
}

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Wedding Catering',
  'Traditional South Indian Food',
  'Vegetarian Food',
  'Non-Vegetarian Food',
  'Birthday Events',
  'Engagement Functions',
  'Corporate Events',
  'Food Arrangements and Decorations',
];

export const FoodGallerySection: React.FC<FoodGallerySectionProps> = ({ gallery, onOpenBookingModal }) => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = activeCategory === 'All'
    ? gallery
    : gallery.filter((item) => item.category === activeCategory);

  const currentLightboxItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <section id="gallery" className="relative py-24 sm:py-28 bg-slate-50/80 border-t border-emerald-900/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-12 space-y-4">
          <div className="flex items-center space-x-2.5 text-emerald-700 text-sm font-sans uppercase tracking-wide font-bold">
            <Camera className="w-4 h-4" />
            <span>Food &amp; Event Gallery</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8">
              <h2 className="font-sans text-3xl sm:text-5xl font-bold text-slate-900 leading-tight">
                Our Dishes &amp; <br />
                <span className="text-emerald-700">
                  Catering Food Gallery
                </span>
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base text-slate-700 font-normal leading-relaxed">
                Explore real banana leaf feasts, reception tiffin counters, sweets, biryani spreads, and dining setups prepared by KR Catering.
              </p>
            </div>
          </div>
        </div>

        {/* Category Filters Ribbon */}
        <div className="flex items-center space-x-2 sm:space-x-3 overflow-x-auto pb-4 mb-10 scrollbar-none border-b border-emerald-900/10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-sans transition-all duration-300 font-semibold ${
                activeCategory === cat
                  ? 'bg-emerald-700 text-white shadow-md border border-emerald-500/30'
                  : 'bg-white text-slate-700 hover:text-emerald-800 hover:bg-emerald-50 border border-emerald-900/15'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Gallery */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-7 space-y-7">
          {filteredItems.map((item, index) => {
            const isTall = index % 3 === 0;
            const isWide = index % 4 === 1;
            const heightClass = isTall
              ? 'h-[420px]'
              : isWide
              ? 'h-[310px]'
              : 'h-[360px]';

            return (
              <div
                key={item.id}
                onClick={() => setLightboxIndex(index)}
                className={`break-inside-avoid relative rounded-2xl overflow-hidden border border-emerald-900/15 group cursor-pointer shadow-md hover:shadow-xl transition-all duration-500 hover:border-emerald-500 ${heightClass}`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-75 group-hover:opacity-90 transition-opacity duration-300" />

                <div className="absolute top-4 left-4 z-10">
                  <span className="text-xs font-sans bg-white/95 border border-emerald-500/30 text-emerald-800 font-bold px-3 py-1 rounded-full shadow-sm">
                    {item.category}
                  </span>
                </div>

                <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="p-2 rounded-full bg-emerald-600 text-white shadow-md">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5 z-10 space-y-1.5">
                  <h3 className="font-sans text-lg sm:text-xl font-bold text-white leading-snug">
                    {item.title}
                  </h3>
                  {item.caption && (
                    <p className="text-xs sm:text-sm text-white/95 font-normal line-clamp-2">
                      {item.caption}
                    </p>
                  )}
                  <span className="inline-block text-xs font-sans text-blue-300 group-hover:underline font-bold">
                    View Dish Details →
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20 space-y-3">
            <Utensils className="w-8 h-8 text-emerald-600/40 mx-auto" />
            <p className="text-slate-600 font-sans text-sm">
              No gallery items found in this category yet.
            </p>
          </div>
        )}
      </div>

      {/* Interactive Lightbox Modal */}
      {currentLightboxItem && lightboxIndex !== null && (
        <div
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 animate-fadeIn"
        >
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 p-3 text-white hover:text-blue-300 bg-white/10 rounded-full border border-white/20 z-50"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 text-white hover:text-blue-300 bg-white/10 hover:bg-white/20 rounded-full border border-white/20 z-50 transition-colors"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 text-white hover:text-blue-300 bg-white/10 hover:bg-white/20 rounded-full border border-white/20 z-50 transition-colors"
                aria-label="Next Image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full max-h-[90vh] bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row border border-emerald-500/30"
          >
            <div className="relative w-full lg:w-2/3 h-80 sm:h-96 lg:h-[550px] bg-black">
              <Image
                src={currentLightboxItem.image}
                alt={currentLightboxItem.title}
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
            </div>

            <div className="w-full lg:w-1/3 p-6 sm:p-8 flex flex-col justify-between bg-slate-50 border-t lg:border-t-0 lg:border-l border-emerald-900/10">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-sans text-emerald-800 bg-emerald-100 border border-emerald-300 px-3 py-1 rounded-full font-bold">
                    {currentLightboxItem.category}
                  </span>
                  <span className="text-xs text-slate-600 font-medium">
                    {lightboxIndex + 1} of {filteredItems.length}
                  </span>
                </div>

                <h3 className="font-sans text-2xl font-bold text-slate-900 leading-snug">
                  {currentLightboxItem.title}
                </h3>

                {currentLightboxItem.caption && (
                  <p className="text-sm text-slate-700 font-normal leading-relaxed">
                    {currentLightboxItem.caption}
                  </p>
                )}

                <div className="pt-2 border-t border-emerald-900/10 text-xs sm:text-sm text-slate-700 space-y-1 font-normal">
                  <p>• Fresh preparation by KR Catering</p>
                  <p>• Available for custom event menus</p>
                  <p>• Puducherry &amp; surrounding districts</p>
                </div>
              </div>

              <div className="pt-6 space-y-3">
                <button
                  onClick={() => {
                    const title = currentLightboxItem.title;
                    setLightboxIndex(null);
                    onOpenBookingModal(title);
                  }}
                  className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-sans text-sm font-bold py-3.5 px-4 rounded-full transition-all shadow-md"
                >
                  Enquire About This Dish
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
