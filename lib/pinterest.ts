export type MediaItem = {
  type: 'image' | 'video' | 'gif';
  url: string;
  width?: number;
  height?: number;
  quality?: string;
  // Smaller copy for the result card when url is the full-size original.
  preview?: string;
};

export type PinResult = {
  id: string;
  title?: string;
  description?: string;
  author?: { username?: string; fullName?: string; avatar?: string };
  thumbnail?: string;
  media: MediaItem[];
  sourceUrl: string;
};

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

// Pinterest's own hosts only. A plain text match ("contains pinterest.com") would let anyone
// use our server to fetch any address, so every user-supplied URL is parsed and its host checked.
const PINTEREST_HOST =
  /^(?:[a-z0-9-]+\.)*pinterest\.(?:com|com\.au|com\.mx|co\.uk|co\.kr|co\.nz|ca|de|fr|es|it|pt|at|ch|dk|ie|se|nz|jp|cl|ph)$/;

function hostOf(url: string): string | null {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.hostname.toLowerCase() : null;
  } catch {
    return null;
  }
}

export function isPinterestUrl(url: string): boolean {
  const host = hostOf(url);
  return !!host && (host === 'pin.it' || PINTEREST_HOST.test(host));
}

// Files the download route may stream.
export function isPinterestMediaUrl(url: string): boolean {
  const host = hostOf(url);
  return !!host && url.startsWith('https://') && /(?:^|\.)(?:pinimg|pinterest)\.com$/.test(host);
}

// Finds the Pinterest link in what the user pasted: a full link, one without https://,
// or a link inside shared text ("Look at this https://pin.it/abc").
export function findPinterestUrl(text: string): string | null {
  const m = text.match(/(?<![\w-])(?:https?:\/\/)?(?:[a-z0-9-]+\.)*(?:pinterest\.[a-z.]+|pin\.it)\/[^\s"'<>]*/i);
  if (!m) return null;
  const link = m[0].replace(/[).,!;]+$/, '');
  const url = /^https?:\/\//i.test(link) ? link : `https://${link}`;
  return isPinterestUrl(url) ? url : null;
}

async function resolveShortUrl(url: string): Promise<string> {
  if (!/pin\.it|pinterest\.com\/amp/i.test(url)) return url;
  try {
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      headers: { 'User-Agent': UA }
    });
    return res.url || url;
  } catch {
    return url;
  }
}

function extractPinId(url: string): string | null {
  const m = url.match(/\/pin\/(?:[^\/]+--)?(\d+)/);
  return m ? m[1] : null;
}

function pickBestImage(images: Record<string, any>): MediaItem | null {
  if (!images) return null;
  const order = ['orig', '736x', '564x', '474x', '236x', '170x'];
  for (const k of order) {
    const img = images[k];
    if (img?.url) {
      return {
        type: img.url.endsWith('.gif') ? 'gif' : 'image',
        url: img.url,
        width: img.width,
        height: img.height,
        quality: k
      };
    }
  }
  return null;
}

// Pinterest reports the size of the upload, but its V_720P file is scaled down to 720 px on the
// short side (a pin listed as 1080x1920 downloads as 720x1280). Show the size people really get.
function fileSize(key: string, width?: number, height?: number): { width?: number; height?: number } {
  if (key !== 'V_720P' || !width || !height) return { width, height };
  const short = Math.min(width, height);
  if (short <= 720) return { width, height };
  const even = (n: number) => Math.round((n * 720) / short / 2) * 2;
  return { width: even(width), height: even(height) };
}

function collectVideos(videoList: Record<string, any> | undefined): MediaItem[] {
  if (!videoList) return [];
  const out: MediaItem[] = [];
  for (const [key, v] of Object.entries<any>(videoList)) {
    // Skip HLS playlists (.m3u8): they are text manifests, not playable files,
    // and would download as a broken file. Pinterest also lists direct MP4s.
    if (v?.url && !/\.m3u8(\?|$)/i.test(v.url)) {
      out.push({ type: 'video', url: v.url, ...fileSize(key, v.width, v.height), quality: key });
    }
  }
  // Some pins only list an HLS stream. Pinterest serves the same clip as a
  // direct 720p MP4 at a predictable path, so offer that instead.
  if (out.length === 0) {
    for (const v of Object.values<any>(videoList)) {
      const m = typeof v?.url === 'string' && v.url.match(/^(https:\/\/[^/]+\/videos\/[^/]+)\/hls\/(.+)\.m3u8/i);
      if (m) {
        out.push({ type: 'video', url: `${m[1]}/720p/${m[2]}.mp4`, quality: '720p' });
        break;
      }
    }
  }
  out.sort((a, b) => (b.width || 0) - (a.width || 0));
  return out;
}

