import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
const base = "http://127.0.0.1:3000", kind = process.env.KIND;
const sh = (c) => execSync(c, { encoding: "utf8" });
const id = sh("docker inspect -f '{{.Id}}' site").trim();
const cg = `/sys/fs/cgroup/system.slice/docker-${id}.scope/`;
const mb = () => {
  const s = Object.fromEntries(readFileSync(cg + "memory.stat", "utf8").trim().split("\n").map((l) => l.split(" ")));
  const cpu = Number(/usage_usec (\d+)/.exec(readFileSync(cg + "cpu.stat", "utf8"))[1]) / 1e6;
  const hits = /max (\d+)/.exec(readFileSync(cg + "memory.events", "utf8"))[1];
  let swap = 0; try { swap = Number(readFileSync(cg + "memory.swap.current", "utf8")) / 2 ** 20; } catch {}
  return `own ${(s.anon / 2 ** 20).toFixed(0)} MB, in use ${((Number(readFileSync(cg + "memory.current", "utf8")) - s.inactive_file) / 2 ** 20).toFixed(0)} MB, swap ${swap.toFixed(0)} MB, limit hit ${hits}, processor ${cpu.toFixed(0)} s`;
};
const nap = (ms) => new Promise((r) => setTimeout(r, ms));
let bytes = 0, bad = 0, n = 0;
const get = async (u) => { try { const r = await fetch(base + u, { headers: { accept: "image/avif,image/webp,*/*" } }); const b = await r.arrayBuffer(); bytes += b.byteLength; n++; if (!r.ok) { bad++; if (bad < 4) console.log("not ok", r.status, u); } return r.headers.get("content-type")?.includes("html") ? new TextDecoder().decode(b) : ""; } catch (e) { bad++; return ""; } };
console.log(`${kind} | started: ${mb()}`);
for (let round = 1; round <= 24; round++) {
  if (kind !== "after") sh("docker exec site rm -rf .next/cache/images"); // the resized copies are old again too
  const urls = new Set();
  for (const p of ["/", "/apps/customer", "/apps/manager", "/apps/driver"]) {
    const html = (await get(p)).replaceAll("&amp;", "&");
    for (const m of html.matchAll(/<img[^>]*>/g)) {
      const set = /srcSet="([^"]+)"/i.exec(m[0]);
      // a phone and a laptop: the size each would pick
      if (set) { const c = set[1].split(", ").map((x) => x.split(" ")).map(([u, w]) => [u, parseInt(w)]); for (const want of [384, 640]) urls.add((c.find(([, w]) => w >= want) ?? c.at(-1))[0]); }
      else { const s = /src="([^"]+)"/.exec(m[0]); if (s?.[1].startsWith("/")) urls.add(s[1]); }
    }
  }
  const q = [...urls];
  await Promise.all(Array.from({ length: 6 }, async () => { for (let u = q.shift(); u; u = q.shift()) await get(u); }));
  if ([1, 2, 4, 8, 12, 16, 20, 24].includes(round)) console.log(`${kind} | round ${round}, ${urls.size} pictures: ${mb()}`);
  await nap(5500);
}
await nap(45000);
console.log(`${kind} | after resting: ${mb()} | ${n} answers, ${bad} bad, ${(bytes / 1e6).toFixed(0)} MB sent`);
