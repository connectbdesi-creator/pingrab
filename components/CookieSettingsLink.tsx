'use client';

export default function CookieSettingsLink() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('pingrab:consent'))}
      className="hover:text-brand-600 text-left"
    >
      Cookie settings
    </button>
  );
}