function parsePinData(pin: any, sourceUrl: string): PinResult {
  const media: MediaItem[] = [];

  const videos = pin?.videos?.video_list || pin?.video_list;
  media.push(...collectVideos(videos));

  const storyBlocks = pin?.story_pin_data?.pages || [];
  for (const page of storyBlocks) {
    for (const block of page?.blocks || []) {
      if (block?.video?.video_list) media.push(...collectVideos(block.video.video_list));
      if (block?.image?.images) {
        const img = pickBestImage(block.image.images);
        if (img) media.push(img);
      }
    }
  }

  const mainImg = pickBestImage(pin?.images);
  if (mainImg && !media.some((m) => m.url === mainImg.url)) media.push(mainImg);

  return {
    id: String(pin?.id || extractPinId(sourceUrl) || ''),
    title: pin?.title || pin?.grid_title || undefined,
    description: pin?.description || pin?.auto_alt_text || undefined,
    author: pin?.pinner
      ? {
          username: pin.pinner.username,
          fullName: pin.pinner.full_name,
          avatar: pin.pinner.image_medium_url
        }
      : undefined,
    thumbnail: mainImg?.url,
    media,
    sourceUrl
  };
}

async function fetchViaWidgetApi(pinId: string, sourceUrl: string): Promise<PinResult | null> {
  const api = `https://widgets.pinterest.com/v3/pidgets/pins/info/?pin_ids=${pinId}`;
  const res = await fetch(api, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
  if (!res.ok) return null;
  const json: any = await res.json();
  const pin = json?.data?.[0];
  if (!pin) return null;
  return parsePinData(pin, sourceUrl);
}

// The widget API silently leaves out some public pins. Their page still describes the pin's own
// media in its JSON-LD: a VideoObject with a direct MP4 and a SocialMediaPosting with the image.
export function parseJsonLd(html: string, sourceUrl: string): PinResult | null {
  let video: any = null;
  let post: any = null;
  for (const m of html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const d = JSON.parse(m[1]);
      if (d?.['@type'] === 'VideoObject') video ??= d;
      if (d?.['@type'] === 'SocialMediaPosting') post ??= d;
    } catch {}
  }
  const media: MediaItem[] = [];
  const mp4 = video?.contentUrl;
  if (typeof mp4 === 'string' && isPinterestMediaUrl(mp4) && /\.mp4(\?|$)/i.test(mp4)) {
    // No size here: the page's width and height can differ from the file's (480 px listed, 240 px real).
    media.push({ type: 'video', url: mp4, quality: 'MP4' });
  }
  const image = post?.image;
  const hasImage = typeof image === 'string' && isPinterestMediaUrl(image);
  if (hasImage) media.push({ type: /\.gif$/i.test(image) ? 'gif' : 'image', url: image, quality: 'original' });
  if (!media.length) return null;
  return {
    id: extractPinId(sourceUrl) || '',
    title: video?.name || post?.headline || undefined,
    description: video?.description || post?.articleBody || undefined,
    thumbnail: hasImage ? image : undefined,
    media,
    sourceUrl
  };
}

