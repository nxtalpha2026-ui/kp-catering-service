'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, MessageCircle, Menu, X, Shield, ArrowUpRight } from 'lucide-react';
import { BusinessInfo } from '@/types';

interface NavigationProps {
  businessInfo: BusinessInfo;
  onOpenBookingModal: (service?: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ businessInfo, onOpenBookingModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('#about');
  const [clickedHref, setClickedHref] = useState<string | null>(null);

  const navLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Menu Showcase', href: '#culinary-3d' },
    { name: 'Food Gallery', href: '#gallery' },
    { name: 'Videos', href: '#videos' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sectionIds = ['about', 'services', 'culinary-3d', 'gallery', 'videos', 'why-us', 'contact'];
      const scrollPos = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveHref(`#${sectionIds[i]}`);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setActiveHref(href);
    setClickedHref(href);
    setTimeout(() => setClickedHref(null), 450);

    const targetId = href.replace('#', '');
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileMenuOpen(false);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello ${businessInfo.brandName}, I would like to enquire about catering services for an upcoming event in Puducherry.`
    );
    window.open(`https://wa.me/91${businessInfo.whatsapp.replace(/[^0-9]/g, '')}?text=${text}`, '_blank');
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-5 lg:px-8 py-3 transition-all duration-300">
        <div
          className={`max-w-7xl mx-auto rounded-2xl lg:rounded-full px-3 sm:px-5 py-2 transition-all duration-300 flex items-center justify-between gap-2 ${
            scrolled
              ? 'bg-[#0b231a]/95 backdrop-blur-xl border border-emerald-400/25 shadow-2xl shadow-black/25'
              : 'bg-[#102c22]/90 backdrop-blur-lg border border-emerald-300/20 shadow-xl shadow-black/20'
          }`}
        >
          {/* Official KR Catering Service Logo */}
          <Link href="/" className="flex items-center space-x-2.5 group shrink-0">
            <div className="relative h-10 sm:h-11 px-2 py-0.5 bg-white/95 rounded-full flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-105">
              <Image
                src={businessInfo.logoUrl || '/images/kr-logo-transparent.png'}
                alt={`${businessInfo.brandName} Logo`}
                width={145}
                height={100}
                className="h-9 sm:h-10 w-auto object-contain"
                priority
              />
            </div>
            <div className="hidden 2xl:block border-l border-white/20 pl-2.5 whitespace-nowrap">
              <span className="block font-sans text-xs font-bold text-white">
                KR Catering
              </span>
              <span className="block text-[11px] text-blue-300 font-medium">
                Puducherry
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links - Single Line, Clear Readable Sans Font & Click Animation */}
          <nav className="hidden lg:flex items-center space-x-0.5 xl:space-x-1.5 shrink-0">
            {navLinks.map((link) => {
              const isActive = activeHref === link.href;
              const isClicked = clickedHref === link.href;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative whitespace-nowrap shrink-0 text-xs xl:text-[13px] font-sans font-semibold px-2.5 xl:px-3.5 py-2 rounded-full transition-all duration-300 active:scale-95 select-none ${
                    isClicked ? 'animate-nav-pop' : ''
                  } ${
                    isActive
                      ? 'text-blue-300 bg-white/15 shadow-inner border border-blue-400/35'
                      : 'text-white hover:text-blue-200 hover:bg-white/10 border border-transparent'
                  }`}
                >
                  <span>{link.name}</span>
                  <span
                    className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-[2px] rounded-full bg-gradient-to-r from-blue-300 to-blue-400 transition-all duration-300 ${
                      isActive ? 'w-5 opacity-100' : 'w-0 opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Action & Utility Group */}
          <div className="hidden md:flex items-center space-x-2 shrink-0">
            <a
              href={`tel:${businessInfo.phone}`}
              className="whitespace-nowrap shrink-0 flex items-center space-x-1.5 text-xs font-sans text-white hover:text-blue-300 px-3 py-1.5 transition-all duration-200 border border-white/25 hover:border-blue-400/50 rounded-full bg-white/10 hover:bg-white/15 active:scale-95 font-semibold"
              title={`Call ${businessInfo.phone}`}
            >
              <Phone className="w-3.5 h-3.5 text-blue-300 shrink-0" />
              <span>{businessInfo.phone}</span>
            </a>

            <button
              onClick={handleWhatsApp}
              className="shrink-0 p-2 text-white bg-emerald-600 hover:bg-emerald-500 border border-emerald-400/40 rounded-full transition-all duration-200 shadow-sm active:scale-90"
              title="Chat on WhatsApp"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </button>

            <button
              onClick={() => onOpenBookingModal()}
              className="whitespace-nowrap shrink-0 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-500 hover:from-blue-400 hover:to-blue-500 text-white font-sans text-xs font-bold px-4 py-2 rounded-full transition-all duration-300 shadow-md shadow-black/25 hover:scale-105 active:scale-95 flex items-center space-x-1"
            >
              <span>Book Catering</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </button>

            <Link
              href="/admin"
              prefetch={false}
              className="shrink-0 p-2 text-white/75 hover:text-blue-300 transition-colors"
              title="Admin Management Portal"
              aria-label="Admin Portal"
            >
              <Shield className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center space-x-2 shrink-0">
            <button
              onClick={() => onOpenBookingModal()}
              className="whitespace-nowrap text-xs font-bold bg-gradient-to-r from-blue-500 to-blue-600 text-white px-3.5 py-1.5 rounded-full shadow-sm active:scale-95 transition-transform"
            >
              Book
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white focus:outline-none active:scale-90 transition-transform"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0d241b]/98 backdrop-blur-2xl flex flex-col justify-between p-6 pt-24 md:hidden animate-fadeIn text-white">
          <div className="space-y-6">
            <div className="flex items-center space-x-3 pb-6 border-b border-white/15">
              <div className="relative h-14 px-3 py-1 bg-white rounded-2xl flex items-center justify-center shadow-md shrink-0">
                <Image
                  src={businessInfo.logoUrl || '/images/kr-logo-transparent.png'}
                  alt={`${businessInfo.brandName} Logo`}
                  width={110}
                  height={76}
                  className="h-12 w-auto object-contain"
                />
              </div>
              <div>
                <span className="block font-sans text-sm text-blue-300 font-bold">
                  KR Catering (Kamalapriya)
                </span>
                <span className="text-xs text-white/85">{businessInfo.address}</span>
              </div>
            </div>

            <nav className="flex flex-col space-y-2.5">
              {navLinks.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`font-sans text-base font-semibold px-4 py-2.5 rounded-xl flex items-center justify-between transition-all active:scale-95 ${
                      isActive
                        ? 'bg-white/15 text-blue-300 border border-blue-400/30'
                        : 'text-white hover:bg-white/10 border border-transparent'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-4 h-4 text-blue-300" />
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="space-y-3 pt-6 border-t border-white/15">
            <a
              href={`tel:${businessInfo.phone}`}
              className="flex items-center justify-center space-x-2 w-full py-3 border border-white/25 rounded-full text-white font-sans text-sm font-semibold bg-white/10 active:scale-95 transition-transform"
            >
              <Phone className="w-4 h-4 text-blue-300" />
              <span>Call {businessInfo.phone}</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleWhatsApp();
              }}
              className="flex items-center justify-center space-x-2 w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full text-sm font-semibold shadow-md active:scale-95 transition-transform"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </button>
            <div className="flex justify-between items-center pt-2 text-xs text-white/75">
              <Link href="/admin" prefetch={false} onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-300">
                Admin Management Portal
              </Link>
              <span>Kathirkamam, Puducherry</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
