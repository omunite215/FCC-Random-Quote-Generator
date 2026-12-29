import { expect, test } from "bun:test";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

// Farm copies matching env vars into the bundle even when no code uses them,
// so the only reliable check is to build with a fake key and look for it.
test("a production build never contains the API key", async () => {
	const fakeKey = "fake-key-that-must-not-ship";
	const outDir = await mkdtemp(join(tmpdir(), "quote-dist-"));
	try {
		const build = Bun.spawn(["bun", "run", "build", "-o", outDir], {
			env: { ...process.env, API_NINJAS_KEY: fakeKey, FARM_QUOTES_API_KEY: fakeKey },
			stdout: "ignore",
			stderr: "ignore",
		});
		expect(await build.exited).toBe(0);

		const files = await Array.fromAsync(new Bun.Glob("**/*.{html,js,css,map}").scan(outDir));
		expect(files).toContain("index.html");
		for (const file of files) {
			expect(await Bun.file(join(outDir, file)).text(), file).not.toContain(fakeKey);
		}
	} finally {
		await rm(outDir, { recursive: true, force: true });
	}
}, 60_000);
