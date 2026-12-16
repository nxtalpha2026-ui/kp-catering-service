'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Phone, MessageCircle, MapPin, Calendar, Users, Send, CheckCircle2, Clock, User } from 'lucide-react';
import confetti from 'canvas-confetti';
import { BusinessInfo } from '@/types';

interface ContactSectionProps {
  businessInfo: BusinessInfo;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ businessInfo }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: 'Wedding Catering',
    eventDate: '',
    guestsCount: 250,
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent(
      `Hello ${businessInfo.brandName}, I would like to enquire about booking catering for my event in Puducherry.`
    );
    window.open(`https://wa.me/91${businessInfo.whatsapp.replace(/[^0-9]/g, '')}?text=${text}`, '_blank');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to submit enquiry');
      }

      setSubmitSuccess(true);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#047857', '#2563eb', '#ffffff'],
      });
    } catch (err: any) {
      setErrorMsg(err.message || 'Something went wrong. Please call directly or use WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28 bg-white border-t border-emerald-900/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center space-x-2.5 text-emerald-700 text-sm font-sans uppercase tracking-wide font-bold">
            <Phone className="w-4 h-4" />
            <span>Contact &amp; Catering Booking</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8">
              <h2 className="font-sans text-3xl sm:text-5xl font-bold text-slate-900 leading-tight">
                Book KR Catering for Your <br />
                <span className="text-emerald-700">
                  Upcoming Celebration
                </span>
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base text-slate-700 font-normal leading-relaxed">
                Contact Raja directly for wedding menu planning, food tasting, or catering quotations at our Kathirkamam office in Puducherry.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Details & Booking Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Business Details & Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6 bg-slate-50 p-7 sm:p-8 rounded-3xl border border-emerald-900/15 shadow-sm">
              {/* Business Brand & Owner Medallion */}
              <div className="flex items-center space-x-4 pb-5 border-b border-emerald-900/10">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-blue-500/70 shadow-md bg-white shrink-0">
                  <Image
                    src={businessInfo.ownerImageUrl || '/images/Owner.jpeg'}
                    alt={`${businessInfo.name} Founder & Owner`}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>
                <div>
                  <span className="text-xs uppercase font-sans tracking-wide text-emerald-700 font-bold">
                    Catering Service
                  </span>
                  <h3 className="font-sans text-xl sm:text-2xl text-slate-900 font-bold leading-tight mt-0.5">
                    {businessInfo.name}
                  </h3>
                  <p className="font-sans text-sm text-emerald-800 font-bold mt-0.5">
                    Brand: {businessInfo.brandName}
                  </p>
                </div>
              </div>

              {/* Contact Person */}
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-full bg-blue-100 text-blue-800 border border-blue-300/60">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-sans text-slate-600 font-semibold">
                    Contact Name
                  </span>
                  <span className="font-sans text-lg sm:text-xl font-bold text-slate-900">
                    {businessInfo.contactName || 'Raja'}
                  </span>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start space-x-4 border-l-4 border-emerald-600 pl-4 py-1">
                <MapPin className="w-5 h-5 text-emerald-700 shrink-0 mt-1" />
                <div className="text-sm text-slate-800 font-normal leading-relaxed">
                  <p className="font-bold text-slate-900">Kitchen &amp; Office Address:</p>
                  <p>{businessInfo.address}</p>
                  <p className="text-emerald-800 font-sans text-xs sm:text-sm mt-1 font-semibold">
                    Landmark: {businessInfo.landmark}
                  </p>
                </div>
              </div>

              {/* Phone & Click to Call */}
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-full bg-emerald-100 text-emerald-800">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-sans text-slate-600 font-semibold">
                    Booking Phone Number
                  </span>
                  <a
                    href={`tel:${businessInfo.phone}`}
                    className="font-sans text-xl sm:text-2xl font-bold text-emerald-800 hover:underline"
                  >
                    +91 {businessInfo.phone}
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-full bg-emerald-100 text-emerald-800">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-sans text-slate-600 font-semibold">
                    WhatsApp Catering Enquiry
                  </span>
                  <button
                    onClick={handleWhatsAppDirect}
                    className="font-sans text-base sm:text-lg font-bold text-emerald-800 hover:text-emerald-700 flex items-center space-x-1"
                  >
                    <span>Chat on WhatsApp ({businessInfo.whatsapp})</span>
                  </button>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-center space-x-4 pt-3 border-t border-emerald-900/10">
                <div className="p-3 rounded-full bg-white text-slate-700 border border-emerald-900/10">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-xs sm:text-sm text-slate-700 font-normal">
                  <span className="block font-sans text-slate-900 font-bold">Working Hours:</span>
                  <p>Open 7 Days a Week • 6:00 AM – 10:00 PM</p>
                  <p className="text-emerald-800 font-semibold">Early morning function catering starts from 4:00 AM</p>
                </div>
              </div>
            </div>

            {/* Google Map */}
            <div className="rounded-3xl overflow-hidden border border-emerald-900/15 shadow-md h-64 sm:h-72 w-full relative">
              <iframe
                title="Kamalapriya Catering Service Location Map - Kathirkamam Puducherry"
                src="https://maps.google.com/maps?q=Kathirkamam%20Puducherry%20605009&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-emerald-500/30 text-xs text-emerald-900 font-sans font-bold shadow-sm">
                Kathirkamam, Puducherry – 605009
              </div>
            </div>
          </div>

          {/* Right Column: Catering Booking Enquiry Form */}
          <div className="lg:col-span-7 bg-white border border-emerald-900/15 rounded-3xl p-6 sm:p-10 shadow-xl">
            {submitSuccess ? (
              <div className="text-center py-12 space-y-6 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center border border-emerald-300">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-sans text-2xl sm:text-3xl text-slate-900 font-bold">
                    Thank You, {formData.name}!
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 font-normal max-w-md mx-auto">
                    Your catering enquiry for <span className="text-emerald-800 font-bold">{formData.eventType}</span> on <span className="text-emerald-800 font-bold">{formData.eventDate}</span> has been received. Raja and our catering team will contact you shortly at <span className="text-emerald-800 font-bold">{formData.phone}</span>.
                  </p>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    onClick={() => {
                      const msg = encodeURIComponent(
                        `Hello KR Catering, I just submitted an enquiry for ${formData.eventType} on ${formData.eventDate} for ${formData.guestsCount} guests. My name is ${formData.name}.`
                      );
                      window.open(`https://wa.me/91${businessInfo.whatsapp.replace(/[^0-9]/g, '')}?text=${msg}`, '_blank');
                    }}
                    className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-sans text-sm font-bold px-6 py-3.5 rounded-full transition-all shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Confirm via WhatsApp</span>
                  </button>

                  <button
                    onClick={() => {
                      setSubmitSuccess(false);
                      setFormData({
                        name: '',
                        phone: '',
                        email: '',
                        eventType: 'Wedding Catering',
                        eventDate: '',
                        guestsCount: 250,
                        message: '',
                      });
                    }}
                    className="text-sm font-sans text-slate-700 hover:text-emerald-800 py-3 px-4 underline font-semibold"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <span className="text-xs uppercase font-sans tracking-wide text-emerald-700 font-bold">
                    Catering Booking Form
                  </span>
                  <h3 className="font-sans text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                    Request a Catering Menu &amp; Price Quote
                  </h3>
                  <p className="text-sm text-slate-600 font-normal mt-1">
                    Share your event date, guest count, and dish preferences for a fast quote.
                  </p>
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-300 text-red-800 text-sm">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs sm:text-sm font-sans text-slate-800 font-bold">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. S. Ramanathan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-50 border border-emerald-900/20 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-600"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs sm:text-sm font-sans text-slate-800 font-bold">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9840123456"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-slate-50 border border-emerald-900/20 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs sm:text-sm font-sans text-slate-800 font-bold">
                      Event Type *
                    </label>
                    <select
                      value={formData.eventType}
                      onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                      className="w-full bg-slate-50 border border-emerald-900/20 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-emerald-600"
                    >
                      <option value="Wedding Catering">Wedding Catering</option>
                      <option value="Birthday Parties">Birthday Parties</option>
                      <option value="Engagement Functions">Engagement Functions</option>
                      <option value="Corporate Catering">Corporate Catering</option>
                      <option value="Housewarming Functions">Housewarming Functions</option>
                      <option value="Other Celebrations">Other Celebrations</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs sm:text-sm font-sans text-slate-800 font-bold flex items-center space-x-1.5">
                      <Calendar className="w-4 h-4 text-emerald-600" />
                      <span>Event Date *</span>
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.eventDate}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                      className="w-full bg-slate-50 border border-emerald-900/20 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs sm:text-sm font-sans text-slate-800 font-bold flex items-center space-x-1.5">
                      <Users className="w-4 h-4 text-emerald-600" />
                      <span>Number of Guests: {formData.guestsCount}</span>
                    </label>
                    <input
                      type="range"
                      min="50"
                      max="3000"
                      step="25"
                      value={formData.guestsCount}
                      onChange={(e) => setFormData({ ...formData, guestsCount: Number(e.target.value) })}
                      className="w-full accent-emerald-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-slate-600 font-sans font-medium">
                      <span>50</span>
                      <span>500</span>
                      <span>1,500</span>
                      <span>3,000+</span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs sm:text-sm font-sans text-slate-800 font-bold">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. name@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-50 border border-emerald-900/20 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-sans text-slate-800 font-bold">
                    Menu Requirements &amp; Venue Location
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. 24-item banana leaf lunch for wedding and evening dosa counter at Subbulakshmi Mahal."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-50 border border-emerald-900/20 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-sans text-sm font-bold py-4 px-6 rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Sending Enquiry...' : 'Submit Catering Enquiry'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
