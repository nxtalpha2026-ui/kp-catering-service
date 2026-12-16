'use client';

import React from 'react';
import { Star, Quote, MapPin, MessageSquareQuote } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      name: 'R. Soundararajan & Deepa',
      event: 'Daughter’s Grand Wedding Muhurtham',
      location: 'Subbulakshmi Mahal, Kathirkamam, Puducherry',
      guests: '1,200 Guests',
      quote:
        'Kamalapriya Catering handled our daughter’s wedding with sheer perfection. From the morning ghee idlis to the massive 28-item banana leaf feast, our guests could not stop praising the taste. The drumstick sambar, paruppu, and hot badam halwa were heavenly. Their service team was courteous and attentive.',
      rating: 5,
    },
    {
      name: 'Anand & Dr. Malini',
      event: 'Evening Reception & Live Counters',
      location: 'Accord Puducherry Convention Hall',
      guests: '650 Guests',
      quote:
        'The live counter arrangement by KR Catering made our reception unforgettable! The appam with coconut milk, Madurai kari dosai, and tender coconut payasam were the talk of the evening. Neat uniform, punctual setup, and clean service from start to finish.',
      rating: 5,
    },
    {
      name: 'K. Balakrishnan',
      event: 'Grihapravesam & Ganapathi Homam',
      location: 'Lawspet, Puducherry',
      guests: '200 Guests',
      quote:
        'They arrived promptly at 4:30 AM with fresh cow milk for the boiling ritual and served divine temple-style sakkarai pongal. The traditional breakfast and afternoon feast were cooked with great care. Best catering service in Puducherry without a doubt.',
      rating: 5,
    },
  ];

  return (
    <section className="relative py-24 sm:py-28 bg-slate-50/80 border-t border-emerald-900/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 text-emerald-700 text-sm font-sans uppercase tracking-wide font-bold">
            <MessageSquareQuote className="w-4 h-4" />
            <span>Customer Reviews</span>
          </div>
          <h2 className="font-sans text-3xl sm:text-5xl font-bold text-slate-900 leading-tight">
            Trusted by Families Across <br />
            <span className="text-emerald-700">
              Puducherry for Every Occasion
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-700 font-normal leading-relaxed">
            Feedback from families whose weddings, receptions, and housewarmings were catered by Kamalapriya Catering Service (KR Catering).
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="relative p-7 sm:p-8 rounded-3xl bg-white border border-emerald-900/15 flex flex-col justify-between space-y-6 shadow-md hover:shadow-xl hover:border-emerald-500 transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex space-x-1 text-blue-500">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-emerald-500/35" />
                </div>

                <p className="font-sans text-sm sm:text-base text-slate-800 font-normal leading-relaxed">
                  “{item.quote}”
                </p>
              </div>

              <div className="pt-4 border-t border-emerald-900/10 space-y-1.5">
                <h4 className="font-sans text-base font-bold text-emerald-900">
                  {item.name}
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 font-sans font-medium">
                  {item.event} • <span className="text-emerald-700 font-bold">{item.guests}</span>
                </p>
                <p className="text-xs text-slate-600 flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{item.location}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
