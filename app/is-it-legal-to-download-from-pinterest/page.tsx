import type { Metadata } from 'next';
import GuidePage from '@/components/GuidePage';

const PATH = '/is-it-legal-to-download-from-pinterest';
const TITLE = 'Is It Legal to Download Videos and Images from Pinterest?';
const ANSWER =
  'Saving a public Pinterest pin for your own personal reference is generally low risk, but the image or video still belongs to its creator. Reposting it, using it in ads or products, or claiming it as your own needs the creator\'s permission. Pinterest\'s own terms also limit downloading outside its features. This page is general information, not legal advice.';
const DESCRIPTION =
  'Saving a public pin for personal use is generally low risk; reposting or commercial use needs the creator\'s permission. What Pinterest\'s terms say.';

export const metadata: Metadata = {
  title: 'Is It Legal to Download from Pinterest? Personal vs Commercial Use',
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
      faq={[
        { q: 'Does Pinterest notify someone when I download their pin?', a: 'No. Pinterest does not tell creators when someone downloads a pin through a third-party tool. Saving a pin to a board inside Pinterest is different and can show in their notifications.' },
        { q: 'Can I use a Pinterest image on my website or Instagram?', a: 'Only with the creator\'s permission or a license, unless the image is clearly marked as free to use. Pinterest pins usually link to the original source, which is the place to check.' },
        { q: 'Is it legal to download Pinterest videos for a school project?', a: 'Using a short clip for teaching, commentary or study is often covered by fair use (US) or fair dealing (UK, Canada, Australia), but those rules depend on how much you use and why. Credit the creator.' },
        { q: 'Does Pinterest have its own download button?', a: 'Yes, for many images. In the Pinterest app, open the pin, tap the three-dot menu and choose Download image. Videos usually do not have this option.' }
      ]}
    >
      <h2>Who owns a Pinterest pin</h2>
      <p>
        Pinterest does not own most of what you see on it. The photographer, artist, brand or video maker who
        created the content keeps the copyright, even after it is pinned and re-pinned thousands of times.
        Downloading a file does not give you any rights to it.
      </p>

      <h2>Personal use vs public or commercial use</h2>
      <ul>
        <li><strong>Generally fine:</strong> keeping a recipe video for offline cooking, a mood board for your own project, reference images for drawing practice.</li>
        <li><strong>Needs care:</strong> school presentations and commentary. Fair use (US) and fair dealing (UK, Canada, Australia) may cover limited use, but not always.</li>
        <li><strong>Needs permission:</strong> reposting on social media, using in ads, selling prints or merchandise, or putting it on a website.</li>
      </ul>

      <h2>What Pinterest&apos;s terms say</h2>
      <p>
        Pinterest&apos;s Terms of Service ask users not to scrape or collect content in ways it has not
        authorised. That is a contract matter between you and Pinterest, separate from copyright. In practice,
        Pinterest acts against bulk scraping, not people saving the occasional pin, but you should know the
        rule exists.
      </p>

      <h2>How to get permission</h2>
      <ol>
        <li>Open the pin and follow its source link to the original website or profile.</li>
        <li>Contact the creator, say how and where you want to use the work, and ask for permission in writing.</li>
        <li>Credit them as they ask, usually with their name and a link.</li>
      </ol>

      <h2>Rights holders</h2>
      <p>
        If you own content and want PinGrab to block it, see our <a href="/dmca">DMCA page</a>.
      </p>
    </GuidePage>
  );
}
