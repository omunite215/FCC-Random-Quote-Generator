import { afterAll, beforeEach, expect, mock, spyOn, test } from "bun:test";
import { GET } from "../api/quote";

const KEY = "server-side-key";
const upstream = spyOn(globalThis, "fetch");
spyOn(console, "error").mockImplementation(() => {});

const upstreamReplies = (body: unknown, init?: ResponseInit) =>
	upstream.mockResolvedValue(Response.json(body, init));

beforeEach(() => {
	upstream.mockReset();
	process.env.API_NINJAS_KEY = KEY;
	delete process.env.FARM_QUOTES_API_KEY;
});

afterAll(() => mock.restore());

test("returns only the quote and its author", async () => {
	upstreamReplies([{ quote: "Know thyself.", author: "Socrates", category: "wisdom" }]);

	const response = await GET();

	expect(response.status).toBe(200);
	expect(await response.json()).toEqual({ quote: "Know thyself.", author: "Socrates" });
});

test("sends the key to API Ninjas and refuses redirects that would forward it", async () => {
	upstreamReplies([{ quote: "q", author: "a" }]);

	await GET();

	const [url, init] = upstream.mock.calls[0];
	expect(String(url)).toStartWith("https://api.api-ninjas.com/");
	expect(new Headers(init?.headers).get("X-Api-Key")).toBe(KEY);
	expect(init?.redirect).toBe("error");
});

test("is never cached, so every click gets a new quote", async () => {
	upstreamReplies([{ quote: "q", author: "a" }]);

	expect((await GET()).headers.get("Cache-Control")).toBe("no-store");
});

test("still accepts the old variable name so existing deployments keep working", async () => {
	delete process.env.API_NINJAS_KEY;
	process.env.FARM_QUOTES_API_KEY = "old-name-key";
	upstreamReplies([{ quote: "q", author: "a" }]);

	expect((await GET()).status).toBe(200);
	expect(new Headers(upstream.mock.calls[0][1]?.headers).get("X-Api-Key")).toBe("old-name-key");
});

test("fails without calling API Ninjas when no key is configured", async () => {
	delete process.env.API_NINJAS_KEY;

	expect((await GET()).status).toBe(500);
	expect(upstream).not.toHaveBeenCalled();
});

test("hides upstream error details from the visitor", async () => {
	upstreamReplies({ error: `Invalid API Key ${KEY}` }, { status: 401 });

	const response = await GET();

	expect(response.status).toBe(502);
	expect(await response.text()).not.toContain(KEY);
});

test.each([
	["an empty list", []],
	["an object", { message: "hi" }],
	["a quote that is not text", [{ quote: 42, author: "a" }]],
])("rejects %s from upstream", async (_name, body) => {
	upstreamReplies(body);

	expect((await GET()).status).toBe(502);
});
