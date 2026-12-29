import { expect, test } from "bun:test";
import { networkInterfaces } from "node:os";

const network = Object.values(networkInterfaces())
	.flatMap((addresses) => addresses ?? [])
	.filter(({ family, internal }) => family === "IPv4" && !internal);

const freePort = async () => {
	const probe = Bun.serve({ port: 0, fetch: () => new Response() });
	const { port } = probe; // reads as 0 once the probe has stopped
	await probe.stop(true);
	return String(port);
};

// The dev server hands out every file in this folder, .env included, and both
// servers spend the API key's quota. Neither may answer another device.
test.skipIf(network.length === 0).each([
	["dev", ["node", "node_modules/@farmfe/cli/bin/farm.mjs", "start", "--port"]],
	// Not "bun": that can be a wrapper script, and killing it leaves the server running.
	["preview", [process.execPath, "scripts/preview.ts"]],
])("the %s server only answers this computer", async (_name, command) => {
	const port = await freePort();
	const server = Bun.spawn([...command, port], {
		env: { ...process.env, PORT: port },
		stdout: "ignore",
		stderr: "ignore",
	});
	const answers = (host: string) =>
		fetch(`http://${host}:${port}/`, { signal: AbortSignal.timeout(2_000) }).then(
			() => true,
			() => false,
		);
	try {
		while (!(await answers("localhost"))) {
			expect(server.exitCode).toBeNull();
			await Bun.sleep(100);
		}
		const exposed = await Promise.all(network.map(({ address }) => answers(address)));
		expect(exposed).not.toContain(true);
	} finally {
		server.kill();
		await server.exited;
	}
}, 30_000);
