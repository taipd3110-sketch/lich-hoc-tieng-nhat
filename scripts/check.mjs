// Kiểm tra trước khi đăng: trang có đủ phần chính và JavaScript không lỗi cú pháp.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";

const html = readFileSync("index.html", "utf8");
let failed = false;
const fail = (m) => { console.error("✗ " + m); failed = true; };
const ok = (m) => console.log("✓ " + m);

for (const id of ["days", "payForm", "quiz", "sync", "btnExport", "btnImport"]) {
  html.includes(`id="${id}"`) ? ok(`có phần #${id}`) : fail(`thiếu phần #${id}`);
}

const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
if (!scripts.length) fail("không tìm thấy JavaScript của trang");
scripts.forEach((code, i) => {
  const f = `/tmp/page-script-${i}.mjs`;
  writeFileSync(f, code);
  try { execFileSync("node", ["--check", f], { stdio: "pipe" }); ok(`JavaScript #${i + 1} đúng cú pháp`); }
  catch (e) { fail(`JavaScript #${i + 1} lỗi cú pháp:\n${e.stderr}`); }
});

// Dữ liệu bài học (LS_HB): bắt các lỗi hay gặp khi sinh bài mới
const hbLine = html.split("\n").find((l) => l.startsWith("const LS_HB="));
if (!hbLine) fail("không tìm thấy dữ liệu bài học LS_HB");
else {
  let hb = null;
  try { hb = JSON.parse(hbLine.slice("const LS_HB=".length).replace(/;\s*$/, "")); ok(`đọc được dữ liệu ${Object.keys(hb).length} bài`); }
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

if (failed) { console.error("\nKiểm tra thất bại, trang KHÔNG được đăng."); process.exit(1); }
console.log("\nMọi thứ ổn, tiếp tục đăng trang.");
