import type { Metadata } from 'next';
import GuidePage from '@/components/GuidePage';

const PATH = '/how-to-download-pinterest-videos-on-iphone';
const TITLE = 'How to Download Pinterest Videos on iPhone';
const ANSWER =
  'To download a Pinterest video on iPhone, tap Share on the pin and choose Copy link, open pingrab.click in Safari, paste the link and tap Download. Safari saves the MP4 to the Files app. Open it there, tap Share and choose Save Video to put it in Photos. No app or login needed.';
const DESCRIPTION =
  'Download Pinterest videos on iPhone: copy the pin link, paste it into PinGrab in Safari, then save the MP4 from Files to Photos. No app or login needed.';

export const metadata: Metadata = {
  title: 'How to Download Pinterest Videos on iPhone (Save to Photos)',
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
      stepsHeading="Save a Pinterest video to your iPhone in 6 steps"
      steps={[
        { name: 'Copy the pin link', text: 'In the Pinterest app, open the video pin, tap the Share icon and choose Copy link. In Safari on pinterest.com, the link in the address bar works too.' },
        { name: 'Open PinGrab in Safari', text: 'Go to pingrab.click/video-downloader in Safari. Use Safari rather than an in-app browser, because in-app browsers often block downloads.' },
        { name: 'Paste and tap Download', text: 'Tap the box, choose Paste, then tap Download. PinGrab lists the MP4 versions it found, largest first.' },
        { name: 'Download the MP4', text: 'Tap the MP4 button. When Safari asks whether to download the file, tap Download.' },
        { name: 'Open the file', text: 'Tap the download arrow in Safari\'s address bar, or open the Files app and go to Downloads, then tap the video.' },
        { name: 'Save it to Photos', text: 'Tap the Share icon and choose Save Video. The video now appears in your Photos library.' }
      ]}
      faq={[
        { q: 'Do I need an app to download Pinterest videos on iPhone?', a: 'No. Safari and the built-in Files app are enough. PinGrab works in the browser, so there is nothing to install.' },
        { q: 'Where do Pinterest downloads go on iPhone?', a: 'Safari saves them to the Downloads folder in the Files app (On My iPhone or iCloud Drive, depending on your settings). Use Share then Save Video to copy the video into Photos.' },
        { q: 'Why does the video open in a new tab instead of downloading?', a: 'This happens in some in-app browsers and older iOS versions. Open pingrab.click in Safari, or long-press the MP4 button and choose Download Linked File.' },
        { q: 'Can I download Pinterest videos on iPad the same way?', a: 'Yes. The steps are the same in Safari on iPad.' },
        { q: 'Why is there no sound in my downloaded video?', a: 'If the pin plays silently in a web browser, the source file has no audio track. Some pins use music that Pinterest only plays inside its own app, and that audio is not part of the video file.' }
      ]}
    >
      <h2>Tips for iPhone</h2>
      <ul>
        <li><strong>Add PinGrab to your Home Screen.</strong> In Safari, tap Share, then Add to Home Screen. It then opens like an app.</li>
        <li><strong>Check the file size before you save.</strong> Each MP4 button shows the video&apos;s width and height. Most Pinterest videos are 720p.</li>
        <li><strong>Saving images instead?</strong> Use the <a href="/image-downloader">image downloader</a>. Images save straight to Photos when you long-press and choose Save to Photos.</li>
      </ul>
      <p>
        Something not working? See <a href="/pinterest-download-not-working">why Pinterest downloads fail and how to fix them</a>.
      </p>
    </GuidePage>
  );
}
