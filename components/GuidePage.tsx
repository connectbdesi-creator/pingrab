import Link from 'next/link';
import PageShell from './PageShell';
import Prose from './Prose';
import FAQ, { FAQItem } from './FAQ';
import BreadcrumbsJsonLd from './BreadcrumbsJsonLd';

const SITE = 'https://pingrab.click';

// Shared layout for how-to and help guides: H1, a short direct answer,
// numbered steps (with HowTo schema), free-form sections and an FAQ.
export default function GuidePage({
  path,
  title,
  answer,
  updated,
  steps,
  stepsHeading,
  children,
  faq,
  cta = { href: '/', label: 'Open the Pinterest downloader' }
}: {
  path: string;
  title: string;
  answer: string;
  updated: string;
  steps?: { name: string; text: string }[];
  stepsHeading?: string;
  children?: React.ReactNode;
  faq?: FAQItem[];
  cta?: { href: string; label: string };
}) {
  const url = `${SITE}${path}`;
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: answer,
    url,
    mainEntityOfPage: url,
    dateModified: updated,
    inLanguage: 'en',
    author: { '@id': `${SITE}/#org` },
    publisher: { '@id': `${SITE}/#org` }
  };
  const howTo = steps?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: title,
        description: answer,
        step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text }))
      }
    : null;

  return (
    <PageShell>
      <BreadcrumbsJsonLd
        items={[
          { name: 'Home', url: SITE },
          { name: title, url }
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      {howTo && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howTo) }} />}

      <section className="bg-gradient-to-b from-brand-50 to-white py-10 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">{title}</h1>
          <p className="mt-5 text-slate-700 md:text-lg leading-relaxed">{answer}</p>
          <p className="mt-3 text-sm text-slate-500">
            Updated {new Date(`${updated}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          <Link
            href={cta.href}
            className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold shadow-md shadow-brand-500/30"
          >
            {cta.label}
          </Link>
        </div>
      </section>

      <Prose>
        {steps?.length ? (
          <>
            <h2>{stepsHeading || 'Step by step'}</h2>
            <ol>
              {steps.map((s, i) => (
                <li key={i}>
                  <strong>{s.name}.</strong> {s.text}
                </li>
              ))}
            </ol>
          </>
        ) : null}
        {children}
      </Prose>

      {faq?.length ? <FAQ items={faq} /> : null}
    </PageShell>
  );
}
