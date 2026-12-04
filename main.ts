// Mirror Pairs hand-in program.
// Copies the static game and its screenshots from this repository into
// the output directory, then writes dossier.json with the house
// library so the judge reads exactly what was handed in.

import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyIntoOutput(name: string): void {
  const from = join(repoRoot, name);
  const to = join(outputDir, name);
  rmSync(to, { recursive: true, force: true });
  cpSync(from, to, { recursive: true });
}

// The dossier is built from the copied output, never from the repo,
// so what the judge reads is byte for byte what was handed in.
mkdirSync(outputDir, { recursive: true });
copyIntoOutput("game");
copyIntoOutput("screenshots");

const dossier = buildDossier(outputDir, dossierCaps);
writeFileSync(join(outputDir, "dossier.json"), dossier);

console.log(`Mirror Pairs handed in: game, screenshots and dossier.json (${dossier.length} bytes) in ${outputDir}`);
