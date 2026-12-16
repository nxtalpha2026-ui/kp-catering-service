'use client';

import React, { useState } from 'react';
import { BusinessInfo, CateringService, GalleryItem, VideoItem } from '@/types';
import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { ServicesSection } from '@/components/ServicesSection';
import { ThreeClocheExperience } from '@/components/ThreeClocheExperience';
import { WhyChooseSection } from '@/components/WhyChooseSection';
import { FoodGallerySection } from '@/components/FoodGallerySection';
import { VideoGallerySection } from '@/components/VideoGallerySection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { BookingModal } from '@/components/BookingModal';
import { FloatingConcierge } from '@/components/FloatingConcierge';
import { CookieConsent } from '@/components/CookieConsent';

interface HomePageClientProps {
  businessInfo: BusinessInfo;
  services: CateringService[];
  gallery: GalleryItem[];
  videos: VideoItem[];
}

export const HomePageClient: React.FC<HomePageClientProps> = ({
  businessInfo,
  services,
  gallery,
  videos,
}) => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState<string | undefined>(undefined);

  const handleOpenBookingModal = (service?: string) => {
    setPrefilledService(service);
    setIsBookingModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    setIsBookingModalOpen(false);
    setPrefilledService(undefined);
  };

  return (
    <div className="relative min-h-screen bg-white text-slate-900 flex flex-col selection:bg-emerald-200 selection:text-emerald-950">
      {/* Top Floating Navigation */}
      <Navigation
        businessInfo={businessInfo}
        onOpenBookingModal={handleOpenBookingModal}
      />

      {/* 1. Full-screen Cinematic Hero */}
      <HeroSection
        businessInfo={businessInfo}
        onOpenBookingModal={handleOpenBookingModal}
      />

      {/* 2. Editorial About & Heritage Story */}
      <AboutSection
        businessInfo={businessInfo}
        onOpenBookingModal={() => handleOpenBookingModal('Wedding Catering')}
      />

      {/* 3. Numbered Horizontal Editorial Services */}
      <ServicesSection
        services={services}
        onOpenBookingModal={handleOpenBookingModal}
      />

      {/* 4. Interactive 3D Royal Cloche Experience */}
      <ThreeClocheExperience
        onOpenBookingModal={handleOpenBookingModal}
      />

      {/* 5. Why Choose Kamalapriya Catering */}
      <WhyChooseSection
        businessInfo={businessInfo}
        onOpenBookingModal={() => handleOpenBookingModal()}
      />

      {/* 6. Food & Event Gallery (Masonry & Lightbox) */}
      <FoodGallerySection
        gallery={gallery}
        onOpenBookingModal={handleOpenBookingModal}
      />

      {/* 7. Event Videos Gallery */}
      <VideoGallerySection
        videos={videos}
        onOpenBookingModal={handleOpenBookingModal}
      />

      {/* 8. Customer Testimonials */}
      <TestimonialsSection />

      {/* 9. Contact & Integrated Puducherry Map */}
      <ContactSection businessInfo={businessInfo} />

      {/* 10. Footer */}
      <Footer businessInfo={businessInfo} />

      {/* Interactive Booking Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={handleCloseBookingModal}
        prefilledService={prefilledService}
        businessPhone={businessInfo.phone}
        businessWhatsapp={businessInfo.whatsapp}
      />

      {/* Floating Concierge Action Pill */}
      <FloatingConcierge
        businessInfo={businessInfo}
        onOpenBookingModal={() => handleOpenBookingModal()}
      />

      {/* Cookie Preferences Banner */}
      <CookieConsent />
    </div>
  );
};
