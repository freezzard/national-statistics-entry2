// NipponStat entry program — "Make the best national statistics site".
//
// The site itself lives in app/ as plain static files: one index.html, one
// stylesheet, and four small scripts (data, charts, views, boot). No build
// step, no network fetch, no framework. The screenshots under screenshots/
// are real renders of that site in a desktop browser and on a phone.
//
// This program hands the entry in. It copies app/ and screenshots/ from
// beside this file into the output directory and writes dossier.json there
// with buildDossier from the vendored make.fun library — the same library
// the scorer runs, so the dossier it writes here is byte for byte the one
// the scorer expects. vendor/makefun-frontend.ts is the kit's copy,
// untouched.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The dossier's Totals line is the judge's first-load view, so the site is
// deliberately light: five first-load files, no fonts to fetch, no images
// beyond inline SVG. Everything the visitor sees is drawn from data.js.
//
// NipponStat is an original design: vermilion hanko masthead, paper
// background, tabular numerals, a six-card macro strip, a statistical
// explorer with indicator switch / range / transform / two-series compare,
// a 47-prefecture tile map with a sortable, filterable, downloadable
// table, and a bulletin rail plus release calendar with flash / final /
// revised tags. Figures are the published figures of the Statistics Bureau
// of Japan, the Cabinet Office, MHLW, the Bank of Japan, the Ministry of
// Finance and MLIT, labelled with their vintages in app/data.js.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

// ---------------------------------------------------------------------------
// NipponStat dossier assembly
// ---------------------------------------------------------------------------

type NipponDossierLimits = {
  textMaxBytes: number;
  shotMaxCount: number;
  shotMaxBytes: number;
  appMaxFiles: number;
  appMaxBytes: number;
};

const NIPPON_LIMITS: NipponDossierLimits = {
  textMaxBytes: 163840,
  shotMaxCount: 4,
  shotMaxBytes: 262144,
  appMaxFiles: 993,
  appMaxBytes: 16777216,
};

const NIPPON_APP_NAME = "app";
const NIPPON_SHOTS_NAME = "screenshots";
const NIPPON_DOSSIER_NAME = "dossier.json";
const NIPPON_INDEX_NAME = "index.html";

function nipponRepoRoot(): string {
  const hereUrl = new URL(".", import.meta.url);
  const rootPath = fileURLToPath(hereUrl);
  return rootPath;
}

function nipponOutputDir(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  const chosen = envDir === undefined || envDir === "" ? "/output" : envDir;
  return chosen;
}

function nipponEnsureDir(path: string): void {
  mkdirSync(path, { recursive: true });
}

function nipponCopyTree(source: string, target: string): void {
  cpSync(source, target, { recursive: true });
}

function nipponRegularNames(dir: string): string[] {
  const entries = readdirSync(dir, { withFileTypes: true });
  const names: string[] = [];
  for (const entry of entries) {
    if (entry.isFile()) {
      names.push(entry.name);
    }
  }
  names.sort();
  return names;
}

function nipponByteSize(path: string): number {
  const info = statSync(path);
  const size = info.size;
  return size;
}

function nipponCheckApp(repoRoot: string): string[] {
  const appDir = join(repoRoot, NIPPON_APP_NAME);
  const problems: string[] = [];
  if (existsSync(appDir) === false) {
    problems.push("app/ is missing");
    return problems;
  }
  const indexPath = join(appDir, NIPPON_INDEX_NAME);
  if (existsSync(indexPath) === false) {
    problems.push("app/index.html is missing");
    return problems;
  }
  const indexBytes = nipponByteSize(indexPath);
  if (indexBytes > 1048576) {
    problems.push("app/index.html is over 1 MiB");
  }
  return problems;
}

function nipponCheckShots(repoRoot: string): string[] {
  const shotsDir = join(repoRoot, NIPPON_SHOTS_NAME);
  const problems: string[] = [];
  if (existsSync(shotsDir) === false) {
    problems.push("screenshots/ is missing");
    return problems;
  }
  const names = nipponRegularNames(shotsDir);
  if (names.length < 3) {
    problems.push("fewer than 3 screenshots");
  }
  if (names.length > NIPPON_LIMITS.shotMaxCount) {
    problems.push("more than 4 screenshots");
  }
  for (const name of names) {
    const bytes = nipponByteSize(join(shotsDir, name));
    if (bytes > NIPPON_LIMITS.shotMaxBytes) {
      problems.push(name + " is over 256 KiB");
    }
    const lowered = name.toLowerCase();
    const isJpeg = lowered.endsWith(".jpg") || lowered.endsWith(".jpeg");
    const isPng = lowered.endsWith(".png");
    if (isJpeg === false && isPng === false) {
      problems.push(name + " is not PNG or JPEG");
    }
  }
  return problems;
}

function nipponFail(problems: string[]): void {
  const joined = problems.join("; ");
  throw new Error("NipponStat entry check failed: " + joined);
}

function nipponWriteDossier(outDir: string): string {
  const dossierText = buildDossier(outDir, {
    text_max_bytes: NIPPON_LIMITS.textMaxBytes,
    screenshots: {
      max: NIPPON_LIMITS.shotMaxCount,
      max_bytes: NIPPON_LIMITS.shotMaxBytes,
    },
    app_max_files: NIPPON_LIMITS.appMaxFiles,
    app_max_bytes: NIPPON_LIMITS.appMaxBytes,
  });
  const dossierPath = join(outDir, NIPPON_DOSSIER_NAME);
  writeFileSync(dossierPath, dossierText);
  return dossierPath;
}

function nipponAssemble(): string {
  const repoRoot = nipponRepoRoot();
  const outDir = nipponOutputDir();
  const problems: string[] = [];
  const appProblems = nipponCheckApp(repoRoot);
  for (const problem of appProblems) {
    problems.push(problem);
  }
  const shotProblems = nipponCheckShots(repoRoot);
  for (const problem of shotProblems) {
    problems.push(problem);
  }
  if (problems.length > 0) {
    nipponFail(problems);
  }
  nipponEnsureDir(outDir);
  nipponCopyTree(join(repoRoot, NIPPON_APP_NAME), join(outDir, NIPPON_APP_NAME));
  nipponEnsureDir(join(outDir, NIPPON_SHOTS_NAME));
  if (existsSync(join(repoRoot, NIPPON_SHOTS_NAME))) {
    nipponCopyTree(join(repoRoot, NIPPON_SHOTS_NAME), join(outDir, NIPPON_SHOTS_NAME));
  }
  const dossierPath = nipponWriteDossier(outDir);
  const dossierBytes = nipponByteSize(dossierPath);
  console.log("NipponStat dossier: " + dossierBytes + " bytes");
  return dossierPath;
}

let nipponDossierPath = "";
try {
  nipponDossierPath = nipponAssemble();
} catch (nipponErr: unknown) {
  const message = nipponErr instanceof Error ? nipponErr.message : String(nipponErr);
  console.error(message);
  process.exitCode = 1;
}
if (nipponDossierPath !== "") {
  console.log("NipponStat dossier written to " + nipponDossierPath);
}
