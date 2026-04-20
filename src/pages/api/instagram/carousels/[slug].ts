import type { APIRoute } from 'astro';
import fs from 'fs';
import path from 'path';

const DIR = path.join(process.cwd(), 'instagram', 'carousels');

export const GET: APIRoute = async ({ params }) => {
  try {
    const slug = params.slug;
    if (!slug) return new Response(JSON.stringify({ error: 'missing slug' }), { status: 400 });

    const filePath = path.join(DIR, `${slug}.json`);
    if (!fs.existsSync(filePath)) {
      return new Response(JSON.stringify({ error: 'Not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const data = fs.readFileSync(filePath, 'utf-8');
    return new Response(data, { headers: { 'Content-Type': 'application/json' } });
  } catch {
    return new Response(JSON.stringify({ error: 'Failed to load' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
