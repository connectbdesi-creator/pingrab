import Link from 'next/link';
import PageShell from '@/components/PageShell';

export const metadata = { title: 'Page not found', robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <PageShell>
      <section className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Page not found</h1>
        <p className="mt-4 text-slate-600">That page does not exist. Try one of these instead:</p>
        <ul className="mt-8 grid sm:grid-cols-2 gap-3 text-left">
          {[
            { href: '/', label: 'Pinterest downloader' },
            { href: '/video-downloader', label: 'Pinterest video downloader' },
            { href: '/image-downloader', label: 'Pinterest image downloader' },
            { href: '/gif-downloader', label: 'Pinterest GIF downloader' },
            { href: '/pinterest-download-not-working', label: 'Download not working?' },
            { href: '/contact', label: 'Contact us' }
          ].map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="block p-4 rounded-xl bg-white border hover:border-brand-300">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
