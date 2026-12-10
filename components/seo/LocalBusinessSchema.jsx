export default function LocalBusinessSchema() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['InteriorDesigner', 'HomeAndConstructionBusiness'],
        '@id': 'https://clayandbricks.com/#localbusiness',
        name: 'Clay and Bricks',
        alternateName: ['Clay and Bricks Pvt Ltd', 'Clay & Bricks'],
        legalName: 'Clay and Bricks Pvt Ltd',
        slogan: 'Luxury Interior Design, Modular Kitchens & Turnkey Architecture in Bhubaneswar',
        url: 'https://clayandbricks.com',
        logo: 'https://clayandbricks.com/logo.png',
        image: 'https://clayandbricks.com/hero-luxury-interior.jpg',
        foundingDate: '2010',
        description:
          'Turnkey interior design, German CNC modular kitchens, and supporting architectural design studio in Bhubaneswar, Odisha. Delivering 2/3 BHK flats, duplexes, and luxury villas with a 10-year structural warranty.',
        telephone: '+91-88673-55661',
        email: 'hi.clayandbricks@gmail.com',
        priceRange: '₹₹₹₹',
        currenciesAccepted: 'INR',
        paymentAccepted: 'Cash, Credit Card, Bank Transfer, UPI, Cheque',
        knowsAbout: [
          'Turnkey Luxury Interior Design',
          'Modular Kitchen Design',
          'Apartment & Duplex Interior Design',
          'Vastu Compliant Interior Architecture',
          'Factory CNC Precision Millwork',
          'Italian Marble Laying & Floor Treatments',
          '3D Architectural Visualization & Digital Twins',
          'Villa Architecture & BDA Sanction Drawings',
          'Commercial Office Interior Design',
        ],
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Plot No. 400/3226/6837, Lane 1, Mahadev Nagar, Jharpada',
          addressLocality: 'Bhubaneswar',
          addressRegion: 'Odisha',
          postalCode: '751006',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 20.2783,
          longitude: 85.8643,
        },
        serviceArea: {
          '@type': 'GeoCircle',
          geoMidpoint: {
            '@type': 'GeoCoordinates',
            latitude: 20.2783,
            longitude: 85.8643,
          },
          geoRadius: '20000',
        },
        hasMap: 'https://share.google/WEiFrgyIf4abzrGw2',
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '10:00',
            closes: '19:30',
          },
        ],
        areaServed: [
          { '@type': 'City', name: 'Bhubaneswar' },
          { '@type': 'Place', name: 'Patia, Bhubaneswar' },
          { '@type': 'Place', name: 'Saheed Nagar, Bhubaneswar' },
          { '@type': 'Place', name: 'Jayadev Vihar, Bhubaneswar' },
          { '@type': 'Place', name: 'Nayapalli, Bhubaneswar' },
          { '@type': 'Place', name: 'Khandagiri, Bhubaneswar' },
          { '@type': 'Place', name: 'Shree Vihar, Bhubaneswar' },
          { '@type': 'Place', name: 'Jharpada, Bhubaneswar' },
          { '@type': 'Place', name: 'Chandrasekharpur, Bhubaneswar' },
          { '@type': 'Place', name: 'Patharagadia, Bhubaneswar' },
          { '@type': 'Place', name: 'Rasulgarh, Bhubaneswar' },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Bhubaneswar Interior Design & Architecture Services',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                '@id': 'https://clayandbricks.com/services/interior-design-bhubaneswar/#service',
                name: 'Home, Flat & Duplex Interior Design in Bhubaneswar',
                serviceType: 'Interior Design',
                description:
                  'Comprehensive apartment, duplex, and villa interior design, 3D digital twins, modular cabinetry, and turnkey styling in Bhubaneswar.',
                areaServed: { '@type': 'City', name: 'Bhubaneswar' },
                url: 'https://clayandbricks.com/services/interior-design-bhubaneswar',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                '@id': 'https://clayandbricks.com/services/modular-kitchen-bhubaneswar/#service',
                name: 'Modular Kitchen Design in Bhubaneswar',
                serviceType: 'Modular Kitchen Design',
                description:
                  'Factory-engineered precision modular kitchens using IS 710 marine BWP ply and Blum/Hafele hardware in Bhubaneswar.',
                areaServed: { '@type': 'City', name: 'Bhubaneswar' },
                url: 'https://clayandbricks.com/services/modular-kitchen-bhubaneswar',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                '@id': 'https://clayandbricks.com/services/architectural-design-bhubaneswar/#service',
                name: 'Architectural Design & Supporting Civil Build in Bhubaneswar',
                serviceType: 'Architecture & Construction',
                description:
                  'Villa architecture, BDA approval drawings, laterite & sandstone facades, and supporting turnkey RCC construction in Bhubaneswar.',
                areaServed: { '@type': 'City', name: 'Bhubaneswar' },
                url: 'https://clayandbricks.com/services/architectural-design-bhubaneswar',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                '@id': 'https://clayandbricks.com/services/commercial-interior-design/#service',
                name: 'Commercial & Office Interior Design in Bhubaneswar',
                serviceType: 'Commercial Interior Design',
                description:
                  'Corporate offices, executive boardrooms, retail showrooms, and hospitality interiors in Bhubaneswar.',
                areaServed: { '@type': 'City', name: 'Bhubaneswar' },
                url: 'https://clayandbricks.com/services/commercial-interior-design',
              },
            },
          ],
        },
        sameAs: [
          'https://share.google/WEiFrgyIf4abzrGw2',
          'https://www.instagram.com/clayandbricks_/',
          'https://www.facebook.com/clayandbricks',
          'https://www.linkedin.com/company/clayandbricks',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': 'https://clayandbricks.com/#website',
        url: 'https://clayandbricks.com',
        name: 'Clay and Bricks',
        publisher: {
          '@id': 'https://clayandbricks.com/#localbusiness',
        },
        inLanguage: 'en-IN',
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData).replace(/</g, '\\u003c') }}
    />
  );
}
