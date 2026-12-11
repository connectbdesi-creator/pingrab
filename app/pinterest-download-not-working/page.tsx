import type { Metadata } from 'next';
import GuidePage from '@/components/GuidePage';

const PATH = '/pinterest-download-not-working';
const TITLE = 'Pinterest Download Not Working? 8 Fixes';
const ANSWER =
  'Most failed Pinterest downloads come from one of four things: the link is for a board or profile instead of a single pin, the pin is private or deleted, you are using an in-app browser that blocks downloads, or the pin has no video file. Copy the link of one public pin, open pingrab.click in Safari or Chrome, and try again.';
const DESCRIPTION =
  'Pinterest download not working? It is usually a board link, a private or deleted pin, an in-app browser or a pin with no video. 8 fixes that work.';

export const metadata: Metadata = {
  title: 'Pinterest Video or Image Download Not Working? 8 Fixes',
  description: DESCRIPTION,
  alternates: { canonical: `https://pingrab.click${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `https://pingrab.click${PATH}`, images: ['/opengraph-image'] }
};

export default function Page() {
  return (
    <GuidePage path={PATH} title={TITLE} answer={ANSWER} updated="2026-12-07">
      <h2>1. You copied a board or profile link</h2>
      <p>
        PinGrab downloads one pin at a time. A pin link contains <code>/pin/</code> followed by a number, for
        example <code>pinterest.com/pin/123456789/</code>, or is a <code>pin.it</code> short link. Board links
        (<code>pinterest.com/username/board-name/</code>) and profile links will not work. Open the pin itself,
        then copy its link.
      </p>

      <h2>2. The pin is private, secret or deleted</h2>
      <p>
        Open the pin in a private or incognito window without logging in. If you cannot see it there, PinGrab
        cannot see it either. Pins on secret boards and deleted pins cannot be downloaded.
      </p>

      <h2>3. You are in an in-app browser</h2>
      <p>
        Browsers built into Instagram, Facebook, TikTok and other apps often block file downloads. Open
        pingrab.click in Safari (iPhone) or Chrome (Android) instead.
      </p>

      <h2>4. The pasted text includes extra words</h2>
      <p>
        Sharing from the Pinterest app sometimes copies a sentence plus the link. Delete everything except the
        link that starts with <code>https://</code>.
      </p>

      <h2>5. The pin is an image, not a video</h2>
      <p>
        If the video downloader says it found no videos, the pin may be a still image or a GIF. Try the{' '}
        <a href="/image-downloader">image downloader</a> or the <a href="/gif-downloader">GIF downloader</a>, or
        the <a href="/">main downloader</a>, which shows every file type at once.
      </p>

      <h2>6. The video has no sound</h2>
      <p>
        If the pin plays without sound in a web browser, the file itself has no audio. Some pins use music that
        Pinterest only plays inside its app; that audio is not part of the downloadable file.
      </p>

      <h2>7. The file opened in a new tab instead of saving</h2>
      <p>
        On iPhone, long-press the download button and choose Download Linked File. On a computer, right-click
        it and choose Save link as.
      </p>

      <h2>8. Pinterest is temporarily refusing requests</h2>
      <p>
        Pinterest sometimes limits automated requests for a few minutes. Wait a moment and try again. If one
        public pin fails every time, email the pin link to{' '}
        <a href="mailto:hello@pingrab.click">hello@pingrab.click</a> so we can check it.
      </p>

      <h2>Device guides</h2>
      <ul>
        <li><a href="/how-to-download-pinterest-videos-on-iphone">Download Pinterest videos on iPhone</a></li>
        <li><a href="/how-to-download-pinterest-videos-on-android">Download Pinterest videos on Android</a></li>
        <li><a href="/how-to-download-pinterest-videos-on-pc">Download Pinterest videos on PC and Mac</a></li>
      </ul>
    </GuidePage>
  );
}
