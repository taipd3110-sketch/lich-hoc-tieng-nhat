// Gom trang vào thư mục _site để đăng lên GitHub Pages.
//   node scripts/build.mjs        -> tạo _site/ (mở thử bằng: npx serve _site)
// Việc nó làm:
//   1. Nối data/lessons.js và các file trong js/ (theo thứ tự tên file) thành một file app.js.
//      Nối thành một file để trang chạy y như khi code còn nằm chung trong index.html.
//   2. Gắn mã phiên bản (băm theo nội dung) vào app.js, app.css, game.js và tên bộ nhớ đệm trong sw.js,
//      nên mỗi lần đăng không phải tự tăng số phiên bản nữa: file nào đổi thì trình duyệt tự lấy bản mới.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, cpSync, existsSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export const JS_PARTS = () => ["data/lessons.js", ...readdirSync("js").filter((f) => f.endsWith(".js")).sort().map((f) => "js/" + f)];
export const bundleJs = () => JS_PARTS().map((f) => readFileSync(f, "utf8").replace(/\n?$/, "\n")).join("");

const hash = (buf) => createHash("sha256").update(buf).digest("hex").slice(0, 10);
const COPY = ["firebase-config.txt", "giong.html", "manifest.webmanifest", "game.js", "tai.glb", "tai-icon.webp", "tai-run.webp", "kana-strokes.json", "audio", "icons", "scenes", "media"];

function filesUnder(dir) {
  return readdirSync(dir).sort().flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? filesUnder(p) : [p]; });
}

export function build(out = "_site") {
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  for (const f of COPY) if (existsSync(f)) cpSync(f, join(out, f), { recursive: true });

  const gameV = existsSync("game.js") ? hash(readFileSync("game.js")) : "0";
  const app = bundleJs().replace('GAME_V="__GAME_V__"', `GAME_V="${gameV}"`);
  const css = readFileSync("app.css", "utf8");
  const appV = hash(app), cssV = hash(css);
  writeFileSync(join(out, "app.js"), app);
  writeFileSync(join(out, "app.css"), css);
  const stamp = (t) => t.replaceAll("__APP_V__", appV).replaceAll("__CSS_V__", cssV);
  writeFileSync(join(out, "index.html"), stamp(readFileSync("index.html", "utf8")));

  // Tên bộ nhớ đệm đổi khi bất kỳ file nào của trang đổi: service worker mới sẽ xóa bản cũ.
  const all = createHash("sha256");
  for (const p of filesUnder(out)) all.update(p + "\0").update(readFileSync(p));
  const sw = readFileSync("sw.js", "utf8");
  all.update(sw);
  const cacheV = all.digest("hex").slice(0, 10);
  writeFileSync(join(out, "sw.js"), stamp(sw).replaceAll("__CACHE_V__", cacheV));
  writeFileSync(join(out, ".nojekyll"), "");
  return { appV, cssV, gameV, cacheV };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const v = build(process.argv[2] || "_site");
  console.log(`Đã gom trang vào ${process.argv[2] || "_site"}: app.js ${v.appV}, app.css ${v.cssV}, game.js ${v.gameV}, bộ nhớ đệm ${v.cacheV}`);
}
