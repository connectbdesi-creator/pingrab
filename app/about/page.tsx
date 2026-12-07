import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import Prose from '@/components/Prose';
import BreadcrumbsJsonLd from '@/components/BreadcrumbsJsonLd';

export const metadata: Metadata = {
  title: 'About',
  description:
    'What PinGrab is, how it works, how it is funded and its relationship with Pinterest.',
  alternates: { canonical: 'https://pingrab.click/about' },
  openGraph: {
    title: 'About',
    url: 'https://pingrab.click/about',
    images: ['/opengraph-image']
  }
};

export default function AboutPage() {
  return (
    <PageShell>
      <BreadcrumbsJsonLd
        items={[
          { name: 'Home', url: 'https://pingrab.click' },
          { name: 'About', url: 'https://pingrab.click/about' }
        ]}
      />
      <section className="bg-gradient-to-b from-brand-50 to-white py-12 md:py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">About PinGrab</h1>
          <p className="mt-4 text-slate-600 md:text-lg">
            A free, independent tool for saving public Pinterest pins.
          </p>
        </div>
      </section>

      <Prose>
        <h2>What PinGrab is</h2>
        <p>
          PinGrab is a small, independent web tool for saving public Pinterest pins: images, videos, GIFs and
          idea pins. It launched in 2026. You paste a pin link, PinGrab looks up the files Pinterest already
          serves for that pin, and you download the largest version available. There is no account, no app to
          install and no watermark.
        </p>

        <h2>What we care about</h2>
        <ul>
          <li><strong>Honest results.</strong> We show the actual size of each file so you know what you are getting. Pinterest sets the maximum quality; we cannot make a file bigger than the one the creator uploaded.</li>
          <li><strong>Privacy.</strong> No sign-up. We do not store the links you paste or the files you download. We use Google Analytics to count visits, as described in our <a href="/privacy">privacy policy</a>.</li>
          <li><strong>Respect for creators.</strong> Downloads are for personal use. Credit the creator, and ask before you reuse their work anywhere public.</li>
        </ul>

        <h2>Our relationship with Pinterest</h2>
        <p>
          PinGrab is not affiliated with or endorsed by Pinterest, Inc. It only works with pins that anyone can
          view without logging in, and it never bypasses logins or private boards. Rights holders can ask us to
          block specific content through our <a href="/dmca">DMCA page</a>.
        </p>

        <h2>How PinGrab is funded</h2>
        <p>
          PinGrab is free and currently shows no ads. If we add advertising later, it will be clearly marked and
          our privacy policy will say so first. Basic downloads will stay free.
        </p>

        <h2>Contact</h2>
        <p>
          Feedback, bug reports and partnership enquiries are welcome at{' '}
          <a href="mailto:hello@pingrab.click">hello@pingrab.click</a> or through our{' '}
          <a href="/contact">contact page</a>.
        </p>
      </Prose>
    </PageShell>
  );
}
