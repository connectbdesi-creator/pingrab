import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import Prose from '@/components/Prose';
import BreadcrumbsJsonLd from '@/components/BreadcrumbsJsonLd';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How PinGrab collects, uses and protects your data. Our full privacy policy with GDPR/CCPA disclosures.',
  alternates: { canonical: 'https://pingrab.click/privacy' },
  openGraph: {
    title: 'Privacy Policy — PinGrab',
    url: 'https://pingrab.click/privacy',
    images: ['/opengraph-image']
  },
  robots: { index: true, follow: true }
};

export default function PrivacyPage() {
  return (
    <PageShell>
      <BreadcrumbsJsonLd
        items={[
          { name: 'Home', url: 'https://pingrab.click' },
          { name: 'Privacy Policy', url: 'https://pingrab.click/privacy' }
        ]}
      />
      <section className="bg-gradient-to-b from-brand-50 to-white py-10 md:py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Privacy Policy</h1>
          <p className="mt-3 text-slate-600">Last updated: December 7, 2026</p>
        </div>
      </section>

      <Prose>
        <p>
          This Privacy Policy explains how PinGrab ("we", "us", "our") collects, uses and shares information
          when you use <strong>pingrab.click</strong> and the PinGrab browser extension (collectively the
          "Service"). By using the Service you agree to the practices described here.
        </p>

        <h2>1. Information we collect</h2>
        <h3>1.1 Information you provide</h3>
        <p>
          The Service does not require an account. The only data you actively provide is the Pinterest URL
          you paste into the downloader. It is used to fetch that pin&apos;s media and is not saved to any
          database by PinGrab.
        </p>
        <h3>1.2 Information collected automatically</h3>
        <ul>
          <li><strong>Server logs:</strong> Our hosting provider (Hostinger) records standard request data such as IP address, browser, time and the page requested. These logs are used to keep the Service running and to stop abuse, and are kept only as long as the provider retains them.</li>
          <li><strong>Analytics:</strong> We use Google Analytics 4 to count visits, see which pages are used and whether downloads succeed. Google Analytics sets cookies and receives your IP address, browser and device details, and general location. Visitors in the UK, EU and Switzerland are asked for consent first, and analytics cookies are only set if they accept.</li>
          <li><strong>Consent choice:</strong> We store your cookie choice in your browser&apos;s local storage so we do not ask again.</li>
        </ul>

        <h2>2. How we use information</h2>
        <ul>
          <li>To provide the Service, that is, to fetch and deliver the media you request.</li>
          <li>To understand which pages and features are used, and how often downloads fail.</li>
          <li>To detect and prevent abuse and violations of our Terms.</li>
          <li>To comply with legal obligations.</li>
        </ul>

        <h2>3. Advertising</h2>
        <p>
          PinGrab does not show ads at the moment. If we add advertising (for example Google AdSense), we will
          update this policy before it goes live and ask for consent where the law requires it.
        </p>

        <h2>4. Cookies</h2>
        <ul>
          <li><strong>Analytics cookies</strong> set by Google Analytics (names starting with <code>_ga</code>), used to tell visits apart. In the UK, EU and Switzerland these are only set after you click Accept.</li>
        </ul>
        <p>
          You can change your choice at any time with the &quot;Cookie settings&quot; link in the footer, or
          block cookies in your browser settings. You can also install the{' '}
          <a href="https://tools.google.com/dlpage/gaoptout">Google Analytics opt-out add-on</a>.
        </p>

        <h2>5. Data retention</h2>
        <p>
          Pinterest URLs and downloaded files are not stored by PinGrab. Files stream from Pinterest through our
          server to your device and are not kept. Google Analytics data is kept for 14 months, after which
          Google deletes it.
        </p>

        <h2>6. Data sharing</h2>
        <p>We share data only with:</p>
        <ul>
          <li><strong>Hostinger</strong>, which hosts the Service.</li>
          <li><strong>Google</strong>, which provides Google Analytics.</li>
          <li><strong>Law enforcement</strong> when legally required.</li>
        </ul>
        <p>We never sell personal information.</p>

        <h2>7. Your rights</h2>
        <p>
          If you are in the UK, EU, California or another place with data protection laws, you can ask to
          access or delete your personal data and can withdraw consent at any time. Email{' '}
          <a href="mailto:hello@pingrab.click">hello@pingrab.click</a> and we will reply within 30 days.
        </p>

        <h2>8. Children</h2>
        <p>
          The Service is not directed to children under 13. We do not knowingly collect personal data from
          children. If you believe a child has submitted personal data, contact us and we will delete it.
        </p>

        <h2>9. International transfers</h2>
        <p>
          Our hosting and analytics providers may process data in countries other than yours, including the
          United States. Google relies on the EU-US Data Privacy Framework for these transfers.
        </p>

        <h2>10. Changes to this policy</h2>
        <p>
          We will update the date at the top of this page whenever this policy changes.
        </p>

        <h2>11. Contact</h2>
        <p>
          Privacy questions: <a href="mailto:hello@pingrab.click">hello@pingrab.click</a>
        </p>
      </Prose>
    </PageShell>
  );
}
