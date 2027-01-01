import PageShell from '@/components/PageShell';
import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import Features from '@/components/Features';
import FAQ from '@/components/FAQ';
import Prose from '@/components/Prose';
import Link from 'next/link';
import { Video, Image as ImageIcon, Film, Chrome, ArrowRight } from 'lucide-react';

export default function HomePage() {
  return (
    <PageShell>
      <Hero
        title="Pinterest"
        highlight="Downloader"
        subtitle="Paste a Pinterest pin link and download its video, image or GIF in seconds. PinGrab saves Pinterest videos as MP4 with sound and images at the largest size Pinterest has. Free, no login, no watermark, on iPhone, Android and desktop."
      />

      <section className="max-w-6xl mx-auto px-4 py-14 md:py-20">
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-3">Pick your Pinterest download tool</h2>
        <p className="text-slate-600 text-center max-w-2xl mx-auto mb-10">
          Each tool is tuned for its format so you always get the cleanest, highest-resolution file.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { href: '/video-downloader', icon: Video, title: 'Pinterest Video Downloader', text: 'Save Pinterest videos as MP4 in HD.' },
            { href: '/image-downloader', icon: ImageIcon, title: 'Pinterest Image Downloader', text: 'Download Pinterest photos in original size.' },
            { href: '/gif-downloader', icon: Film, title: 'Pinterest GIF Downloader', text: 'Grab animated GIFs keeping the loop intact.' },
            { href: '/chrome-extension', icon: Chrome, title: 'Chrome Extension', text: 'One-click downloads inside Pinterest.' }
          ].map((c, i) => (
            <Link
              key={i}
              href={c.href}
              className="group p-6 rounded-2xl bg-white border hover:border-brand-300 hover:shadow-xl transition"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-500 grid place-items-center mb-4 group-hover:bg-brand-500 group-hover:text-white transition">
                <c.icon size={24} />
              </div>
              <h3 className="font-semibold text-lg">{c.title}</h3>
              <p className="text-sm text-slate-600 mt-1">{c.text}</p>
              <div className="mt-4 text-brand-500 text-sm font-medium flex items-center gap-1">
                Open <ArrowRight size={14} className="group-hover:translate-x-1 transition" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <HowItWorks subject="pin" />
      <Features />

      <Prose>
        <h2>The easiest way to download from Pinterest</h2>
        <p>
          Pinterest is where millions of creators share mood boards, tutorials, recipes and short videos every
          day — but the platform does not give you a straightforward way to save those pins offline. PinGrab
          was built to close that gap. Paste a pin link and PinGrab finds the largest file Pinterest offers
          and passes it on without re-encoding or a watermark. For images that is usually the original
          upload. For videos it is usually a 720p MP4, even when the creator uploaded 1080p.
        </p>
        <p>
          A screenshot or screen recording makes a new, often softer copy. PinGrab saves the file Pinterest
          itself serves, so text on infographic images stays sharp and GIFs keep their loop.
        </p>

        <h2>What makes PinGrab different</h2>
        <p>
          A lot of Pinterest downloaders feel the same: a plain input box, three banner ads, and a download
          that silently drops to 480p. We took a different path. PinGrab focuses on three things: quality,
          speed and trust. Every download is streamed through a privacy-respecting proxy that strips nothing
          and adds nothing — no transcoding, no re-encoding, no tracking pixels embedded in the file.
        </p>
        <ul>
          <li><strong>Largest image first:</strong> we ask Pinterest for the original upload and use a smaller copy only when the original is missing.</li>
          <li><strong>Streaming downloads:</strong> large video files begin saving the moment bytes arrive — no multi-minute "processing" wait.</li>
          <li><strong>Zero account friction:</strong> no sign-up, no captcha on normal use, no mailing list.</li>
        </ul>

        <h2>Who uses PinGrab</h2>
        <p>
          Designers archive inspiration boards so their references survive a Pinterest account deletion.
          Teachers save craft tutorials for offline classroom display. Wedding planners collect venue
          reference shots for mood decks. Marketers pull reference footage for brand presentations. PinGrab
          fits anywhere a Pinterest pin is valuable but a web page is not enough.
        </p>

        <h2>What you can download from Pinterest</h2>
        <table className="w-full text-sm my-4 border-collapse">
          <thead>
            <tr className="text-left border-b">
              <th className="py-2 pr-4">Pin type</th>
              <th className="py-2 pr-4">File you get</th>
              <th className="py-2">Typical quality</th>
            </tr>
          </thead>
          <tbody className="text-slate-600">
            <tr className="border-b"><td className="py-2 pr-4">Video pin</td><td className="py-2 pr-4">MP4 with sound (if the pin has audio)</td><td className="py-2">720p</td></tr>
            <tr className="border-b"><td className="py-2 pr-4">Image pin</td><td className="py-2 pr-4">JPG, PNG or WebP</td><td className="py-2">Original upload size</td></tr>
            <tr className="border-b"><td className="py-2 pr-4">GIF pin</td><td className="py-2 pr-4">GIF, or a looping MP4 if Pinterest converted it</td><td className="py-2">As uploaded</td></tr>
            <tr><td className="py-2 pr-4">Idea pin</td><td className="py-2 pr-4">One file per page (video or image)</td><td className="py-2">720p video, original images</td></tr>
          </tbody>
        </table>
        <p>
          Not supported: private or secret boards, deleted pins, and whole boards or profiles at once.
        </p>

        <h2>How to download Pinterest videos on your phone or computer</h2>
        <ul>
          <li><strong>iPhone and iPad:</strong> copy the pin link, paste it here in Safari, tap Download. The file goes to the Files app; tap Share, then Save Video. <a href="/how-to-download-pinterest-videos-on-iphone">Full iPhone guide</a>.</li>
          <li><strong>Android:</strong> copy the pin link, paste it here in Chrome, tap the MP4 button. It saves to Downloads and shows in Google Photos. <a href="/how-to-download-pinterest-videos-on-android">Full Android guide</a>.</li>
          <li><strong>Windows and Mac:</strong> copy the link from the address bar, paste it here, click Download. <a href="/how-to-download-pinterest-videos-on-pc">Full PC and Mac guide</a>, or install the <a href="/chrome-extension">browser extension</a>.</li>
        </ul>
      </Prose>

      <FAQ
        items={[
          { q: 'What is PinGrab?', a: 'PinGrab at pingrab.click is a free website that downloads videos, images, GIFs and idea pins from a public Pinterest pin link. It is independent and not affiliated with Pinterest. Apps and other websites with the same or a similar name are separate products.' },
          { q: 'Is PinGrab safe to use?', a: 'On pingrab.click you do not install anything, create an account or enter your Pinterest password. The links you paste and the files you download are not stored. The site uses Google Analytics to count visits, and visitors in the UK, EU and Switzerland are asked first. This answer covers pingrab.click only, not apps with a similar name.' },
          { q: 'Is PinGrab completely free?', a: 'Yes. Every download is free, with no sign-up and no daily limit.' },
          { q: 'Is there a PinGrab app?', a: 'PinGrab has no app of its own in the App Store or Google Play, and you do not need one. Open pingrab.click in Safari, Chrome or any phone browser, paste the pin link and tap Download. On a computer you can also add the PinGrab Chrome extension.' },
          { q: 'What Pinterest URLs does it accept?', a: 'Any pin URL from pinterest.com, country domains like pinterest.co.uk or in.pinterest.com, and short pin.it share links.' },
          { q: 'How do I download a video from Pinterest?', a: 'Open the pin, tap Share and choose Copy link, paste the link into PinGrab and tap Download, then tap the MP4 button. It works in any browser on iPhone, Android and desktop.' },
          { q: 'Why does my downloaded Pinterest video have no sound?', a: 'If the pin plays silently in a web browser, the source file has no audio. Some pins use music that Pinterest only plays inside its app, and that audio is not part of the file.' },
          { q: 'Can I download a whole Pinterest board?', a: 'No. PinGrab saves one pin at a time. Idea pins with several pages show every page at once.' },
          { q: 'Does Pinterest notify the creator when I download?', a: 'No. PinGrab fetches the file from Pinterest itself, so the creator gets no notification.' },
          { q: 'Is it legal to download from Pinterest?', a: 'Saving a public pin for personal reference is generally low risk, but the creator keeps the copyright. Reposting or commercial use needs their permission. See our guide on downloading from Pinterest legally.' },
          { q: 'Can I download private or secret boards?', a: 'No. PinGrab only works with pins that are publicly viewable without logging in.' }
        ]}
      />
    </PageShell>
  );
}
