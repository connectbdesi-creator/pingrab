import Link from 'next/link';
import CookieSettingsLink from './CookieSettingsLink';

export default function Footer() {
  return (
    <footer className="mt-auto border-t bg-white">
      <div className="max-w-6xl mx-auto px-4 py-10 grid gap-8 md:grid-cols-5 text-sm">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-full bg-brand-500 text-white grid place-items-center font-bold">P</div>
            <span className="font-bold">PinGrab</span>
          </div>
          <p className="text-slate-600 max-w-sm">
            Free Pinterest downloader for videos, images, GIFs and idea pins. No login, no watermark.
          </p>
        </div>
        <div>
          <h2 className="font-semibold mb-3">Downloaders</h2>
          <ul className="space-y-2 text-slate-600">
            <li><Link prefetch={false} href="/video-downloader" className="hover:text-brand-600">Video Downloader</Link></li>
            <li><Link prefetch={false} href="/image-downloader" className="hover:text-brand-600">Image Downloader</Link></li>
            <li><Link prefetch={false} href="/gif-downloader" className="hover:text-brand-600">GIF Downloader</Link></li>
            <li><Link prefetch={false} href="/pinterest-idea-pin-downloader" className="hover:text-brand-600">Idea Pin Downloader</Link></li>
            <li><Link prefetch={false} href="/chrome-extension" className="hover:text-brand-600">Chrome Extension</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-semibold mb-3">Guides</h2>
          <ul className="space-y-2 text-slate-600">
            <li><Link prefetch={false} href="/how-to-download-pinterest-videos-on-iphone" className="hover:text-brand-600">On iPhone</Link></li>
            <li><Link prefetch={false} href="/how-to-download-pinterest-videos-on-android" className="hover:text-brand-600">On Android</Link></li>
            <li><Link prefetch={false} href="/how-to-download-pinterest-videos-on-pc" className="hover:text-brand-600">On PC and Mac</Link></li>
            <li><Link prefetch={false} href="/pinterest-download-not-working" className="hover:text-brand-600">Download not working?</Link></li>
            <li><Link prefetch={false} href="/is-it-legal-to-download-from-pinterest" className="hover:text-brand-600">Is it legal?</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-semibold mb-3">Company</h2>
          <ul className="space-y-2 text-slate-600">
            <li><Link prefetch={false} href="/about" className="hover:text-brand-600">About Us</Link></li>
            <li><Link prefetch={false} href="/contact" className="hover:text-brand-600">Contact</Link></li>
            <li><Link prefetch={false} href="/privacy" className="hover:text-brand-600">Privacy Policy</Link></li>
            <li><Link prefetch={false} href="/terms" className="hover:text-brand-600">Terms of Service</Link></li>
            <li><Link prefetch={false} href="/dmca" className="hover:text-brand-600">DMCA</Link></li>
            <li><Link prefetch={false} href="/disclaimer" className="hover:text-brand-600">Disclaimer</Link></li>
            <li><CookieSettingsLink /></li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-4 text-xs text-slate-500 flex flex-col md:flex-row justify-between gap-2">
          <div>© {new Date().getFullYear()} PinGrab. Not affiliated with Pinterest, Inc.</div>
          <div>Please credit creators when you reuse their work.</div>
        </div>
      </div>
    </footer>
  );
}
