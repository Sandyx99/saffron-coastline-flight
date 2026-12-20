/**
 * Saffron Coastline — golden-hour archipelago flight game.
 *
 * A complete canvas-2D pseudo-3D flight game in one self-contained
 * game/index.html: 12 story missions (rings, delivery, photo, rescue,
 * race, storm-run, carrier landing), 5 aircraft with distinct stats and
 * silhouettes, hangar + upgrades, 6 named islands with landmarks
 * (volcano, lighthouse, port city, terraces, mesa, pine fjord),
 * 4 weather fronts, 4 day phases, 3 cameras (chase, lit cockpit,
 * tower flyby), 40 target rings, 3 runways + 1 aircraft carrier with
 * touchdown grading, minimap, radio chatter, WebAudio engine/wind,
 * 3 save slots and localStorage progression. No assets, no network.
 *
 * This entry point copies game/ and screenshots/ into the output
 * directory (MAKEFUN_OUTPUT_DIR or /output) and writes dossier.json
 * there using the kit's buildDossier helper.
 */
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

async function main(): Promise<void> {
  mkdirSync(outDir, { recursive: true });
  cpSync(join(here, "game"), join(outDir, "game"), { recursive: true });
  cpSync(join(here, "screenshots"), join(outDir, "screenshots"), {
    recursive: true,
  });
  const dossier = await buildDossier(outDir, caps);
  if (dossier !== undefined && dossier !== null) {
    writeFileSync(
      join(outDir, "dossier.json"),
      JSON.stringify(dossier, null, 2) + "\n",
    );
  }
  console.log(`Saffron Coastline: game + screenshots copied, dossier at ${join(outDir, "dossier.json")}`);
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exitCode = 1;
});
