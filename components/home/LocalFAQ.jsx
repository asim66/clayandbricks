import { ChevronDown } from 'lucide-react';
import SectionLabel from '@/components/ui/SectionLabel';

const FAQS = [
  {
    question: 'Why choose Clay and Bricks as your interior designer in Bhubaneswar?',
    answer:
      'Clay and Bricks Pvt Ltd operates with single-point turnkey accountability from our Jharpada studio. Instead of splitting your project across disconnected architects, contractors, and site carpenters, our in-house interior architects and engineers deliver 4K 3D digital twins, factory-made IS 710 BWP millwork, fixed BOQ pricing, and a written 10-year structural and waterproofing warranty.',
  },
  {
    question: 'What is the typical cost of home interior design in Bhubaneswar?',
    answer:
      'Turnkey interior design in Bhubaneswar starts at ₹1,800 per sq ft. Complete 2 BHK flat interiors typically range from ₹5.5L to ₹12.5L, 3 BHK apartments range from ₹12.5L to ₹28L+, and bespoke villas or duplexes range from ₹2,800 to ₹4,500+ per sq ft depending on marble, veneer, lighting, and automation specifications.',
  },
  {
    question: 'Which areas of Bhubaneswar do you serve?',
    answer:
      'Our studio handles site visits, turnkey interiors, modular kitchens, and architectural projects across all Bhubaneswar localities including Patia, Infocity, Saheed Nagar, Jayadev Vihar, Nayapalli, Shree Vihar, Chandrasekharpur, Khandagiri, Patharagadia, Jharpada, and Rasulgarh.',
  },
  {
    question: 'How long does a 2 BHK or 3 BHK interior project take in Bhubaneswar?',
    answer:
      'A standard 2 BHK or 3 BHK apartment interior in Bhubaneswar is typically handed over within 60 to 90 days after 3D design sign-off, because modular cabinetry is fabricated in our factory in parallel with on-site ceiling, electrical, and stone work. Larger duplexes and villas take 14 to 20 weeks.',
  },
  {
    question: 'What materials hold up best in Bhubaneswar’s heat and monsoon humidity?',
    answer:
      'Because Bhubaneswar experiences high summer heat and intense monsoon humidity, we build all kitchens and wardrobes with 100% IS 710 Boiling Water Proof (BWP) marine-grade plywood, PU edge-banding, anti-termite protection, and Blum or Hafele rust-resistant soft-close hardware.',
  },
  {
    question: 'Do you also handle villa architecture, BDA approvals, and civil work?',
    answer:
      'Yes. Alongside interior design and modular kitchens, our Council of Architecture (CoA) registered architects and licensed civil engineers prepare BDA/BMC sanction drawings and execute turnkey civil construction when your project requires structural building or remodeling.',
  },
  {
    question: 'How do I book a consultation and cost estimate in Bhubaneswar?',
    answer:
      'Submit your floor plan or requirement on our Contact page, message us on WhatsApp at +91 88673 55661, or visit our Jharpada studio (Monday–Saturday, 10:00 AM–7:30 PM). We provide a site survey, initial layout concept, and itemized estimate within 7 working days.',
  },
];

export default function LocalFAQ() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      aria-labelledby="home-faq-heading"
      style={{
        background: 'var(--charcoal)',
        padding: 'clamp(64px, 9vh, 100px) clamp(16px, 4.5vw, 72px)',
        borderTop: '1px solid rgba(242,237,232,0.06)',
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />

      <div style={{ maxWidth: '1040px', margin: '0 auto' }}>
        <div style={{ marginBottom: 'clamp(32px, 5vh, 48px)' }}>
          <SectionLabel number="07" label="Bhubaneswar FAQ" color="var(--gold)" />
          <h2
            id="home-faq-heading"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2rem, 4.2vw, 3.6rem)',
              fontWeight: 300,
              color: 'var(--off-white)',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              marginTop: '14px',
            }}
          >
            Common Questions from{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Bhubaneswar Homeowners.</em>
          </h2>
        </div>

        <div className="faq-accordion">
          {FAQS.map((faq, idx) => (
            <details key={faq.question} open={idx === 0}>
              <summary>
                <span>{faq.question}</span>
                <span className="faq-chevron" aria-hidden="true">
                  <ChevronDown size={15} />
                </span>
              </summary>
              <div style={{ paddingBottom: '22px', paddingRight: '36px' }}>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.94rem',
                    lineHeight: 1.75,
                    color: 'rgba(242,237,232,0.8)',
                  }}
                >
                  {faq.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
