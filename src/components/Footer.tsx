'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, MessageCircle, MapPin, Shield, ArrowUp, User } from 'lucide-react';
import { BusinessInfo } from '@/types';

interface FooterProps {
  businessInfo: BusinessInfo;
}

export const Footer: React.FC<FooterProps> = ({ businessInfo }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-50 border-t border-emerald-900/15 pt-16 pb-10 overflow-hidden text-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-emerald-900/15">
          
          {/* Brand Logo & Description */}
          <div className="lg:col-span-5 space-y-5">
            <div className="relative w-48 h-auto aspect-[1.46/1]">
              <Image
                src={businessInfo.logoUrl || '/images/kr-logo-transparent.png'}
                alt={`${businessInfo.brandName} Logo`}
                width={190}
                height={130}
                className="w-full h-auto object-contain"
              />
            </div>

            <p className="font-sans text-base sm:text-lg text-slate-900 font-bold border-l-4 border-emerald-600 pl-4 py-1">
              “{businessInfo.tagline}”
            </p>

            <p className="text-sm text-slate-700 font-normal leading-relaxed max-w-md">
              KR Catering (Kamalapriya Catering Service) provides authentic South Indian banana leaf wedding feasts, live food counters, and party catering across Puducherry.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 space-y-4">
            <span className="block text-sm font-sans text-emerald-800 font-bold uppercase tracking-wide">
              Quick Links
            </span>
            <ul className="space-y-2.5 text-sm font-sans text-slate-700 font-medium">
              <li>
                <a href="#about" className="hover:text-emerald-800 transition-colors">
                  About KR Catering
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-emerald-800 transition-colors">
                  Catering Services
                </a>
              </li>
              <li>
                <a href="#culinary-3d" className="hover:text-emerald-800 transition-colors">
                  Menu Showcase
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-emerald-800 transition-colors">
                  Food &amp; Event Gallery
                </a>
              </li>
              <li>
                <a href="#videos" className="hover:text-emerald-800 transition-colors">
                  Catering Videos
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-emerald-800 transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-emerald-800 transition-colors">
                  Contact &amp; Location
                </a>
              </li>
            </ul>
          </div>

          {/* Location & Booking Address */}
          <div className="lg:col-span-4 space-y-4">
            <span className="block text-sm font-sans text-emerald-800 font-bold uppercase tracking-wide">
              Puducherry Contact
            </span>
            <div className="space-y-3 text-sm text-slate-700 font-normal leading-relaxed">
              <p className="flex items-center space-x-2">
                <User className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>
                  Contact Person: <strong className="text-slate-900 font-bold">{businessInfo.contactName || 'Raja'}</strong>
                </span>
              </p>
              <p className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                <span>
                  {businessInfo.address}
                  <span className="block text-emerald-800 font-sans mt-0.5 font-semibold">
                    Landmark: {businessInfo.landmark}
                  </span>
                </span>
              </p>
              <p className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-emerald-700 shrink-0" />
                <a href={`tel:${businessInfo.phone}`} className="hover:text-emerald-800 font-bold text-slate-900">
                  +91 {businessInfo.phone}
                </a>
              </p>
              <p className="flex items-center space-x-2">
                <MessageCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                <a
                  href={`https://wa.me/91${businessInfo.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-700 font-bold text-emerald-800"
                >
                  WhatsApp: +91 {businessInfo.whatsapp}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-slate-600 font-sans gap-4">
          <p>© {new Date().getFullYear()} {businessInfo.name} ({businessInfo.brandName}). All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('open-cookie-settings'))}
              className="hover:text-emerald-800 transition-colors font-semibold"
            >
              Cookie Settings
            </button>
            <Link
              href="/admin"
              prefetch={false}
              className="flex items-center space-x-1.5 text-emerald-800 hover:text-emerald-950 font-bold transition-colors"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin Portal</span>
            </Link>
            <button
              onClick={scrollToTop}
              className="flex items-center space-x-1 hover:text-emerald-800 transition-colors font-semibold"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
