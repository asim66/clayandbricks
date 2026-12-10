import ContactForm from '@/components/contact/ContactForm';
import LocationMap from '@/components/contact/LocationMap';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Book Interior Consultation in Bhubaneswar',
  description:
    'Book a free interior design, modular kitchen, or architectural consultation with Clay and Bricks in Jharpada, Bhubaneswar. Get an itemized estimate within 7 working days.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <div
      style={{
        background: 'var(--charcoal)',
        padding: 'clamp(112px, 15vh, 160px) clamp(16px, 4.5vw, 72px) clamp(64px, 10vh, 100px)',
      }}
    >
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Book Consultation', url: '/contact' },
        ]}
      />
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
          gap: 'clamp(36px, 6vw, 72px)',
          alignItems: 'flex-start',
        }}
      >
        <ContactForm />
        <LocationMap />
      </div>
    </div>
  );
}
