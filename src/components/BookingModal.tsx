'use client';

import React, { useState, useEffect } from 'react';
import { X, Calendar, Send, CheckCircle2, MessageCircle, Utensils } from 'lucide-react';
import confetti from 'canvas-confetti';
import { BusinessInfo } from '@/types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  businessInfo?: BusinessInfo;
  businessPhone?: string;
  businessWhatsapp?: string;
  initialService?: string;
  prefilledService?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  businessInfo,
  businessWhatsapp = '6374781841',
  initialService,
  prefilledService,
}) => {
  const activeService = prefilledService || initialService || 'Wedding Catering';
  const whatsappNumber = businessInfo?.whatsapp || businessWhatsapp;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: activeService,
    eventDate: '',
    guestsCount: 300,
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (activeService) {
      setFormData((prev) => ({ ...prev, eventType: activeService }));
    }
  }, [activeService]);

  if (!isOpen) return null;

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
        throw new Error(err.error || 'Failed to submit booking enquiry');
      }

      setIsSuccess(true);
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#047857', '#2563eb', '#ffffff'],
      });
    } catch (err: any) {
      setErrorMsg(err.message || 'Error submitting form. Please call or WhatsApp directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppConfirm = () => {
    const text = encodeURIComponent(
      `Hello KR Catering! I would like to book catering for ${formData.eventType} on ${formData.eventDate} for ${formData.guestsCount} guests. My name is ${formData.name}.`
    );
    window.open(`https://wa.me/91${whatsappNumber.replace(/[^0-9]/g, '')}?text=${text}`, '_blank');
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-xl w-full bg-white border border-emerald-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl my-8 text-slate-900"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-500 hover:text-slate-900 bg-slate-100 rounded-full border border-emerald-900/10"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-8 space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center border border-emerald-300">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="font-sans text-2xl sm:text-3xl font-bold text-slate-900">
                Booking Request Received!
              </h3>
              <p className="text-sm sm:text-base text-slate-700 font-normal">
                Thank you, <strong className="text-emerald-800">{formData.name}</strong>. We have logged your request for{' '}
                <span className="text-emerald-800 font-bold">{formData.eventType}</span> on{' '}
                <span className="text-emerald-800 font-bold">{formData.eventDate}</span>.
              </p>
            </div>

            <div className="pt-2 space-y-3">
              <button
                onClick={handleWhatsAppConfirm}
                className="w-full flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-sans text-sm font-bold py-3.5 rounded-full transition-all shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Confirm on WhatsApp ({whatsappNumber})</span>
              </button>

              <button
                onClick={onClose}
                className="text-sm font-sans text-slate-600 hover:text-emerald-800 py-2 underline font-semibold"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1">
              <div className="flex items-center space-x-2 text-emerald-700 text-xs font-sans uppercase tracking-wide font-bold">
                <Utensils className="w-3.5 h-3.5" />
                <span>Reserve Catering Date</span>
              </div>
              <h3 className="font-sans text-2xl sm:text-3xl font-bold text-slate-900">
                Book KR Catering
              </h3>
              <p className="text-sm text-slate-600 font-normal">
                Tell us about your celebration in Puducherry and get a quick menu quote.
              </p>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-300 text-red-800 text-xs sm:text-sm">
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-xs sm:text-sm font-sans text-slate-800 font-bold">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. S. Ramanathan"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-50 border border-emerald-900/20 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs sm:text-sm font-sans text-slate-800 font-bold">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 6374781841"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-slate-50 border border-emerald-900/20 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-xs sm:text-sm font-sans text-slate-800 font-bold">
                  Celebration *
                </label>
                <select
                  value={formData.eventType}
                  onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                  className="w-full bg-slate-50 border border-emerald-900/20 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-600"
                >
                  <option value="Wedding Catering">Wedding Catering</option>
                  <option value="Birthday Parties">Birthday Parties</option>
                  <option value="Engagement Functions">Engagement Functions</option>
                  <option value="Corporate Catering">Corporate Catering</option>
                  <option value="Housewarming Functions">Housewarming Functions</option>
                  <option value="Other Celebrations">Other Celebrations</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-xs sm:text-sm font-sans text-slate-800 font-bold flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Event Date *</span>
                </label>
                <input
                  type="date"
                  required
                  value={formData.eventDate}
                  onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                  className="w-full bg-slate-50 border border-emerald-900/20 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs sm:text-sm font-sans text-slate-800 font-bold flex items-center justify-between">
                <span>Guest Count: {formData.guestsCount}</span>
                <span className="text-xs text-emerald-700 font-bold">50 to 5,000+ Guests</span>
              </label>
              <input
                type="range"
                min="50"
                max="2500"
                step="25"
                value={formData.guestsCount}
                onChange={(e) => setFormData({ ...formData, guestsCount: Number(e.target.value) })}
                className="w-full accent-emerald-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs sm:text-sm font-sans text-slate-800 font-bold">
                Special Requests or Venue in Puducherry
              </label>
              <textarea
                rows={2}
                placeholder="e.g. Wedding lunch + breakfast, Hall name, veg & non-veg requirements..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-slate-50 border border-emerald-900/20 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-600"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-sans text-sm font-bold py-3.5 rounded-full transition-all shadow-md flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? 'Sending Request...' : 'Confirm Booking Request'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
