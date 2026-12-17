import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const here = fileURLToPath(new URL(".", import.meta.url));
mkdirSync(out, { recursive: true });
for (const directory of ["game", "screenshots"]) {
  const source = join(here, directory);
  if (existsSync(source)) {
    cpSync(source, join(out, directory), { recursive: true });
  }
}
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000
};
try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
} catch (error) {
  if (!(error instanceof DossierError)) throw error;
  console.error(error.message);
  process.exitCode = 1;
}
