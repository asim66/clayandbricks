/**
 * lib/instagram.js
 * Server-side reader for the public @clayandbricks_ Instagram profile embed.
 * Extracts live posts, reels, captions, and fresh CDN thumbnail URLs with ISR caching.
 */

export const INSTAGRAM_HANDLE = 'clayandbricks_';
export const INSTAGRAM_PROFILE_URL = 'https://www.instagram.com/clayandbricks_/';
export const INSTAGRAM_EMBED_URL = 'https://www.instagram.com/clayandbricks_/embed/';

const DEFAULT_FEED = {
  live: false,
  profile: {
    username: INSTAGRAM_HANDLE,
    fullName: 'Clay And Bricks Pvt Ltd',
    followersCount: null,
    postsCount: null,
    profilePicUrl: null,
    profileUrl: INSTAGRAM_PROFILE_URL,
  },
  posts: [],
};

function parseContextJson(html) {
  const match = html.match(/"contextJSON":"((?:\\.|[^"\\])*)"/);
  if (!match) return null;
  const unescaped = JSON.parse(`"${match[1]}"`);
  return JSON.parse(unescaped);
}

export async function getInstagramFeed() {
  try {
    const res = await fetch(INSTAGRAM_EMBED_URL, {
      headers: {
        'User-Agent': 'Mozilla/5.0',
      },
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(7000),
    });

    if (!res.ok) return DEFAULT_FEED;

    const html = await res.text();
    const parsed = parseContextJson(html);
    const ctx = parsed?.context;
    if (!ctx) return DEFAULT_FEED;

    const rawMedia = Array.isArray(ctx.graphql_media) ? ctx.graphql_media : [];
    const posts = rawMedia
      .map((entry) => entry?.shortcode_media || entry)
      .filter((node) => node?.shortcode)
      .map((node) => {
        const captionText =
          node.edge_media_to_caption?.edges?.[0]?.node?.text?.trim() || '';
        const shortcode = node.shortcode;
        const isVideo = Boolean(node.is_video);
        const typeLabel =
          node.__typename === 'GraphSidecar'
            ? 'Gallery'
            : isVideo
            ? 'Site Reel'
            : 'Site Photo';

        return {
          id: node.id || shortcode,
          shortcode,
          isVideo,
          typeLabel,
          caption: captionText || 'Work in progress · Bhubaneswar',
          location: node.location?.name || 'Bhubaneswar, India',
          likes: node.edge_liked_by?.count ?? null,
          comments: node.edge_media_to_comment?.count ?? node.commenter_count ?? null,
          takenAt: node.taken_at_timestamp ?? null,
          sourceImageUrl: node.display_url || node.thumbnail_src || null,
          thumbUrl: `/api/instagram-thumb?code=${encodeURIComponent(shortcode)}`,
          permalink: isVideo
            ? `https://www.instagram.com/reel/${shortcode}/`
            : `https://www.instagram.com/p/${shortcode}/`,
          embedUrl: `https://www.instagram.com/p/${shortcode}/embed/`,
        };
      });

    return {
      live: posts.length > 0,
      profile: {
        username: ctx.username || INSTAGRAM_HANDLE,
        fullName: ctx.full_name || 'Clay And Bricks Pvt Ltd',
        followersCount: ctx.followers_count ?? null,
        postsCount: ctx.posts_count ?? null,
        profilePicUrl: ctx.profile_pic_url || null,
        avatarUrl: ctx.profile_pic_url ? '/api/instagram-thumb?code=avatar' : null,
        profileUrl: INSTAGRAM_PROFILE_URL,
      },
      posts,
    };
  } catch {
    return DEFAULT_FEED;
  }
}
