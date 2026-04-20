import type { APIRoute } from 'astro';
import fs from 'fs';
import path from 'path';

const DIR = path.join(process.cwd(), 'instagram', 'themes');

export const GET: APIRoute = async ({ params }) => {
  try {
    const slug = params.slug;
    if (!slug) return new Response(JSON.stringify({ error: 'missing slug' }), { status: 400 });

    const want = path.join(DIR, `${slug}.json`);
    const fallback = path.join(DIR, '_default.json');
    const target = fs.existsSync(want) ? want : fallback;

    if (!fs.existsSync(target)) {
      return new Response(JSON.stringify({ error: 'No default theme on disk' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const data = fs.readFileSync(target, 'utf-8');
    return new Response(data, {
      headers: {
        'Content-Type': 'application/json',
        'X-Theme-Source': target === want ? 'explicit' : 'default',
      },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Failed to load theme' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
