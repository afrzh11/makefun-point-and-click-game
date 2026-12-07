// main.ts — hands the game in for make.fun's "Make the best point and click game"
// bounty. Copies game/ and screenshots/ from this repository into the output
// directory and writes dossier.json there with buildDossier from
// vendor/makefun-game.ts. Node 22, standard library only; run as `node main.ts`.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.
//
// NOTE: the grader's output directory is a mount point the program may write
// inside but must never remove, rename or chmod itself — so clear only the
// ENTRIES inside it, never the directory itself (rmSync(outDir) dies with
// EACCES/EPERM there and the run exits 1).
import { cpSync, mkdirSync, writeFileSync, rmSync, readdirSync, chmodSync, lstatSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Copies out of the read-only repository keep the read-only modes (0444
// files, 0555 dirs). The grader reads /output as another user, so every file
// left there must be world-readable (0644) and every directory world-readable
// and enterable (0755) — and a later run must be able to clear them again.
function chmodTree(dir: string): void {
  // The directory itself too: cpSync preserves the source mode (the repo's
  // dirs are setgid 2770, which lands as 2555), and a 0555 directory cannot
  // be cleared by a later run.
  chmodSync(dir, 0o755);
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (lstatSync(p).isDirectory()) {
      chmodSync(p, 0o755);
      chmodTree(p);
    } else {
      chmodSync(p, 0o644);
    }
  }
}

mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}
cpSync(join(repoRoot, "game"), join(outDir, "game"), { recursive: true });
cpSync(join(repoRoot, "screenshots"), join(outDir, "screenshots"), {
  recursive: true,
});
chmodTree(join(outDir, "game"));
chmodTree(join(outDir, "screenshots"));

writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  }),
);
chmodSync(join(outDir, "dossier.json"), 0o644);

console.log(`Wrote ${outDir}/dossier.json`);
