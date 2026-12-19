// Kiểm tra trước khi đăng: trang có đủ phần chính, JavaScript không lỗi cú pháp, dữ liệu bài sạch, và gom trang được.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { bundleJs, JS_PARTS, build } from "./build.mjs";

const html = readFileSync("index.html", "utf8");
let failed = false;
const fail = (m) => { console.error("✗ " + m); failed = true; };
const ok = (m) => console.log("✓ " + m);

for (const id of ["days", "payForm", "quiz", "sync", "btnExport", "btnImport"]) {
  html.includes(`id="${id}"`) ? ok(`có phần #${id}`) : fail(`thiếu phần #${id}`);
}

for (const ref of ['href="app.css?v=__CSS_V__"', 'src="app.js?v=__APP_V__"']) {
  html.includes(ref) ? ok(`index.html có ${ref}`) : fail(`index.html thiếu ${ref} (build.mjs cần chỗ này để gắn phiên bản)`);
}
if (!existsSync("app.css")) fail("thiếu app.css");

// Từng phần JavaScript phải đúng cú pháp, và cả file app.js nối từ chúng
const checkJs = (name, code) => {
  const f = `/tmp/check-${name.replace(/[^\w.-]/g, "_")}.js`;
  writeFileSync(f, code);
  try { execFileSync("node", ["--check", f], { stdio: "pipe" }); ok(`${name} đúng cú pháp`); }
  catch (e) { fail(`${name} lỗi cú pháp:\n${e.stderr}`); }
};
[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach((m, i) => checkJs(`index.html script #${i + 1}`, m[1]));
for (const f of JS_PARTS()) checkJs(f, readFileSync(f, "utf8"));
const app = bundleJs();
checkJs("app.js (gộp)", app);
// cùng một tên khai báo hai lần ở hai file sẽ làm cả trang dừng
const seen = new Map();
for (const f of JS_PARTS()) for (const m of readFileSync(f, "utf8").matchAll(/^(?:const|let|function|class)\s+([A-Za-z_$][\w$]*)/gm)) {
  if (seen.has(m[1])) fail(`${m[1]} khai báo hai lần: ${seen.get(m[1])} và ${f}`); else seen.set(m[1], f);
}
app.includes('GAME_V="__GAME_V__"') ? ok("có chỗ gắn phiên bản game.js") : fail('thiếu GAME_V="__GAME_V__" trong js/');
for (const t of ["__CACHE_V__", "__APP_V__", "__CSS_V__"]) readFileSync("sw.js", "utf8").includes(t) ? ok(`sw.js có ${t}`) : fail(`sw.js thiếu ${t}`);

// Dữ liệu bài học (LS_HB trong data/lessons.js): bắt các lỗi hay gặp khi sinh bài mới
const lessonsSrc = readFileSync("data/lessons.js", "utf8");
const hbStart = lessonsSrc.indexOf("\nconst LS_HB={") + 1, hbEnd = lessonsSrc.lastIndexOf("};");
if (hbStart < 1 || hbEnd < hbStart) fail("không tìm thấy dữ liệu bài học LS_HB trong data/lessons.js");
else {
  let hb = null;
  try { hb = JSON.parse(lessonsSrc.slice(hbStart + "const LS_HB=".length, hbEnd + 1)); ok(`đọc được dữ liệu ${Object.keys(hb).length} bài`); }
  catch (e) { fail("LS_HB không phải JSON hợp lệ: " + e.message); }
  if (hb) {
    const issues = [];
    const RULES = [
      [/\\[a-zA-Z]+/, "ký hiệu LaTeX (\\mathbf, \\quad, \\text…)"],
      [/ightarrow/, "mũi tên LaTeX bị hỏng (ightarrow)"],
      [/\$/, "dấu $ thừa"],
      [/\*[^*\n]{1,40}\*/, "dấu * markdown"],
      [/(^|[^ァ-ヺー}〜~0-9０-９])人\{じん\}/, "人 đứng một mình phải đọc ひと"],
      [/[0-9０-９]人\{じん\}/, "người đếm phải là ひとり/ふたり/〜にん"],
      [/[0-9０-９]階\{かい\(がい\)\}/, "階 sau số phải ghi đúng かい hoặc がい"],
      [/[0-9０-９]分\{ふん\(ぷん\)\}/, "分 sau số phải ghi đúng ふん hoặc ぷん"],
    ];
    const walk = (v, path) => {
      if (typeof v === "string") { for (const [re, msg] of RULES) if (re.test(v)) issues.push(`${path}: ${msg}`); }
      else if (v && typeof v === "object") for (const k in v) walk(v[k], `${path}.${k}`);
    };
    for (const n in hb) {
      walk(hb[n], "bài " + n);
      (hb[n].d?.l || []).forEach((r, i) => {
        if (!Array.isArray(r) || r.length !== 4) issues.push(`bài ${n} hội thoại dòng ${i + 1}: phải đủ 4 trường [người nói, câu, nghĩa, romaji]`);
        else if (r[3] && /[À-ỹđĐ]/.test(r[3])) issues.push(`bài ${n} hội thoại dòng ${i + 1}: cột romaji đang chứa tiếng Việt (lệch cột)`);
      });
      const pairs = [...(hb[n].p || []), ...(hb[n].e || []), ...(hb[n].s || []), ...(hb[n].g || []).flatMap((g) => g[2] || [])];
      pairs.forEach(([, vi]) => { if (/\)\*;|\*\(/.test(vi || "")) issues.push(`bài ${n}: nghĩa câu ví dụ bị dồn hai câu: "${vi.slice(0, 40)}…"`); });
    }
    if (issues.length) fail(`dữ liệu bài học có ${issues.length} lỗi:\n  ` + issues.slice(0, 30).join("\n  ") + (issues.length > 30 ? `\n  … và ${issues.length - 30} lỗi khác` : ""));
    else ok("dữ liệu bài học sạch (không ký hiệu thô, furigana 人・階・分 đúng, hội thoại đủ cột)");
  }
}

if (existsSync("game.js")) {
  writeFileSync("/tmp/game-check.mjs", readFileSync("game.js", "utf8"));
  try { execFileSync("node", ["--check", "/tmp/game-check.mjs"], { stdio: "pipe" }); ok("game.js đúng cú pháp"); }
  catch (e) { fail(`game.js lỗi cú pháp:\n${e.stderr}`); }
}

if (existsSync("firebase-config.txt")) {
  const t = readFileSync("firebase-config.txt", "utf8");
  /apiKey\s*:/.test(t) && /projectId\s*:/.test(t) ? ok("có cấu hình Firebase") : fail("firebase-config.txt thiếu apiKey hoặc projectId");
} else {
  console.warn("! chưa có firebase-config.txt, trang sẽ chỉ lưu dữ liệu trên trình duyệt");
}

if (!failed) {
  try { const v = build("/tmp/check-site"); ok(`gom thử trang được (app.js ${v.appV})`); }
  catch (e) { fail("gom trang lỗi: " + e.message); }
}

if (failed) { console.error("\nKiểm tra thất bại, trang KHÔNG được đăng."); process.exit(1); }
console.log("\nMọi thứ ổn, tiếp tục đăng trang.");
