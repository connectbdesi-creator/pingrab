import type { Metadata } from 'next';
import GuidePage from '@/components/GuidePage';

const PATH = '/how-to-download-pinterest-videos-on-pc';
const TITLE = 'How to Download Pinterest Videos on PC and Mac';
const ANSWER =
  'To download a Pinterest video on a Windows PC or Mac, open the pin on pinterest.com, copy the link from the address bar, paste it into pingrab.click and click Download, then click the MP4 button. The file saves to your Downloads folder. It works in Chrome, Edge, Safari and Firefox with no software to install.';
const DESCRIPTION =
  'Download Pinterest videos on Windows or Mac: copy the pin URL, paste it into PinGrab and click MP4. Works in Chrome, Edge, Safari and Firefox, no software.';

export const metadata: Metadata = {
  title: 'How to Download Pinterest Videos on PC and Mac',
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
      stepsHeading="Save a Pinterest video on a computer in 4 steps"
      steps={[
        { name: 'Open the pin', text: 'On pinterest.com, click the video so it opens on its own page. The address should contain /pin/ followed by a number.' },
        { name: 'Copy the link', text: 'Click the address bar and copy the link (Ctrl + C on Windows, Cmd + C on Mac). The Share button\'s Copy link option works too.' },
        { name: 'Paste it into PinGrab', text: 'Open pingrab.click/video-downloader, paste the link (Ctrl + V or Cmd + V) and click Download.' },
        { name: 'Save the MP4', text: 'Click the MP4 button on the largest version. The file goes to your Downloads folder.' }
      ]}
      faq={[
        { q: 'Can I download Pinterest videos without software?', a: 'Yes. PinGrab runs in your browser. There is also an optional browser extension that adds a download button to every pin.' },
        { q: 'What format are Pinterest videos saved in?', a: 'MP4 (H.264), which plays in Windows Media Player, QuickTime, VLC and every video editor.' },
        { q: 'Why did my browser open the video instead of saving it?', a: 'Right-click the MP4 button and choose Save link as, or check that pop-ups and downloads are allowed for pingrab.click.' }
      ]}
    >
      <h2>Faster: use the browser extension</h2>
      <p>
        If you save pins often on a computer, the <a href="/chrome-extension">PinGrab extension</a> adds a
        download button to every pin on Pinterest, so you can skip copying links. It works in Chrome, Edge,
        Brave and Opera.
      </p>
    </GuidePage>
  );
}
