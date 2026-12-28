import { put, get } from '@vercel/blob';
const KEY = 'counts.json';
export async function GET() {
  const r = await get(KEY, { access: 'private', useCache: false });
  if (!r) return new Response(null, { status: 404 });
  return new Response(r.stream, { headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
}
export async function POST(req) {
  const { password, data } = await req.json();
  if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) return new Response(null, { status: 401 });
  if (!Array.isArray(data?.rows) || JSON.stringify(data).length > 5000) return new Response(null, { status: 400 });
  await put(KEY, JSON.stringify(data), { access: 'private', allowOverwrite: true, contentType: 'application/json' });
  return new Response(null, { status: 204 });
}
