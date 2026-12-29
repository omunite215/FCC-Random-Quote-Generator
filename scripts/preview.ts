// Serves dist/ the way Vercel does: same security headers, same API handler.
// `farm preview` can do neither, and the CSP is only enforced here and in production.
import { GET } from "../api/quote";
import vercel from "../vercel.json";

const server = Bun.serve({
	hostname: "localhost",
	port: Number(process.env.PORT) || 1911,
	async fetch(request) {
		const { pathname } = new URL(request.url);
		const file = Bun.file(`dist${pathname === "/" ? "/index.html" : pathname}`);

		let response = new Response("Not found", { status: 404 });
		if (pathname === "/api/quote") response = await GET();
		else if (await file.exists()) response = new Response(file);

		for (const { key, value } of vercel.headers[0].headers) response.headers.set(key, value);
		return response;
	},
});

console.log(`Previewing dist/ at ${server.url}`);
