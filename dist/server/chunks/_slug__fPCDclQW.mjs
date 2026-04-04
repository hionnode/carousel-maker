import fs from 'fs';
import path from 'path';

const CAROUSELS_DIR = path.join(process.cwd(), "carousels");
const GET = async ({ params }) => {
  try {
    const slug = params.slug;
    const filePath = path.join(CAROUSELS_DIR, `${slug}.json`);
    if (!fs.existsSync(filePath)) {
      return new Response(JSON.stringify({ error: "Not found" }), {
        status: 404,
        headers: { "Content-Type": "application/json" }
      });
    }
    const data = fs.readFileSync(filePath, "utf-8");
    return new Response(data, { headers: { "Content-Type": "application/json" } });
  } catch {
    return new Response(JSON.stringify({ error: "Failed to load" }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
