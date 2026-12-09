import { readFile, writeFile, rm, access } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import { build } from "vite";

const root = fileURLToPath(new URL("../", import.meta.url));
const temporary = path.join(root, ".prerender");
const output = path.join(root, "dist/index.html");

try {
  await build({
    root,
    logLevel: "warn",
    ssr: { noExternal: ["gsap"] },
    build: {
      ssr: "src/entry-server.tsx",
      outDir: temporary,
      emptyOutDir: true,
      rollupOptions: { output: { entryFileNames: "entry-server.js" } },
    },
  });
  const { render } = await import(pathToFileURL(path.join(temporary, "entry-server.js")));
  const markup = render();
  // Fail the build if server and client asset names ever diverge.
  const assets = [...markup.matchAll(/(?:src|srcset)="([^"]+)"/gi)]
    .flatMap((match) => match[1].split(",").map((entry) => entry.trim().split(" ")[0]))
    .filter((asset) => asset.startsWith("/assets/"));
  await Promise.all(assets.map((asset) => access(path.join(root, "dist", asset))));
  const html = await readFile(output, "utf8");
  const outlet = '<div id="root"></div>';
  if (!html.includes(outlet)) throw new Error("Missing pre-render outlet");
  await writeFile(output, html.replace(outlet, () => `<div id="root">${markup}</div>`));
  console.log("Homepage pre-rendered: complete HTML with verified local image references.");
} finally {
  await rm(temporary, { recursive: true, force: true });
}
