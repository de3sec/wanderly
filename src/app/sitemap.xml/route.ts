export async function GET() {
	const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
	const urls = ["/", "/search"].map((path) => `${base}${path}`);
	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${u}</loc></url>`).join("\n")}\n</urlset>`;
	return new Response(xml, { headers: { "Content-Type": "application/xml" } });
} 