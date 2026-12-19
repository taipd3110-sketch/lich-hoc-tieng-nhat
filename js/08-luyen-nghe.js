/* ===== 聴解 Luyện nghe: dữ liệu + âm thanh nạp từ máy người học, chỉ lưu trong trình duyệt (IndexedDB), không đưa lên trang ===== */
const LN={db:null,data:null,url:{},au:null,stopAt:0,btn:null,prog:{}};
try{LN.prog=JSON.parse(localStorage.getItem("jp-ln")||"{}")}catch(e){}
function lnSaveProg(){try{localStorage.setItem("jp-ln",JSON.stringify(LN.prog))}catch(e){}}
function lnDB(){if(LN.db)return Promise.resolve(LN.db);return new Promise((ok,no)=>{let r;try{r=indexedDB.open("tai-luyen-nghe",1)}catch(e){no(e);return}r.onupgradeneeded=()=>r.result.createObjectStore("kv");r.onsuccess=()=>{LN.db=r.result;ok(LN.db)};r.onerror=()=>no(r.error)})}
async function lnGet(k){const d=await lnDB();return new Promise((ok,no)=>{const q=d.transaction("kv").objectStore("kv").get(k);q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)})}
async function lnPutMany(list){const d=await lnDB();return new Promise((ok,no)=>{const t=d.transaction("kv","readwrite"),s=t.objectStore("kv");list.forEach(([k,v])=>s.put(v,k));t.oncomplete=()=>ok();t.onerror=()=>no(t.error)})}
async function lnData(){if(LN.data)return LN.data;try{LN.data=(await lnGet("data"))||null}catch(e){LN.data=null}return LN.data}
async function lnImport(files){
  files=[...files];if(!files.length)return;const st=$("lnSt");const say_=t=>{if(st)st.textContent=t};
  let data=(await lnData())||{};let nj=0;
  for(const f of files.filter(f=>/\.json$/i.test(f.name))){try{const j=JSON.parse(await f.text());for(const k in j){if(j[k]&&j[k].sections){data[k]=j[k];nj++}}}catch(e){}}
  if(!Object.keys(data).length){say_("Chưa thấy tệp dữ liệu .json (vd: vnjpclub_luyen_nghe_bai1-19.json). Hãy chọn cả thư mục hoặc chọn kèm tệp json.");return}
  /* ghép tệp mp3 với bài/track: theo thư mục baiNN/tK_…, nếu không có thư mục thì theo tên tệp gốc trong đường dẫn audio */
  const tail={};for(const k in data)for(const [tk,u] of Object.entries(data[k].tracks||{}))tail[String(u).split("/").pop().toLowerCase()]=tail[String(u).split("/").pop().toLowerCase()]||[k,tk];
  const put=[];let na=0,ni=0;const dirKeys=new Set(),loose=new Set();
  /* xếp tệp có thư mục baiNN lên trước để tệp lẻ không ghi đè */
  files.sort((x,y)=>(/bai0*\d+\//i.test(y.webkitRelativePath||"")?1:0)-(/bai0*\d+\//i.test(x.webkitRelativePath||"")?1:0));
  for(const f of files){const p=(f.webkitRelativePath||f.name).replace(/\\/g,"/");
    if(/\.(mp3|m4a|wav|ogg)$/i.test(f.name)){let k=null,tk=null,byDir=false;const m=p.match(/bai0*(\d+)\/(t\d+)_/i);
      /* tệp trong thư mục baiNN chỉ được gắn đúng bài NN; tên tệp lặp lại giữa các bài (vd bai02 và bai27 đều có 05A-5.mp3) nên không được ghép theo tên */
      if(m){byDir=true;if(data[m[1]]){k=m[1];tk=m[2]}}else{const nm=f.name.replace(/^t\d+_/i,"").toLowerCase();if(tail[nm])[k,tk]=tail[nm]}
      if(k){const key="a:"+k+":"+tk;if(byDir)dirKeys.add(key);else if(dirKeys.has(key)||loose.has(key))continue;else loose.add(key);put.push([key,f]);na++}}
    else if(/\.(webp|png|jpe?g|gif)$/i.test(f.name)){put.push(["i:"+p.split("/").slice(-2).join("/").toLowerCase(),f]);put.push(["i:"+f.name.toLowerCase(),f]);ni++}}
  say_(`Đang lưu ${na} tệp âm thanh${ni?`, ${ni} ảnh`:""}…`);
  try{put.push(["data",data]);if(na)put.push(["impv",2]);await lnPutMany(put)}catch(e){say_("Trình duyệt không cho lưu dữ liệu (có thể đang ở chế độ ẩn danh hoặc hết dung lượng).");return}
  LN.data=data;Object.values(LN.url).forEach(u=>{try{URL.revokeObjectURL(u)}catch(e){}});LN.url={};
  toast(`Đã nạp luyện nghe: ${Object.keys(data).length} bài, ${na} tệp âm thanh 🎧`);lnRender(lsN);
}
async function lnBlobUrl(key){if(key in LN.url)return LN.url[key];let b=null;try{b=await lnGet(key)}catch(e){}LN.url[key]=b?URL.createObjectURL(b):null;return LN.url[key]}
function lnStop(){if(LN.au){LN.au.pause()}document.querySelectorAll("#lk_n .ln-vid").forEach(v=>{if(!v.paused)v.pause()});document.querySelectorAll("#lk_n .ln-vsub").forEach(x=>x.hidden=true);if(LN.btn){LN.btn.classList.remove("on");LN.btn=null}}
async function lnPlay(btn,n,tk,t){
  if(LN.btn===btn){lnStop();return}lnStop();
  const u=await lnBlobUrl("a:"+n+":"+tk);if(!u){toast("Chưa có tệp âm thanh "+tk+" của bài "+n+". Hãy nạp lại thư mục audio.");return}
  if(!LN.au){LN.au=new Audio();LN.au.addEventListener("timeupdate",()=>{if(LN.stopAt&&LN.au.currentTime>=LN.stopAt)lnStop()});LN.au.addEventListener("ended",lnStop)}
  const [a,b]=String(t||"").split(",").map(Number);
  if(LN.au.dataset.k!==n+tk){LN.au.src=u;LN.au.dataset.k=n+tk;await new Promise(r=>{LN.au.addEventListener("loadedmetadata",r,{once:true});setTimeout(r,1500)})}
  LN.au.playbackRate=+(($("lnRate")||{}).value||1);
  LN.au.currentTime=isFinite(a)?a:0;LN.stopAt=isFinite(b)?b+.25:0;LN.btn=btn;btn.classList.add("on");
  try{await LN.au.play()}catch(e){lnStop();return}
  const sec=btn.closest(".ln-sec"),st=sec&&sec.querySelector(".ln-stage");LN.stage=st||null;LN.stIx=-2;if(st&&!LN.raf)LN.raf=requestAnimationFrame(lnStageTick);
}
const lnNorm=s=>String(s||"").normalize("NFKC").toLowerCase().replace(/[\s、。・,，.:：〜～\-ー（）()「」]/g,"").replace(/^(\d+)(歳|さい|円|えん)$/,"$1");
function lnPlayIc(){return `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`}
/* Tranh minh hoạ tự vẽ cho phần luyện nghe bài 1–5 (thay ảnh gốc): bảng lựa chọn có hình + sơ đồ */
const LN_FLAG={"日本":"🇯🇵","中国":"🇨🇳","韓国":"🇰🇷","インド":"🇮🇳","インドネシア":"🇮🇩","ブラジル":"🇧🇷","フランス":"🇫🇷","ドイツ":"🇩🇪","アメリカ":"🇺🇸","イギリス":"🇬🇧","タイ":"🇹🇭","スイス":"🇨🇭","イタリア":"🇮🇹","オーストラリア":"🇦🇺","メキシコ":"🇲🇽","スペイン":"🇪🇸","ベトナム":"🇻🇳"};
const LN_WD=[["月","Thứ hai"],["火","Thứ ba"],["水","Thứ tư"],["木","Thứ năm"],["金","Thứ sáu"],["土","Thứ bảy"],["日","Chủ nhật"]];
const lnAB=(...o)=>Object.fromEntries(o.map((x,i)=>["abcdefgh"[i],x]));
const LN_ILL={
 1:{c1:{scene:"meet"},c2:{scene:"flags",flags:["中国","韓国","インド","インドネシア","ブラジル","フランス","ドイツ"]},
    c3:{items:{"c3-0":[lnAB(["@cb:hayashi","富士大学の 教師","giảng viên ĐH Fuji"],["@cb:watt","さくら大学の 教師","giảng viên ĐH Sakura"])],"c3-1":[lnAB(["@cb:yamada","医者","bác sĩ"],["@cb:hayashi","教師","giáo viên"])],"c3-2":[lnAB(["@cb:student","学生","sinh viên"],["@cb:stafff","銀行員","nhân viên ngân hàng"])],"c3-3":[lnAB(["@cb:stafff","銀行員","nhân viên ngân hàng"],["@cb:sato","会社員","nhân viên công ty"])]}}},
 2:{c1:{items:{"c1-0":[lnAB(["@key","かぎ","chìa khoá"],["@meishi","名刺","danh thiếp"],["@watch","時計","đồng hồ"])],"c1-1":[lnAB(["@book_r","日本語","tiếng Nhật"],["@book_b","英語","tiếng Anh"],["@book_g","韓国語","tiếng Hàn"])],"c1-2":[lnAB(["@camera","カメラ","máy ảnh"],["@tv","テレビ","ti vi"],["@radio","ラジオ","radio"])],"c1-3":[lnAB(["@coffee","コーヒー","cà phê"],["@choco","チョコレート","sô-cô-la"],["@gift","お土産","quà"])]}},
    c2:{scene:"meishi"},
    c3:{items:{"c3-0":[lnAB(["@car","車の 雑誌","tạp chí xe hơi"],["@laptop","コンピューターの 雑誌","tạp chí máy tính"])],"c3-1":[lnAB(["@hospital","病院の カード","thẻ bệnh viện"],["@bank","銀行の カード","thẻ ngân hàng"])],"c3-2":[lnAB(["@camera","カメラの 本","sách máy ảnh"],["@alarm","時計の 本","sách đồng hồ"])],"c3-3":[lnAB(["🇮🇹","イタリア語の ノート","vở tiếng Ý"],["🇪🇸","スペイン語の ノート","vở tiếng Tây Ban Nha"])]}},
    c4:{board:lnAB(["@cb:ed","エド","Ed"],["@cb:rin","リン","Rin"],["@cb:jean","ジャン","Jean"],["@cb:thawa","タワポン","Thawaphon"],["@cb:hayashi","先生","cô giáo"]),things:{"c4-0":"鉛筆","c4-1":"本","c4-2":"かばん","c4-3":"辞書","c4-4":"傘"}}},
 3:{c1:{lab:["① ここ","② そこ"],items:{"c1-0":[lnAB(["@school","教室","phòng học"],["@office","事務所","văn phòng"]),lnAB(["@research","アジア研究センター","TT nghiên cứu châu Á"],["@hospital","病院","bệnh viện"])],"c1-1":[lnAB(["@bell","受付","lễ tân"],["@dining","食堂","nhà ăn"]),lnAB(["@school","教室","phòng học"],["@sofa","ロビー","sảnh"])],"c1-2":[lnAB(["@school","教室","phòng học"],["@meeting","会議室","phòng họp"]),lnAB(["@pc","コンピューター室","phòng máy tính"],["@office","事務所","văn phòng"])],"c1-3":[lnAB(["@school","教室","phòng học"],["@cb:hayashi","林先生の 部屋","phòng cô Hayashi"]),lnAB(["@cb:watt","ワット先生の 部屋","phòng thầy Watt"],["@office","事務所","văn phòng"])]}},
    c2:{scene:"building",all:lnAB(["@bell","1階 受付",""],["@sofa","1階 ロビー",""],["@office","2階 事務所",""],["@meeting","2階 会議室",""],["@cb:watt","3階 先生の 部屋",""],["@school","4階 403教室",""],["@pc","4階 コンピューター室",""],["@toilet","トイレ",""])},
    c4:{all:lnAB(["🇯🇵","日本",""],["🇨🇳","中国",""],["🇮🇩","インドネシア",""],["🇮🇳","インド",""],["🇨🇭","スイス",""],["🇮🇹","イタリア",""])}},
 4:{c1:{scene:"clocks"},c2:{all:lnAB(...LN_WD.map(([j,v])=>["@calendar",j+"曜日",v]))},
    c3:{scene:"day",all:lnAB(["@alarm","起きます","thức dậy"],["@bed","寝ます","đi ngủ"],["@bento","昼休み","nghỉ trưa"],["@house","帰ります","về nhà"],["@books","勉強します","học"])},
    c5:{scene:"phone"}},
 5:{c1:{all:lnAB(["@books","図書館","thư viện"],["@house","うち","ở nhà"],["@store","デパート","bách hoá"],["@hospital","病院","bệnh viện"],["@picture","美術館","bảo tàng mỹ thuật"])},
    c2:{scene:"route",all:lnAB(["@plane","飛行機","máy bay"],["@bus","バス","xe buýt"],["@shinkansen","新幹線","shinkansen"],["@subway","地下鉄","tàu điện ngầm"],["@ship","船","tàu thuỷ"],["@walk","歩いて","đi bộ"])},
    c3:{all:lnAB(["@kyoto","京都","Kyoto"],["@books","図書館","thư viện"],["@hospital","神戸病院","bệnh viện Kobe"],["@picture","美術館","bảo tàng mỹ thuật"])},
    c4:{items:{"c4-0":[lnAB(["@grp:tai","一人で","một mình"],["@grp:sato,tanaka,yui","家族と","với gia đình"],["@grp:nam,alex","友達と","với bạn"])],"c4-1":[lnAB(["@clk:8:00","8時","8 giờ"],["@clk:10:00","10時","10 giờ"],["@clk:8:30","8時半","8 giờ rưỡi"])],"c4-2":[lnAB(["@bus @densha","バス → 電車",""],["@bike @bus","自転車 → バス",""],["@bike @subway @walk","自転車 → 地下鉄 → 歩いて",""])],"c4-3":[lnAB(["@shinkansen @grp:tai","新幹線・一人で",""],["@plane @grp:tai,yamada","飛行機・山田さんと",""],["@plane @grp:sato,tanaka,yui","飛行機・家族と",""])]}}}
};
/* hình cho lựa chọn: "@khoá" là biểu tượng vẽ (js/00), "@cb:ai" là nhân vật chibi, "@grp:a,b" là một nhóm người, "@clk:8:30" là đồng hồ chỉ giờ; còn lại (cờ) giữ nguyên */
Object.assign(CB_LOOK,{
  hayashi:{skin:"#ffe2cd",hair:"#2b211e",hl:"#5a463f",style:"bob",eye:"#5a3a2a",acc:"round",outfit:"cardigan",top:"#e85d8c",inner:"#ffffff",fem:1,bg:"#ffe3ec"},
  watt:{skin:"#ffe6d6",hair:"#b8743a",hl:"#e0a868",style:"wavy",eye:"#3f7fb5",acc:"square",outfit:"knit",top:"#3d6fd6",inner:"#f4f1ea",bg:"#e5ecf8"},
  student:{skin:"#fbdcc2",hair:"#24201f",hl:"#4e4643",style:"spiky",eye:"#3f2c22",outfit:"hoodie",top:"#f6c74a",inner:"#ffffff",bg:"#fff4d6"},
  ed:{skin:"#ffe6d6",hair:"#6b4433",hl:"#9a6a52",style:"wavy",eye:"#4a7a3a",outfit:"tee",top:"#f5a043",inner:"#ffffff",bg:"#fff0dc"},
  rin:{skin:"#ffe3cf",hair:"#1f1b24",hl:"#4a4352",style:"long",eye:"#3a2a40",outfit:"cardigan",top:"#c98bd6",inner:"#ffffff",fem:1,bg:"#f3e6fa"},
  jean:{skin:"#ffe6d6",hair:"#d9a441",hl:"#f2d27e",style:"side",eye:"#3f7fb5",outfit:"hoodie",top:"#e5484d",inner:"#ffffff",bg:"#fde6e6"},
  thawa:{skin:"#efc7a2",hair:"#1d1a20",hl:"#4a4450",style:"short",eye:"#3f2c22",outfit:"tee",top:"#3d6fd6",inner:"#ffffff",bg:"#e3ecfa"}
});
const LN_THING_IC={"鉛筆":"pencil","本":"book_r","かばん":"bag","辞書":"book_o","傘":"umbrella"};
function lnIco(ic){ic=String(ic||"");if(ic[0]!=="@")return ic;
  return ic.split(/\s+/).map(t=>{t=t.slice(1);
    if(t.startsWith("cb:"))return `<span class="ln-cb">${cbBust(t.slice(3),{expr:"joy"})}</span>`;
    if(t.startsWith("grp:")){const ks=t.slice(4).split(","),w=100+(ks.length-1)*54;return `<span class="ln-cb grp${ks.length}"><svg class="cb" viewBox="0 0 ${w} 100" aria-hidden="true"><rect width="${w}" height="100" fill="#fdf1f5"/>${ks.map((k,i)=>`<svg x="${i*54}" y="${ks.length>1?6:0}" width="100" height="100" viewBox="0 0 100 100">${cbBust(k,{bg:false,raw:true})}</svg>`).join("")}</svg></span>`}
    if(t.startsWith("clk:")){const[h,m]=t.slice(4).split(":").map(Number);return bicoClock(h,m,"ln-bt")}
    return bico(t,"ln-bt")}).join("")}
/* cùng hình nhưng đặt vào trong một SVG khác (sơ đồ toà nhà) */
function lnIcoIn(ic,x,y,sz){if(/^@cb:/.test(ic))return `<svg x="${x}" y="${y}" width="${sz}" height="${sz}" viewBox="0 0 100 100" style="clip-path:circle(50%)"><rect width="100" height="100" fill="#fff4ea"/>${cbBust(ic.slice(4),{bg:false,raw:true,expr:"joy"})}</svg>`;return lnIco(ic).replace(/<span class="ln-cb[^"]*">|<\/span>/g,"").replace(/<svg class="(bt|cb)[^"]*"/,`<svg x="${x}" y="${y}" width="${sz}" height="${sz}"`)}
function lnOptPic(n,s,it,bi){const I=(LN_ILL[n]||{})[s.id];if(!I)return null;if(I.items&&I.items[it.id])return I.items[it.id][bi]||null;return I.all||null}
function lnScene(n,s){const I=(LN_ILL[n]||{})[s.id];if(!I)return "";const K=I.scene;let h="";
  const tile=([ic,jp,vi],k)=>`<div class="ln-tile"><span class="ln-k">${k}</span><span class="ln-ic2" aria-hidden="true">${lnIco(ic)}</span><b lang="ja">${esc(jp)}</b>${vi?`<small>${esc(vi)}</small>`:""}</div>`;
  if(K==="meet")h=`<svg class="ln-svg" viewBox="0 0 320 120" role="img" aria-label="Hai người chào nhau lần đầu"><rect width="320" height="120" rx="14" fill="#fdf1f5"/><g transform="translate(70,22)"><circle cx="0" cy="22" r="18" fill="#ffe0c7"/><path d="M-18 18q18-26 36 0" fill="#2b2321"/><rect x="-16" y="40" width="32" height="44" rx="10" fill="#3d6fd6"/></g><g transform="translate(250,22)"><circle cx="0" cy="22" r="18" fill="#f6d2b3"/><path d="M-18 16q18-24 36 0" fill="#3b2a26"/><rect x="-16" y="40" width="32" height="44" rx="10" fill="#e85d8c"/></g><g><rect x="104" y="20" width="112" height="34" rx="12" fill="#fff" stroke="#e4c3d1"/><text x="160" y="42" font-size="15" text-anchor="middle" fill="#7a2f4a" font-family="sans-serif">はじめまして</text></g><text x="160" y="80" font-size="22" text-anchor="middle" fill="#c9a6b5" font-family="sans-serif">a？ b？</text></svg>`;
  else if(K==="flags")h=`<div class="ln-board flags">${I.flags.map(c=>`<div class="ln-tile"><span class="ln-ic2">${LN_FLAG[c]||"🏳️"}</span><b lang="ja">${c}</b></div>`).join("")}</div>`;
  else if(K==="meishi")h=`<svg class="ln-svg" viewBox="0 0 320 130" role="img" aria-label="Tấm danh thiếp"><rect width="320" height="130" rx="14" fill="#f3f6fb"/><g transform="rotate(-4 160 65)"><rect x="70" y="22" width="180" height="96" rx="6" fill="#fff" stroke="#c9d3e3"/><text x="86" y="44" font-size="9" fill="#5a6f9a" font-family="sans-serif">ひふみ でんき</text><text x="160" y="76" font-size="20" text-anchor="middle" fill="#2b2540" font-family="serif">中島 ？？</text><text x="86" y="104" font-size="9" fill="#5a6f9a" font-family="monospace">TEL 000-0603-890?</text></g></svg>`;
  else if(K==="clocks")h=`<svg class="ln-svg" viewBox="0 0 320 120" role="img" aria-label="Đồng hồ ba thành phố">${[["東京",70],["ペキン",160],["ロンドン",250]].map(([c,x])=>`<g transform="translate(${x},52)"><circle r="34" fill="#fff" stroke="#e4c3d1" stroke-width="3"/>${[...Array(12)].map((_,i)=>`<line x1="0" y1="-28" x2="0" y2="-24" stroke="#c9a6b5" transform="rotate(${i*30})"/>`).join("")}<text y="4" font-size="18" text-anchor="middle" fill="#c9a6b5">?</text><text y="52" font-size="12" text-anchor="middle" fill="#7a2f4a" font-family="sans-serif">${c}</text></g>`).join("")}</svg>`;
  else if(K==="phone")h=`<svg class="ln-svg" viewBox="0 0 320 110" role="img" aria-label="Điện thoại và sổ ghi số"><rect width="320" height="110" rx="14" fill="#f3f6fb"/><rect x="40" y="16" width="46" height="80" rx="9" fill="#2b2540"/><rect x="45" y="24" width="36" height="58" rx="3" fill="#9cc3ec"/><rect x="110" y="22" width="170" height="70" rx="6" fill="#fff" stroke="#c9d3e3"/>${[0,1,2].map(i=>`<line x1="122" y1="${44+i*18}" x2="268" y2="${44+i*18}" stroke="#dde5f0"/>`).join("")}<text x="124" y="40" font-size="13" fill="#5a6f9a" font-family="monospace">TEL ___-____-____</text></svg>`;
  else if(K==="building"){const fl=[["4階",["f","g"]],["3階",["e"]],["2階",["c","d"]],["1階",["a","b","h"]]];h=`<svg class="ln-svg" viewBox="0 0 320 210" role="img" aria-label="Sơ đồ toà nhà 4 tầng với các vị trí a đến h"><rect x="20" y="10" width="280" height="190" rx="8" fill="#fff" stroke="#c9b8a6" stroke-width="2"/>${fl.map(([f,ks],r)=>`<g transform="translate(20,${10+r*47.5})"><line x1="0" y1="47.5" x2="280" y2="47.5" stroke="#c9b8a6"/><text x="10" y="29" font-size="12" fill="#8a6f7a" font-family="sans-serif">${f}</text>${ks.map((k,i)=>{const o=I.all[k];return `<g transform="translate(${52+i*76},4)"><rect width="72" height="40" rx="6" fill="#fdf1f5" stroke="#e4c3d1"/><text x="7" y="14" font-size="12" font-weight="bold" fill="#7a2f4a" font-family="sans-serif">${k}</text>${lnIcoIn(o[0],34,3,20)}<text x="36" y="35" font-size="9.5" text-anchor="middle" fill="#444" font-family="sans-serif">${esc(o[1].replace(/^\d階 /,"").replace("コンピューター室","PC室").replace("先生の 部屋","先生室"))}</text></g>`}).join("")}</g>`).join("")}</svg>`}
  else if(K==="day"){h=`<svg class="ln-svg" viewBox="0 0 320 90" role="img" aria-label="Trục thời gian một ngày của Teresa"><line x1="20" y1="40" x2="300" y2="40" stroke="#c9a6b5" stroke-width="3" stroke-linecap="round"/>${[["6:30",30],["①",80],["②",130],["1:00",180],["③",230],["④",285]].map(([t,x])=>`<g transform="translate(${x},40)"><circle r="6" fill="#e85d8c"/><text y="-12" font-size="12" text-anchor="middle" fill="#7a2f4a" font-family="sans-serif">${t}</text></g>`).join("")}<text x="160" y="76" font-size="11" text-anchor="middle" fill="#8a6f7a" font-family="sans-serif">⑤⑥⑦: chọn hoạt động a–e bên dưới</text></svg>`}
  else if(K==="route"){const st=["学校","駅","新大阪","広島","松山","大阪","学校"];h=`<svg class="ln-svg" viewBox="0 0 320 120" role="img" aria-label="Lộ trình chuyến đi: trường, ga, Shin-Osaka, Hiroshima, Matsuyama, Osaka, trường">${st.map((s,i)=>{const x=22+i*46;return `<g transform="translate(${x},${i%2?70:40})"><circle r="7" fill="#3d6fd6"/><text y="${i%2?24:-14}" font-size="10" text-anchor="middle" fill="#2b2540" font-family="sans-serif">${s}</text></g>${i<st.length-1?`<line x1="${x+7}" y1="${i%2?70:40}" x2="${x+39}" y2="${i%2?40:70}" stroke="#9cc3ec" stroke-width="3"/><text x="${x+23}" y="57" font-size="11" text-anchor="middle" fill="#e5484d" font-family="sans-serif">${i?"①②③④"[i-1]||"":"例"}</text>`:""}`}).join("")}</svg>`}
  if(I.board)h+=`<div class="ln-board">${Object.entries(I.board).map(([k,t])=>tile(t,k)).join("")}</div>`;
  else if(I.all&&K!=="building")h+=`<div class="ln-board">${Object.entries(I.all).map(([k,t])=>tile(t,k)).join("")}</div>`;
  return h?`<div class="ln-ill">${h}</div>`:"";
}

/* Cảnh hoạt hình chạy theo âm thanh (mẫu: bài 1 – Nghe đúng tên) */
const LN_ANIM={1:{c1:{bg:"office"}}};
const lnClipBase=(n,id)=>`media/ln/b${String(n).padStart(2,"0")}/${id}`;
async function lnClipsLoad(){if(LN.clips)return LN.clips;try{const r=await fetch("media/ln/clips.json?v="+Math.floor(Date.now()/36e5));LN.clips=r.ok?await r.json():{}}catch(e){LN.clips={}}return LN.clips}
function lnVidSet(st,n,it){const C=(LN.clips||{})[n]||{},v=st.querySelector(".ln-vid"),b=lnClipBase(n,it.id),q="?v="+(C[it.id]||1);v.poster=b+".webp"+q;v.src=b+".mp4"+q;st.classList.remove("miss");st.dataset.item=it.id;st.dataset.t=it.t||"";st.querySelector(".ln-vtag").textContent=it.is_example?"例 Ví dụ":"Câu "+String(it.label).replace(/[)）.]$/,"");const pb=st.querySelector(".ln-vplay");pb.dataset.t=it.t||"";pb.dataset.tk=it.track||pb.dataset.tk;const[x,y]=String(it.t).split(",").map(Number);lnSeekShow(st,0,y-x)}
LN.sub=(()=>{try{return +localStorage.getItem("jp-ln-sub")||0}catch(e){return 0}})();
const LN_PAL=[["#ffe0c7","#2b2321","#3d6fd6","m"],["#f6d2b3","#5a3a2a","#e85d8c","f"],["#ffe3cc","#1f1b24","#2f9e64","m"],["#f3cfae","#3b2a26","#f5a043","f"],["#ffdcc0","#6b4433","#7a5ad6","m"],["#f8d5b8","#2a2220","#e5484d","f"]];
function lnPerson(id,x,flip){return `<g id="${id}" class="lnc" transform="translate(${x},0)"><g class="lnc-b" ${flip?'transform="scale(-1,1)"':''}>
  <ellipse cx="0" cy="196" rx="34" ry="6" fill="#000" opacity=".08"/>
  <rect class="lnc-leg" x="-14" y="150" width="11" height="44" rx="5" fill="#3a3f5c"/><rect class="lnc-leg" x="3" y="150" width="11" height="44" rx="5" fill="#3a3f5c"/>
  <path class="lnc-shirt" d="M-26 104 q26-14 52 0 l4 52 h-60z" fill="#3d6fd6"/>
  <rect class="lnc-arm" x="22" y="106" width="10" height="40" rx="5" fill="#3d6fd6" transform="rotate(-8 27 108)"/><rect class="lnc-arm2" x="-32" y="106" width="10" height="40" rx="5" fill="#3d6fd6" transform="rotate(8 -27 108)"/>
  <rect x="-6" y="90" width="12" height="14" fill="#ffe0c7" class="lnc-skin"/>
  <g class="lnc-head"><circle cx="0" cy="66" r="30" fill="#ffe0c7" class="lnc-skin"/>
   <path class="lnc-hair" d="M-31 64 q0-36 31-36 q31 0 31 36 q-8-18-31-18 q-23 0-31 18z" fill="#2b2321"/>
   <path class="lnc-hairf" d="M-31 64 q-4 28 6 40 l4-30z M31 64 q4 28-6 40 l-4-30z" fill="#2b2321"/>
   <g class="lnc-eyes"><ellipse cx="-10" cy="68" rx="3.2" ry="4" fill="#2b2540"/><ellipse cx="10" cy="68" rx="3.2" ry="4" fill="#2b2540"/></g>
   <ellipse cx="-17" cy="78" rx="5" ry="3" fill="#ff8fab" opacity=".45"/><ellipse cx="17" cy="78" rx="5" ry="3" fill="#ff8fab" opacity=".45"/>
   <ellipse class="lnc-mouth" cx="0" cy="83" rx="5" ry="1.6" fill="#a0303f"/></g></g></g>`}
function lnStageHTML(n,s){
  {const C=(LN.clips||{})[n]||{},cl=s.items.filter(i=>C[i.id]),it=cl.find(i=>i.is_example)||cl[0];if(it){const b=lnClipBase(n,it.id),q="?v="+C[it.id];return `<div class="ln-stage ln-vstage" data-n="${+n}" data-sec="${esc(s.id)}" data-item="${esc(it.id)}" data-t="${esc(it.t||"")}">
   <div class="ln-vbox"><video class="ln-vid" muted playsinline preload="metadata" poster="${esc(b+".webp"+q)}" src="${esc(b+".mp4"+q)}" aria-label="Clip hoạt hình minh hoạ câu đang nghe"></video>
   <div class="ln-vsub" hidden aria-live="polite"><span class="ln-vsp"></span><b lang="ja"></b><small></small></div><span class="ln-vtag">${it.is_example?"例 Ví dụ":"Câu "+esc(String(it.label).replace(/[)）.]$/,""))}</span></div>
   <div class="ln-vseekrow"><button class="ln-vback" type="button" title="Lùi 3 giây" aria-label="Lùi 3 giây">↺3s</button><input class="ln-vseek" type="range" min="0" max="1000" value="0" step="1" aria-label="Tua clip"><span class="ln-vtime">${(()=>{const[x,y]=String(it.t).split(",").map(Number);return "0:00 / "+lnFmt(y-x)})()}</span></div>
   <div class="ln-vbar"><button class="lnp ln-vplay" type="button" data-tk="${esc(it.track||s.track)}" data-t="${esc(it.t||"")}">${lnPlayIc()} Xem clip</button>
   <label class="ln-vcc"><span aria-hidden="true">CC</span><select class="ln-vccsel" aria-label="Phụ đề trong clip">${["Tắt phụ đề","日本語","日本語 + Tiếng Việt"].map((x,i)=>`<option value="${i}"${LN.sub===i?" selected":""}>${x}</option>`).join("")}</select></label></div>
   <small class="ln-vnote">Có thể chọn bật hoặc tắt phụ đề ở ô CC.</small></div>`}}
  const A=(LN_ANIM[n]||{})[s.id];if(!A)return "";
  return `<div class="ln-stage" data-sec="${esc(s.id)}"><svg viewBox="0 0 400 220" class="ln-stg" role="img" aria-label="Cảnh hoạt hình minh hoạ đoạn hội thoại">
   <rect width="400" height="220" fill="#fdf3e7"/><rect y="168" width="400" height="52" fill="#e9d6bf"/><line x1="0" y1="168" x2="400" y2="168" stroke="#d8c0a3" stroke-width="2"/>
   <g><rect x="150" y="26" width="100" height="70" rx="4" fill="#cfe8fb" stroke="#fff" stroke-width="5"/><line x1="200" y1="26" x2="200" y2="96" stroke="#fff" stroke-width="4"/><circle cx="228" cy="48" r="9" fill="#fff6c9"/></g>
   <g transform="translate(352,122)"><rect x="-12" y="22" width="24" height="24" rx="4" fill="#c8693f"/><ellipse cx="0" cy="10" rx="18" ry="22" fill="#5fae6b"/><ellipse cx="-8" cy="0" rx="9" ry="14" fill="#7cc487"/></g>
   <g transform="translate(36,130)"><rect width="46" height="38" rx="3" fill="#b07a52"/><rect x="5" y="6" width="36" height="10" rx="2" fill="#c99168"/><rect x="5" y="20" width="36" height="10" rx="2" fill="#c99168"/></g>
   <g transform="translate(36,42) scale(.8)">${lnPerson("lnA",130,0)}${lnPerson("lnB",290,1)}</g>
   <text class="ln-stl" x="14" y="24" font-size="14" font-weight="700" fill="#7a2f4a" font-family="sans-serif"></text></svg>
   <div class="ln-bub a" hidden><b lang="ja"></b><small></small></div><div class="ln-bub b" hidden><b lang="ja"></b><small></small></div>
   <div class="ln-stc">Chữ trong bong bóng hiện sau khi bạn làm câu đó</div></div>`}
function lnStageSet(st,pal,ix){[["lnA",pal[(ix*2)%pal.length]],["lnB",pal[(ix*2+1)%pal.length]]].forEach(([id,[sk,hr,sh,g]])=>{const c=st.querySelector("#"+id);if(!c)return;
  c.querySelectorAll(".lnc-skin").forEach(e=>e.setAttribute("fill",sk));c.querySelectorAll(".lnc-hair,.lnc-hairf").forEach(e=>e.setAttribute("fill",hr));c.querySelectorAll(".lnc-shirt,.lnc-arm,.lnc-arm2").forEach(e=>e.setAttribute("fill",sh));c.querySelector(".lnc-hairf").style.display=g==="f"?"":"none"})}
function lnFmt(x){x=Math.max(0,x);return Math.floor(x/60)+":"+String(Math.floor(x%60)).padStart(2,"0")}
function lnSeekShow(st,f,len){f=Math.max(0,Math.min(1,f));const r=st.querySelector(".ln-vseek");if(r&&!r._drag)r.value=Math.round(f*1000);const tm=st.querySelector(".ln-vtime");if(tm)tm.textContent=lnFmt(f*len)+" / "+lnFmt(len);st._f=f}
function lnSeekTo(st,f,play){const [a,b]=String(st.dataset.t).split(",").map(Number);if(!(b>a))return;f=Math.max(0,Math.min(.999,f));const v=st.querySelector(".ln-vid");if(v.duration>0){v.pause();v.currentTime=Math.min(v.duration-.06,f*v.duration)}lnSeekShow(st,f,b-a);
  const playing=LN.au&&!LN.au.paused&&LN.stage===st;if(playing){LN.au.currentTime=a+f*(b-a);LN.stopAt=b+.25;return}
  if(play){const pb=st.querySelector(".ln-vplay");if(LN.btn===pb)lnStop();lnPlay(pb,String(+st.dataset.n||lsN),pb.dataset.tk,(a+f*(b-a)).toFixed(2)+","+b)}}
function lnVidTick(st,au,s){const n=+st.dataset.n||lsN,C=(LN.clips||{})[n]||{},t0=au.currentTime,cur=s.items.find(i=>{if(!C[i.id])return false;const[x,y]=String(i.t).split(",").map(Number);return t0>=x-.3&&t0<=y+.3});if(cur&&cur.id!==st.dataset.item)lnVidSet(st,n,cur);const v=st.querySelector(".ln-vid"),sub=st.querySelector(".ln-vsub");const [a,b]=String(st.dataset.t).split(",").map(Number);
  const t=au.currentTime,D=v.duration,inSeg=!au.paused&&t>=a-.05&&t<=b+.3&&D>0;
  if(inSeg){const vt=Math.min(D-.06,Math.max(0,(t-a)/(b-a)*D)),dr=vt-v.currentTime;
    if(vt>=D-.07){if(!v.paused)v.pause();if(Math.abs(dr)>.05)v.currentTime=vt}  /* hết clip: giữ khung cuối, không phát lại từ đầu */
    else{v.playbackRate=Math.min(4,Math.max(.25,D/(b-a)*(au.playbackRate||1)*(1+Math.max(-.12,Math.min(.12,dr*.6)))));if(Math.abs(dr)>.6)v.currentTime=vt;if(v.paused)v.play().catch(()=>{})}}
  else if(!v.paused)v.pause();
  if(t>=a-.05&&t<=b+.3)lnSeekShow(st,(t-a)/(b-a),b-a);
  const it=s.items.find(i=>i.id===st.dataset.item);let line=null;if(inSeg&&it)(it.script||[]).forEach(l=>{const [x,y]=String(l.t||"").split(",").map(Number);if(t>=x-.05&&t<=y+.15)line=l});
  const P=LN.prog[n]||{},show=it&&(it.is_example||P[it.id]!==undefined);
  sub.hidden=!(LN.sub>0&&line);if(!sub.hidden){sub.querySelector(".ln-vsp").textContent=String(line.speaker||"").toUpperCase()==="B"?"B":"A";sub.querySelector("b").textContent=show?line.ja:"♪ ・・・";const sm=sub.querySelector("small");sm.textContent=show?(line.vi||""):"";sm.hidden=LN.sub<2||!show}}
function lnStageTick(){const au=LN.au,st=LN.stage;if(!st||!au||!st.isConnected){LN.raf=0;return}
  if(st.classList.contains("ln-vstage")){const L=LN.data&&LN.data[String(+st.dataset.n||lsN)],s=L&&L.sections.find(x=>x.id===st.dataset.sec);if(s)lnVidTick(st,au,s);if(au.paused||!s){LN.raf=0;return}LN.raf=requestAnimationFrame(lnStageTick);return}
  const L=LN.data&&LN.data[String(lsN)];const s=L&&L.sections.find(x=>x.id===st.dataset.sec);if(!s){LN.raf=0;return}
  const t=au.currentTime,P=LN.prog[lsN]||{};let ix=-1,line=null,itm=null;
  s.items.forEach((it,i)=>{const [a,b]=String(it.t||"").split(",").map(Number);if(t>=a-.3&&t<=b+.6){ix=i;itm=it;(it.script||[]).forEach(l=>{const [x,y]=String(l.t||"").split(",").map(Number);if(t>=x-.05&&t<=y+.15)line=l})}});
  const intro=s.intro_t?String(s.intro_t).split(",").map(Number):null,inIntro=intro&&t>=intro[0]-.2&&t<=intro[1]+.3;
  if(ix!==LN.stIx){LN.stIx=ix;if(ix>=0)lnStageSet(st,LN_PAL,ix)}
  st.querySelector(".ln-stl").textContent=inIntro?"🔊 Lời dẫn":itm?(itm.is_example?"例 Ví dụ":"Câu "+itm.label):"";
  const show=itm&&(itm.is_example||P[itm.id]!==undefined);
  ["a","b"].forEach(k=>{const bub=st.querySelector(".ln-bub."+k),ch=st.querySelector(k==="a"?"#lnA":"#lnB");const on=!au.paused&&line&&(String(line.speaker).toUpperCase()==="B"?"b":"a")===k;
    ch.classList.toggle("talk",!!on);bub.hidden=!on;if(on){bub.querySelector("b").textContent=show?line.ja:"♪ ・・・";bub.querySelector("small").textContent=show?(line.vi||""):"(nghe xem họ nói gì)"}
    const m=ch.querySelector(".lnc-mouth");m.setAttribute("ry",on?(2+Math.abs(Math.sin(t*17))*4.5).toFixed(1):"1.6")});
  if(au.paused){LN.raf=0;return}LN.raf=requestAnimationFrame(lnStageTick)}

function lnPrompt(it){let t=it.prompt_text||"";it.blanks.forEach(b=>(b.options||[]).forEach(o=>{if(o.text&&o.text!==o.key)t=t.split(o.key+o.text).join(" ")}));
  return t.replace(/[（(]\s*[a-h]{2,8}\s*[）)]/g,"（＿）").replace(/(^|[^A-Za-z])[a-h]{2,8}(?![A-Za-z])/g,"$1").replace(/\s+/g," ").trim()}
async function lnRender(n){
  const el=$("lk_n");if(!el)return;lnStop();const data=await lnData();await lnClipsLoad();
  const imp=(big)=>`<div class="ln-imp${big?" big":""}">${big?`<div class="ln-ic" aria-hidden="true">${bico("headphones","bt-big")}</div><h3>Luyện nghe theo bài</h3>
    <p>Âm thanh và lời thoại luyện nghe (Minna no Nihongo – <span lang="ja">聴解タスク25</span>) là nội dung có bản quyền, nên không đăng lên trang. Bạn chọn thư mục <b>Minna no nihongo</b> trên máy (gồm <code>audio/</code> và <code>data/</code>) để nạp. Dữ liệu chỉ lưu trong trình duyệt trên máy này.</p>`:`<span class="ln-impt">Nạp lại / bổ sung bài nghe:</span>`}
    <div class="ln-imb"><label class="btn blue ln-pick">${bico("folder","bt-btn")}Chọn thư mục<input type="file" id="lnDir" webkitdirectory directory multiple hidden></label><label class="btn ln-pick ghost">${bico("file","bt-btn")}Chọn tệp (json + mp3)<input type="file" id="lnFiles" accept=".json,.mp3,.m4a,audio/*,application/json,image/*" multiple hidden></label></div>
    <small id="lnSt" class="ln-st">${big?"Trên điện thoại: mở ứng dụng Tệp, chọn tệp .json cùng các tệp .mp3 của bài.":""}</small></div>`;
  const L=data&&data[String(n)];
  if(!data){el.innerHTML=imp(1);lnBind();return}
  if(!L){const ks=Object.keys(data).map(Number).sort((a,b)=>a-b);el.innerHTML=`<div class="ln-none"><p>Bài ${n} chưa có dữ liệu luyện nghe.${ks.length?` Hiện có: bài ${ks[0]}${ks.length>1?"–"+ks[ks.length-1]:""}.`:""}</p></div>`+imp(0);lnBind();return}
  const P=LN.prog[n]||{};const items=L.sections.flatMap(s=>s.items.filter(i=>!i.is_example));const done=items.filter(i=>P[i.id]!==undefined).length,ok=items.filter(i=>P[i.id]===1).length;
  let h=`<div class="ln-head"><h3>${esc(L.hero_title||L.title||"")}</h3>${L.lead?`<p>${esc(L.lead)}</p>`:""}${(L.goals||[]).length?`<ul class="ln-goals">${L.goals.map(g=>`<li>${esc(g)}</li>`).join("")}</ul>`:""}
    <div class="ln-bar"><span class="ln-score">Đã làm ${done}/${items.length} · đúng ${ok}</span><label class="ln-rate">Tốc độ <select id="lnRate"><option value="0.75">0.75×</option><option value="0.9">0.9×</option><option value="1" selected>1×</option></select></label><button class="chip" type="button" id="lnReset">↺ Làm lại</button></div></div>`;
  for(const s of L.sections){
    const img=s.image?String(s.image).split("?")[0]:"";const ik=img.split("/").slice(-2).join("/").toLowerCase();
    h+=`<section class="ln-sec"><div class="ln-sh"><span class="ln-eye">${esc(s.eyebrow||"")}</span>
      <div class="ln-q"><b lang="ja">${esc(s.question_ja||"")}</b>${s.question_kana&&s.question_kana!==s.question_ja?`<small lang="ja">${esc(s.question_kana)}</small>`:""}<span>${esc(s.question_vi||"")}</span></div>
      <div class="ln-sbtn"><button class="lnp" type="button" data-tk="${esc(s.track)}" data-t="">${lnPlayIc()} Cả đoạn</button>${s.intro_t?`<button class="lnp ghost" type="button" data-tk="${esc(s.track)}" data-t="${esc(s.intro_t)}">${lnPlayIc()} Lời dẫn</button>`:""}</div></div>
      ${lnStageHTML(+n,s)||lnScene(+n,s)||((LN_ILL[+n]||{})[s.id]?"":img?`<div class="ln-img"><img alt="Tranh minh hoạ câu hỏi" loading="lazy" referrerpolicy="no-referrer" data-ik="${esc(ik)}" data-src="${esc(s.image)}"></div>`:"")}
      ${s.tip?`<p class="ln-tip">${bico("bulb","bt-in")}${esc(s.tip)}</p>`:""}<div class="ln-items">`;
    for(const it of s.items){const st=P[it.id];
      h+=`<div class="ln-it${it.is_example?" ex":""}${st===1?" right":st===0?" wrong":""}" data-id="${esc(it.id)}"><div class="ln-ith"><button class="lnp" type="button" data-tk="${esc(it.track||s.track)}" data-t="${esc(it.t||"")}" aria-label="Nghe câu ${esc(it.label)}">${lnPlayIc()}</button><b>${esc(it.label)}${it.is_example?" Ví dụ":""}</b><span class="ln-pt" lang="ja">${esc(lnPrompt(it))}</span>${(((LN_ILL[+n]||{})[s.id]||{}).things||{})[it.id]?`<span class="ln-thing" lang="ja">${LN_THING_IC[LN_ILL[+n][s.id].things[it.id]]?bico(LN_THING_IC[LN_ILL[+n][s.id].things[it.id]],"ln-bt"):""}${esc(LN_ILL[+n][s.id].things[it.id])}</span>`:""}</div><div class="ln-bl">`;
      it.blanks.forEach((b,bi)=>{const I3=(LN_ILL[+n]||{})[s.id]||{};const lab=I3.lab&&I3.lab[bi]?`<i>${esc(I3.lab[bi])}</i>`:it.blanks.length>1?`<i>${"①②③④⑤⑥⑦⑧⑨⑩"[bi]||bi+1}</i>`:"";const ans=(it.answers||[])[bi];const pic=lnOptPic(+n,s,it,bi);
        if(b.type==="input")h+=`<span class="ln-b">${lab}<input class="ln-in" data-bi="${bi}" lang="ja" autocomplete="off" ${it.is_example?`value="${esc(ans||"")}" readonly`:""} aria-label="Đáp án ${bi+1}"></span>`;
        else h+=`<span class="ln-b">${lab}${(b.options||[]).map(o=>`<button type="button" class="ln-o${it.is_example&&o.key===ans?" sel":""}" data-bi="${bi}" data-k="${esc(o.key)}">${pic&&pic[o.key]?`<span class="ln-oi" aria-hidden="true">${lnIco(pic[o.key][0])}</span><span><b>${esc(o.key)}</b> ${esc(pic[o.key][1])}</span>`:(LN_FLAG[o.text]?`<span class="ln-oi" aria-hidden="true">${LN_FLAG[o.text]}</span>`:"")+esc(o.key&&o.text!==o.key&&b.type!=="maru"?o.key+". "+o.text:o.text)}</button>`).join("")}</span>`});
      h+=`</div><div class="ln-act">${it.is_example?"":`<button class="btn pink ln-chk" type="button">Kiểm tra</button>`}<span class="ln-res">${it.is_example?esc(it.answer_key||""):st!==undefined?(st?"✓ Đúng · ":"✗ Chưa đúng · ")+esc(it.answer_key||""):""}</span></div>
        <details class="ln-scr"${it.is_example?" open":""}><summary>Script &amp; dịch</summary>${(it.script||[]).map(l=>`<div class="ln-l"><button class="lnp sm" type="button" data-tk="${esc(it.track||s.track)}" data-t="${esc(l.t||"")}" aria-label="Nghe câu này">${lnPlayIc()}</button><span class="ln-sp">${esc(l.speaker||"")}</span><div><p lang="ja">${esc(l.ja||"")}</p>${l.ja_kana&&l.ja_kana!==l.ja?`<small lang="ja">${esc(l.ja_kana)}</small>`:""}<span>${esc(l.vi||"")}</span></div></div>`).join("")}${it.explanation?`<p class="ln-exp">${esc(it.explanation)}</p>`:""}</details></div>`}
    h+=`</div></section>`}
  h+=imp(0)+`<p class="ln-src">Âm thanh &amp; lời thoại: Minna no Nihongo – 聴解タスク25 (3A Corporation); bản dịch theo dữ liệu bạn nạp. Chỉ lưu trên máy này.</p>`;
  let iv=0;try{iv=await lnGet("impv")}catch(e){}
  if(iv!==2)h=`<div class="ln-warn" role="alert"><b>⚠️ Cần nạp lại âm thanh một lần.</b> Bản trước có lỗi gắn nhầm tiếng giữa các bài có tên tệp trùng nhau (vd bài 2 phát tiếng bài 27), nên tiếng và phụ đề có thể không khớp. Bấm nút dưới đây và chọn lại thư mục <b>Minna no nihongo</b>.<div><button type="button" class="btn blue" onclick="document.getElementById('lnDir').click()">${bico("folder","bt-btn")}Nạp lại thư mục</button></div></div>`+h;
  el.dataset.n=n;el.innerHTML=h;lnBind();el.querySelectorAll(".ln-stage").forEach(st=>lnStageSet(st,LN_PAL,0));el.querySelectorAll(".ln-vid").forEach(v=>v.addEventListener("error",()=>v.closest(".ln-vstage").classList.add("miss")));
  el.querySelectorAll(".ln-img img").forEach(async im=>{const u=await lnBlobUrl("i:"+im.dataset.ik)||await lnBlobUrl("i:"+im.dataset.ik.split("/").pop());im.src=u||im.dataset.src;im.onerror=()=>{im.closest(".ln-img").classList.add("miss")}});
}
function lnBind(){const el=$("lk_n");
  [["lnDir"],["lnFiles"]].forEach(([id])=>{const i=$(id);if(i)i.onchange=()=>lnImport(i.files)});
  if($("lnReset"))$("lnReset").onclick=()=>{delete LN.prog[lsN];lnSaveProg();lnRender(lsN)};
}
document.addEventListener("change",e=>{const sel=e.target.closest&&e.target.closest("#lk_n .ln-vccsel");if(!sel)return;LN.sub=+sel.value||0;try{localStorage.setItem("jp-ln-sub",LN.sub)}catch(x){}
  document.querySelectorAll("#lk_n .ln-vccsel").forEach(o=>{o.value=String(LN.sub)});const st=sel.closest(".ln-vstage");
  if(st&&LN.au&&!LN.au.paused&&LN.stage===st){const L=LN.data[String(+st.dataset.n||lsN)];lnVidTick(st,LN.au,L.sections.find(x=>x.id===st.dataset.sec))}else document.querySelectorAll("#lk_n .ln-vsub").forEach(x=>x.hidden=true)});
document.addEventListener("input",e=>{const r=e.target.closest&&e.target.closest("#lk_n .ln-vseek");if(!r)return;r._drag=true;const st=r.closest(".ln-vstage");lnSeekTo(st,r.value/1000,false)});
document.addEventListener("change",e=>{const r=e.target.closest&&e.target.closest("#lk_n .ln-vseek");if(!r)return;r._drag=false;lnSeekTo(r.closest(".ln-vstage"),r.value/1000,true)});
document.addEventListener("click",e=>{const bk=e.target.closest("#lk_n .ln-vback");if(bk){const st=bk.closest(".ln-vstage"),[a,b]=String(st.dataset.t).split(",").map(Number),cur=(LN.au&&LN.stage===st&&!LN.au.paused)?(LN.au.currentTime-a)/(b-a):(st._f||0);lnSeekTo(st,cur-3/(b-a),true);return}
  const vv=e.target.closest("#lk_n .ln-vbox");if(vv&&!e.target.closest("button")){const st=vv.closest(".ln-vstage");if(LN.au&&!LN.au.paused&&LN.stage===st){lnStop()}else{const f=st._f||0;lnSeekTo(st,f>=.98?0:f,true)}return}
  
  const p=e.target.closest("#lk_n .lnp");if(p){lnPlay(p,String(+($("lk_n")||{dataset:{}}).dataset.n||lsN),p.dataset.tk,p.dataset.t);return}
  const o=e.target.closest("#lk_n .ln-o");if(o&&!o.closest(".ex")){o.parentElement.querySelectorAll(".ln-o").forEach(x=>x.classList.toggle("sel",x===o));return}
  const c=e.target.closest("#lk_n .ln-chk");if(c){const box=c.closest(".ln-it"),id=box.dataset.id;const L=LN.data&&LN.data[String(lsN)];const it=L&&L.sections.flatMap(s=>s.items).find(i=>i.id===id);if(!it)return;
    let all=true;it.blanks.forEach((b,bi)=>{const a=(it.answers||[])[bi];let v;if(b.type==="input"){const inp=box.querySelector(`.ln-in[data-bi="${bi}"]`);v=inp.value;const okk=lnNorm(v)===lnNorm(a);inp.classList.toggle("ok",okk);inp.classList.toggle("bad",!okk);all=all&&okk}
      else{const s=box.querySelector(`.ln-o.sel[data-bi="${bi}"]`);box.querySelectorAll(`.ln-o[data-bi="${bi}"]`).forEach(x=>{x.classList.toggle("ok",x.dataset.k===a);x.classList.toggle("bad",x===s&&x.dataset.k!==a)});all=all&&!!s&&s.dataset.k===a}});
    (LN.prog[lsN]=LN.prog[lsN]||{})[id]=all?1:0;lnSaveProg();box.classList.toggle("right",all);box.classList.toggle("wrong",!all);
    box.querySelector(".ln-res").textContent=(all?"✓ Đúng · ":"✗ Chưa đúng · ")+(it.answer_key||"");if(!all)box.querySelector(".ln-scr").open=true;
    const P=LN.prog[lsN],its=L.sections.flatMap(s=>s.items.filter(i=>!i.is_example));const sc=$("lk_n").querySelector(".ln-score");if(sc)sc.textContent=`Đã làm ${its.filter(i=>P[i.id]!==undefined).length}/${its.length} · đúng ${its.filter(i=>P[i.id]===1).length}`}
});

function lsTabTo(x,quiet){
  lpStop();lsTab=x;
  [...$("lkTabs").querySelectorAll(".ctab")].forEach(b=>{const on=b.dataset.t===x;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)});
  requestAnimationFrame(lkInd);
  ["v","g","d","n","q"].forEach(k=>{const el=$("lk_"+k);el.hidden=k!==x;if(k===x&&!quiet){el.classList.remove("tabin");void el.offsetWidth;el.classList.add("tabin")}});
  if(x==="n")lnRender(lsN);else lnStop();
  $("viewLesson").classList.toggle("testing",x==="q"&&!!LQ&&!LQ.over);
}
/* flashcards */
function fcRender(){
  const v=lsVocab(lsN);if(!v.length)return;if(!fcOrder||fcOrder.length!==v.length)fcOrder=v.map((_,i)=>i);if(fcI>=v.length)fcI=0;
  const [w,r,m]=v[fcOrder[fcI]];
  $("fcFront").innerHTML=`<div class="fc-w">${esc(w)}</div>${r?`<div class="fc-r">${esc(r)}</div>`:""}<div class="rmj">${esc(romaWord(r||w))}</div>`;
  $("fcSay").innerHTML=sayBtnHtml(r||w,"Nghe: "+w);
  $("fcBack").innerHTML=`<div class="fc-m">${esc(m)}</div><div class="fc-r">${esc(w)}${r?" · "+esc(r):""}</div><div class="rmj">${esc(romaWord(r||w))}</div>`;
  $("fcCard").classList.toggle("flip",fcFlip);
  $("fcPos").textContent=`${fcI+1} / ${v.length}`;
  $("fcBar").style.width=((fcI+1)/v.length*100)+"%";
}
function fcGo(d){
  const v=lsVocab(lsN);if(!v.length)return;fcI=(fcI+d+v.length)%v.length;fcFlip=false;
  const c=$("fcCard");c.classList.remove("fcin-l","fcin-r");void c.offsetWidth;c.classList.add(d>0?"fcin-r":"fcin-l");fcRender();
}
/* lesson quiz: vocab both directions + grammar fill-in */
function lqIntro(){
  const st=lsSt(lsN), sc=(b,n)=>b!=null?`Cao nhất ${b}/${n}`:"Chưa làm";
  $("lqStart").hidden=false;$("lqPlay").hidden=true;$("lqEnd").hidden=true;$("lqEx").hidden=true;
  const EX=((LS_DATA[lsN]||{}).ex||[]), nx=EX.reduce((a,p)=>a+p[1].length,0);
  $("lqInfoX").textContent=nx?`${EX.length} phần · ${nx} câu · có đáp án`:"Bài này chưa có bài tập";
  $("lqBestX").textContent=st.exSeen?"Đã làm":"";
  const nv=lqBuild("v").length, ng=lqBuild("g").length, na=lqBuild("all").length;
  $("lqInfoV").textContent=nv?`${nv} câu · nghĩa ↔ từ tiếng Nhật`:"Cần ít nhất 4 từ";
  $("lqInfoG").textContent=ng?`${ng} câu · điền trợ từ, chọn câu đúng nghĩa`:"Bài này chưa có câu ngữ pháp";
  $("lqCount").textContent=na;
  $("lqBestV").textContent=sc(st.bestV,st.bestVN);$("lqBestG").textContent=sc(st.bestG,st.bestGN);$("lqBest").textContent=st.best!=null?`Cao nhất ${st.best}/${st.bestN}`:lsDone(lsN)?"Đã qua bài":"Chưa làm";
  const btn=m=>document.querySelector(`#lqSteps .lq-step[data-mode="${m}"]`);
  btn("v").disabled=!nv;btn("g").disabled=!ng;btn("x").disabled=!nx;btn("all").disabled=na<4;btn("x").classList.toggle("ok",!!st.exSeen);
  btn("v").classList.toggle("ok",st.bestV!=null&&st.bestV/st.bestVN>=LS_PASS);btn("g").classList.toggle("ok",st.bestG!=null&&st.bestG/st.bestGN>=LS_PASS);btn("all").classList.toggle("ok",lsDone(lsN));
}
function lqVocabQs(v,n){
  const sh=shuffle([...v]), picks=[], out=[];
  for(let k=0;picks.length<n&&k<sh.length*2;k++){const j=k%sh.length;picks.push([sh[j],k<sh.length?j%2:1-(j%2)])}
  if(v.length>=4)picks.forEach(([it,dir])=>{
    const others=shuffle(v.filter(o=>o!==it)).slice(0,3);
    if(dir===0)out.push({kind:"jv",q:it[0],sub:it[1],ro:romaWord(it[1]||it[0]),ask:"Từ này nghĩa là gì?",opts:shuffle([it,...others]).map(o=>({t:o[2],ok:o===it})),why:`${it[0]}${it[1]?" ("+it[1]+")":""} = ${it[2]}`});
    else out.push({kind:"vj",q:it[2],ask:"Chọn từ tiếng Nhật đúng",opts:shuffle([it,...others]).map(o=>({t:o[0],sub:o[1],ok:o===it})),why:`${it[2]} = ${it[0]}${it[1]?" ("+it[1]+")":""}`});
  });
  return out;
}
function lqGramQs(D,n){
  const gr=shuffle([...(D.t||[])]).map(([s,a,bad,vn])=>({kind:"gr",q:s,ask:"Điền trợ từ vào chỗ trống",vn,opts:shuffle([a,...bad]).map(o=>({t:o,ok:o===a})),why:`Đáp án: ${a} — ${vn}`}));
  const ss=(D.s||[]).filter(x=>x[1]), sv=[];
  if(ss.length>=4)shuffle([...ss]).forEach(it=>{const others=shuffle(ss.filter(o=>o!==it)).slice(0,3);
    sv.push({kind:"sv",q:it[1],ask:"Chọn câu tiếng Nhật đúng nghĩa",opts:shuffle([it,...others]).map(o=>({t:o[0],ok:o===it,rb:1})),why:`Câu đúng: ${plainOf(it[0])}`})});
  const out=[];for(let i=0;out.length<n&&(i<gr.length||i<sv.length);i++){if(i<gr.length)out.push(gr[i]);if(out.length<n&&i<sv.length&&i%2===0)out.push(sv[i])}
  for(let i=0;out.length<n&&i<sv.length;i++)if(!out.includes(sv[i]))out.push(sv[i]);
  return out.slice(0,n);
}
function lqBuild(mode){
  mode=mode||"all";
  const D=LS_DATA[lsN]||{t:[]}, v=lsVocab(lsN);
  if(mode==="v")return shuffle(lqVocabQs(v,Math.min(20,v.length*2)));
  if(mode==="g")return shuffle(lqGramQs(D,15));
  /* bài tổng 25 câu: 7 câu ngữ pháp + từ vựng cho đủ 25 */
  const g=lqGramQs(D,7), vq=v.length>=4?lqVocabQs(v,25-g.length):[];
  return shuffle([...vq,...g]);
}
function lqBegin(mode){
  mode=typeof mode==="string"?mode:"all";
  LQ={mode,list:lqBuild(mode),i:0,score:0,wrong:[],over:false};
  $("lqStart").hidden=true;$("lqEnd").hidden=true;$("lqPlay").hidden=false;
  $("viewLesson").classList.add("testing");lqShow();
}
/* hiện câu hỏi và chấm đáp án: dùng chung cho bài ôn từng bài (lq) và ôn tổng hợp (tq) */
function mqShow(p,S){
  const q=S.list[S.i];
  $(p+"Num").textContent=`Câu ${S.i+1}/${S.list.length}`;$(p+"Prog").style.width=(S.i/S.list.length*100)+"%";
  $(p+"Ask").textContent=q.ask;
  const tg=$(p+"Tag");if(tg){tg.hidden=!q.n;tg.textContent=q.n?`Bài ${q.n}`:""}
  $(p+"Q").className="lq-q "+q.kind;
  const ans=(q.opts.find(o=>o.ok)||{}).t||"";
  const qRo=q.kind==="gr"?roma(kanaOf(q.q.replace("＿",ans))):q.kind==="jv"?romaWord(q.sub||q.q):"";
  $(p+"Q").innerHTML=(q.kind==="gr"?rb(q.q).replace("＿",'<span class="blank">？</span>'):q.kind==="jv"?`<span class="w">${esc(q.q)}</span>${q.sub?`<span class="r">${esc(q.sub)}</span>`:""}<span class="lq-sayrow">${sayBtnHtml(q.sub||q.q)}</span>`:`<span class="vn">${esc(q.q)}</span>`)+(qRo?`<span class="rmj rmx" hidden>${esc(qRo)}</span>`:"");
  $(p+"Opts").classList.toggle("long",q.kind==="sv");
  $(p+"Opts").innerHTML=q.opts.map((o,j)=>`<button type="button" class="qo ${q.kind==="jv"?"vn":"jp"}" data-j="${j}"><span class="qk">${j+1}</span><span class="qt">${o.rb?rb(o.t):esc(o.t)}${o.sub?`<small>${esc(o.sub)}</small>`:""}${q.kind==="jv"?"":`<small class="rmo rmx" hidden>${esc(o.rb?roma(kanaOf(o.t)):q.kind==="gr"?romaOne(o.t):romaWord(o.sub||o.t))}</small>`}</span></button>`).join("");
  const c=$(p+"Card");c.classList.remove("qin");void c.offsetWidth;c.classList.add("qin");
  $(p+"Fb").textContent="";$(p+"Fb").className="qfb";$(p+"Next").hidden=true;S.answered=false;S.cb=S.cb||0;buddy(p+"Buddy",1);
}
function mqAnswer(p,S,j,live,next){
  S.answered=true;
  const q=S.list[S.i], btns=[...$(p+"Opts").children], ok=q.opts[j].ok;q.res=ok;
  document.querySelectorAll(`#${p}Play .rmx`).forEach(el=>{el.hidden=false;el.classList.add("rmin")});
  const bl=document.querySelector(`#${p}Q .blank`);if(bl){bl.textContent=(q.opts.find(o=>o.ok)||{}).t||"";bl.classList.add("filled")}
  btns.forEach((b,x)=>{b.disabled=true;if(q.opts[x].ok){b.classList.add("right");b.insertAdjacentHTML("beforeend",'<svg class="mark maru" viewBox="0 0 100 100" aria-hidden="true"><path d="M52 12c22 1 38 17 38 38 0 22-18 39-40 39S10 72 10 50c0-19 13-34 32-37" pathLength="100"/></svg>')}});
  if(!ok)btns[j].insertAdjacentHTML("beforeend",'<svg class="mark batsu" viewBox="0 0 100 100" aria-hidden="true"><path d="M22 22L78 78" pathLength="100"/><path d="M78 22L22 78" pathLength="100" style="animation-delay:.18s"/></svg>');
  if(ok){S.score++;S.cb=(S.cb||0)+1;buddy(p+"Buddy",S.cb>=3?5:2,S.cb>=3?"wow":"hop");$(p+"Fb").className="qfb ok";$(p+"Fb").textContent=RIGHT[Math.floor(Math.random()*RIGHT.length)];const at=S.i;setTimeout(()=>{if(live()===S&&S.i===at)next()},RM?900:1600)}
  else{btns[j].classList.add("wrong");S.cb=0;buddy(p+"Buddy",4,"droop");S.wrong.push(q);$(p+"Fb").className="qfb no";$(p+"Fb").textContent="Chưa đúng. "+q.why;$(p+"Next").hidden=false;$(p+"Next").focus({preventScroll:true})}
}
function lqShow(){mqShow("lq",LQ)}
function lqAnswer(j){
  if(!LQ||LQ.answered||$("lqPlay").hidden)return;
  mqAnswer("lq",LQ,j,()=>LQ,lqNext);
}
function lqNext(){if(!LQ)return;LQ.i++;if(LQ.i>=LQ.list.length)lqFinish();else lqShow()}
function lqFinish(){
  const n=LQ.list.length, sc=LQ.score, pct=sc/n, st=lsSt(lsN), mode=LQ.mode||"all";LQ.over=true;
  $("viewLesson").classList.remove("testing");
  $("lqPlay").hidden=true;$("lqEnd").hidden=false;
  const pass=pct>=LS_PASS, first=mode==="all"&&pass&&!st.done;
  if(canEdit){const patch={},K=mode==="v"?["bestV","bestVN"]:mode==="g"?["bestG","bestGN"]:["best","bestN"];
    if(st[K[0]]==null||pct>st[K[0]]/st[K[1]]){patch[K[0]]=sc;patch[K[1]]=n}if(mode==="all"&&pass)patch.done=true;if(Object.keys(patch).length)lsSet(lsN,patch);markReview();persist()}
  $("lqScore").innerHTML=`<b>${sc}</b>/${n} câu đúng`;
  const nx=mode==="v"?"g":mode==="g"?"all":null;
  const hasEx=((LS_DATA[lsN]||{}).ex||[]).length>0;
  $("lqNextStep").hidden=!nx;if(nx)$("lqNextStep").textContent=nx==="g"?"Tiếp: Ôn ngữ pháp ›":hasEx?"Tiếp: Bài tập vận dụng ›":"Tiếp: Bài kiểm tra tổng ›";
  if(mode!=="all"){
    $("lqMsg").textContent=pass?(mode==="v"?"Từ vựng ổn rồi! Sang phần ngữ pháp nhé 💪":"Ngữ pháp vững rồi! Làm thêm bài tập vận dụng nhé ✍️"):(mode==="v"?"Ôn lại các từ sai bên dưới rồi làm lại nhé!":"Xem lại phần giải thích ngữ pháp rồi thử lại nhé!");
    $("lqStamp").hidden=true;$("lqPet").innerHTML=`<span class="${pass?"qdance":""}">${chibi(themeM??now.getMonth(),pass?(sc===n?5:2):4)}</span>`;
    $("lqWrong").innerHTML=LQ.wrong.map(q=>`<li>${esc(q.why)}</li>`).join("");$("lqWrongWrap").hidden=!LQ.wrong.length;
    return;
  }
  $("lqMsg").textContent=pass?(lsN<50?`合格！Bài ${lsN+1} đã được mở khóa. Tài giỏi lắm!`:"合格！Tài đã hoàn thành cả 50 bài!"):`Cần đúng từ ${Math.ceil(n*LS_PASS)} câu để qua bài. Ôn lại từ vựng rồi thử lần nữa nhé!`;
  $("lqStamp").hidden=!pass;if(pass){const s=$("lqStamp");s.innerHTML=seal(lsN,tkPerfect(lsN)||sc===n);s.classList.add("seal-on");s.setAttribute("aria-label","Con dấu trạm "+tkSt(lsN)[1]);s.classList.remove("go");void s.offsetWidth;s.classList.add("go")}
  $("lqPet").innerHTML=`<span class="${pass?"qdance":""}">${chibi(themeM??now.getMonth(),pass?(sc===n?5:2):4)}</span>`;
  $("lqWrong").innerHTML=LQ.wrong.map(q=>`<li>${esc(q.why)}</li>`).join("");$("lqWrongWrap").hidden=!LQ.wrong.length;
  $("lkSeal").hidden=!lsDone(lsN);$("lkNext").classList.toggle("locked",!lsOpen(lsN+1));$("lkMark").textContent=lsDone(lsN)?"↺ Bỏ đánh dấu hoàn thành":"✓ Đánh dấu đã học xong";
  if(pass){const r=$("lqEnd").getBoundingClientRect(),c=$("lkCard").getBoundingClientRect();setTimeout(()=>burst($("lkCard"),r.left-c.left+r.width/2,r.top-c.top+60),250);if(first)setTimeout(()=>toast("Đã mở khóa bài tiếp theo 🎉"),700)}
}
$("lsGrid").parentElement.parentElement.addEventListener("click",e=>{const b=e.target.closest(".lt");if(b)lsOpenLesson(Number(b.dataset.n))});
$("lkTabs").addEventListener("click",e=>{const b=e.target.closest("[data-t]");if(b&&b.dataset.t!==lsTab){if(LQ&&!LQ.over)LQ=null,lqIntro();lsTabTo(b.dataset.t)}});
$("lkPrev").onclick=()=>location.hash="bai-"+(lsN-1);
$("lkNext").onclick=()=>lsOpenLesson(lsN+1);
$("lkMark").onclick=()=>{if(!canEdit)return;const d=!lsDone(lsN);lsSet(lsN,{done:d});lsRenderLesson(lsN);toast(d?`Đã đánh dấu xong bài ${lsN} ✓`:`Đã bỏ đánh dấu bài ${lsN}`)};
$("fcCard").onclick=()=>{fcFlip=!fcFlip;$("fcCard").classList.toggle("flip",fcFlip)};
$("fcPrev").onclick=()=>fcGo(-1);$("fcNext").onclick=()=>fcGo(1);
$("fcShuf").onclick=()=>{fcOrder=shuffle(lsVocab(lsN).map((_,i)=>i));fcI=0;fcFlip=false;fcGo(0);toast("Đã xáo trộn thẻ 🔀")};
$("lkVMode").addEventListener("click",e=>{const b=e.target.closest("[data-m]");if(!b)return;lpStop();[...$("lkVMode").children].forEach(x=>{const on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on)});
  const fc=b.dataset.m==="fc";$("lkVocab").hidden=fc;$("fcWrap").hidden=!fc;
  if(fc){fcFlip=false;fcOrder=null;if(fcI>=lsVocab(lsN).length)fcI=0;fcRender();$("fcWrap").scrollIntoView({block:"nearest",behavior:RM?"auto":"smooth"})}const el=fc?$("fcWrap"):$("lkVocab");el.classList.remove("tabin");void el.offsetWidth;el.classList.add("tabin")});
