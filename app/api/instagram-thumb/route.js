import { getInstagramFeed } from '@/lib/instagram';

const VALID_CODE_REGEX = /^[A-Za-z0-9_-]{6,24}$/;

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code') || '';

  if (code !== 'avatar' && !VALID_CODE_REGEX.test(code)) {
    return new Response('Invalid media code', { status: 400 });
  }

  const feed = await getInstagramFeed();
  const targetUrl =
    code === 'avatar'
      ? feed.profile?.profilePicUrl
      : feed.posts.find((p) => p.shortcode === code)?.sourceImageUrl;

  if (!targetUrl) {
    return new Response('Media not found', { status: 404 });
  }

  try {
    const imgRes = await fetch(targetUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0',
      },
      signal: AbortSignal.timeout(7000),
    });

    if (!imgRes.ok) {
      return new Response('Upstream media unavailable', { status: 502 });
    }

    const bytes = await imgRes.arrayBuffer();
    const contentType = imgRes.headers.get('content-type') || 'image/jpeg';

    return new Response(bytes, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=3600',
      },
    });
  } catch {
    return new Response('Unable to load media', { status: 502 });
  }
}
