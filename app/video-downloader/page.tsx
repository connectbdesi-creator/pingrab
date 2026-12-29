import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import Hero from '@/components/Hero';
import Prose from '@/components/Prose';
import FAQ from '@/components/FAQ';
import BreadcrumbsJsonLd from '@/components/BreadcrumbsJsonLd';
import { Monitor, Smartphone, Film } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Pinterest Video Downloader: Save MP4 with Sound, Free',
  description:
    'Free Pinterest video downloader. Save any public Pinterest video as an MP4 with sound, idea pins included. No login, no watermark, no app to install.',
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
        highlight="Downloader"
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
            { icon: Film, title: 'Best MP4 available', text: 'You get the largest MP4 Pinterest has for the pin. For most videos that is 720p.' },
            { icon: Monitor, title: 'Desktop-ready MP4', text: 'Output is plain H.264 MP4 so it plays in Premiere, DaVinci, QuickTime and VLC instantly.' },
            { icon: Smartphone, title: 'Saves to camera roll', text: 'On iPhone, open the file in the Files app, tap Share and choose Save Video.' }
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
        <h2>How to download a Pinterest video</h2>
        <ol>
          <li><strong>Copy the pin link.</strong> Open the video on Pinterest, tap Share and choose Copy link.</li>
          <li><strong>Paste it into PinGrab.</strong> A full pinterest.com link and a short pin.it link both work.</li>
          <li><strong>Tap Download, then the MP4 button.</strong> For most pins the width and height are shown next to the button.</li>
        </ol>
        <p>
          On Android the file goes to your Downloads folder and shows up in the gallery. On iPhone it goes to
          the Files app first. There are longer guides for{' '}
          <a href="/how-to-download-pinterest-videos-on-iphone">iPhone</a>,{' '}
          <a href="/how-to-download-pinterest-videos-on-android">Android</a> and{' '}
          <a href="/how-to-download-pinterest-videos-on-pc">PC and Mac</a>.
        </p>

        <h2>What quality you really get</h2>
        <p>
          On 29 December 2026 we measured the MP4 files behind 17 public video pins. Two pins shared the same
          video, so these are the results for 16 different videos:
        </p>
        <table className="w-full text-sm my-4 border-collapse">
          <thead>
            <tr className="text-left border-b">
              <th className="py-2 pr-4">What we measured</th>
              <th className="py-2">Result</th>
            </tr>
          </thead>
          <tbody className="text-slate-600">
            <tr className="border-b"><td className="py-2 pr-4">Resolution</td><td className="py-2">720p for 13 of 16. The other three were smaller: 576×1024, 404×720 and 240×240.</td></tr>
            <tr className="border-b"><td className="py-2 pr-4">Higher than 720p</td><td className="py-2">None, including videos Pinterest lists as 1080×1920.</td></tr>
            <tr className="border-b"><td className="py-2 pr-4">Sound</td><td className="py-2">13 of 16 had an audio track. The other three were silent files.</td></tr>
            <tr className="border-b"><td className="py-2 pr-4">Format</td><td className="py-2">H.264 MP4 every time.</td></tr>
            <tr><td className="py-2 pr-4">File size</td><td className="py-2">0.2 MB for a 5-second clip, up to 23 MB for 46 seconds.</td></tr>
          </tbody>
        </table>
        <p>
          Some downloaders advertise 1080p, 2K or 4K. In this sample Pinterest never gave us an MP4 larger than 720p.
        </p>

        <h2>Which Pinterest videos work</h2>
        <ul>
          <li><strong>Video pins</strong> from the feed, from search or from a board, one pin at a time.</li>
          <li><strong>Idea pins with several videos.</strong> Every page is listed with its own button. See the <a href="/pinterest-idea-pin-downloader">idea pin downloader</a>.</li>
          <li><strong>GIF-style loops.</strong> Pinterest often stores these as silent MP4 files. The <a href="/gif-downloader">GIF downloader</a> handles both kinds.</li>
        </ul>
        <p>
          Private pins, deleted pins, and whole boards or profiles do not work. If a public pin fails, go through{' '}
          <a href="/pinterest-download-not-working">the fixes for Pinterest downloads that do not work</a>.
        </p>

        <h2>How PinGrab gets the file</h2>
        <p>
          Pinterest keeps a streaming playlist for its own player and a plain MP4 next to it. PinGrab skips the
          playlist, which is not a playable file, and sends you the MP4 without converting it. Nothing is added to
          the video, so there is no PinGrab watermark. A logo the creator put in the video stays there.
        </p>
        <p>
          The creator still owns the video. Ask before you repost it, and read{' '}
          <a href="/is-it-legal-to-download-from-pinterest">what is allowed when you save from Pinterest</a>.
        </p>
      </Prose>

      <FAQ
        items={[
          { q: 'Why is the downloaded video only 720p?', a: 'Because 720p is the largest MP4 Pinterest gave us for every pin we measured, even when the creator uploaded 1080p. PinGrab passes that file on without shrinking it.' },
          { q: 'Can I download a video pin without audio?', a: 'Some creators upload muted videos; in that case the MP4 will also be silent. PinGrab never strips audio when it exists.' },
          { q: 'Does the video download work with pin.it short links?', a: 'Yes. Paste the pin.it link as it is and PinGrab opens the full pin for you.' },
          { q: 'Why does my downloaded Pinterest video have no sound?', a: 'Many Pinterest videos are uploaded without audio, or use music Pinterest only plays inside its app. If the original pin is silent when you open it in a browser, the MP4 will be silent too.' },
          { q: 'Why did my download fail mid-way?', a: 'Usually a dropped connection, so retry the download. If it fails every time, see our guide to Pinterest downloads that do not work.' }
        ]}
      />
    </PageShell>
  );
}
