/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    qualities: [75, 85, 92, 95],
  },
  async redirects() {
    return [
      {
        source: '/interior-designing-company-in-bhubaneswar',
        destination: '/services/interior-design-bhubaneswar',
        permanent: true,
      },
      {
        source: '/expertise',
        destination: '/studio',
        permanent: true,
      },
      {
        source: '/neighborhoods',
        destination: '/',
        permanent: true,
      },
      {
        source: '/neighborhoods/:slug',
        destination: '/services/interior-design-bhubaneswar',
        permanent: true,
      },
      {
        source: '/services/duplex-interior-design',
        destination: '/services/interior-design-bhubaneswar',
        permanent: true,
      },
      {
        source: '/services/civil-construction-bhubaneswar',
        destination: '/services/architectural-design-bhubaneswar',
        permanent: true,
      },
      {
        source: '/projects/laterite-villa',
        destination: '/projects',
        permanent: true,
      },
      {
        source: '/projects/brass-noir-kitchen',
        destination: '/projects',
        permanent: true,
      },
      {
        source: '/projects/terracotta-sanctuary',
        destination: '/projects',
        permanent: true,
      },
      {
        source: '/projects/stone-office-janpath',
        destination: '/projects',
        permanent: true,
      },
      {
        source: '/projects/forest-pool-villa',
        destination: '/projects',
        permanent: true,
      },
      {
        source: '/projects/konark-boutique-hotel',
        destination: '/projects',
        permanent: true,
      },
      {
        source: '/',
        has: [{ type: 'host', value: 'www.clayandbricks.com' }],
        destination: 'https://clayandbricks.com',
        permanent: true,
      },
      {
        source: '/:path+',
        has: [{ type: 'host', value: 'www.clayandbricks.com' }],
        destination: 'https://clayandbricks.com/:path+',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
