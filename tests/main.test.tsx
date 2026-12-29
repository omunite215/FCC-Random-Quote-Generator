import { expect, test } from "bun:test";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderToString } from "react-dom/server";
import { Main } from "../src/main";

test("shows the error, not an endless spinner, when the first request fails", async () => {
	const client = new QueryClient({ defaultOptions: { queries: { retryOnMount: false } } });
	await client.prefetchQuery({
		queryKey: ["query"],
		queryFn: () => Promise.reject(new Error("Service unavailable")),
	});

	const html = renderToString(
		<QueryClientProvider client={client}>
			<Main />
		</QueryClientProvider>,
	);

	expect(html).toContain("Service unavailable");
	expect(html).not.toContain("Loading...");
});
