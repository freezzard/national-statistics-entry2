// NipponStat local preview server.
// Serves only the files under app/ on 127.0.0.1, default port 8080.
// Usage: node serve.ts [--port 8090]
// Nothing here is part of the entry's judgement surface beyond letting a
// browser load the site while screenshots are taken.
import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const appRoot = resolve(fileURLToPath(new URL("./app", import.meta.url)));
const cliArgs = process.argv.slice(2);
const flagPos = cliArgs.indexOf("--port");
const wantedPort = flagPos === -1 ? 8080 : Number(cliArgs[flagPos + 1]);
const listenPort =
  Number.isInteger(wantedPort) && wantedPort > 0 && wantedPort < 65536
    ? wantedPort
    : 8080;

const mimeByExt: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json",
};

function nipponMime(pathname: string): string {
  const ext = extname(pathname).toLowerCase();
  const found = mimeByExt[ext];
  const chosen = found === undefined ? "application/octet-stream" : found;
  return chosen;
}

function nipponResolve(rawPath: string): string {
  const decoded = decodeURIComponent(rawPath);
  const withIndex = decoded.endsWith("/") ? decoded + "index.html" : decoded;
  const joined = join(appRoot, normalize(withIndex));
  const resolved = resolve(joined);
  const inside = resolved === appRoot || resolved.startsWith(appRoot + sep);
  const guarded = inside ? resolved : "";
  return guarded;
}

const nipponServer = createServer((req, res) => {
  const parsed = new URL(req.url ?? "/", "http://127.0.0.1");
  let target = "";
  try {
    target = nipponResolve(parsed.pathname);
  } catch (nipponErr: unknown) {
    res.writeHead(400);
    res.end("bad request");
    return;
  }
  if (target === "") {
    res.writeHead(403);
    res.end("forbidden");
    return;
  }
  let byteLen = 0;
  try {
    const info = statSync(target);
    if (info.isFile() === false) {
      throw new Error("not a file");
    }
    byteLen = info.size;
  } catch (nipponErr: unknown) {
    res.writeHead(404);
    res.end("not found");
    return;
  }
  res.writeHead(200, {
    "content-type": nipponMime(target),
    "content-length": byteLen,
    "cache-control": "no-store",
  });
  createReadStream(target).pipe(res);
});

nipponServer.listen(listenPort, "127.0.0.1", () => {
  console.log(`NipponStat preview on http://127.0.0.1:${listenPort}`);
});
