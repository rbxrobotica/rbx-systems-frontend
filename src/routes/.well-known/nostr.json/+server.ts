import type { RequestHandler } from './$types';

export const trailingSlash = 'ignore';

// Both identifiers resolve to Leandro Damasio's Nostr public key.
const publicKey = '314afe0bbf8ca941817ef267e00bb6256617bb4ff41db274c2122eef8b993ec9';
const names = { leandro: publicKey, psyctl: publicKey };

export const GET: RequestHandler = () =>
  Response.json(
    { names },
    {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=60'
      }
    }
  );
