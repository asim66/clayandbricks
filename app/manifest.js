export default function manifest() {
  return {
    name: 'Clay and Bricks — Interior Designers & Architects in Bhubaneswar',
    short_name: 'Clay & Bricks',
    description:
      'Turnkey interior design, German CNC modular kitchens, and supporting architecture studio in Bhubaneswar.',
    start_url: '/',
    display: 'standalone',
    background_color: '#141311',
    theme_color: '#1a1917',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
