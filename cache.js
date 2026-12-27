import { readdirSync, writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const files = readdirSync("dist", { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile() && f.name !== "sw.js")
  .map((f) => (f.parentPath + "/" + f.name).slice(4));
const version = createHash("sha256");
for (const file of files) version.update(readFileSync("dist" + file));
writeFileSync(
  "dist/sw.js",
  `const key='caro-${version.digest("hex").slice(0, 12)}'
const files=${JSON.stringify(files)}
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(cache=>cache.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const old of await caches.keys())if(old.startsWith('caro-')&&old!==key)await caches.delete(old)
  await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url)
  if(url.origin!==self.location.origin||e.request.method!=='GET')return
  const path=url.pathname==='/'?'/index.html':url.pathname
  if(files.includes(path))e.respondWith(caches.open(key).then(cache=>cache.match(path)).then(hit=>hit||fetch(e.request)))
})`,
);
