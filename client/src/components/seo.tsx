import Head from 'expo-router/head';

import { plain } from '@/content';

export const SITE = 'https://la-pregunta-correcta.expo.app';
const NAME = 'La pregunta correcta';

const clip = (s: string, n = 158) => { const t = plain(s).replace(/\s+/g, ' ').trim(); return t.length > n ? `${t.slice(0, n - 1).trimEnd()}…` : t; };

/* Page title, description and share-preview tags. Web only: on native, Head renders nothing. */
export function Seo({ title, description, path }: { title?: string; description: string; path: string }) {
  const full = title ? `${plain(title)} · ${NAME}` : `${NAME} · Responde con una pregunta mejor`;
  const desc = clip(description);
  const url = `${SITE}${path === '/' ? '' : path}`;
  return (
    <Head>
      <title>{full}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={NAME} />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${SITE}/og.png`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
}