const exAns=a=>a.split(/\s*\.\.\.\s*/).length>1?a.split(/\s*\.\.\.\s*/).join("\n…"):a;
function exItemHtml(q,a,pre){return `<li>${pre||""}<div class="exq">${rb(q).replace(/_{3,}/g,'<span class="exblank"></span>')}</div>${a?`<button class="chip exb" type="button">Xem đáp án</button><div class="exa" hidden><div class="gj">${rb(exAns(a))}</div><div class="rmj">${esc(exAns(a).split("\n").map(x=>roma(kanaOf(x))).join("\n"))}</div>${/[\u3040-\u30ff\u4e00-\u9fff]{2}/.test(a)?sayBtnHtml(a,"Nghe đáp án"):""}</div>`:""}</li>`}
function lqExOpen(){
  const EX=((LS_DATA[lsN]||{}).ex||[]);
  LQ=null;$("lqStart").hidden=true;$("lqEnd").hidden=true;$("lqPlay").hidden=true;$("lqEx").hidden=false;
  $("lqExBody").innerHTML=EX.map(([t,items],pi)=>`<section class="exp" style="--d:${pi*70}ms"><div class="exp-h"><span class="gidx">${pi+1}</span><b>${esc(t)}</b><button class="chip exp-all" type="button" data-p="${pi}">Hiện tất cả đáp án</button></div><ol class="exl">${items.map(([q,a])=>exItemHtml(q,a)).join("")}</ol></section>`).join("");
  $("lqEx").classList.remove("tabin");void $("lqEx").offsetWidth;$("lqEx").classList.add("tabin");
  if(canEdit&&!lsSt(lsN).exSeen)lsSet(lsN,{exSeen:true});
}
function exClick(e){
  const b=e.target.closest(".exb");if(b){const a=b.nextElementSibling;a.hidden=!a.hidden;b.textContent=a.hidden?"Xem đáp án":"Ẩn đáp án";if(!a.hidden){a.classList.remove("tabin");void a.offsetWidth;a.classList.add("tabin")}return}
  const all=e.target.closest(".exp-all");if(all){const sec=all.closest(".exp"),show=all.dataset.on!=="1";all.dataset.on=show?"1":"";all.textContent=show?"Ẩn tất cả đáp án":"Hiện tất cả đáp án";
    sec.querySelectorAll(".exa").forEach(x=>x.hidden=!show);sec.querySelectorAll(".exb").forEach(x=>x.textContent=show?"Ẩn đáp án":"Xem đáp án")}
}
$("lqExBody").addEventListener("click",exClick);
$("lqExBack").onclick=()=>lqIntro();
$("lqExNext").onclick=()=>lqBegin("all");
$("lqSteps").addEventListener("click",e=>{const b=e.target.closest(".lq-step");if(!b||b.disabled)return;if(b.dataset.mode==="x")lqExOpen();else lqBegin(b.dataset.mode)});
$("lqNextStep").onclick=()=>{if(LQ&&LQ.mode==="v")lqBegin("g");else if(LQ&&LQ.mode==="g"&&((LS_DATA[lsN]||{}).ex||[]).length)lqExOpen();else lqBegin("all")};
$("mineF").addEventListener("submit",e=>{e.preventDefault();if(!canEdit)return;
  const w=$("mfW").value.trim(),r=$("mfR").value.trim(),m=$("mfM").value.trim(),g=$("mfG").value.trim();
  if(!w||!m){toast("Nhập từ và nghĩa tiếng Việt nhé");return}
  const it={w,r,m};if(g)it.g=g;
  const mine=[...(lsSt(lsN).mine||[]),it];lsSet(lsN,{mine});
  $("mfW").value=$("mfR").value=$("mfM").value="";$("mfW").focus();
  lsRenderVocab(true);lqIntro();toast(`Đã thêm 「${w}」 vào bài ${lsN} ✓`);
  const li=$("lkVocab").lastElementChild;if(li)li.scrollIntoView({block:"nearest",behavior:RM?"auto":"smooth"})});
