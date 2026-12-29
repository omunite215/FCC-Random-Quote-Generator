import { afterAll, expect, test } from "bun:test";
import axios from "axios";
import getQuote from "../src/services/quote.service";

let path: string | undefined;
let sentKey: boolean | undefined;
const site = Bun.serve({
	port: 0,
	fetch(request) {
		path = new URL(request.url).pathname;
		sentKey = request.headers.has("x-api-key");
		return Response.json({ quote: "Know thyself.", author: "Socrates" });
	},
});
axios.defaults.baseURL = site.url.origin;

afterAll(() => {
	axios.defaults.baseURL = undefined;
	return site.stop(true);
});

test("the browser asks this site for a quote and never handles an API key", async () => {
	expect(await getQuote()).toEqual({ quote: "Know thyself.", author: "Socrates" });
	expect(path).toBe("/api/quote");
	expect(sentKey).toBe(false);
});
