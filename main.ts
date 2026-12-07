import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

process.umask(0o022);
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const data = readFileSync(join(here, "POSTS.json"));
const dest = join(outDir, "POSTS.json");
writeFileSync(dest, data);
chmodSync(dest, 0o644);
