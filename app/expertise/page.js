import ExpertiseHero from '@/components/expertise/ExpertiseHero';
import ExpertiseCapabilities from '@/components/expertise/ExpertiseCapabilities';
import ConsultationCTA from '@/components/home/ConsultationCTA';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Interior Design, Architecture & Construction Capabilities',
  description:
    'Comprehensive interior architecture, 3D photorealistic digital twins, structural civil engineering, and turnkey construction capabilities in Bhubaneswar, Odisha.',
  path: '/expertise',
});

export default function ExpertisePage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Expertise & Capabilities', url: '/expertise' },
        ]}
      />
      <ExpertiseHero />
      <ExpertiseCapabilities />
      <ConsultationCTA />
    </>
  );
}
