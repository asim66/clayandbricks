import Hero from '@/components/Hero';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import ServicesGrid from '@/components/home/ServicesGrid';
import WorkStyle from '@/components/home/WorkStyle';
import TurnkeyProcess from '@/components/home/TurnkeyProcess';
import PhilosophyTeaser from '@/components/home/PhilosophyTeaser';
import ClientStories from '@/components/home/ClientStories';
import LocalFAQ from '@/components/home/LocalFAQ';
import LocalAreasServed from '@/components/home/LocalAreasServed';
import ConsultationCTA from '@/components/home/ConsultationCTA';

import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  absoluteTitle: 'Clay and Bricks | Luxury Interior Designers & Architects — Bhubaneswar',
  description:
    'Luxury interior designers, architects, and turnkey construction studio in Bhubaneswar, Odisha. Bespoke home interiors, modular kitchens, 2/3 BHK flats, duplexes & villa architecture with in-house German CNC millwork and a 10-year structural warranty.',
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
      {/* 01. Studio Hero & Identity */}
      <Hero />

      {/* 02. Why Choose Clay & Bricks vs Traditional Contracting */}
      <WhyChooseUs />

      {/* 03. Comprehensive Turnkey Services & Disciplines */}
      <ServicesGrid />

      {/* 04. Our Work Style & Material Ethos */}
      <WorkStyle />

      {/* 05. How We Work — The 4-Stage Turnkey Process */}
      <TurnkeyProcess />

      {/* 06. Studio Philosophy & Odisha Heritage Dialogue */}
      <PhilosophyTeaser />

      {/* 07. Client Trust & Testimonials */}
      <ClientStories />

      {/* 08. Frequently Asked Questions with Rich Schema */}
      <LocalFAQ />

      {/* 09. Geographic Reach & Prime Localities Served */}
      <LocalAreasServed />

      {/* 10. Project Consultation & Booking Banner */}
      <ConsultationCTA />
    </>
  );
}

