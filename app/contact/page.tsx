import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import Prose from '@/components/Prose';
import BreadcrumbsJsonLd from '@/components/BreadcrumbsJsonLd';
import { Mail, Shield, FileText, MessageSquare } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with the PinGrab team. Segmented support, privacy, legal/DMCA and partnership emails. One inbox for everything: hello@pingrab.click',
  alternates: { canonical: 'https://pingrab.click/contact' },
  openGraph: {
    title: 'Contact PinGrab',
    url: 'https://pingrab.click/contact',
    images: ['/opengraph-image']
  }
};

export default function ContactPage() {
  return (
    <PageShell>
      <BreadcrumbsJsonLd
        items={[
          { name: 'Home', url: 'https://pingrab.click' },
          { name: 'Contact', url: 'https://pingrab.click/contact' }
        ]}
      />
      <section className="bg-gradient-to-b from-brand-50 to-white py-10 md:py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Contact us</h1>
          <p className="mt-3 text-slate-600">One inbox for everything: hello@pingrab.click</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-10">
        <div className="grid sm:grid-cols-2 gap-5">
          {[
            { icon: MessageSquare, title: 'Support and feedback', email: 'hello@pingrab.click', text: 'Bug reports, a pin that will not download, feature ideas.' },
            { icon: Shield, title: 'Privacy requests', email: 'hello@pingrab.click', text: 'Data access or deletion. Put "Privacy" in the subject.' },
            { icon: FileText, title: 'Copyright and DMCA', email: 'hello@pingrab.click', text: 'Takedown notices. Put "DMCA" in the subject.' },
            { icon: Mail, title: 'Partnerships and press', email: 'hello@pingrab.click', text: 'Integrations, press and other enquiries.' }
          ].map((c, i) => (
            <a
              key={i}
              href={`mailto:${c.email}`}
              className="p-6 rounded-2xl bg-white border hover:border-brand-300 hover:shadow-md transition block"
            >
              <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-500 grid place-items-center mb-4">
                <c.icon size={22} />
              </div>
              <h3 className="font-semibold text-lg">{c.title}</h3>
              <p className="text-slate-600 text-sm mt-1">{c.text}</p>
              <p className="text-brand-500 text-sm mt-3 font-medium">{c.email}</p>
            </a>
          ))}
        </div>
      </section>

      <Prose>
        <h2>Before you write</h2>
        <p>
          If a pin will not download, check that it is public (open it in a private browser window without
          logging in) and include the pin link in your email. That lets us reproduce the problem.
        </p>
        <h2>Response times</h2>
        <ul>
          <li>Support: usually within 2 business days.</li>
          <li>Privacy requests: within 30 days.</li>
          <li>DMCA notices: within 48 hours.</li>
        </ul>
      </Prose>
    </PageShell>
  );
}
