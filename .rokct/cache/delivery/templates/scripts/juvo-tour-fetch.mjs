/*
 * Copyright (c) 2026 ROKCT INTELLIGENCE (PTY) LTD
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published
 * by the Free Software Foundation, version 3.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 */

// Fetches the app pictures of the Juvo site while the site is built
// (delivery_sdk 1.7.0). Ray, 2026-12-26: "Why don't those pictures not
// fetch during build and keep as files not in memory?" The host runs it as
// its npm `prebuild`, after scripts/compose.sh:
//
//   node scripts/juvo-tour-fetch.mjs
//
// For each app it reads the tour on main (one commit for the whole app, so
// the guide and its pictures always belong together), makes every picture
// in the sizes the pages ask for, and writes
//
//   public/juvo/tour/<app>/<device>/<name>-<width>.webp   plain files
//   public/juvo/tour/<app>/svg/<name>.svg
//   components/custom/juvo/juvo-tour-data.json            the steps and captions
//
// so the running site reads nothing from GitHub, resizes nothing and keeps
// no picture in memory. New pictures arrive with the next build.
//
<<<<<<< HEAD
// Nothing half done: when a file can't be had after a few tries, or isn't
// what it should be, the build stops here and says which one. The site that
// is live stays as it is, with the pictures it has.
//
//   JUVO_TOUR_RAW_ORIGIN   where raw repo files are read (default
//                          https://raw.githubusercontent.com)

