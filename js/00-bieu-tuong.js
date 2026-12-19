/* ---------- bộ biểu tượng vẽ tay cùng kiểu (thay emoji làm biểu tượng) ----------
   Mỗi hình trong khung 48×48: nền phẳng màu pastel, viền mực nâu bo tròn, hợp với nhân vật chibi. */
const BT_O="#5a3446";
const BT_C={sakura:"#f7a9c3",beni:"#e5484d",sky:"#9cc3ec",ai:"#3d6fd6",matcha:"#9ccf8e",yuzu:"#f6d26b",paper:"#fffaf0",wood:"#c99168",cha:"#8a5a44",ink:"#2b2540",gray:"#d9d3da",snow:"#ffffff",mint:"#bfe6dc",ume:"#c98bd6"};
const bt=(d,f,w)=>`<path d="${d}" fill="${f||"none"}" stroke="${BT_O}" stroke-width="${w||2.4}" stroke-linecap="round" stroke-linejoin="round"/>`;
const btR=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${BT_O}" stroke-width="2.4" stroke-linejoin="round"/>`;
const btC=(x,y,r,f,w)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${BT_O}" stroke-width="${w||2.4}"/>`;
const btT=(x,y,t,sz,f)=>`<text x="${x}" y="${y}" font-size="${sz}" text-anchor="middle" font-weight="700" fill="${f||BT_O}" font-family="'Kaisei Decol',serif">${t}</text>`;
const btClock=(h,m,f)=>{const a=(h%12+m/60)*30,b=m*6,p=(deg,l)=>[24+l*Math.sin(deg*Math.PI/180),25-l*Math.cos(deg*Math.PI/180)].map(v=>v.toFixed(1));const[hx,hy]=p(a,8),[mx,my]=p(b,12);
  return btC(24,25,17,f||BT_C.paper)+[0,90,180,270].map(d=>{const[x1,y1]=p(d,13.5),[x2,y2]=p(d,15.5);return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${BT_O}" stroke-width="2" stroke-linecap="round"/>`}).join("")+bt(`M24 25L${hx} ${hy}`,0,3)+bt(`M24 25L${mx} ${my}`,0,2.2)+`<circle cx="24" cy="25" r="2" fill="${BT_C.beni}"/>`};
const btBook=c=>btR(11,8,26,33,3,c)+bt("M16 8v33",0,2)+btR(19,14,13,7,1.5,BT_C.paper)+bt("M11 37h26",0,2);
const BT={
  /* người & nơi chốn chung */
  person:()=>btC(24,17,8,BT_C.paper)+bt("M10 41c0-9 6-14 14-14s14 5 14 14z",BT_C.sakura),
  globe:()=>btC(24,24,17,BT_C.sky)+bt("M12 16c5 1 7 5 5 9s2 7 7 6M30 9c-2 4 0 7 4 8s5 6 3 10M27 41c0-4 3-6 6-6",BT_C.matcha,2),
  question:()=>btR(8,8,32,32,10,BT_C.yuzu)+btT(24,33,"？",22),
  pin:()=>bt("M24 43s-13-13-13-23a13 13 0 0 1 26 0c0 10-13 23-13 23z",BT_C.beni)+btC(24,20,5,BT_C.paper),
  numbers:()=>btR(7,10,34,28,7,BT_C.mint)+btT(24,30,"123",14),
  box:()=>bt("M8 17l16-8 16 8v17l-16 8-16-8z",BT_C.wood)+bt("M8 17l16 8 16-8M24 25v17",0,2.2)+bt("M16 13l16 8",0,2),
  link:()=>btR(5,17,22,14,7,BT_C.sky)+btR(21,17,22,14,7,BT_C.sakura)+bt("M21 24h6",0,2.4),
  speech:()=>bt("M9 12h30a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H23l-9 7v-7H9a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z",BT_C.paper)+`<circle cx="16" cy="23" r="2.4" fill="${BT_O}"/><circle cx="24" cy="23" r="2.4" fill="${BT_O}"/><circle cx="32" cy="23" r="2.4" fill="${BT_O}"/>`,
  run:()=>bt("M8 32c0-6 4-9 9-9l7-9 6 4-2 6 9 3c3 1 4 3 4 5v2H8z",BT_C.sakura)+bt("M8 36h35",0,2.4)+bt("M14 28h4M20 28h3",0,1.8),
  bento:()=>btR(6,14,36,24,5,BT_C.beni)+btR(10,18,13,16,3,BT_C.paper)+btR(25,18,13,7,2,BT_C.matcha)+btR(25,27,13,7,2,BT_C.yuzu)+`<circle cx="16.5" cy="26" r="3" fill="${BT_C.beni}"/>`,
  bolt:()=>bt("M27 5L11 27h11l-3 16 18-24H26z",BT_C.yuzu),
  clock:()=>btClock(10,10),
  train:()=>btR(10,7,28,28,7,BT_C.sky)+btR(14,12,20,10,3,BT_C.paper)+`<circle cx="17" cy="28" r="2.4" fill="${BT_O}"/><circle cx="31" cy="28" r="2.4" fill="${BT_O}"/>`+bt("M15 35l-4 7M33 35l4 7M13 40h22",0,2.4),
  palette:()=>bt("M24 6C13 6 6 14 6 23c0 10 8 17 16 17 3 0 4-2 3-4s0-5 3-5h6c4 0 8-3 8-9C42 13 34 6 24 6z",BT_C.paper)+`<circle cx="15" cy="21" r="3.2" fill="${BT_C.beni}"/><circle cx="22" cy="14" r="3.2" fill="${BT_C.yuzu}"/><circle cx="31" cy="15" r="3.2" fill="${BT_C.matcha}"/><circle cx="35" cy="23" r="3.2" fill="${BT_C.ai}"/>`,
  tag:()=>bt("M6 10v14l18 18 18-18L24 6H10a4 4 0 0 0-4 4z",BT_C.yuzu)+btC(14,14,3,BT_C.paper,2),
  pencil:()=>bt("M9 39l3-10L31 10l7 7-19 19z",BT_C.yuzu)+bt("M31 10l3-3a3 3 0 0 1 4 0l3 3a3 3 0 0 1 0 4l-3 3",BT_C.sakura)+bt("M9 39l3-10 7 7z",BT_C.paper,2),
  books:()=>btR(7,12,9,29,2,BT_C.ai)+btR(17,8,9,33,2,BT_C.beni)+bt("M28 14l8-2 6 27-8 2z",BT_C.matcha)+bt("M5 41h38",0,2.4),
  /* nút và trang */
  cards:()=>`<g transform="rotate(-10 24 24)">${btR(9,10,20,28,4,BT_C.sky)}</g><g transform="rotate(8 24 24)">${btR(19,9,20,28,4,BT_C.sakura)}${btT(29,29,"あ",13)}</g>`,
  mic:()=>btR(17,5,14,23,7,BT_C.sakura)+bt("M11 22a13 13 0 0 0 26 0M24 35v7M17 42h14",0,2.4),
  headphones:()=>bt("M8 30v-5a16 16 0 0 1 32 0v5",0,3)+btR(6,27,9,14,4,BT_C.sakura)+btR(33,27,9,14,4,BT_C.sakura),
  torii:()=>bt("M5 11c6 2 32 2 38 0l-2 6H7z",BT_C.beni)+btR(9,17,30,5,1,BT_C.beni)+bt("M14 22v20M34 22v20",0,3.4)+bt("M24 17v5",0,2.4),
  eye:()=>bt("M4 24s7-12 20-12 20 12 20 12-7 12-20 12S4 24 4 24z",BT_C.paper)+btC(24,24,6.5,BT_C.ai)+`<circle cx="26" cy="22" r="2" fill="#fff"/>`,
  bulb:()=>bt("M24 6a12 12 0 0 0-7 22c1 1 2 3 2 5h10c0-2 1-4 2-5A12 12 0 0 0 24 6z",BT_C.yuzu)+bt("M19 38h10M21 42h6",0,2.4),
  folder:()=>bt("M6 13a3 3 0 0 1 3-3h10l4 4h16a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z",BT_C.yuzu),
  file:()=>bt("M12 6h16l10 10v24a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3z",BT_C.paper)+bt("M28 6v10h10",0,2.2)+bt("M15 26h17M15 32h12",0,2),
  /* đồ vật trong luyện nghe */
  key:()=>btC(15,17,9,BT_C.yuzu)+btC(15,17,3,BT_C.paper,2)+bt("M21 23l18 18M33 35l4-4M29 31l3-3",0,3),
  meishi:()=>btR(5,12,38,25,3,BT_C.paper)+bt("M11 20h14M11 26h20M11 31h10",0,2)+btC(35,21,3.5,BT_C.beni,1.6),
  watch:()=>btR(18,3,12,9,3,BT_C.ai)+btR(18,36,12,9,3,BT_C.ai)+btC(24,24,12,BT_C.paper)+bt("M24 24v-6M24 24l4 3",0,2.4),
  book_r:()=>btBook(BT_C.beni),book_b:()=>btBook(BT_C.ai),book_g:()=>btBook(BT_C.matcha),book_o:()=>btBook("#f5a043"),
  camera:()=>btR(5,14,38,25,6,BT_C.gray)+bt("M16 14l3-5h10l3 5",BT_C.gray)+btC(24,26,8,BT_C.ai)+btC(24,26,3.5,BT_C.sky,2)+`<circle cx="36" cy="19" r="2" fill="${BT_C.beni}"/>`,
  tv:()=>btR(5,10,38,26,5,BT_C.ink)+btR(9,14,30,18,3,BT_C.sky)+bt("M17 42h14M24 36v6",0,2.4),
  radio:()=>bt("M12 14L34 6",0,2.4)+btR(5,14,38,26,6,"#f5a043")+btC(16,27,7,BT_C.paper)+bt("M28 21h10M28 27h10M28 33h10",0,2),
  coffee:()=>bt("M9 18h24v13a10 10 0 0 1-10 10h-4A10 10 0 0 1 9 31z",BT_C.paper)+bt("M33 22h3a5 5 0 0 1 0 10h-4",0,2.4)+bt("M16 7c-2 3 2 5 0 8M23 7c-2 3 2 5 0 8",0,2)+`<rect x="11" y="20" width="20" height="5" fill="${BT_C.cha}" opacity=".7"/>`,
  choco:()=>`<g transform="rotate(-12 24 24)">${btR(9,6,30,36,4,BT_C.cha)}${bt("M19 6v36M29 6v36M9 18h30M9 30h30",0,2)}${bt("M9 26h30v16H9z",BT_C.beni)}</g>`,
  gift:()=>btR(7,19,34,22,3,BT_C.sakura)+btR(5,13,38,8,2,BT_C.beni)+bt("M24 13v28",0,3)+bt("M24 13c-4-8-13-6-9 0M24 13c4-8 13-6 9 0",0,2.4),
  car:()=>bt("M6 31v-5l5-2 5-8h15l6 8 5 2v5z",BT_C.beni)+bt("M19 18h9l3 6H17z",BT_C.sky,2)+btC(15,32,4.5,BT_C.ink)+btC(33,32,4.5,BT_C.ink),
  laptop:()=>btR(10,10,28,20,3,BT_C.ink)+btR(13,13,22,14,2,BT_C.sky)+bt("M4 34h40l-3 5H7z",BT_C.gray),
  hospital:()=>btR(8,10,32,32,3,BT_C.paper)+btR(19,4,10,8,2,BT_C.paper)+bt("M24 17v12M18 23h12",0,4).replace(BT_O,BT_C.beni)+btR(20,34,8,8,1,BT_C.sky),
  bank:()=>bt("M5 17L24 6l19 11z",BT_C.yuzu)+bt("M11 20v15M19 20v15M29 20v15M37 20v15",0,3)+btR(6,36,36,6,1,BT_C.gray),
  alarm:()=>btClock(7,0,BT_C.paper)+bt("M8 12l6-5M40 12l-6-5",0,3)+bt("M14 39l-3 4M34 39l3 4",0,2.4),
  bag:()=>bt("M17 17v-3a7 7 0 0 1 14 0v3",0,2.6)+bt("M8 17h32l-3 24H11z",BT_C.sakura)+btC(24,26,2.5,BT_C.yuzu,1.8),
  umbrella:()=>bt("M5 24a19 17 0 0 1 38 0c-3-3-6-3-9 0-3-3-7-3-10 0-3-3-7-3-10 0-3-3-6-3-9 0z",BT_C.ai)+bt("M24 24v13a4 4 0 0 1-8 0",0,2.6)+bt("M24 7V4",0,2.4),
  school:()=>bt("M6 20L24 9l18 11",BT_C.beni)+btR(9,20,30,21,1,BT_C.paper)+btR(20,29,8,12,1,BT_C.wood)+btR(12,24,6,5,1,BT_C.sky)+btR(30,24,6,5,1,BT_C.sky)+btC(24,17,2.6,BT_C.yuzu,1.8),
  office:()=>btR(8,10,32,32,3,BT_C.gray)+[14,22,30].map(y=>btR(13,y-1,8,5,1,BT_C.sky)+btR(27,y-1,8,5,1,BT_C.sky)).join("")+btR(20,35,8,7,1,BT_C.wood),
  bell:()=>bt("M10 34a14 14 0 0 1 28 0z",BT_C.yuzu)+btR(6,34,36,5,2,BT_C.wood)+btC(24,17,2.8,BT_C.yuzu,2),
  dining:()=>btC(24,25,14,BT_C.paper)+btC(24,25,8,BT_C.sakura,2)+bt("M6 8v10a3 3 0 0 0 3 3v20M6 8v8M9 8v8",0,2.2)+bt("M42 8c-4 2-5 7-4 12h4v21",0,2.2),
  sofa:()=>btR(9,12,30,16,5,BT_C.mint)+bt("M5 23a4 4 0 0 1 8 0v4h22v-4a4 4 0 0 1 8 0v12H5z",BT_C.ai)+bt("M9 35v5M39 35v5",0,2.4),
  meeting:()=>btR(10,20,28,10,4,BT_C.wood)+[14,24,34].map(x=>btC(x,13,4,BT_C.sakura,2)+btC(x,37,4,BT_C.sky,2)).join(""),
  toilet:()=>btC(15,11,4,BT_C.ai,2)+bt("M10 18h10l-1 11h-2v12h-4V29h-2z",BT_C.ai,2)+btC(33,11,4,BT_C.beni,2)+bt("M33 17l7 15h-4v9h-6v-9h-4z",BT_C.beni,2)+bt("M24 7v35",0,1.8),
  calendar:()=>btR(7,10,34,31,4,BT_C.paper)+bt("M7 19h34",BT_C.beni)+`<path d="M7 14a4 4 0 0 1 4-4h26a4 4 0 0 1 4 4v5H7z" fill="${BT_C.beni}" stroke="${BT_O}" stroke-width="2.4"/>`+bt("M16 6v8M32 6v8",0,2.6)+btT(24,36,"曜",13),
  bed:()=>bt("M5 40V14M43 40V27",0,2.8)+btR(5,27,38,8,2,BT_C.sky)+btR(9,20,10,7,3,BT_C.paper)+bt("M19 27c0-6 4-7 9-7h15v7z",BT_C.sakura)+bt("M30 8h6l-6 6h6",0,2),
  house:()=>bt("M5 23L24 7l19 16",BT_C.beni)+btR(10,22,28,19,1,BT_C.paper)+btR(20,29,8,12,1,BT_C.wood)+btR(13,26,5,5,1,BT_C.sky),
  store:()=>btR(7,12,34,30,2,BT_C.paper)+bt("M5 12h38l-2 8H7z",BT_C.sakura)+[14,24,34].map(x=>btR(x-3,24,6,6,1,BT_C.sky)).join("")+btR(19,33,10,9,1,BT_C.ai)+btT(24,10,"百",8),
  picture:()=>btR(5,9,38,30,2,BT_C.wood)+btR(10,14,28,20,1,BT_C.sky)+bt("M10 34l9-10 6 6 5-4 8 8z",BT_C.matcha,2)+btC(31,20,3,BT_C.yuzu,1.6),
  plane:()=>bt("M44 8c-2-2-6 0-9 3L27 19 8 14l-3 3 15 8-6 7-6-1-2 2 7 4 4 7 2-2-1-6 7-6 8 15 3-3-5-19 8-8c3-3 5-7 3-9z",BT_C.snow),
  bus:()=>btR(8,6,32,32,5,BT_C.matcha)+btR(12,11,24,12,2,BT_C.sky)+`<circle cx="15" cy="31" r="2.4" fill="${BT_C.yuzu}" stroke="${BT_O}" stroke-width="1.6"/><circle cx="33" cy="31" r="2.4" fill="${BT_C.yuzu}" stroke="${BT_O}" stroke-width="1.6"/>`+bt("M13 38v4M35 38v4",0,3),
  shinkansen:()=>bt("M4 34V24c0-6 5-10 12-10h10c10 0 18 8 18 20z",BT_C.snow)+bt("M30 15c6 1 10 6 11 11H28z",BT_C.sky,2)+bt("M4 29h40",0,2).replace(BT_O,BT_C.ai)+bt("M4 41h40",0,2.4),
  subway:()=>btR(9,6,30,30,8,BT_C.yuzu)+btR(13,11,22,11,2,BT_C.sky)+bt("M24 11v11",0,2)+`<circle cx="16" cy="29" r="2.2" fill="${BT_O}"/><circle cx="32" cy="29" r="2.2" fill="${BT_O}"/>`+bt("M15 36l-4 6M33 36l4 6",0,2.4),
  ship:()=>bt("M4 29h40l-6 11H10z",BT_C.ai)+btR(13,19,22,10,2,BT_C.snow)+btR(19,10,10,9,2,BT_C.beni)+bt("M4 44c4-3 8-3 12 0s8 3 12 0 8-3 12 0",0,2),
  walk:()=>bt("M14 30c-3-6-2-14 2-16s7 3 7 10-2 12-5 13-3-4-4-7z",BT_C.sakura)+bt("M28 18c-1-7 2-12 6-12s5 6 4 12-4 10-7 9-3-5-3-9z",BT_C.sakura)+`<circle cx="14" cy="41" r="3" fill="${BT_C.sakura}" stroke="${BT_O}" stroke-width="2"/><circle cx="35" cy="31" r="3" fill="${BT_C.sakura}" stroke="${BT_O}" stroke-width="2"/>`,
  bike:()=>btC(12,31,8,"none")+btC(36,31,8,"none")+bt("M12 31l7-13h12l5 13M19 18l7 13h10M24 12h6M31 18l-2-6",0,2.4).replace('fill="none"','fill="none"'),
  densha:()=>btR(7,9,34,26,5,"#f5a043")+btR(11,13,11,9,2,BT_C.sky)+btR(26,13,11,9,2,BT_C.sky)+bt("M7 27h34",0,2)+bt("M13 35l-3 7M35 35l3 7",0,2.4)+bt("M20 5h8",0,2.4),
  research:()=>btC(24,24,17,BT_C.sky)+bt("M12 16c5 1 7 5 5 9s2 7 7 6M30 9c-2 4 0 7 4 8s5 6 3 10",BT_C.matcha,2)+btC(31,31,7,"rgba(255,255,255,.7)",2.4)+bt("M36 36l6 6",0,3.4),
  pc:()=>btR(7,8,34,24,3,BT_C.ink)+btR(10,11,28,18,2,BT_C.sky)+bt("M20 32l-2 7h12l-2-7M14 41h20",0,2.4),
  kyoto:()=>bt("M14 42V16M34 42V16",0,3.4)+bt("M5 12c6 2 32 2 38 0l-2 6H7z",BT_C.beni)+bt("M9 24h30",0,3).replace(BT_O,BT_C.beni)+bt("M24 18v6",0,2.4)+bt("M6 42h36",0,2.4)
};
const BT_SET=new Set(Object.keys(BT));
function bico(k,cls){const f=BT[k];if(!f)return "";return `<svg class="bt${cls?" "+cls:""}" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${f()}</svg>`}
function bicoClock(h,m,cls){return `<svg class="bt${cls?" "+cls:""}" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${btClock(h,m)}</svg>`}
/* tên nhóm từ vựng có emoji ở đầu: đổi emoji đó sang biểu tượng vẽ */
const BT_GROUP={"👤":"person","🌏":"globe","❓":"question","📍":"pin","🔢":"numbers","📦":"box","🔗":"link","💬":"speech","🏃":"run","🍱":"bento","⚡":"bolt","🕐":"clock","🚃":"train","🎨":"palette","📚":"books","🏷️":"tag","🏷":"tag","✍️":"pencil","✍":"pencil"};
function btGroupName(name){const m=String(name).match(/^([^\p{L}\p{N}\s]+)\s*/u);if(!m)return {ic:"",text:name};const k=BT_GROUP[m[1]]||BT_GROUP[m[1].replace(/\uFE0F/g,"")];return {ic:k?bico(k,"bt-grp"):"",text:name.slice(m[0].length)}}
/* chỗ đặt biểu tượng trong HTML tĩnh: <i data-bt="tên"></i> */
document.querySelectorAll("i[data-bt]").forEach(e=>{e.outerHTML=bico(e.dataset.bt,e.className)});
