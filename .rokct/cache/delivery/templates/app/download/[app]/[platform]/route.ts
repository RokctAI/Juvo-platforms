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

// GET /download/<app>/<platform>: the newest release build of a juvo app,
// as a 302 (Ray, 2026-12-07: every site hides the direct GitHub link the
// way Supacharge's /download/<platform> does). The download buttons point
// here, so a visitor sees this site's address, never the release URL.
// loadJuvoBuilds() reads the release (cached an hour) and falls back to the
// releases page when no file can be named. Unknown app or platform: 404.
// A prefetch gets 204, never a download.

import { NextResponse } from "next/server";

import { loadJuvoBuilds } from "@/components/custom/juvo/juvo-load";
import { JUVO_BUILD_IDS } from "@/components/custom/juvo/juvo-releases";
import { isJuvoAppId } from "@/components/custom/juvo/juvo-tour";

function isPrefetch(request: Request): boolean {
  const h = request.headers;
  return (
    h.get("next-router-prefetch") === "1" ||
    h.get("rsc") === "1" ||
    h.get("purpose") === "prefetch" ||
    (h.get("sec-purpose") ?? "").includes("prefetch")
  );
}

export async function GET(request: Request, context: { params: Promise<{ app: string; platform: string }> }) {
  const { app, platform } = await context.params;
  if (!isJuvoAppId(app) || !(JUVO_BUILD_IDS as readonly string[]).includes(platform)) {
    return NextResponse.json({ error: "Unknown download" }, { status: 404 });
  }
  if (isPrefetch(request)) return new NextResponse(null, { status: 204 });
  const build = (await loadJuvoBuilds(app)).find((b) => b.id === platform);
  if (!build) return NextResponse.json({ error: "Unknown download" }, { status: 404 });
  return NextResponse.redirect(build.href, { status: 302, headers: { "cache-control": "no-store" } });
}
