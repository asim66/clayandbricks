export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://clayandbricks.com';
export const SITE_NAME = 'Clay and Bricks';

export const DEFAULT_OG_IMAGE = {
  url: '/hero-bg.jpg',
  width: 1200,
  height: 630,
  alt: 'Clay and Bricks — Luxury Interior Designers & Architects in Bhubaneswar',
};

/**
 * Builds consistent Next.js Metadata while preserving OpenGraph images and Twitter
 * cards that child routes otherwise overwrite when defining a partial `openGraph`.
 */
export function buildPageMetadata({
  title,
  absoluteTitle,
  description,
  path = '/',
  keywords,
  ogTitle,
  ogDescription,
  ogImages,
  ogType = 'website',
  twitterTitle,
  twitterDescription,
  twitterImages,
  robots,
}) {
  const resolvedOgTitle = ogTitle || absoluteTitle || `${title} | ${SITE_NAME}`;
  const resolvedOgDescription = ogDescription || description;
  const resolvedImages = ogImages?.length ? ogImages : [DEFAULT_OG_IMAGE];
  const canonicalUrl = path.startsWith('http')
    ? path
    : `${SITE_URL}${path === '/' ? '' : path}`;

  const metadata = {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type: ogType,
      images: resolvedImages,
    },
    twitter: {
      card: 'summary_large_image',
      title: twitterTitle || resolvedOgTitle,
      description: twitterDescription || resolvedOgDescription,
      images: twitterImages?.length
        ? twitterImages
        : [typeof resolvedImages[0] === 'string' ? resolvedImages[0] : resolvedImages[0].url],
    },
  };

  if (keywords) metadata.keywords = keywords;
  if (robots) metadata.robots = robots;

  return metadata;
}