async function fetchViaHtml(sourceUrl: string): Promise<PinResult | null> {
  const res = await fetch(sourceUrl, {
    headers: {
      'User-Agent': UA,
      Accept: 'text/html,application/xhtml+xml',
      'Accept-Language': 'en-US,en;q=0.9'
    }
  });
  if (!res.ok) return null;
  const html = await res.text();

  const fromJsonLd = parseJsonLd(html, sourceUrl);
  if (fromJsonLd) return fromJsonLd;

  const patterns = [
    /<script[^>]+id="__PWS_DATA__"[^>]*>([\s\S]*?)<\/script>/,
    /<script[^>]+id="initial-state"[^>]*>([\s\S]*?)<\/script>/,
    /<script[^>]*>\s*window\.__PWS_INITIAL_PROPS__\s*=\s*([\s\S]*?);\s*<\/script>/
  ];
  for (const rx of patterns) {
    const m = html.match(rx);
    if (!m) continue;
    try {
      const data = JSON.parse(m[1]);
      const pin = findPin(data);
      if (pin) return parsePinData(pin, sourceUrl);
    } catch {}
  }

  const og = html.match(/<meta property="og:image" content="([^"]+)"/i);
  const ogVideo = html.match(/<meta property="og:video" content="([^"]+)"/i);
  if (og || ogVideo) {
    const media: MediaItem[] = [];
    if (ogVideo) media.push({ type: 'video', url: ogVideo[1] });
    if (og) media.push({ type: 'image', url: og[1] });
    return {
      id: extractPinId(sourceUrl) || '',
      media,
      thumbnail: og?.[1],
      sourceUrl
    };
  }
  return null;
}

function findPin(obj: any): any {
  if (!obj || typeof obj !== 'object') return null;
  if (obj.id && (obj.images || obj.videos || obj.story_pin_data)) return obj;
  for (const key of Object.keys(obj)) {
    const found = findPin(obj[key]);
    if (found) return found;
  }
  return null;
}

// The widget API never returns an 'orig' size, so pickBestImage tops out at 736x/564x.
// Pinterest keeps the uploaded file at the same path under /originals/ (pin 454933999867625815:
// 564x317 offered, 1280x720 at /originals/). Ask for it first; keep the sized URL if it isn't there.
// The original's extension can differ from the sized copy's, so try jpg, png and webp.
const SIZED_IMG = /^(https:\/\/i\.pinimg\.com\/)\d+x(\/.+)\.(jpe?g|png|webp)$/i;

// One budget for all probes of an image: they run in parallel and share one 3 s timeout,
// so a missing original costs at most ~3 s instead of up to 3 sequential 3 s probes.
const PROBE_BUDGET_MS = 3000;

async function exists(url: string, signal: AbortSignal): Promise<boolean> {
  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: { 'User-Agent': UA, Range: 'bytes=0-0' },
      signal
    });
    res.body?.cancel().catch(() => {});
    return res.ok; // 200 or 206
  } catch {
    return false;
  }
}

export async function upgradeToOriginal(item: MediaItem): Promise<MediaItem> {
  if (item.type !== 'image') return item;
  const m = item.url.match(SIZED_IMG);
  if (!m) return item;
  const own = m[3].toLowerCase();
  const exts = [own, ...['jpg', 'png', 'webp'].filter((e) => e !== own && !(own === 'jpeg' && e === 'jpg'))];
  const urls = exts.map((ext) => `${m[1]}originals${m[2]}.${ext}`);
  const signal = AbortSignal.timeout(PROBE_BUDGET_MS);
  const found = await Promise.all(urls.map((u) => exists(u, signal)));
  const hit = urls.find((_, i) => found[i]); // keep the preference order: own extension first
  if (!hit) return item;
  // Real dimensions are unknown until the file loads, so label it instead of showing the 736x size.
  // The sized copy stays as the card preview so the result loads fast on mobile.
  return { type: 'image', url: hit, quality: 'original', preview: item.url };
}

async function withOriginals(result: PinResult): Promise<PinResult> {
  const media = await Promise.all(result.media.map(upgradeToOriginal));
  return { ...result, media };
}

export async function fetchPin(rawUrl: string): Promise<PinResult> {
  const link = findPinterestUrl(rawUrl);
  if (!link) throw new Error('Not a Pinterest URL');
  const url = await resolveShortUrl(link);
  const pinId = extractPinId(url);

  if (pinId) {
    const widgetResult = await fetchViaWidgetApi(pinId, url);
    if (widgetResult && widgetResult.media.length) return withOriginals(widgetResult);
  }

  const htmlResult = isPinterestUrl(url) ? await fetchViaHtml(url) : null;
  if (htmlResult && htmlResult.media.length) return withOriginals(htmlResult);

  throw new Error('Could not extract media from this Pinterest URL');
}
