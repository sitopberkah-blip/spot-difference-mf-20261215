// Twin Isles — Spot the Difference: a best-spot-the-difference-game entry
// (Node 22, standard library only). The game is the game/ folder beside this
// file: one static page a desktop browser plays offline, no library and no
// network request. This program hands the entry in — it copies game/ and
// screenshots/ to the output directory and writes dossier.json there with
// the vendored make.fun library, which is what the judge reads.
//
// Play locally with `node serve.ts` (http://localhost:8080). Outside the
// grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's caps: text_max_bytes shapes the dossier bytes; the rest refuse
// an entry the scorer would refuse anyway (over 4 screenshots or one over
// 256 KiB, an oversized game/ tree or path), so a local run surfaces the
// problem before a submission is spent on it.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.log("Twin Isles: game/, screenshots/ and dossier.json written to " + out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error("Twin Isles: no dossier.json written: " + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
