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

// Server loaders for the Juvo pages (delivery_sdk 1.2.0): an app's tour
// steps (its feature guide and gallery skip list, as the build read them)
// and its latest release builds (GitHub's releases API).
//
// The tour is a file since 1.7.0: scripts/juvo-tour-fetch.mjs writes
// juvo-tour-data.json next to this one while the site is built, together
// with the pictures it names. Nothing here asks GitHub for either while the
// site runs. Where that step hasn't run, the file is empty and the pages
// draw the snapshot in juvo-tour.ts.
//
// The releases still go through Next's data cache for an hour (a few
// kilobytes), as a download button must open the newest release; one that
// cannot be read gives buttons that open the release page.
//
// Environment (both optional):
//   JUVO_RELEASES_API      where the releases API is asked (default
//                          https://api.github.com)
//   JUVO_GITHUB_TOKEN      a read-only token for the releases API. Optional:
//                          the three repos are public, but GitHub allows 60
//                          unauthenticated calls an hour per IP, and a
//                          shared build or function IP can spend that on
//                          someone else's behalf (the buttons then link the
//                          release page). Server-side only; never NEXT_PUBLIC_.

import "server-only";

import { pickJuvoBuilds, type GithubRelease, type JuvoBuild } from "./juvo-releases";
import { JUVO_APP_REPOS, JUVO_GALLERY_SNAPSHOT, snapshotSteps, type JuvoAppId, type JuvoTourStep } from "./juvo-tour";
import tourData from "./juvo-tour-data.json";

/** How often the latest release is asked for (seconds). */
const RELEASES_REVALIDATE_SECONDS = 3600;
const TIMEOUT_MS = 8000;

/** An app's tour as the page draws it. */
export interface JuvoTour {
  steps: JuvoTourStep[];
  /** Step names the README gallery leaves out. */
  exclusions: string[];
  /** false while the page is drawing the snapshot. */
  live: boolean;
}

function releasesApi(env: Record<string, string | undefined> = process.env): string {
  const set = env.JUVO_RELEASES_API?.trim();
  return (set && /^https?:\/\//.test(set) ? set : "https://api.github.com").replace(/\/+$/, "");
}

function releaseHeaders(env: Record<string, string | undefined> = process.env): Record<string, string> {
  const headers: Record<string, string> = {
    accept: "application/vnd.github+json",
    "x-github-api-version": "2022-11-28",
    "user-agent": "juvo-platforms-site",
  };
  const token = env.JUVO_GITHUB_TOKEN?.trim();
  if (token) headers.authorization = `Bearer ${token}`;
  return headers;
}

/** An app's tour as the build read it, or the snapshot where the build step hasn't run. */
export async function loadJuvoTour(app: JuvoAppId): Promise<JuvoTour> {
  const built = (tourData as Partial<Record<JuvoAppId, { steps: JuvoTourStep[]; exclusions: string[] }>>)[app];
  if (built) return { ...built, live: true };
  return { steps: snapshotSteps(app), exclusions: [...JUVO_GALLERY_SNAPSHOT[app]], live: false };
}

/** The Android and Windows builds of an app's latest release. */
export async function loadJuvoBuilds(app: JuvoAppId): Promise<JuvoBuild[]> {
  try {
    const res = await fetch(`${releasesApi()}/repos/${JUVO_APP_REPOS[app]}/releases/latest`, {
      headers: releaseHeaders(),
      next: { revalidate: RELEASES_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) throw new Error(`releases API answered ${res.status}`);
    return pickJuvoBuilds(app, (await res.json()) as GithubRelease);
  } catch (error) {
    console.warn(`[juvo] ${app} latest release: ${error instanceof Error ? error.message : error}; linking the release page`);
    return pickJuvoBuilds(app, null);
  }
}
