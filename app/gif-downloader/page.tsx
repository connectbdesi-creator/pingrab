import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import Hero from '@/components/Hero';
import Prose from '@/components/Prose';
import FAQ from '@/components/FAQ';
import BreadcrumbsJsonLd from '@/components/BreadcrumbsJsonLd';
import { Repeat, Zap, MessageCircle, Layers } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Pinterest GIF Downloader: Save GIFs and Loops, Free',
  description:
    'Free Pinterest GIF downloader online. Save animated GIFs from any Pinterest pin with the loop, frame rate and transparency intact. No login, no watermark, no app.',
  alternates: { canonical: 'https://pingrab.click/gif-downloader' },
  openGraph: {
    title: 'Pinterest GIF Downloader — Free Online No Watermark',
    description:
      'Free online Pinterest GIF download with loop preserved. No login, no watermark.',
    url: 'https://pingrab.click/gif-downloader',
    images: ['/opengraph-image']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pinterest GIF Downloader — Free Online',
    description: 'Save animated GIFs from Pinterest with loop intact.',
    images: ['/opengraph-image']
  }
};

export default function GifDownloader() {
  return (
    <PageShell>
      <BreadcrumbsJsonLd
        items={[
          { name: 'Home', url: 'https://pingrab.click' },
          { name: 'Pinterest GIF Downloader', url: 'https://pingrab.click/gif-downloader' }
        ]}
      />
      <Hero
        title="Pinterest GIF"
        highlight="Download"
        subtitle="To download a GIF from Pinterest, copy the pin link from the Share menu, paste it above and tap Download. If Pinterest stored the GIF as a .gif you get that file; if it stored it as a silent looping video, PinGrab gives you the MP4."
        mode="gif"
      />

      <section className="max-w-6xl mx-auto px-4 py-14 md:py-20">
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-3">The real file Pinterest stores</h2>
        <p className="text-slate-600 text-center max-w-2xl mx-auto mb-10">
          Pinterest keeps some GIFs as .gif files and converts others to silent MP4 loops. PinGrab shows you whichever one exists.
        </p>
        <div className="grid md:grid-cols-4 gap-5">
          {[
            { icon: Repeat, title: 'Real loop', text: 'Endlessly looping animation, same as the creator exported.' },
            { icon: Zap, title: 'No re-encoding', text: 'Frame rate and frames are untouched, same as Pinterest serves them.' },
            { icon: Layers, title: 'GIF or MP4', text: 'You get whichever file Pinterest actually stores, with no re-encoding.' },
            { icon: MessageCircle, title: 'Chat-ready', text: 'Direct-paste into WhatsApp, Telegram, Slack, Discord.' }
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
        <h2>The Pinterest GIF download situation is… complicated</h2>
        <p>
          Here is something most downloaders will not tell you: Pinterest frequently re-encodes uploaded GIFs
          into silent MP4 videos because MP4 is dramatically smaller than GIF at the same visual quality.
          From the viewer's perspective the pin still looks like a GIF — it loops, it has no audio — but the
          actual underlying file is a video. PinGrab handles both cases.
        </p>
        <ul>
          <li><strong>True GIF pins:</strong> you get the original .gif file, unchanged.</li>
          <li><strong>GIF-as-MP4 pins:</strong> you get the looping MP4 that Pinterest stores. Convert it to .gif with the steps below if you need one.</li>
        </ul>

        <h3>Converting MP4 back to GIF</h3>
        <p>
          If you need a literal .gif extension (to send as a WhatsApp sticker or drop into a legacy forum),
          run the downloaded MP4 through a free converter like <strong>ezgif.com</strong>, <strong>cloudconvert.com</strong>
          or the <strong>ffmpeg</strong> one-liner{' '}
          <code>ffmpeg -i input.mp4 -vf fps=20 output.gif</code>. Quality will drop a little — GIF is an
          inefficient format — but you will have a true looping GIF again.
        </p>

        <h2>Why people download Pinterest GIFs</h2>
        <p>
          Pinterest has quietly become one of the richest GIF libraries on the internet. Makeup tutorial
          snippets, looping cooking steps, animated stickers by indie illustrators, vintage cartoon clips,
          workout form demos — all of it lives on Pinterest, often uploaded by the creators directly. Our GIF
          downloader exists so you can archive those loops before they disappear, or embed them in a
          presentation without the Pinterest chrome around them.
        </p>

        <h2>Best practices for Pinterest GIF download</h2>
        <ol>
          <li>Open the pin on its dedicated URL (not the board preview) for maximum fidelity.</li>
          <li>If multiple download buttons appear, pick the one marked "GIF" before any MP4 fallback.</li>
          <li>On iPhone, the file lands in the Files app. Open it and use Share to send or save it.</li>
          <li>Respect the creator: if you plan to republish the GIF, credit the original pinner.</li>
        </ol>

        <h2>GIF vs MP4: which should you keep?</h2>
        <p>
          If the loop is under five seconds and you need cross-platform compatibility (old Slack clients,
          email attachments, chat stickers), keep the GIF. If the loop is longer or needs to look crisp on a
          Retina display, keep the MP4 — it will be a fraction of the size at much higher quality. PinGrab
          lets you grab either so you do not have to pick in advance.
        </p>
      </Prose>

      <FAQ
        items={[
          { q: 'Why did my Pinterest GIF download save as .mp4?', a: 'Because Pinterest had already converted that GIF into a silent video for performance. The animation is identical — just in a video container.' },
          { q: 'How long can a Pinterest GIF be?', a: 'Pinterest does not publish a strict limit, but most GIF pins are under 10 seconds. PinGrab handles whatever length the pin contains.' },
          { q: 'Will the downloaded GIF work on iMessage?', a: 'Yes. iMessage accepts both true .gif files and .mp4 loops, so either format works as a reply sticker.' },
          { q: 'Is there a size limit on Pinterest GIF download?', a: 'PinGrab adds no limit. You get the file at the size Pinterest stores it.' },
          { q: 'Can I download a GIF and keep its transparency?', a: 'Only if the pin is stored as a true .gif with a transparent background. GIF supports on/off transparency, not soft edges, and the MP4 versions Pinterest makes have no transparency at all.' }
        ]}
      />
    </PageShell>
  );
}
