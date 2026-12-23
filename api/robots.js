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

/** Named so that it is clear AI assistants may read and quote the public pages. */
const AI_AGENTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'meta-externalagent',
  'CCBot',
];

export function GET(request) {
  const { origin } = new URL(request.url);
  const rules = PRIVATE_PATHS.map(path => `Disallow: ${path}`);
  const lines = [
    'User-agent: *',
    'Allow: /',
    ...rules,
    '',
    ...AI_AGENTS.map(agent => `User-agent: ${agent}`),
    'Allow: /',
    ...rules,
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
