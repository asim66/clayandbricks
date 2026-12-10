import StudioNarrative from '@/components/studio/StudioNarrative';
import ProcessTimeline from '@/components/studio/ProcessTimeline';
import TeamGrid from '@/components/studio/TeamGrid';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'About Studio, Factory CNC Craft & Process — Bhubaneswar',
  description:
    'Founded in 2010 in Bhubaneswar, Clay and Bricks unites interior architects, German CNC factory millwork, 3D digital twins, and civil engineers under single-point turnkey accountability.',
  path: '/studio',
});

export default function StudioPage() {
  return (
    <div style={{ paddingTop: 'clamp(80px, 10vh, 110px)' }}>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Studio & Craft', url: '/studio' },
        ]}
      />
      <StudioNarrative />
      <ProcessTimeline />
      <TeamGrid />
    </div>
  );
}
