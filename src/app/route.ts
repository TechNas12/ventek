import { readFile } from "fs/promises";
import path from "path";

// The home page is plain HTML built on the tasteskill kit (public/index.html, its kit in public/assets).
// It is served as-is so the kit's scripts (nav, form, motion, moments) run without React hydration.
export async function GET() {
  const html = await readFile(path.join(process.cwd(), "public", "index.html"), "utf-8");
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
