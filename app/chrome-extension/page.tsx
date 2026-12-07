import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import Prose from '@/components/Prose';
import FAQ from '@/components/FAQ';
import BreadcrumbsJsonLd from '@/components/BreadcrumbsJsonLd';
import { Chrome, Download, MousePointerClick, Keyboard, Eye } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Pinterest Downloader Chrome Extension (Free)',
  description:
    'Free PinGrab browser extension for Chrome, Edge and Brave. Adds a download button to every Pinterest pin so you can save images, videos and GIFs without copying links.',
  alternates: { canonical: 'https://pingrab.click/chrome-extension' },
  openGraph: {
    title: 'PinGrab Pinterest Downloader Extension',
    description: 'Adds a download button to every Pinterest pin. Free, no login.',
    url: 'https://pingrab.click/chrome-extension',
    images: ['/opengraph-image']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PinGrab Pinterest Downloader Extension',
    description: 'Adds a download button to every Pinterest pin.',
    images: ['/opengraph-image']
  }
};

export default function ChromeExtensionPage() {
  return (
    <PageShell>
      <BreadcrumbsJsonLd
        items={[
          { name: 'Home', url: 'https://pingrab.click' },
          { name: 'Chrome Extension', url: 'https://pingrab.click/chrome-extension' }
        ]}
      />
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
        <div className="max-w-5xl mx-auto px-4 py-14 md:py-24 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 text-brand-600 text-sm font-medium mb-6 border border-brand-100">
            <Chrome size={16} /> Free browser extension
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Pinterest downloader <span className="gradient-text">extension</span>
          </h1>
          <p className="mt-5 text-slate-600 md:text-lg max-w-2xl mx-auto">
            The PinGrab extension adds a download button to every pin on Pinterest. Click it and the pin opens
            in PinGrab with its download options ready, so you never copy and paste a link.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center items-center">
            <a
              href="/pingrab-extension.zip"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold shadow-lg shadow-brand-500/30"
            >
              <Download size={20} /> Download the extension (.zip)
            </a>
            <span className="text-sm text-slate-500">Chrome, Edge, Brave and Opera on desktop</span>
          </div>
          <p className="mt-4 text-sm text-slate-500 max-w-xl mx-auto">
            The Chrome Web Store listing is not live yet. Until it is, install the extension manually with the
            four steps below. It takes about a minute.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14 md:py-20">
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-10">What the extension does</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
          {[
            { icon: MousePointerClick, title: 'Button on every pin', text: 'A red download button appears when you hover a pin in your feed, on boards and on pin pages.' },
            { icon: Eye, title: 'Images, videos and GIFs', text: 'The pin opens in PinGrab, which lists every file it found so you can pick one.' },
            { icon: Keyboard, title: 'Alt + D shortcut', text: 'On an open pin page, press Alt + D to send that pin to PinGrab.' },
            { icon: Chrome, title: 'Pinterest only', text: 'It runs only on pinterest.com. It does not read other sites, your history or your passwords.' }
          ].map((f, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white border hover:border-brand-200 hover:shadow-md transition">
              <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-500 grid place-items-center mb-4">
                <f.icon size={22} />
              </div>
              <h3 className="font-semibold text-lg">{f.title}</h3>
              <p className="text-slate-600 mt-1 text-sm">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <Prose>
        <h2>How to install the PinGrab extension</h2>
        <ol>
          <li>Download the <a href="/pingrab-extension.zip">extension .zip file</a> and unzip it to a folder you will keep.</li>
          <li>Open <code>chrome://extensions</code> (Edge: <code>edge://extensions</code>) and turn on <strong>Developer mode</strong>.</li>
          <li>Click <strong>Load unpacked</strong> and choose the unzipped folder.</li>
          <li>Open Pinterest and hover any pin. The red PinGrab button appears in the top-right corner of the pin.</li>
        </ol>
        <p>
          Chrome may show a reminder that a developer-mode extension is installed. That is normal for
          extensions installed outside the Chrome Web Store.
        </p>

        <h2>How it works</h2>
        <p>
          When you click the button, the extension opens pingrab.click in a new tab with that pin&apos;s link
          already filled in. PinGrab then fetches the pin and shows each image, video or GIF with its size, and
          you choose what to save. The extension itself does not download files or send data anywhere except
          to open that tab.
        </p>

        <h2>Permissions</h2>
        <p>
          The extension asks for access to <strong>pinterest.com</strong> and <strong>pinimg.com</strong> (to
          place the button and read the pin link), plus <strong>activeTab</strong> and <strong>scripting</strong>
          for the toolbar button and keyboard shortcut. Mobile browsers do not support extensions; on a phone,
          use the <a href="/">PinGrab website</a> instead.
        </p>
      </Prose>

      <FAQ
        items={[
          { q: 'Is the PinGrab extension free?', a: 'Yes. The extension and the website are free, with no account.' },
          { q: 'Is the PinGrab extension on the Chrome Web Store?', a: 'Not yet. Until the listing is live you can install it manually from the .zip file on this page using Developer mode.' },
          { q: 'Does it work on Microsoft Edge, Brave or Opera?', a: 'Yes. Any Chromium-based desktop browser can load it. Firefox and Safari are not supported.' },
          { q: 'Does it work on iPhone or Android?', a: 'No. Mobile browsers do not run extensions. Use pingrab.click in Safari or Chrome on your phone instead.' },
          { q: 'Does the extension track me?', a: 'No. It has no analytics. It only runs on pinterest.com and opens pingrab.click when you click its button.' }
        ]}
      />
    </PageShell>
  );
}
