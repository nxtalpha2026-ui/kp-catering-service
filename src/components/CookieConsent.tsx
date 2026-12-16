'use client';

import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const CONSENT_COOKIE = 'kp_cookie_consent';
const PREFS_COOKIE = 'kp_cookie_prefs';

function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
  return match ? decodeURIComponent(match[1]) : null;
}

function setCookie(name: string, value: string, days = 180) {
  if (typeof document === 'undefined') return;
  const maxAge = days * 24 * 60 * 60;
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

export const CookieConsent: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!getCookie(CONSENT_COOKIE)) {
      setVisible(true);
    }

    const handleOpenSettings = () => setVisible(true);
    window.addEventListener('open-cookie-settings', handleOpenSettings);
    return () => window.removeEventListener('open-cookie-settings', handleOpenSettings);
  }, []);

  const handleAccept = () => {
    setCookie(CONSENT_COOKIE, 'accepted');
    setCookie(PREFS_COOKIE, JSON.stringify({ essential: true, analytics: true, personalization: true }));
    setVisible(false);
  };

  const handleDecline = () => {
    setCookie(CONSENT_COOKIE, 'essential');
    setCookie(PREFS_COOKIE, JSON.stringify({ essential: true, analytics: false, personalization: false }));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie Notice"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm z-50"
    >
      <div className="bg-slate-900 border border-slate-700 rounded-xl p-3.5 shadow-xl text-white">
        <div className="flex items-start justify-between gap-2">
          <p className="text-xs text-slate-200 leading-relaxed">
            We use cookies to improve your browsing and catering booking experience.
          </p>
          <button
            type="button"
            onClick={handleDecline}
            aria-label="Close cookie notice"
            className="text-slate-400 hover:text-white p-0.5 shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-2 mt-2.5">
          <button
            type="button"
            onClick={handleAccept}
            className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-3.5 py-1.5 rounded-lg transition-colors"
          >
            Accept
          </button>
          <button
            type="button"
            onClick={handleDecline}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 text-xs font-medium px-3.5 py-1.5 rounded-lg transition-colors"
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  );
};
