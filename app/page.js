import Hero from '@/components/Hero';
import FeaturedProjects from '@/components/home/FeaturedProjects';
import ServicesGrid from '@/components/home/ServicesGrid';
import TurnkeyAdvantage from '@/components/home/TurnkeyAdvantage';
import PricingSnapshot from '@/components/home/PricingSnapshot';
import ClientStories from '@/components/home/ClientStories';
import LocalAreasServed from '@/components/home/LocalAreasServed';
import LocalFAQ from '@/components/home/LocalFAQ';

import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  absoluteTitle: 'Clay and Bricks | Luxury Interior Designers & Architects — Bhubaneswar',
  description:
    'Turnkey interior designers, modular kitchen specialists, and architects in Bhubaneswar. Bespoke 2/3 BHK flats, duplexes & luxury villas with German CNC factory millwork and a 10-year warranty.',
  path: '/',
  ogImages: [
    {
      url: '/hero-luxury-interior.jpg',
      width: 1200,
      height: 630,
      alt: 'Clay and Bricks — Luxury Interior Designers & Architects in Bhubaneswar',
    },
  ],
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <ServicesGrid />
      <TurnkeyAdvantage />
      <PricingSnapshot />
      <ClientStories />
      <LocalAreasServed />
      <LocalFAQ />
    </>
  );
}
