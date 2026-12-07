'use client';

import { useEffect, useState } from 'react';

// Visitors in the UK, EU/EEA and Switzerland must opt in before analytics
// cookies are set. We guess the region from the browser time zone (no IP
// lookup) and show the banner only there. Everyone else gets analytics by
// default, matching the gtag consent defaults set in app/layout.tsx.
const KEY = 'pg-consent';

function needsConsent() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    return tz.startsWith('Europe/') || tz === 'Atlantic/Reykjavik' || tz === 'Atlantic/Canary' || tz === 'Atlantic/Madeira' || tz === 'Atlantic/Azores';
  } catch {
    return false;
  }
}

function update(granted: boolean) {
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  w.gtag?.('consent', 'update', { analytics_storage: granted ? 'granted' : 'denied' });
}

export default function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved === 'granted' || saved === 'denied') {
      update(saved === 'granted');
    } else if (needsConsent()) {
      setOpen(true);
    }
    const reopen = () => setOpen(true);
    window.addEventListener('pingrab:consent', reopen);
    return () => window.removeEventListener('pingrab:consent', reopen);
  }, []);

  function choose(granted: boolean) {
    localStorage.setItem(KEY, granted ? 'granted' : 'denied');
    update(granted);
    setOpen(false);
  }

  if (!open) return null;
  return (
    <div role="dialog" aria-label="Cookie consent" className="fixed bottom-0 inset-x-0 z-50 p-3 md:p-4">
      <div className="max-w-3xl mx-auto bg-white border border-slate-200 shadow-2xl rounded-2xl p-4 md:p-5 flex flex-col md:flex-row gap-3 md:items-center">
        <p className="text-sm text-slate-700 flex-1">
          We use Google Analytics cookies to count visits and see whether downloads work. No ads, no selling
          data. <a href="/privacy" className="underline">Privacy policy</a>
        </p>
        <div className="flex gap-2 shrink-0">
          <button onClick={() => choose(false)} className="px-4 py-2 rounded-xl border text-sm font-medium hover:bg-slate-50">
            Decline
          </button>
          <button onClick={() => choose(true)} className="px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium">
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
