const API_URL = "https://api.api-ninjas.com/v1/quotes";

const reply = (body: object, status = 200) =>
	Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

// Runs on the server, so the API key never reaches the browser.
export async function GET(): Promise<Response> {
	// FARM_QUOTES_API_KEY is the old name. Remove it once Vercel has API_NINJAS_KEY.
	const key = process.env.API_NINJAS_KEY || process.env.FARM_QUOTES_API_KEY;
	if (!key) {
		console.error("API_NINJAS_KEY is not set");
		return reply({ error: "The quote service is not configured." }, 500);
	}

	try {
		const upstream = await fetch(API_URL, {
			headers: { "X-Api-Key": key },
			redirect: "error", // following one would hand the key to another host
			signal: AbortSignal.timeout(8_000),
		});
		if (!upstream.ok) throw new Error(`API Ninjas responded with ${upstream.status}`);

		const [item] = (await upstream.json()) as { quote?: unknown; author?: unknown }[];
		if (typeof item?.quote !== "string" || typeof item.author !== "string") {
			throw new Error("API Ninjas sent an unexpected response");
		}
		return reply({ quote: item.quote, author: item.author });
	} catch (error) {
		console.error("Could not fetch a quote:", error);
		return reply({ error: "Could not fetch a quote right now." }, 502);
	}
}
