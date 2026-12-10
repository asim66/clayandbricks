/**
 * lib/projects.js
 * Single source of truth for original Clay and Bricks portfolio projects.
 * Images live in /public/projects/<slug>/.
 */

export const PROJECTS = [
  {
    slug:        'luxury-villa-shree-vihar',
    title:       'Luxury Villa, Shree Vihar',
    location:    'Shree Vihar, Bhubaneswar',
    category:    'Residential',
    status:      'In Progress',
    year:        'In Progress (2025–2026)',
    area:        '9,500 sq ft',
    scope:       'Exterior Architecture & Complete Interior Designing',
    accentColor: '#b8975a',
    tags:        ['Residential', 'Architecture', 'Interior Design', 'Turnkey', 'In Progress'],
    cover:       '/projects/luxury-villa-shree-vihar/living-dining-layout.jpg',
    coverAlt:    'Luxury villa interior design open living and dining — Shree Vihar, Bhubaneswar by Clay and Bricks',
    images: [
      {
        url: '/projects/luxury-villa-shree-vihar/living-dining-layout.jpg',
        alt: 'Luxury open-plan living and formal dining room interior design with brass accents and wood tray ceiling — Shree Vihar, Bhubaneswar by Clay and Bricks interior designers',
        title: 'Open Living & Formal Dining Suite',
        caption: 'Seamless spatial flow between formal dining, custom breakfast bar counter, and open living spaces with warm wood tray ceiling and bespoke brass accents.',
      },
      {
        url: '/projects/luxury-villa-shree-vihar/modular-kitchen.jpg',
        alt: 'Luxury modular kitchen design with sage green cabinetry and Calacatta marble backsplash — villa interior design Bhubaneswar by Clay and Bricks',
        title: 'Grand Modular Kitchen',
        caption: 'High-end ergonomic kitchen featuring dual-tone pastel sage and warm ivory cabinetry, fluted tinted-glass vitrines with integrated warm backlighting, and Calacatta marble backsplash.',
      },
      {
        url: '/projects/luxury-villa-shree-vihar/dining-partition.jpg',
        alt: 'Bespoke fluted glass and brass partition screen in luxury villa interior — architectural design Bhubaneswar by Clay and Bricks',
        title: 'Bespoke Fluted Glass & Brass Partition Screen',
        caption: 'Architectural divider featuring geometric gold metal framework with textured fluted glass and ornate medallion inserts, offering sophisticated zoning between spaces.',
      },
      {
        url: '/projects/luxury-villa-shree-vihar/dining-suite.jpg',
        alt: 'Formal dining room with Italian marble table and brass display vitrines — luxury interior design Shree Vihar Bhubaneswar by Clay and Bricks',
        title: 'Formal Dining Area & Display Vitrines',
        caption: 'Italian marble dining table anchored by brass geometric pedestals, houndstooth upholstered chairs, and backlit floor-to-ceiling crockery vitrines.',
      },
      {
        url: '/projects/luxury-villa-shree-vihar/vanity-feature-wall.jpg',
        alt: 'Luxury bathroom vanity with fluted wall cladding and copper washbasin — turnkey interior design Bhubaneswar by Clay and Bricks',
        title: 'Sculptural Wash Vanity & Botanical Niche',
        caption: 'Curved fluted wall cladding framing a backlit capsule mirror, exotic botanical wallpaper feature, and a hand-crafted metallic copper washbasin on black marble.',
      },
    ],
    brief:
      'A sprawling 8-bedroom multi-generational estate in Shree Vihar, Bhubaneswar. The project encompasses comprehensive exterior architectural styling and turnkey luxury interior design—harmonizing sleek modern geometry, bespoke brass artisanal elements, and lush natural materials tailored for grand living and effortless hospitality.',
    spaces: [
      {
        name: '8 Luxury Bedroom Suites',
        desc: 'Individualized master and guest bedrooms, each customized with private en-suite bathrooms, walk-in closets, tailored headboards, and private sit-out balconies.',
      },
      {
        name: 'Grand Modular Kitchen',
        desc: 'Chef-grade ergonomic kitchen with seamless sage and ivory soft-touch cabinetry, concealed high-tech appliances, fluted glass vitrines, and a marble breakfast counter.',
      },
      {
        name: 'Private Library & Study',
        desc: 'Quiet contemplative sanctuary featuring floor-to-ceiling custom millwork bookcases, reading lounge, warm acoustic wood paneling, and curated task illumination.',
      },
      {
        name: 'Expansive Living & Dining Area',
        desc: 'Open-concept grand salon featuring bespoke brass and fluted glass partitions, Italian marble dining suite, curved vanity niche, and recessed wood tray ceiling.',
      },
      {
        name: 'Rooftop Party Hall & Lounge',
        desc: 'Elevated entertainer’s retreat boasting an indoor party hall, open-air landscaped terrace deck, wet bar counter, and ambient lounge seating for gatherings.',
      },
    ],
    materials: [
      'Bespoke Brass & Gold PVD Metalwork',
      'Italian Statuario & Dark Quartz Marble',
      'Textured Fluted Glass Panels',
      'Sage & Ivory Matte Acrylic Finishes',
      'Botanical Exotic Wallcoverings',
      'Warm Teak Veneer & Coffered Ceilings',
    ],
    services: [
      'Exterior Architecture & Elevation',
      'Complete Turnkey Interior Design',
      'Spatial Planning & Zoning',
      '3D Photorealistic Visualization',
      'Bespoke Furniture & Modular Millwork',
      'Lighting & Acoustic Engineering',
    ],
  },
  {
    slug:        '3-bhk-apartment-laxmi-imperial',
    title:       '3 BHK Apartment, Laxmi Imperial',
    location:    'Laxmi Imperial, Bhubaneswar',
    category:    'Residential',
    status:      'Completed',
    year:        '2024',
    area:        '2,150 sq ft',
    scope:       'Interior Designing',
    accentColor: '#b8975a',
    tags:        ['Residential', 'Interior Design', 'Turnkey'],
    cover:       '/projects/3bhk-laxmi-imperial/living-lounge.png',
    coverAlt:    '3 BHK apartment living room interior design with fluted wood ceiling — Laxmi Imperial, Bhubaneswar by Clay and Bricks',
    images: [
      {
        url: '/projects/3bhk-laxmi-imperial/living-lounge.png',
        alt: '3 BHK luxury living room interior design with fluted wood ceiling and gold partition — Bhubaneswar interior designers Clay and Bricks',
        title: 'Formal Living Lounge & Coffered Wood Ceiling',
        caption: 'Plush L-shaped sectional lounge paired with custom geometric fluted wood ceiling panelling, tiered crystal chandelier, wall mouldings, and gold-finished arched partition screen.',
      },
      {
        url: '/projects/3bhk-laxmi-imperial/dining-suite.png',
        alt: 'Modern dining room with fluted wood slat feature wall and marble table — 3 BHK interior design Bhubaneswar by Clay and Bricks',
        title: 'Dining Suite & Fluted Wood Slat Feature Wall',
        caption: 'Full-height vertical fluted timber wall accent with integrated warm cove backlighting, minimalist dial clock, Calacatta marble dining table, and houndstooth curved chairs.',
      },
      {
        url: '/projects/3bhk-laxmi-imperial/modular-kitchen.png',
        alt: 'Contemporary dual-tone modular kitchen design with ivory and oak cabinetry — apartment interior design Bhubaneswar by Clay and Bricks',
        title: 'Contemporary Dual-Tone Modular Kitchen',
        caption: 'Sleek L-shaped modular kitchen layout with high-gloss warm ivory cabinetry, natural oak upper accents, fluted glass spice vitrine with internal lighting, and seamless marble surfaces.',
      },
      {
        url: '/projects/3bhk-laxmi-imperial/living-tv-unit.png',
        alt: 'Custom TV entertainment console and handcrafted teakwood Mandir door in 3 BHK interior — Bhubaneswar interior design by Clay and Bricks',
        title: 'Custom Entertainment Console & Handcrafted Mandir Door',
        caption: 'Fluted white TV back-panel with floating low-profile console, display shelving, and an artisanal teakwood Puja room entrance door with carved jaali geometric cutouts.',
      },
    ],
    brief:
      'A modern, sophisticated 3 BHK luxury residence at Laxmi Imperial, Bhubaneswar. The design achieves a seamless balance between urban contemporary elegance and warmth—highlighted by geometric brass partitions, fluted timber feature walls, bespoke modular cabinetry, and serene neutral textiles.',
    spaces: [
      {
        name: 'Open Living Lounge',
        desc: 'Comfortable open living space with plush sectional seating, layered tray wood ceiling, bespoke gold arched partition, and warm ambient sconces.',
      },
      {
        name: 'Dining Suite & Feature Wall',
        desc: 'Marble-topped dining zone framed by a continuous vertical wood slatted feature with recessed LED channels and designer seating.',
      },
      {
        name: 'High-Efficiency Modular Kitchen',
        desc: 'Compact yet spacious ergonomic kitchen with concealed appliances, glass display vitrine, and marble splashback.',
      },
      {
        name: 'Bespoke Mandir / Puja Room',
        desc: 'Dedicated sacred alcove featuring a customized teak wood door with backlit jaali perforations and traditional spiritual motifs.',
      },
      {
        name: '3 Tailored Bedrooms',
        desc: 'Serene private sleeping sanctuaries crafted with custom headboards, modular wardrobes, and mood lighting.',
      },
    ],
    materials: [
      'Polished Gold PVD Metal Partitions',
      'Natural Oak & Teak Wood Slats',
      'Calacatta White Veined Marble',
      'High-Gloss & Matte Acrylic Laminates',
      'Fluted Tinted Glass Vitrines',
      'Houndstooth & Neutral Linen Upholstery',
    ],
    services: [
      'Complete Interior Designing',
      'Custom Millwork & Modular Kitchen',
      'False Ceiling & Architectural Lighting',
      'Spatial Zoning & Partition Design',
      'Furniture & Soft Furnishings Procurement',
      '3D Photorealistic Visualization',
    ],
  },
  {
    slug:        'bibhu-babu-villa',
    title:       "Bibhu Babu's Villa",
    location:    'Patharagadia, Bhubaneswar',
    category:    'Residential',
    status:      'Design Completed (Work Upcoming)',
    year:        '2025',
    area:        '4,800 sq ft',
    scope:       'Interior Designing',
    accentColor: '#b8975a',
    tags:        ['Residential', 'Interior Design', 'Turnkey'],
    cover:       '/projects/bibhu-babu-villa/master-bedroom.jpg',
    coverAlt:    "Bibhu Babu's Villa master bedroom interior design — Patharagadia, Bhubaneswar by Clay and Bricks",
    images: [
      {
        url: '/projects/bibhu-babu-villa/master-bedroom.jpg',
        alt: 'Luxury master bedroom interior design with fluted timber media wall and walnut console — villa interior design Bhubaneswar by Clay and Bricks',
        title: 'Master Suite & Fluted Media Wall',
        caption: 'Minimalist bedroom suite featuring a full-height fluted timber TV backdrop, chevron-patterned walnut floating console, and built-in dressing vanity with curved seating.',
      },
      {
        url: '/projects/bibhu-babu-villa/mandir-sanctuary.jpg',
        alt: 'Bespoke home Mandir temple design with backlit Sanskrit inscription and brass bells — interior design Bhubaneswar Odisha by Clay and Bricks',
        title: 'Sacred Mandir & Backlit Gayatri Inscription',
        caption: 'Serene temple alcove featuring a scalloped illuminated arch, golden Sanskrit shloka inscription, tiered idol pedestals, suspended brass bells, and marble stepped altar with storage.',
      },
      {
        url: '/projects/bibhu-babu-villa/study-workstation.jpg',
        alt: 'Home office study room design with floating desk and built-in storage — residential interior design Bhubaneswar by Clay and Bricks',
        title: 'Dedicated Study & Home Office Workstation',
        caption: 'Ergonomic floating work desk with soft sky-blue overhead storage, integrated LED task strip, natural wood passage door, and integrated wardrobe unit.',
      },
      {
        url: '/projects/bibhu-babu-villa/kitchenette-pantry.jpg',
        alt: 'Compact beverage bar and dry kitchenette design with pastel blue modular cabinets — interior design Bhubaneswar Odisha by Clay and Bricks',
        title: 'Beverage Bar & Dry Kitchenette',
        caption: 'Compact entertainment pantry with pastel blue modular drawers, smoked glass showcase cabinets with vertical perimeter lighting, and fluted tile splashback.',
      },
    ],
    brief:
      "A custom-tailored residential interior for Bibhu Babu's Villa in Patharagadia, Bhubaneswar. Designed with clean contemporary geometry, warm timber joinery, bespoke sacred temple architecture, and tailored ergonomic spaces for study and restful living.",
    spaces: [
      {
        name: 'Master Suite & Media Wall',
        desc: 'Quiet retreat with fluted timber panelling, chevron walnut floating console, built-in wardrobes, and vanity nook.',
      },
      {
        name: 'Sacred Mandir Sanctuary',
        desc: 'Illuminated temple sanctuary with traditional scalloped arch, Sanskrit mantra wall, and brass ceremonial bells.',
      },
      {
        name: 'Home Office & Study Nook',
        desc: 'Productive workstation with floating desk, wall-mounted pastel cabinetry, and ambient task lighting.',
      },
      {
        name: 'Dry Kitchenette & Beverage Pantry',
        desc: 'Sleek beverage pantry with smoked glass display vitrines and pastel soft-touch drawers.',
      },
    ],
    materials: [
      'Fluted Teak & Natural Wood Panelling',
      'White Statuario Marble Altar',
      'Pastel Sky Blue Matte Acrylic Laminates',
      'Smoked Tinted Glass with Warm LEDs',
      'Brushed Brass Hanging Bells & Fixtures',
      'Chevron Walnut Millwork',
    ],
    services: [
      'Complete Interior Architecture & Design',
      'Bespoke Mandir Architecture',
      'Modular Millwork & Wardrobe Design',
      'Lighting & Electrical Plan',
      '3D Photorealistic Visualization',
    ],
  },
];

export const CATEGORIES = ['All', 'Interior Design', 'Turnkey', 'Architecture'];

export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug) ?? null;
}

export function getProjectsByCategory(cat) {
  if (cat === 'All') return PROJECTS;
  return PROJECTS.filter((p) => p.tags.includes(cat));
}