$("mfBulkGo").onclick=()=>{if(!canEdit)return;
  const rows=$("mfBulk").value.split(/\n/).map(l=>l.split(/\s*[|\t]\s*/).map(x=>x.trim())).filter(a=>a[0]);
  const ok=[],bad=[];
  for(const a of rows){let [w,r,m,g]=a;if(a.length===2){m=r;r=""}if(w&&m){const it={w,r:r||"",m};if(g)it.g=g;ok.push(it)}else bad.push(a.join(" | "))}
  if(!ok.length){toast("Chưa đọc được dòng nào. Mỗi dòng: từ | cách đọc | nghĩa",4000);return}
  lsSet(lsN,{mine:[...(lsSt(lsN).mine||[]),...ok]});
  $("mfBulk").value=bad.join("\n");lsRenderVocab(true);lqIntro();
  toast(`Đã thêm ${ok.length} từ ✓${bad.length?` · ${bad.length} dòng chưa đúng mẫu, mình để lại trong ô`:""}`,4000);
};
$("mfOnly").onchange=e=>{lsOnlyMine=e.target.checked;try{localStorage.setItem("jp-onlymine",lsOnlyMine?"1":"0")}catch(err){}fcOrder=null;fcI=0;lsRenderVocab(true);lqIntro();
  toast(lsOnlyMine?(lsMine(lsN).length?"Chỉ dùng từ bạn tự nhập":"Bài này bạn chưa nhập từ nào, trang vẫn hiện từ có sẵn"):"Hiện cả từ có sẵn của trang",3500)};
$("lkVocab").addEventListener("click",e=>{const b=e.target.closest(".mdel");if(!b||!canEdit)return;
  const mine=[...(lsSt(lsN).mine||[])], k=Number(b.dataset.del), it=mine[k];if(!it)return;
  if(b.dataset.sure!=="1"){b.dataset.sure="1";b.textContent="Xóa?";b.classList.add("sure");setTimeout(()=>{if(b.isConnected){b.dataset.sure="";b.textContent="✕";b.classList.remove("sure")}},2500);return}
  mine.splice(k,1);lsSet(lsN,{mine});lsRenderVocab(true);lqIntro();toast(`Đã xóa 「${it.w}」`)});$("lqAgain").onclick=()=>lqBegin(LQ&&LQ.mode||"all");
$("lqToVocab").onclick=()=>{LQ=null;lqIntro()};
$("lqQuit").onclick=()=>{LQ=null;$("viewLesson").classList.remove("testing");lqIntro()};
$("lqNext").onclick=lqNext;
$("lqOpts").addEventListener("click",e=>{const b=e.target.closest(".qo");if(b)lqAnswer(Number(b.dataset.j))});
