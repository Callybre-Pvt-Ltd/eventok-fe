const PRIVATE_PATHS = [
  '/admin',
  '/vendor/',
  '/customer',
  '/cart',
  '/checkout',
  '/wishlist',
  '/auth/',
  '/sso-callback',
  '/api/',
];

export function GET(request) {
  const { origin } = new URL(request.url);
  const lines = [
    'User-agent: *',
    ...PRIVATE_PATHS.map(path => `Disallow: ${path}`),
    '',
    `Sitemap: ${origin}/sitemap.xml`,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=86400',
    },
  });
}
