import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import Hero from '@/components/Hero';
import Prose from '@/components/Prose';
import FAQ from '@/components/FAQ';
import BreadcrumbsJsonLd from '@/components/BreadcrumbsJsonLd';
import { Monitor, Smartphone, Film, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Pinterest Video Downloader: Save MP4 with Sound, Free',
  description:
    'Free Pinterest video downloader online. Convert any Pinterest video to MP4 in HD — idea pins, story pins, reels supported. No login, no watermark, no app install needed.',
  alternates: { canonical: 'https://pingrab.click/video-downloader' },
  openGraph: {
    title: 'Pinterest Video Downloader — Free, MP4 HD, No Watermark',
    description:
      'Free online Pinterest video download to MP4 in HD. No login, no watermark, works on mobile and desktop.',
    url: 'https://pingrab.click/video-downloader',
    images: ['/opengraph-image']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pinterest Video Downloader — Free MP4 HD',
    description: 'Free Pinterest video download to MP4 in HD. No watermark.',
    images: ['/opengraph-image']
  }
};

export default function VideoDownloader() {
  return (
    <PageShell>
      <BreadcrumbsJsonLd
        items={[
          { name: 'Home', url: 'https://pingrab.click' },
          { name: 'Pinterest Video Downloader', url: 'https://pingrab.click/video-downloader' }
        ]}
      />
      <Hero
        title="Pinterest Video"
        highlight="Download"
        subtitle="To download a Pinterest video, copy the pin link from the Share menu, paste it above and tap Download. PinGrab finds the MP4 file Pinterest serves for that pin, usually 720p, and saves it with sound and no watermark. It works on iPhone, Android and desktop."
        mode="video"
      />

      <section className="max-w-6xl mx-auto px-4 py-14 md:py-20">
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-3">A Pinterest video downloader that keeps quality intact</h2>
        <p className="text-slate-600 text-center max-w-2xl mx-auto mb-10">
          PinGrab does not re-encode anything. You get the same MP4 file Pinterest plays in its own app.
        </p>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { icon: Film, title: 'Best MP4 available', text: 'PinGrab lists every MP4 Pinterest has for the pin, largest first. Most are 720p.' },
            { icon: Monitor, title: 'Desktop-ready MP4', text: 'Output is plain H.264 MP4 so it plays in Premiere, DaVinci, QuickTime and VLC instantly.' },
            { icon: Smartphone, title: 'Saves to camera roll', text: 'On iPhone, tap and hold the downloaded video to send it straight into Photos.' }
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
        <h2>How Pinterest video download works on PinGrab</h2>
        <p>
          Pinterest stores each video in a few versions: a streaming playlist (HLS) used by its player, and one
          or more plain MP4 files, usually at 720p. When you paste a video pin link, PinGrab reads the pin&apos;s
          data, skips the streaming playlist (it is not a playable file) and lists the MP4 versions, largest
          first. The file streams from Pinterest through our server straight to your device, with the original
          audio.
        </p>

        <h3>Supported Pinterest video formats</h3>
        <p>PinGrab handles every video surface Pinterest ships today:</p>
        <ul>
          <li><strong>Standard video pins</strong> — the short looping clips you see in the feed.</li>
          <li><strong>Idea pins / story pins</strong> — multi-page posts; each page with a video is downloadable separately.</li>
          <li><strong>Pins shared with pin.it short links</strong> — resolved to the full pin automatically.</li>
        </ul>

        <h3>What you can do with the downloaded file</h3>
        <p>
          Because the file is a plain MP4, you can use it anywhere: edit it in your video tool of choice,
          upload it to another platform (with the creator's permission), loop it in a digital signage
          display, or keep it for offline reference. The audio track — when the original has one — is
          preserved exactly.
        </p>

        <h2>Pinterest video download on mobile</h2>
        <p>
          On Android, PinGrab saves the MP4 straight to your Downloads folder where the Gallery app picks it
          up. On iPhone, Safari saves to the Files app; open the file, tap Share and choose &quot;Save Video&quot;
          to move it into Photos. Step-by-step guides with more detail:{' '}
          <a href="/how-to-download-pinterest-videos-on-iphone">iPhone</a> and{' '}
          <a href="/how-to-download-pinterest-videos-on-android">Android</a>.
        </p>

        <h2>Quality tiers explained</h2>
        <p>
          When you download, you will sometimes see multiple MP4 buttons for the same video. Here is what
          each one means:
        </p>
        <ul>
          <li><strong>V_720P:</strong> the standard 720p MP4. This is the one most people want.</li>
          <li><strong>V_EXP versions:</strong> smaller files for slow connections, when Pinterest has them.</li>
        </ul>
        <p>
          If you are unsure, just pick the largest resolution displayed next to the button — our UI shows
          width×height right on the card.
        </p>
      </Prose>

      <section className="bg-gradient-to-b from-white to-slate-50 py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-4xl font-bold text-center mb-10">What you can download</h2>
          <ul className="grid sm:grid-cols-2 gap-3">
            {[
              'Standard Pinterest feed videos',
              'Idea pins with multiple video pages',
              'Looping short-form clips',
              'Videos shared as pin.it links'
            ].map((t, i) => (
              <li key={i} className="flex items-center gap-2 p-4 rounded-xl bg-white border">
                <CheckCircle2 className="text-brand-500 shrink-0" size={18} /> <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FAQ
        items={[
          { q: 'Why is the downloaded video only 720p?', a: 'Pinterest serves most videos as 720p MP4 files, even when the creator uploaded something larger. No downloader can get a higher resolution than Pinterest makes available.' },
          { q: 'Can I download a video pin without audio?', a: 'Some creators upload muted videos; in that case the MP4 will also be silent. PinGrab never strips audio when it exists.' },
          { q: 'Does the video download work with pin.it short links?', a: 'Yes. We resolve the short link to the full pin URL server-side before extracting.' },
          { q: 'Why does my downloaded Pinterest video have no sound?', a: 'Many Pinterest videos are uploaded without audio, or use music Pinterest only plays inside its app. If the original pin is silent when you open it in a browser, the MP4 will be silent too.' },
          { q: 'Why did my download fail mid-way?', a: 'Usually a dropped connection, so retry the download. If it fails every time, see our guide to Pinterest downloads that do not work.' }
        ]}
      />
    </PageShell>
  );
}
