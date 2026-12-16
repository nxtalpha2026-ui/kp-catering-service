'use client';

import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { BusinessInfo } from '@/types';

interface FloatingConciergeProps {
  businessInfo: BusinessInfo;
  onOpenBookingModal: () => void;
}

export const FloatingConcierge: React.FC<FloatingConciergeProps> = ({
  businessInfo,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 250);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello ${businessInfo.brandName}, I would like to book catering for an upcoming event in Puducherry.`
    );
    window.open(`https://wa.me/91${businessInfo.whatsapp.replace(/[^0-9]/g, '')}?text=${text}`, '_blank');
  };

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Quick Catering Concierge"
      className="fixed bottom-5 right-5 sm:right-8 z-40 flex items-center space-x-2 sm:space-x-3 animate-fadeIn"
    >
      {/* Click-to-Call Float */}
      <a
        href={`tel:${businessInfo.phone}`}
        className="p-3 sm:px-4 sm:py-2.5 rounded-full bg-white/95 hover:bg-emerald-50 text-slate-900 border border-emerald-500/30 backdrop-blur-md shadow-lg transition-all duration-300 flex items-center space-x-2 group"
        title={`Call ${businessInfo.phone}`}
      >
        <Phone className="w-4 h-4 text-emerald-600" />
        <span className="hidden sm:inline text-xs font-sans font-bold">
          {businessInfo.phone}
        </span>
      </a>

      {/* WhatsApp Float */}
      <button
        onClick={handleWhatsApp}
        className="p-3 sm:px-4 sm:py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white border border-emerald-400/50 backdrop-blur-md shadow-lg transition-all duration-300 flex items-center space-x-2"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline text-xs font-sans font-bold">
          WhatsApp
        </span>
      </button>
    </aside>
  );
};
