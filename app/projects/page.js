import InstagramSiteFeed from '@/components/projects/InstagramSiteFeed';
import ProjectGrid from '@/components/projects/ProjectGrid';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import { getInstagramFeed } from '@/lib/instagram';
import { buildPageMetadata } from '@/lib/seo';

export const revalidate = 1800;

export const metadata = buildPageMetadata({
  title: 'Active Bhubaneswar Projects & Work in Progress (@clayandbricks_)',
  description:
    'Explore live work-in-progress reels, site handovers, and completed interior design case studies across Bhubaneswar from Clay and Bricks (@clayandbricks_).',
  path: '/projects',
});

export default async function ProjectsPage() {
  const feed = await getInstagramFeed();

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Projects & Work in Progress', url: '/projects' },
        ]}
      />
      <InstagramSiteFeed feed={feed} />
      <ProjectGrid />
    </>
  );
}
