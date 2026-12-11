import type { Metadata } from 'next';
import GuidePage from '@/components/GuidePage';

const PATH = '/how-to-download-pinterest-videos-on-android';
const TITLE = 'How to Download Pinterest Videos on Android';
const ANSWER =
  'To download a Pinterest video on Android, tap Share on the pin and choose Copy link, open pingrab.click in Chrome, paste the link and tap Download, then tap the MP4 button. The video saves to your Downloads folder and shows up in Google Photos or your Gallery app. No app or login needed.';
const DESCRIPTION =
  'Download Pinterest videos on Android: copy the pin link, paste it into PinGrab in Chrome and tap MP4. It saves to Downloads and Gallery. No app needed.';

export const metadata: Metadata = {
  title: 'How to Download Pinterest Videos on Android (Free, No App)',
  description: DESCRIPTION,
  alternates: { canonical: `https://pingrab.click${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `https://pingrab.click${PATH}`, images: ['/opengraph-image'] }
};

export default function Page() {
  return (
    <GuidePage
      path={PATH}
      title={TITLE}
      answer={ANSWER}
      updated="2026-12-07"
      cta={{ href: '/video-downloader', label: 'Open the Pinterest video downloader' }}
      stepsHeading="Save a Pinterest video on Android in 5 steps"
      steps={[
        { name: 'Copy the pin link', text: 'In the Pinterest app, open the video pin, tap the Share icon and choose Copy link.' },
        { name: 'Open PinGrab in Chrome', text: 'Go to pingrab.click/video-downloader in Chrome or another browser. Avoid in-app browsers, which often block downloads.' },
        { name: 'Paste and tap Download', text: 'Long-press the box, choose Paste, then tap Download. PinGrab lists the MP4 versions it found, largest first.' },
        { name: 'Tap the MP4 button', text: 'The download starts right away. A notification appears when it finishes.' },
        { name: 'Find the video', text: 'Open the notification, or look in the Files app under Downloads. Google Photos shows it under Library, in the Download folder.' }
      ]}
      faq={[
        { q: 'Where do Pinterest downloads go on Android?', a: 'Into the Download folder on your phone\'s internal storage. Google Photos and most Gallery apps list that folder automatically.' },
        { q: 'Do I need an app to download Pinterest videos on Android?', a: 'No. PinGrab runs in Chrome, Samsung Internet, Firefox or any other browser.' },
        { q: 'The video is not in my Gallery. What now?', a: 'Open the Files app and check Downloads. If it is there, your Gallery app may take a minute to scan new files, or you can share it to Google Photos.' },
        { q: 'Can I download Pinterest videos on a Samsung phone?', a: 'Yes. The steps are the same in Samsung Internet or Chrome. Files land in My Files, under Downloads.' }
      ]}
    >
      <h2>Tips for Android</h2>
      <ul>
        <li><strong>Install PinGrab as a shortcut.</strong> In Chrome, tap the menu, then Add to Home screen.</li>
        <li><strong>Pick the right file.</strong> Each MP4 button shows the video&apos;s size. Most Pinterest videos are 720p.</li>
        <li><strong>Saving a GIF?</strong> Use the <a href="/gif-downloader">GIF downloader</a>. Pinterest stores many GIFs as short MP4 loops.</li>
      </ul>
      <p>
        Something not working? See <a href="/pinterest-download-not-working">why Pinterest downloads fail and how to fix them</a>.
      </p>
    </GuidePage>
  );
}