import { execFileSync } from "node:child_process";
import { mkdir, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
=======
// The files come over git, each app's tour in one transfer: asked for one
// by one, GitHub now and then refuses a file (a 503 in the first test).
//
// Nothing half done: when an app's tour can't be had after a few tries, or a
// file isn't what it should be, the build stops here and says which one. The
// site that is live stays as it is, with the pictures it has.
//
//   JUVO_TOUR_GIT_ORIGIN   where the app repos are (default https://github.com)

import { execFile } from "node:child_process";
import { mkdir, mkdtemp, readFile, rename, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";
>>>>>>> rokct/juvo-pictures-at-build

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public/juvo/tour");
const DATA = path.join(ROOT, "components/custom/juvo/juvo-tour-data.json");
<<<<<<< HEAD
const TRIES = 5;
const AT_ONCE = 6;
=======
const TRIES = 4;
const AT_ONCE = 4;
>>>>>>> rokct/juvo-pictures-at-build

// The same rules the pages use (Node runs the TypeScript file as it is).
const tour = await import(pathToFileURL(path.join(ROOT, "components/custom/juvo/juvo-tour.ts")).href);
const { default: sharp } = await import("sharp");
<<<<<<< HEAD
const origin = process.env.JUVO_TOUR_RAW_ORIGIN?.trim() || tour.JUVO_TOUR_RAW_ORIGIN;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function read(url) {
  let last;
  for (let i = 0; i < TRIES; i++) {
    if (i) await wait(1000 * 2 ** i);
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (res.ok) return new Uint8Array(await res.arrayBuffer());
      last = `answered ${res.status}`;
    } catch (error) {
      last = error instanceof Error ? error.message : String(error);
=======
const origin = process.env.JUVO_TOUR_GIT_ORIGIN?.trim() || "https://github.com";

const run = promisify(execFile);
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** The newest tour folder of an app, and nothing else of its repo, in `dir`. */
async function checkout(app, dir) {
  const url = `${origin}/${tour.JUVO_APP_REPOS[app]}`;
  const git = (...args) => run("git", args, { timeout: 120000, env: { ...process.env, GIT_TERMINAL_PROMPT: "0" } });
  let last;
  for (let i = 0; i < TRIES; i++) {
    if (i) await wait(3000 * 2 ** i);
    try {
      await rm(dir, { recursive: true, force: true });
      await git("clone", "-q", "--depth", "1", "--filter=blob:none", "--sparse", "--branch", tour.JUVO_TOUR_BRANCH, url, dir);
      await git("-C", dir, "sparse-checkout", "set", "marketing/tour");
      return;
    } catch (error) {
      last = String(error?.stderr || error?.message || error).trim().split("\n").at(-1);
>>>>>>> rokct/juvo-pictures-at-build
    }
  }
  throw new Error(`${url}: ${last}, after ${TRIES} tries`);
}

<<<<<<< HEAD
/** Today's commit of an app's main branch; the branch name where git can't tell. */
function commitOf(app) {
  try {
    const out = execFileSync("git", ["ls-remote", `https://github.com/${tour.JUVO_APP_REPOS[app]}`, `refs/heads/${tour.JUVO_TOUR_BRANCH}`], {
      encoding: "utf8",
      timeout: 30000,
      stdio: ["ignore", "pipe", "ignore"],
    });
    const sha = out.slice(0, 40);
    if (/^[0-9a-f]{40}$/.test(sha)) return sha;
  } catch {
    // no git here, or GitHub's git side is down: the raw files may still answer
  }
  return tour.JUVO_TOUR_BRANCH;
}

=======
>>>>>>> rokct/juvo-pictures-at-build
async function each(items, work) {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: AT_ONCE }, async () => {
      for (let item = queue.shift(); item; item = queue.shift()) await work(item);
    }),
  );
}

<<<<<<< HEAD
async function main() {
=======
async function main(repos) {
>>>>>>> rokct/juvo-pictures-at-build
  const fresh = `${OUT}.new`;
  await rm(fresh, { recursive: true, force: true });
  const data = {};
  const files = [];
<<<<<<< HEAD
  for (const app of tour.JUVO_APP_IDS) {
    const ref = commitOf(app);
    const at = (file) => tour.juvoTourRawUrl(app, file, origin, ref);
    const text = async (file) => new TextDecoder().decode(await read(at(file)));
=======
  await Promise.all(tour.JUVO_APP_IDS.map((app) => checkout(app, path.join(repos, app))));
  for (const app of tour.JUVO_APP_IDS) {
    const text = (file) => readFile(path.join(repos, app, file), "utf8");
>>>>>>> rokct/juvo-pictures-at-build
    const steps = tour.parseFeatureGuide(await text(tour.JUVO_TOUR_GUIDE));
    if (steps.length === 0) throw new Error(`${app}: the feature guide has no steps`);
    data[app] = { steps, exclusions: tour.parseGalleryExclusions(await text(tour.JUVO_TOUR_GALLERY)) };
    const devices = tour.JUVO_TOUR_TABLET_APPS.includes(app) ? ["phone", "tablet"] : ["phone"];
<<<<<<< HEAD
    for (const device of devices) for (const step of steps) files.push({ app, device, file: step.file, at });
    for (const file of tour.JUVO_TOUR_SCREENS[app]) files.push({ app, device: "svg", file, at });
  }
  let bytes = 0;
  await each(files, async ({ app, device, file, at }) => {
    if (!tour.isJuvoTourFile(device, file)) throw new Error(`${app}: ${file} is not a tour file name`);
    const checked = tour.checkJuvoTourBytes(device, await read(at(`${tour.JUVO_TOUR_DIRS[device]}/${file}`)));
=======
    for (const device of devices) for (const step of steps) files.push({ app, device, file: step.file });
    for (const file of tour.JUVO_TOUR_SCREENS[app]) files.push({ app, device: "svg", file });
  }
  let bytes = 0;
  await each(files, async ({ app, device, file }) => {
    if (!tour.isJuvoTourFile(device, file)) throw new Error(`${app}: ${file} is not a tour file name`);
    const checked = tour.checkJuvoTourBytes(device, await readFile(path.join(repos, app, tour.JUVO_TOUR_DIRS[device], file)));
>>>>>>> rokct/juvo-pictures-at-build
    if (!checked.ok) throw new Error(`${app}/${device}/${file}: ${checked.reason}`);
    const put = async (src, content) => {
      const to = path.join(fresh, path.relative("/juvo/tour", src));
      await mkdir(path.dirname(to), { recursive: true });
      await writeFile(to, content);
      bytes += content.length;
    };
    if (device === "svg") return put(tour.juvoTourSrc(app, device, file), checked.value);
    for (const width of tour.JUVO_TOUR_WIDTHS[device]) {
      await put(tour.juvoTourSrc(app, device, file, width), await sharp(checked.value).resize({ width, withoutEnlargement: true }).webp({ quality: 75 }).toBuffer());
    }
  });
  await rm(OUT, { recursive: true, force: true });
  await rename(fresh, OUT);
  await writeFile(DATA, `${JSON.stringify(data, null, 2)}\n`);
  console.log(`[juvo] ${files.length} tour pictures ready as files, ${(bytes / 1e6).toFixed(1)} MB`);
}

<<<<<<< HEAD
try {
  await main();
} catch (error) {
  await rm(`${OUT}.new`, { recursive: true, force: true });
  console.error(`[juvo] The app pictures could not be fetched, so this build stops and the live site stays as it is.\n[juvo] ${error instanceof Error ? error.message : error}`);
  process.exit(1);
=======
const repos = await mkdtemp(path.join(tmpdir(), "juvo-tour-"));
try {
  await main(repos);
} catch (error) {
  await rm(`${OUT}.new`, { recursive: true, force: true });
  console.error(`[juvo] The app pictures could not be fetched, so this build stops and the live site stays as it is.\n[juvo] ${error instanceof Error ? error.message : error}`);
  process.exitCode = 1;
} finally {
  await rm(repos, { recursive: true, force: true });
>>>>>>> rokct/juvo-pictures-at-build
}
