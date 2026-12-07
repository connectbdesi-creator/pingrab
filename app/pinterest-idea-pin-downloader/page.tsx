import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import Hero from '@/components/Hero';
import Prose from '@/components/Prose';
import FAQ from '@/components/FAQ';
import BreadcrumbsJsonLd from '@/components/BreadcrumbsJsonLd';

const URL = 'https://pingrab.click/pinterest-idea-pin-downloader';

export const metadata: Metadata = {
  title: 'Pinterest Idea Pin Downloader: Save Every Page, Free',
  description:
    'Download Pinterest idea pins (formerly story pins). Paste the pin link and PinGrab lists every page as a separate video or image you can save. Free, no login, no watermark.',
  alternates: { canonical: URL },
  openGraph: {
    title: 'Pinterest Idea Pin Downloader',
    description: 'Save every page of a Pinterest idea pin as separate videos and images.',
    url: URL,
    images: ['/opengraph-image']
  }
};

export default function IdeaPinDownloader() {
  return (
    <PageShell>
      <BreadcrumbsJsonLd
        items={[
          { name: 'Home', url: 'https://pingrab.click' },
          { name: 'Idea Pin Downloader', url: URL }
        ]}
      />
      <Hero
        title="Pinterest Idea Pin"
        highlight="Downloader"
        subtitle="To download a Pinterest idea pin, copy its link from the Share menu, paste it above and tap Download. PinGrab lists every page of the idea pin as its own video or image, so you can save one page or all of them."
      />
      <Prose>
        <h2>What is an idea pin?</h2>
        <p>
          Idea pins (Pinterest first called them story pins) are multi-page pins: a recipe in five steps, a
          makeup tutorial in short clips, a craft project with photos for each stage. Each page can be a video
          or an image. Pinterest does not offer a way to save the whole thing.
        </p>

        <h2>How PinGrab handles idea pins</h2>
        <ul>
          <li>Every page with a video appears as its own MP4, with its size shown.</li>
          <li>Every page with an image appears as its own image, at the largest size Pinterest has.</li>
          <li>Pages are listed in the same order as in the pin.</li>
        </ul>
        <p>
          Text and stickers that Pinterest draws on top of a page are not part of the file, so they will not
          appear in your download.
        </p>

        <h2>Related tools</h2>
        <ul>
          <li><a href="/video-downloader">Pinterest video downloader</a></li>
          <li><a href="/image-downloader">Pinterest image downloader</a></li>
          <li><a href="/gif-downloader">Pinterest GIF downloader</a></li>
        </ul>
      </Prose>
      <FAQ
        items={[
          { q: 'Can I download all pages of an idea pin at once?', a: 'PinGrab shows every page on one screen, but each file is a separate download. Tap the button on each page you want.' },
          { q: 'Are story pins and idea pins the same thing?', a: 'Yes. Pinterest renamed story pins to idea pins. Both work with PinGrab.' },
          { q: 'Why is the text on my idea pin missing from the download?', a: 'Pinterest adds that text as an overlay when it plays the pin. It is not part of the underlying video or image file.' }
        ]}
      />
    </PageShell>
  );
}
