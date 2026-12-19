/* ---------- Hiragana quiz ---------- */
const parseK=str=>str.split(" ").map(x=>{const m=x.match(/^([぀-ゟ]+)([a-z]+)$/);return {k:m[1],r:m[2]}});
const KB=parseK("あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をwo んn");
const KD=parseK("がga ぎgi ぐgu げge ごgo ざza じji ずzu ぜze ぞzo だda でde どdo ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo");
const KY=parseK("きゃkya きゅkyu きょkyo しゃsha しゅshu しょsho ちゃcha ちゅchu ちょcho にゃnya にゅnyu にょnyo ひゃhya ひゅhyu ひょhyo みゃmya みゅmyu みょmyo りゃrya りゅryu りょryo ぎゃgya ぎゅgyu ぎょgyo じゃja じゅju じょjo びゃbya びゅbyu びょbyo ぴゃpya ぴゅpyu ぴょpyo");
const CONS={shi:"s",chi:"t",tsu:"t",fu:"h",ji:"z",n:"n_"};
[...KB,...KD,...KY].forEach(it=>{it.c=CONS[it.r]??it.r.replace(/[aiueo]$/,"");it.v=it.r.slice(-1)});
const toK=t=>t.replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+0x60));
const kk=a=>a.map(it=>({...it,k:toK(it.k)}));
const KB2=kk(KB),KD2=kk(KD),KY2=kk(KY);
const isKata=k=>/[ァ-ヶ]/.test(k);
const KMAP=Object.fromEntries([...KB,...KD,...KY,...KB2,...KD2,...KY2].map(it=>[it.k,it]));
const CONF=[["さ","ち","き"],["ぬ","め","の"],["ね","れ","わ"],["る","ろ"],["は","ほ","け"],["い","り"],["あ","お","め"],["こ","に","た"],["し","つ","ん","そ"],["う","ら","ち"],["く","へ"],["ま","も","よ"],["ゆ","ふ"],["す","む"],["ば","ぱ"],["び","ぴ"],["ぶ","ぷ"],["べ","ぺ"],["ぼ","ぽ"],
  ["シ","ツ","ン","ソ"],["ウ","ワ","フ","ク"],["ク","ケ","タ"],["ヌ","ス","フ"],["コ","ユ","ロ","ヨ"],["チ","テ","ラ"],["ナ","メ","ノ"],["ル","レ"],["マ","ム","ア"],["セ","ヤ","サ"],["ヒ","ヘ"],["ネ","ホ","オ"],["ワ","ヲ"],["エ","コ","ユ"],["キ","モ","チ"],["バ","パ"],["ビ","ピ"],["ブ","プ"],["ベ","ペ"],["ボ","ポ"]];
const confOf=k=>{const base=k[0];return CONF.filter(g=>g.includes(base)).flat()};
const QLVS={h:[KB,KB.concat(KD),KB.concat(KD,KY)],k:[KB2,KB2.concat(KD2),KB2.concat(KD2,KY2)]};
const curLv=()=>QLVS[qScript][qLevel];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let qLevel=0, Q=null, qScript="h";
try{if(localStorage.getItem("jp-qscript")==="k")qScript="k"}catch(e){}
const SN={h:{n:"Hiragana",j:"ひらがな"},k:{n:"Katakana",j:"カタカナ"}};
const qSt=q=>qScript==="k"?(q.kata||{}):q;
try{const v=Number(localStorage.getItem("jp-qlevel"));if(v>=0&&v<=2)qLevel=v}catch(e){}

function qStats(){
  const q0=state.quiz||{}, q=qSt(q0);
  $("qStats").innerHTML=q.played?`Đã làm <b>${q.played}</b> bài · Cao nhất <b>${q.best||0}/${q.bestN||20}</b>`:"Chưa làm bài nào";
  $("qmPlayed").textContent=q.played||0;$("qmBest").textContent=q.played?`${q.best||0}/${q.bestN||20}`:"–";$("qmLast").textContent=q.last||"–";
  const weak=Object.entries(q0.miss||{}).filter(([k])=>isKata(k)===(qScript==="k")).sort((a,b)=>b[1]-a[1]).slice(0,12);
  $("qWeak").innerHTML=weak.length?weak.map(([k])=>`<span class="qw"><b>${k}</b>${(KMAP[k]||{}).r||""}</span>`).join("")
    :`<span class="qnone">Chưa có chữ nào sai. Làm một bài để biết mình còn yếu chữ nào nhé!</span>`;
  try{lsSync()}catch(e){}
  try{if(!$("tLayout").hidden&&!(TQ&&!TQ.over)&&$("tqEx").hidden)tqHome()}catch(e){}
}
function distract(it,pool){
  const cf=confOf(it.k);
  return pool.filter(o=>o!==it).map(o=>({o,sc:(cf.includes(o.k[0])&&o.k.length===it.k.length?4:0)+(o.c===it.c?2:0)+(o.v===it.v?1:0)+(o.k.length===it.k.length?1.5:0)+Math.random()*2.5}))
    .sort((a,b)=>b.sc-a.sc).slice(0,3).map(x=>x.o);
}
function weighted(pool,n){
  const miss=(state.quiz&&state.quiz.miss)||{};
  return pool.map(it=>({it,w:Math.random()**(1/(1+2*(miss[it.k]||0)))})).sort((a,b)=>b.w-a.w).slice(0,n).map(x=>x.it);
}
function qBuild(items,pool){
  return items.map(it=>({it,dir:Math.random()<.5?"k2r":"r2k",opts:shuffle([it,...distract(it,pool)])}));
}
function qPane(id){
  ["qStart","qPlay","qEnd"].forEach(x=>{const el=$(x);el.hidden=x!==id;if(x===id){el.classList.remove("mode-in");void el.offsetWidth;el.classList.add("mode-in")}});
  $("viewQuiz").classList.toggle("testing",id==="qPlay");
}
function qBegin(items,pool,full){
  Q={list:qBuild(items,pool),pool,full,script:qScript,i:0,score:0,combo:0,wrong:[],hits:{}};
  qPane("qPlay");qShow();
  $("quiz").scrollIntoView({behavior:RM?"auto":"smooth",block:"start"});
}
function qShow(){
  const q=Q.list[Q.i], k2r=q.dir==="k2r";
  $("qNum").textContent=`Câu ${Q.i+1}/${Q.list.length}`;
  $("qProg").style.width=(Q.i/Q.list.length*100)+"%";
  $("qAsk").textContent=k2r?"Chữ này đọc là gì?":`Chọn mặt chữ ${SN[qScript].n} đúng`;
  const qq=$("qQ");qq.textContent=k2r?q.it.k:q.it.r;qq.className="qq "+(k2r?"kana":"roma");
  $("qOpts").innerHTML=q.opts.map((o,j)=>`<button type="button" class="qo ${k2r?"roma":"kana"}" data-j="${j}"><span class="qk">${j+1}</span><span class="qt">${k2r?o.r:o.k}</span></button>`).join("");
  const c=$("qCard");c.classList.remove("qin");void c.offsetWidth;c.classList.add("qin");
  $("qFb").textContent="";$("qFb").className="qfb";$("qNext").hidden=true;Q.answered=false;buddy("qBuddy",1);
}
function buddy(id,lv,cls){const b=$(id);if(b)b.innerHTML=`<span class="${cls||""}">${chibi(themeM??now.getMonth(),lv)}</span>`}
const RIGHT=["正解! Chính xác!","すごい! Giỏi quá!","いいね! Đúng rồi!","その調子! Cứ thế nhé!","完璧! Hoàn hảo!"];
function qAnswer(j){
  if(!Q||Q.answered)return;Q.answered=true;
  const q=Q.list[Q.i], ok=q.opts[j]===q.it, btns=[...$("qOpts").children];
  btns.forEach((b,x)=>{b.disabled=true;if(q.opts[x]===q.it)b.classList.add("right")});
  Q.hits[q.it.k]=(Q.hits[q.it.k]||0)+(ok?-1:2);
  const fb=$("qFb");
  if(ok){
    Q.score++;Q.combo++;
    fb.className="qfb ok";fb.textContent=RIGHT[Math.floor(Math.random()*RIGHT.length)];
    $("qCombo").textContent=Q.combo>=3?`🔥 ${Q.combo} câu đúng liên tiếp`:"";
    buddy("qBuddy",Q.combo>=3?5:2,Q.combo>=3?"wow":"hop");
    const r=btns[j].getBoundingClientRect(),qr=$("quiz").getBoundingClientRect();
    if(Q.combo>=3)burst($("quiz"),r.left-qr.left+r.width/2,r.top-qr.top+r.height/2);
    setTimeout(qNextQ,RM?500:850);
  }else{
    Q.combo=0;Q.wrong.push(q.it);$("qCombo").textContent="";
    btns[j].classList.add("wrong");buddy("qBuddy",4,"droop");
    fb.className="qfb no";fb.innerHTML=`Chưa đúng. <b class="jk">${q.it.k}</b> đọc là <b>${q.it.r}</b>`;
    $("qNext").hidden=false;$("qNext").focus({preventScroll:true});
  }
}
function qNextQ(){if(!Q)return;Q.i++;if(Q.i>=Q.list.length)qFinish();else qShow()}
function qFinish(){
  const n=Q.list.length, sc=Q.score, pct=sc/n;
  $("qProg").style.width="100%";
  const qz=state.quiz=state.quiz||{};qz.miss={...(qz.miss||{})};
  for(const [k,d] of Object.entries(Q.hits)){const v=Math.max(0,(qz.miss[k]||0)+d);if(v)qz.miss[k]=v;else delete qz.miss[k]}
  const st=Q.script==="k"?(qz.kata={...(qz.kata||{})}):qz;
  st.played=(st.played||0)+1;if(Q.full&&sc/n>=(st.best||0)/(st.bestN||20)){st.best=sc;st.bestN=n}st.last=`${sc}/${n}`;
  markReview();persist();qStats();qChart();gcRender();
  qPane("qEnd");
  $("qScore").innerHTML=`<b>${sc}</b>/${n} câu đúng`;
  const stars=pct>=.95?3:pct>=.75?2:pct>=.5?1:0;
  $("qStars").innerHTML=[0,1,2].map(i=>`<span class="${i<stars?"on":""}" style="animation-delay:${i*.18}s">★</span>`).join("");
  $("qMsg").textContent=pct===1?"満点! Tài thuộc hết rồi, quá đỉnh!":pct>=.8?"すごい! Gần thuộc hết rồi, ôn thêm vài chữ là xong!":pct>=.5?"頑張って! Tài đang tiến bộ, làm thêm bài nữa nhé!":"大丈夫! Mới bắt đầu thì sai là bình thường, ôn lại bảng chữ rồi thử tiếp nào!";
  const m=themeM??now.getMonth();
  $("qPet").innerHTML=`<span class="${pct>=.75?"qdance":""}">${chibi(m,pct===1?5:pct>=.5?2:4)}</span>`;
  const uniq=[...new Map(Q.wrong.map(it=>[it.k,it])).values()];
  $("qWrongWrap").hidden=!uniq.length;$("qRetry").hidden=!uniq.length;
  $("qWrong").innerHTML=uniq.map(it=>`<span class="qw"><b>${it.k}</b>${it.r}</span>`).join("");
  Q.retry=uniq;
  if(pct>=.75){const pr=$("qPet").getBoundingClientRect(),qr=$("quiz").getBoundingClientRect();setTimeout(()=>burst($("quiz"),pr.left-qr.left+pr.width/2,pr.top-qr.top+pr.height/2),200)}
}
function qChart(){
  const miss=(state.quiz&&state.quiz.miss)||{};
  const cell=k=>{if(!k)return `<span class="qc blank"></span>`;const it=KMAP[k];return `<span class="qc${miss[k]?" weak":""}"><b>${k}</b><i>${it.r}</i></span>`};
  const sec=(t,rows,cols)=>`<div class="qsec"><div class="vlabel">${t}</div><div class="qgrid" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${rows.flat().map(cell).join("")}</div></div>`;
  const cv=qScript==="k"?toK:(x=>x);
  const basic=["あいうえお","かきくけこ","さしすせそ","たちつてと","なにぬねの","はひふへほ","まみむめも","や ゆ よ","らりるれろ","わ   を","ん    "].map(r=>[...r].map(c=>c===" "?"":cv(c)));
  const dak=["がぎぐげご","ざじずぜぞ","だ  でど","ばびぶべぼ","ぱぴぷぺぽ"].map(r=>[...r].map(c=>c===" "?"":cv(c)));
  const KYc=qScript==="k"?KY2:KY,yo=[];for(let i=0;i<KYc.length;i+=3)yo.push(KYc.slice(i,i+3).map(x=>x.k));
  const anyWeak=Object.keys(miss).length;
  $("qChart").innerHTML=`<p class="qnote">🔊 Chạm vào chữ để nghe cách đọc và xem thứ tự nét viết</p>`+(anyWeak?`<p class="qnote"><span class="qdot"></span> Chấm hồng là chữ Tài hay sai</p>`:"")+[()=>sec("46 chữ cơ bản",basic,5),()=>sec("Âm đục (thêm dấu ゛ ゜)",dak,5),()=>sec("Âm ghép (ゃ ゅ ょ nhỏ)",yo,3)][chartTab]();
}
$("qLevels").addEventListener("click",e=>{const b=e.target.closest(".qlv");if(!b)return;qLevel=Number(b.dataset.l);
  [...$("qLevels").children].forEach(x=>{const on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on)});
  try{localStorage.setItem("jp-qlevel",qLevel)}catch(e){}});
[...$("qLevels").children].forEach(x=>{const on=Number(x.dataset.l)===qLevel;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on)});
$("qGo").onclick=()=>qBegin(weighted(curLv(),30),curLv(),true);
$("qNew").onclick=()=>qBegin(weighted(curLv(),30),curLv(),true);
function setScript(sc,first){
  qScript=sc;try{localStorage.setItem("jp-qscript",sc)}catch(e){}
  [...$("qScript").children].forEach(x=>{const on=x.dataset.s===sc;x.classList.toggle("on",on);x.setAttribute("aria-selected",on)});
  $("qTitle").innerHTML=`Trắc nghiệm ${SN[sc].n} <small>${SN[sc].j}</small>`;
  $("qCTitle").innerHTML=`Bảng chữ <small>${SN[sc].j}</small>`;
  document.querySelectorAll("#qLevels b[data-g]").forEach(b=>b.textContent=sc==="k"?toK(b.dataset.g):b.dataset.g);
  if(!first){Q=null;qPane("qStart");qStats();qChart()}
}
$("qScript").addEventListener("click",e=>{const b=e.target.closest(".ks");if(!b)return;if(b.dataset.s==="n"||b.dataset.s==="t"){setQMode(b.dataset.s);return}
  if(b.dataset.s!==qScript)setScript(b.dataset.s);setQMode("k")});
/* ===== Số đếm: bảng + trắc nghiệm (0 → 1億) ===== */
const NB=["","いち","に","さん","よん","ご","ろく","なな","はち","きゅう","じゅう"];
/* đọc 1 chữ số ở 1 hàng (chuẩn) */
function nDig(k,d){if(k==="o")return NB[d];
  if(k==="t")return d===1?"じゅう":NB[d]+"じゅう";
  if(k==="h")return d===1?"ひゃく":d===3?"さんびゃく":d===6?"ろっぴゃく":d===8?"はっぴゃく":NB[d]+"ひゃく";
  return d===1?"せん":d===3?"さんぜん":d===8?"はっせん":NB[d]+"せん"}
function nTok4(n){const out=[],ds=[["th",Math.floor(n/1000)],["h",Math.floor(n/100)%10],["t",Math.floor(n/10)%10],["o",n%10]];
  for(const [k,d] of ds)if(d)out.push({k,d,s:nDig(k,d)});return out}
function nTok(n){if(n===1e8)return [{k:"oku",d:1,s:"いちおく"}];if(n===0)return [{k:"z",d:0,s:"ゼロ"}];
  const man=Math.floor(n/1e4),rest=n%1e4,out=[];
  if(man){const t=nTok4(man);if(man>=1000&&t[0].k==="th"&&t[0].d===1)t[0]={k:"th1m",d:1,s:"いっせん"};
    t.forEach(x=>x.m=1);out.push(...t,{k:"man",d:man,s:"まん"})}
  if(rest)out.push(...nTok4(rest));return out}
const nJoin=t=>t.map(x=>x.s).join("");
const nRead=n=>nJoin(nTok(n));
/* phiên âm Latin: mỗi hàng một chữ cho dễ đọc, vd 35.800 → san man gosen happyaku */
function nRo(n,kana){const t=nTok(n),base=nJoin(t);let r;
  try{if(kana==null||kana===base)r=t.map(x=>romaWord(x.s)).join(" ");
    else if(t[0]&&t[0].k==="th1m"&&kana==="せん"+base.slice(4))r=["sen",...t.slice(1).map(x=>romaWord(x.s))].join(" ");
    else r=romaWord(kana)}catch(e){r=""}
  return r}
const nRoAll=n=>nAccept(n).map(k=>nRo(n,k)).filter(Boolean).join(" / ");
/* các cách đọc được chấp nhận */
function nAccept(n){const a=[nRead(n)];const alt={0:"れい",4:"し",7:"しち",9:"く"};if(n in alt)a.push(alt[n]);
  const t=nTok(n);if(t[0]&&t[0].k==="th1m"){const u=t.slice();u[0]={...u[0],s:"せん"};a.push(nJoin(u))}return a}
/* cách đọc sai hay gặp, theo từng chữ số */
const NALT={th:{1:["いちせん"],3:["さんせん"],4:["よんぜん"],6:["ろっせん"],8:["はちせん","はっぜん"]},
  h:{1:["いちひゃく","いっぴゃく"],3:["さんひゃく","さんぴゃく"],4:["よんびゃく"],6:["ろくひゃく","ろっひゃく"],7:["ななびゃく"],8:["はちひゃく","はっひゃく"],9:["きゅうびゃく"]},
  t:{1:["いちじゅう"],4:["しじゅう"],9:["くじゅう"]},th1m:{1:["いちせん"]},oku:{1:["おく","ひゃくまん"]}};
function nVariants(n){const t=nTok(n),out=new Set();
  t.forEach((x,i)=>{let alts=(NALT[x.k]||{})[x.d]||[];
    if(x.k==="o"&&x.d===1&&t[i+1]&&t[i+1].k==="man"&&Math.floor(n/1e4)===1)alts=[""];
    alts.forEach(a=>{const u=t.slice();u[i]={...x,s:a};out.add(nJoin(u))})});
  return [...out].filter(Boolean)}
/* lưu ý về chỗ đặc biệt trong 1 số */
function nNotes(n){const t=nTok(n),out=[];const al={0:"0: ゼロ hoặc れい",4:"4: よん (cũng nói し)",7:"7: なな (cũng nói しち)",9:"9: きゅう (cũng nói く)"};
  if(n in al)return [al[n]];
  for(const x of t){if(x.k==="h"&&[3,6,8].includes(x.d))out.push(`${x.d}00 → ${x.s}`);
    if(x.k==="th"&&[3,8].includes(x.d))out.push(`${x.d}000 → ${x.s}`);
    if(x.k==="h"&&x.d===1)out.push("100 → ひゃく (không có いち)");
    if(x.k==="th"&&x.d===1)out.push("1000 → せん (không có いち)");
    if(x.k==="th1m")out.push("1000万 → いっせんまん");
    if(x.k==="man"&&x.d===1)out.push("1万 → いちまん (phải có いち)");
    if(x.k==="oku")out.push("1億 → いちおく (phải có いち)")}
  return [...new Set(out)]}
const nIrr=n=>[0,4,7,9,100,1000].includes(n)||nTok(n).some(x=>(x.k==="h"&&[3,6,8].includes(x.d))||(x.k==="th"&&[3,8].includes(x.d))||x.k==="th1m"||x.k==="oku"||(x.k==="man"&&x.d===1));
const nFmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,".");
const nJp=n=>{if(n===1e8)return "1億";const m=Math.floor(n/1e4),r=n%1e4;return m?m+"万"+(r?r:""):String(n)};
const nShow=s=>s.replace(/まん(?=.)/,"まん ");
const NSP=[0,4,7,9,14,17,19,40,70,90,100,300,400,600,700,800,900,1000,3000,4000,6000,8000,9000,10000,100000,1000000,3000000,6000000,8000000,10000000,30000000,80000000,100000000];
const NSETS={all:"Tất cả",small:"Đến 9.999",big:"Từ 1万 đến 1億",sp:"Chỉ số đặc biệt"};
let nGroup="all",NQ=null,nTab="mau";
try{nGroup=localStorage.getItem("jp-nset")||"all";if(!(nGroup in NSETS))nGroup="all";nTab=localStorage.getItem("jp-ntab2")||"mau"}catch(e){}
const nShuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const nRi=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function nGenSmall(){const r=Math.random();
  if(r<.12)return nRi(0,10);if(r<.35)return nRi(11,99);
  if(r<.67)return nRi(1,9)*100+(Math.random()<.5?nRi(1,9)*10:0)+(Math.random()<.5?nRi(1,9):0);
  return nRi(1,9)*1000+(Math.random()<.7?nRi(1,9)*100:0)+(Math.random()<.4?nRi(1,9)*10:0)+(Math.random()<.3?nRi(1,9):0)}
function nGenBig(){const r=Math.random();
  if(r<.2)return nRi(1,9)*1e4;
  if(r<.5)return nRi(1,9)*[1e5,1e6,1e7][nRi(0,2)];
  if(r<.75){const k=[1e5,1e6,1e7][nRi(0,2)];return nRi(1,9)*k+nRi(1,9)*k/10}
  if(r<.95)return nRi(1,99)*1e4+nRi(1,9)*1000+(Math.random()<.4?nRi(1,9)*100:0);
  return 1e8}
function nGen(){const g=nGroup;if(g==="sp")return NSP[nRi(0,NSP.length-1)];const pk=a=>a[nRi(0,a.length-1)];
  if(g==="small")return Math.random()<.3?pk(NSP.filter(x=>x<1e4)):nGenSmall();
  if(g==="big")return Math.random()<.3?pk(NSP.filter(x=>x>=1e4)):nGenBig();
  const r=Math.random();return r<.25?NSP[nRi(0,NSP.length-1)]:r<.6?nGenSmall():nGenBig()}
function nNear(n){/* số dễ nhầm: lệch 1 hàng, hoặc đổi 1 chữ số */
  const c=new Set();if(n*10<=1e8&&n)c.add(n*10);if(n%10===0&&n>=10)c.add(n/10);
  const s=String(n),sw={1:[7],7:[1,4],4:[7,9],9:[4],3:[8,6],8:[3,6],6:[8,3]};
  [...s].forEach((ch,i)=>{const d=+ch;if(!d)return;(sw[d]||[d+1]).forEach(e=>{if(i===0&&e===0)return;const v=+(s.slice(0,i)+e+s.slice(i+1));if(v<=1e8&&v!==n)c.add(v)})});
  if(n<=10)[n-1,n+1,n+2,n+3].forEach(v=>{if(v>=0&&v<=10&&v!==n)c.add(v)});
  return nShuf([...c])}
function nWrongReadings(n){const ok=new Set(nAccept(n)),v=nShuf(nVariants(n)).filter(x=>!ok.has(x)),o=nNear(n).map(nRead).filter(x=>!ok.has(x));
  return [...new Set([...v.slice(0,2),...o,...v.slice(2)])]}
function nBuild(fixed,len){
  const miss=(state.num&&state.num.miss)||{},ms=Object.entries(miss).filter(([k])=>/^n:\d+$/.test(k)).map(([k,v])=>[+k.slice(2),v]).filter(([n])=>nGroup==="small"?n<1e4:nGroup==="big"?n>=1e4:nGroup==="sp"?NSP.includes(n):true);
  const canSay=!!window.speechSynthesis,qs=[],used=new Set();
  for(let i=0,tries=0;i<len&&tries<len*20;tries++){let n;
    if(fixed)n=fixed[i%fixed.length];
    else if(ms.length&&Math.random()<Math.min(.35,ms.length*.06)){const tot=ms.reduce((s,x)=>s+x[1],0);let r=Math.random()*tot;n=ms[0][0];for(const [k,v] of ms){r-=v;if(r<=0){n=k;break}}}
    else n=nGen();
    if(!fixed&&used.has(n))continue;used.add(n);
    const r2=Math.random();let type=r2<.55?"read":r2<.8?"pick":"listen";if(type==="listen"&&!canSay)type="pick";
    let opts;
    if(type==="read")opts=[{t:nRead(n),ok:1},...nWrongReadings(n).slice(0,3).map(t=>({t}))];
    else{const acc=nAccept(n);opts=[{t:nFmt(n),ok:1},...nNear(n).filter(v=>!nAccept(v).some(x=>acc.includes(x))).slice(0,3).map(v=>({t:nFmt(v)}))]}
    if(opts.length<4&&!fixed)continue;
    qs.push({n,type,opts:nShuf(opts)});i++}
  return qs}
function nPane(id){["nStart","nPlay","nEnd"].forEach(x=>{const el=$(x);el.hidden=x!==id;if(x===id){el.classList.remove("mode-in");void el.offsetWidth;el.classList.add("mode-in")}});$("viewQuiz").classList.toggle("testing",id==="nPlay")}
function nBegin(list){NQ={list,i:0,score:0,combo:0,wrong:[],hits:{}};nPane("nPlay");nQShow()}
function nPlace(n){return n===0||n<=10?"Số từ 0 đến 10":n<100?"Hàng chục · 十":n<1000?"Hàng trăm · 百":n<1e4?"Hàng nghìn · 千":n<1e8?"Hàng vạn trở lên · 万":"Trăm triệu · 億"}
function nQShow(){const q=NQ.list[NQ.i],n=q.n;
  $("nNum").textContent=`Câu ${NQ.i+1}/${NQ.list.length}`;$("nProg").style.width=(NQ.i/NQ.list.length*100)+"%";
  $("nAsk").textContent=q.type==="read"?"Đọc thế nào?":q.type==="pick"?"Đây là số nào?":"Nghe rồi chọn đúng số";
  const qq=$("nQ"),rd=nRead(n);
  if(q.type==="read"){qq.innerHTML=`<span class="nq-disp${n>=1e5?" long":""}">${nFmt(n)}</span>`;$("nHint").textContent=nPlace(n)}
  else if(q.type==="pick"){qq.innerHTML=`<span class="nq-kana${rd.length>12?" long":""}" lang="ja">${esc(nShow(rd))}</span><span class="nq-ro">${esc(nRo(n))}</span>`;$("nHint").textContent="Chọn đúng con số"}
  else{qq.innerHTML=`<button type="button" class="nq-say" id="nSay" aria-label="Nghe lại">🔊</button>`;$("nHint").textContent="Bấm loa để nghe lại";$("nSay").onclick=()=>say(nJa(n));setTimeout(()=>say(nJa(n)),250)}
  const long=q.type==="read"&&q.opts.some(o=>o.t.length>12);
  $("nOpts").innerHTML=q.opts.map((o,j)=>`<button type="button" class="qo ${q.type==="read"?"kana nk"+(long?" long":""):"nd"}" data-j="${j}"><span class="qk">${j+1}</span><span class="qt" lang="ja">${esc(q.type==="read"?nShow(o.t):o.t)}</span></button>`).join("");
  const c=$("nCard");c.classList.remove("qin");void c.offsetWidth;c.classList.add("qin");
  $("nFb").textContent="";$("nFb").className="qfb";$("nNext").hidden=true;NQ.answered=false;buddy("nBuddy",1)}
function nExplain(n){const nt=nNotes(n),acc=nAccept(n);
  return `<b>${nFmt(n)}</b>${n>=1e4?` <span class="njp">= ${nJp(n)}</span>`:""} đọc là <b lang="ja">${acc.map(x=>esc(nShow(x))).join(" / ")}</b> <span class="nro-i">(${esc(nRoAll(n))})</span>`+
   (nt.length?`<span class="nnote">Lưu ý: ${nt.map(esc).join(" · ")}</span>`:"")}
function nAnswer(j){if(!NQ||NQ.answered)return;const q=NQ.list[NQ.i];if(!q.opts[j])return;NQ.answered=true;
  const ok=!!q.opts[j].ok,btns=[...$("nOpts").children],n=q.n,key="n:"+n;
  btns.forEach((b,x)=>{b.disabled=true;if(q.opts[x].ok)b.classList.add("right")});
  NQ.hits[key]=(NQ.hits[key]||0)+(ok?-1:2);
  const fb=$("nFb"),ex=nExplain(n);
  if(ok){NQ.score++;NQ.combo++;fb.className="qfb ok";fb.innerHTML=RIGHT[Math.floor(Math.random()*RIGHT.length)]+" · "+ex;
    $("nCombo").textContent=NQ.combo>=3?`🔥 ${NQ.combo} câu đúng liên tiếp`:"";buddy("nBuddy",NQ.combo>=3?5:2,NQ.combo>=3?"wow":"hop");
    if(q.type!=="listen")say(nJa(n));
    const r=btns[j].getBoundingClientRect(),qr=$("nquiz").getBoundingClientRect();if(NQ.combo>=3)burst($("nquiz"),r.left-qr.left+r.width/2,r.top-qr.top+r.height/2);
    setTimeout(nNextQ,RM?1100:nNotes(n).length?2400:1700)}
  else{NQ.combo=0;NQ.wrong.push(n);$("nCombo").textContent="";btns[j].classList.add("wrong");buddy("nBuddy",4,"droop");fb.className="qfb no";fb.innerHTML="Chưa đúng. "+ex;say(nJa(n));$("nNext").hidden=false;$("nNext").focus({preventScroll:true})}}
function nNextQ(){if(!NQ)return;NQ.i++;if(NQ.i>=NQ.list.length)nFinish();else nQShow()}
const nChip=n=>`<button type="button" class="nw" ${nData(n)}><b>${nFmt(n)}</b><i lang="ja">${esc(nShow(nRead(n)))}</i><em class="nro">${esc(nRo(n))}</em></button>`;
function nFinish(){const n=NQ.list.length,sc=NQ.score;$("nProg").style.width="100%";
  const st=state.num={...(state.num||{})};st.miss={...(st.miss||{})};
  for(const k of Object.keys(st.miss))if(!/^n:\d+$/.test(k))delete st.miss[k];
  for(const [k,d] of Object.entries(NQ.hits)){const v=Math.max(0,(st.miss[k]||0)+d);if(v)st.miss[k]=v;else delete st.miss[k]}
  st.played=(st.played||0)+1;if(!NQ.retry&&sc>=(st.best||0))st.best=sc;st.last=`${sc}/${n}`;
  markReview();persist();nStats();nChart();try{gcRender()}catch(e){}
  nPane("nEnd");const pct=sc/n,s3=pct>=.9?3:pct>=.7?2:pct>=.4?1:0;
  $("nScore").innerHTML=`${sc}<small>/${n}</small>`;$("nStars").textContent="★".repeat(s3)+"☆".repeat(3-s3);
  $("nMsg").textContent=pct===1?"完璧! Đếm số không sai câu nào!":pct>=.8?"すごい! Gần như thuộc hết rồi!":pct>=.5?"がんばって! Xem lại tab Đặc biệt nhé.":"ゆっくり! Xem lại tab Mẫu và Đặc biệt rồi thử lại nhé.";
  try{$("nPet").innerHTML=`<span class="${pct>=.7?"qdance":""}">${chibi(themeM??now.getMonth(),pct===1?5:pct>=.4?2:4)}</span>`}catch(e){}
  const uniq=[...new Set(NQ.wrong)];$("nWrongWrap").hidden=!uniq.length;$("nRetry").hidden=!uniq.length;
  $("nWrong").innerHTML=uniq.map(nChip).join("")}
function nStats(){const st=state.num||{};$("nmPlayed").textContent=st.played||0;$("nmBest").textContent=st.best!=null?st.best+"/20":"–";$("nmLast").textContent=st.last||"–";
  const weak=Object.entries(st.miss||{}).filter(([k])=>/^n:\d+$/.test(k)).sort((a,b)=>b[1]-a[1]).slice(0,12);
  $("nWeak").innerHTML=weak.length?weak.map(([k])=>nChip(+k.slice(2))).join(""):`<p class="qnote">Chưa có. Làm vài bài là thấy ngay số nào hay nhầm.</p>`}
/* đọc số bằng tiếng Việt (cho phần đọc nghĩa) */
const VDG=["không","một","hai","ba","bốn","năm","sáu","bảy","tám","chín"];
function nVi3(n,full){const h=Math.floor(n/100),c=Math.floor(n/10)%10,u=n%10,o=[];
  if(h||full)o.push(VDG[h]+" trăm");
  if(c>1){o.push(VDG[c]+" mươi");if(u)o.push(u===1?"mốt":u===5?"lăm":VDG[u])}
  else if(c===1){o.push("mười");if(u)o.push(u===5?"lăm":VDG[u])}
  else if(u){if(h||full)o.push("linh");o.push(VDG[u])}
  return o.join(" ")}
function nVi(n){if(n===0)return "không";const G=["","nghìn","triệu"],o=[];let gs=[];for(let x=n;x>0;x=Math.floor(x/1000))gs.push(x%1000);
  for(let i=gs.length-1;i>=0;i--){if(!gs[i])continue;o.push(nVi3(gs[i],i<gs.length-1)+(G[i]?" "+G[i]:""))}
  return o.join(" ").replace(/\s+/g," ").trim()}
const nJa=n=>nAccept(n).join("、");
const nData=n=>`data-r="${esc(nRead(n))}" data-jp="${esc(nJa(n))}" data-vi="${esc(nVi(n))}"`;
let nSpk=0;
async function nSpeak(el){const my=++nSpk;if(LP)lpStop();
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){say(el.dataset.r,el);return}
  if(!jaVoice)pickVoice();if(!viVoice)pickVi();
  if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();await wait(80)}
  document.querySelectorAll("#nLayout .playing").forEach(x=>x.classList.remove("playing"));el.classList.add("playing");
  const ok=await speakP(el.dataset.jp||el.dataset.r,"ja-JP",LPS.rate);
  if(ok===false&&my===nSpk){el.classList.remove("playing");say(el.dataset.jp||el.dataset.r,el);return}
  if(my===nSpk&&ok&&LPS.vi&&viVoice&&el.dataset.vi){await wait(250);if(my===nSpk)await speakP(el.dataset.vi,"vi-VN",Math.min(1.1,LPS.rate+.1))}
  if(my===nSpk)el.classList.remove("playing")}
/* công thức + mẫu câu từng hàng: [số, cách đọc (có <u> chỗ biến âm), ghi chú, đặc biệt?] */
const NFORM={
 s1:{f:`Học thuộc 10 số đầu`,r:[["0","ゼロ / れい","2 cách đọc",1],["4","よん / し","đếm số dùng よん",1],["7","なな / しち","đếm số dùng なな",1],["9","きゅう / く","đếm số dùng きゅう",1]],
  g:"Đọc số điện thoại: đọc từng chữ số, dấu gạch đọc là の.",
  ex:[["でんわばんごうは 090-1234-5678 です。","でんわばんごうは ゼロきゅうゼロの いちにさんよんの ごろくななはち です。","Số điện thoại là 090-1234-5678."],["バスは 7ばんです。","バスは ななばんです。","Xe buýt số 7."]]},
 s10:{f:`<b>số</b> + じゅう <i>juu</i>`,r:[["20","にじゅう","2 + じゅう"],["10","じゅう","bỏ いち",1],["40","よんじゅう","không nói しじゅう",1],["70","ななじゅう","không nói しちじゅう",1],["90","きゅうじゅう","không nói くじゅう",1]],
  g:"Ghép: chục + đơn vị. 23 = にじゅう + さん, 14 = じゅう + よん. Hàng chục không biến âm.",
  ex:[["がくせいが 23にん います。","がくせいが にじゅうさんにん います。","Có 23 học sinh."],["わたしは 34さいです。","わたしは さんじゅうよんさいです。","Tôi 34 tuổi."]]},
 s100:{f:`<b>số</b> + ひゃく <i>hyaku</i>`,r:[["200","にひゃく","2 + ひゃく"],["100","ひゃく","bỏ いち",1],["300","さん<u>びゃく</u>","h → b",1],["600","ろっ<u>ぴゃく</u>","ろく → ろっ, h → p",1],["800","はっ<u>ぴゃく</u>","はち → はっ, h → p",1],["400 · 700 · 900","よんひゃく · ななひゃく · きゅうひゃく","bình thường, hay nhầm","w"]],
  g:"Ghép: trăm + chục + đơn vị. 365 = さんびゃく + ろくじゅう + ご.",
  ex:[["この ノートは 380えんです。","この ノートは さんびゃくはちじゅうえんです。","Quyển vở này giá 380 yên."],["コーヒーは 600えんです。","コーヒーは ろっぴゃくえんです。","Cà phê giá 600 yên."],["えきまで 800メートルです。","えきまで はっぴゃくメートルです。","Đến ga là 800 mét."]]},
 s1000:{f:`<b>số</b> + せん <i>sen</i>`,r:[["2000","にせん","2 + せん"],["1000","せん","bỏ いち",1],["3000","さん<u>ぜん</u>","s → z",1],["8000","<u>はっ</u>せん","はち → はっ",1],["4000 · 6000 · 9000","よんせん · ろくせん · きゅうせん","bình thường, hay nhầm","w"]],
  g:"Ghép: nghìn + trăm + chục + đơn vị. 3.800 = さんぜん + はっぴゃく.",
  ex:[["この かさは 3,800えんです。","この かさは さんぜんはっぴゃくえんです。","Chiếc ô này giá 3.800 yên."],["にほんごの ほんは 1,500えんです。","にほんごの ほんは せんごひゃくえんです。","Sách tiếng Nhật giá 1.500 yên."],["ことしは 2026ねんです。","ことしは にせんにじゅうろくねんです。","Năm nay là năm 2026."]]},
 sman:{f:`<b>(số 1 → 9999)</b> + まん <i>man</i>`,r:[["10.000","<u>いち</u>まん","phải có いち",1],["35.800","さんまん ごせんはっぴゃく","tách 4 số: 3 | 5800"],["1.000.000","ひゃくまん","1 triệu = 100万"],["10.000.000","<u>いっ</u>せんまん","10 triệu = 1000万",1],["3.000.000","さん<u>びゃく</u>まん","biến âm như 300",1],["80.000.000","<u>はっ</u>せんまん","biến âm như 8000",1],["100.000.000","<u>いち</u>おく","100 triệu = 1億",1]],
  g:"Ghép: tách 4 chữ số từ bên phải. Phần bên trái đọc như số thường + まん, phần bên phải đọc như số thường.",
  ex:[["この パソコンは 128,000えんです。","この パソコンは じゅうにまんはっせんえんです。","Máy tính này giá 128.000 yên."],["きゅうりょうは 300,000えんです。","きゅうりょうは さんじゅうまんえんです。","Lương là 300.000 yên."],["ベトナムの じんこうは やく 1おくにんです。","ベトナムの じんこうは やく いちおくにんです。","Dân số Việt Nam khoảng 100 triệu người."]]}};
function nFormHtml(tab){const F=NFORM[tab];if(!F)return "";const ro=s=>{try{return roma(s)}catch(e){return ""}};
  return `<div class="nform"><div class="nf-top"><span class="nf-lbl">Công thức</span><div class="nf-eq" lang="ja">${F.f}</div></div>
  <div class="nf-rules">${F.r.map(([n,k,d,sp])=>`<div class="nf-r${sp==="w"?" w":sp?" sp":""}"><b>${n}</b><span lang="ja">${k}</span><small>${d}</small></div>`).join("")}</div>
  <p class="nf-g">${F.g}</p>
  <div class="nf-lbl">Mẫu câu</div><div class="nf-ex">${F.ex.map(([j,k,v])=>`<button type="button" class="nsent" data-jp="${esc(k)}" data-vi="${esc(v)}" data-r="${esc(k)}"><span class="ns-jp" lang="ja">${esc(j)}</span><span class="ns-kana" lang="ja">${esc(k)}</span><span class="ns-ro">${esc(ro(k))}</span><span class="ns-vi">${esc(v)}</span></button>`).join("")}</div></div>`}
/* ---- bảng ---- */
const NTABS=[["mau","Mẫu"],["sp","Đặc biệt"],["s1","0–10"],["s10","十 chục"],["s100","百 trăm"],["s1000","千 nghìn"],["sman","万・億"]];
const NLIST={s1:[0,1,2,3,4,5,6,7,8,9,10],s10:[10,11,12,14,17,19,20,30,40,50,60,70,80,90,99],
  s100:[100,200,300,400,500,600,700,800,900,150,365,999],s1000:[1000,2000,3000,4000,5000,6000,7000,8000,9000,1500,2026,9999],
  sman:[10000,20000,30000,100000,1000000,3000000,6000000,8000000,10000000,30000000,80000000,100000000,35800,250000,1200000,15000000]};
const NSPG=[["Số có 2 cách đọc","4, 7, 9 và 0 có 2 cách đọc. Khi ghép thành số lớn (14, 40, 400, 7000…) dùng よん・なな・きゅう.",[0,4,7,9],[14,17,19,40,70,90]],
  ["Biến âm với 百 (trăm)","Chỉ 300, 600, 800 biến âm. 400, 700, 900 vẫn đọc ひゃく bình thường, rất hay nhầm.",[300,600,800],[400,700,900]],
  ["Biến âm với 千 (nghìn)","Chỉ 3000 và 8000 biến âm. 4000, 6000, 9000 đọc せん bình thường.",[3000,8000],[4000,6000,9000]],
  ["Có hay không có いち","Trước 十・百・千 bỏ いち. Trước 万 và 億 phải có いち. 1000万 nói いっせんまん.",[100,1000,10000,10000000,100000000],[10]],
  ["Số lớn biến âm giống hệt","Phần đứng trước 万 đọc như số bình thường, nên vẫn biến âm như trên.",[3000000,6000000,8000000,30000000,80000000],[4000000]]];
function nCard(n,wide){const acc=nAccept(n),miss=(state.num&&state.num.miss)||{};
  return `<button type="button" class="qc nc${nIrr(n)?" irr":""}${miss["n:"+n]?" weak":""}${wide?" wide":""}" ${nData(n)}><b>${nFmt(n)}</b>${n>=1e4?`<small class="njp">${nJp(n)}</small>`:""}<i lang="ja">${acc.map(x=>esc(nShow(x))).join("<br>")}</i><em class="nro">${esc(nRoAll(n))}</em></button>`}
function nChart(){const tab=NTABS.some(t=>t[0]===nTab)?nTab:"mau";
  [...$("nCTabs").children].forEach(b=>{const on=b.dataset.g===tab;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)});
  let h="";
  if(tab==="mau"){
    const U=[[1,"一","một"],[10,"十","mười"],[100,"百","trăm"],[1000,"千","nghìn"],[1e4,"一万","10 nghìn (1 vạn)"],[1e5,"十万","100 nghìn"],[1e6,"百万","1 triệu"],[1e7,"千万","10 triệu"],[1e8,"一億","100 triệu"]];
    h=`<p class="qnote">Tiếng Việt chia số theo nhóm <b>3 chữ số</b> (nghìn, triệu). Tiếng Nhật chia theo nhóm <b>4 chữ số</b>: 万 (vạn = 10.000) và 億 (100.000.000). Dòng chữ Latin nhỏ là phiên âm. 🔊 Chạm để nghe phát âm.</p>
    <div class="nmau-wrap"><table class="nmau"><thead><tr><th>Số</th><th>Chữ Hán</th><th>Cách đọc</th><th>Nghĩa</th></tr></thead><tbody>${U.map(([n,k,v])=>`<tr class="nc-row${nIrr(n)?" irr":""}" ${nData(n)} tabindex="0"><td class="nnum">${nFmt(n)}</td><td lang="ja" class="nk">${k}</td><td><span lang="ja">${esc(nRead(n))}</span><em class="nro">${esc(nRo(n))}</em></td><td>${v}</td></tr>`).join("")}</tbody></table></div>
    <div class="nsteps"><h3>Cách ghép một số</h3><ol>
    <li>Đọc từ trái sang phải: <b>chữ số + hàng</b>. 2 và 百 → にひゃく. Chữ số 0 thì bỏ qua.</li>
    <li>Số 1 đứng trước 十・百・千 thì bỏ いち: ひゃく, せん. Trước 万・億 thì giữ: いちまん, いちおく.</li>
    <li>Số từ 1 vạn trở lên: tách <b>4 chữ số từ bên phải</b>. Phần bên trái đọc như số thường rồi thêm まん.</li></ol></div>
    <div class="nex">${[23,365,2026,35800,1200000,23456789].map(n=>`<button type="button" class="nexr" ${nData(n)}><span class="nexn"><b>${nFmt(n)}</b>${n>=1e4?` <span class="njp">→ ${n%1e4&&n<1e8?nJp(n).replace("万","万 | "):nJp(n)}</span>`:""}</span><span class="nexk"><span lang="ja">${esc(nShow(nRead(n)))}</span><em class="nro">${esc(nRo(n))}</em></span></button>`).join("")}</div>`}
  else if(tab==="sp"){
    h=`<p class="qnote">Ô <span class="nirr-tag">hồng</span> là cách đọc đặc biệt, ô trắng là số dễ nhầm nhưng đọc bình thường. 🔊 Chạm để nghe phát âm.</p>`+
      NSPG.map(([t,d,a,b])=>`<div class="nspg"><h3>${t}</h3><p>${d}</p><div class="qgrid ngrid${a.some(x=>x>=1e6)?" wide":""}">${a.map(n=>nCard(n)).join("")}${b.map(n=>nCard(n).replace(" irr","")).join("")}</div></div>`).join("")}
  else{const L=NLIST[tab],wide=tab==="sman";
    h=`<p class="qnote">${tab==="sman"?"Số lớn: tách 4 chữ số từ phải. 1 triệu = 100万 (ひゃくまん), 100 triệu = 1億.":tab==="s1"?"4, 7, 9, 0 có 2 cách đọc.":"Ô hồng là cách đọc đặc biệt, dễ nhầm."} 🔊 Chạm để nghe phát âm.</p>${nFormHtml(tab)}<div class="nf-lbl">Bảng số</div><div class="qgrid ngrid${wide?" wide":""}">${L.map(n=>nCard(n,wide)).join("")}</div>`}
  $("nChart").innerHTML=h;try{lpUI()}catch(e){}}
$("nCTabs").innerHTML=NTABS.map(([id,t])=>`<button class="ctab" type="button" role="tab" data-g="${id}" aria-selected="false">${t}</button>`).join("");
$("nCTabs").addEventListener("click",e=>{const b=e.target.closest(".ctab");if(!b)return;if(LP&&LP.scope==="n")lpStop();nTab=b.dataset.g;try{localStorage.setItem("jp-ntab2",nTab)}catch(x){}nChart()});
document.addEventListener("click",e=>{const c=e.target.closest("#nLayout .nc,#nLayout .nw,#nLayout .nc-row,#nLayout .nexr,#nLayout .nsent");if(c)nSpeak(c)});
document.addEventListener("keydown",e=>{const c=e.target.closest&&e.target.closest("#nLayout .nc-row");if(c&&(e.key==="Enter"||e.key===" ")){e.preventDefault();nSpeak(c)}});
[...$("nLevels").children].forEach(b=>{const on=b.dataset.g===nGroup;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
$("nLevels").addEventListener("click",e=>{const b=e.target.closest(".qlv");if(!b)return;nGroup=b.dataset.g;try{localStorage.setItem("jp-nset",nGroup)}catch(x){}
  [...$("nLevels").children].forEach(x=>{const on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on)})});
$("nGo").onclick=()=>nBegin(nBuild(null,20));$("nNew").onclick=()=>nBegin(nBuild(null,20));
$("nRetry").onclick=()=>{const uniq=[...new Set(NQ.wrong)];const l=nBuild(nShuf(uniq.concat(uniq)),Math.max(5,uniq.length*2));nBegin(l);NQ.retry=true};
$("nHome").onclick=()=>{NQ=null;nPane("nStart")};$("nQuit").onclick=()=>{NQ=null;nPane("nStart")};$("nNext").onclick=nNextQ;
$("nOpts").addEventListener("click",e=>{const b=e.target.closest(".qo");if(b)nAnswer(Number(b.dataset.j))});
document.addEventListener("keydown",e=>{if($("nPlay").hidden||$("viewQuiz").hidden||!$("modal").hidden||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
  if(/^[1-4]$/.test(e.key))nAnswer(Number(e.key)-1);else if(e.key==="Enter"&&!$("nNext").hidden){e.preventDefault();nNextQ()}});
function setQMode(m){const num=m==="n",tot=m==="t";$("kLayout").hidden=num||tot;$("nLayout").hidden=!num;$("tLayout").hidden=!tot;try{localStorage.setItem("jp-qmode",m)}catch(e){}
  [...$("qScript").children].forEach(x=>{const on=num?x.dataset.s==="n":tot?x.dataset.s==="t":x.dataset.s===qScript;x.classList.toggle("on",on);x.setAttribute("aria-selected",on)});
  if(num){NQ=null;nPane("nStart");nStats();nChart()}
  if(tot){try{tqHome()}catch(e){}}}

setTimeout(()=>{try{const m=localStorage.getItem("jp-qmode");if(m==="n"||m==="t")setQMode(m)}catch(e){}},0)
setScript(qScript,true);
$("qRetry").onclick=()=>qBegin(shuffle([...Q.retry]),Q.pool,false);
$("qHome").onclick=()=>{Q=null;qPane("qStart")};
$("qQuit").onclick=()=>{Q=null;qPane("qStart")};
$("qNext").onclick=qNextQ;
$("qOpts").addEventListener("click",e=>{const b=e.target.closest(".qo");if(b)qAnswer(Number(b.dataset.j))});
let chartTab=0;
/* ---------- thứ tự nét viết kana (dữ liệu KanjiVG) ---------- */
let KSD=null,ksCur="";
async function ksLoad(){if(KSD)return KSD;try{KSD=await (await fetch("kana-strokes.json")).json()}catch(e){KSD=null;return {}}return KSD}
async function ksShow(k){const d=await ksLoad(),chars=[...k].filter(c=>d[c]),box=$("kStroke");ksCur=k;
  if(!chars.length){box.hidden=true;return}
  let i=0,tot=0;chars.forEach(c=>tot+=d[c][0].length);
  const it=KMAP[k];
  box.innerHTML=`<div class="ks-glyphs">${chars.map((c,ci)=>`<svg class="ks-svg${ci&&/[ぁぃぅぇぉゃゅょっァィゥェォャュョッ]/.test(c)?" small":""}" viewBox="0 0 109 109" role="img" aria-label="Thứ tự nét chữ ${c}"><g class="ks-grid"><path d="M54.5 6v97M6 54.5h97"/></g><g class="ks-shadow">${d[c][0].map(p=>`<path d="${p}"/>`).join("")}</g><g class="ks-ink">${d[c][0].map(p=>`<path d="${p}" pathLength="1" style="--i:${i++}"/>`).join("")}</g><g class="ks-num">${d[c][1].map(([x,y],j)=>`<text x="${x}" y="${y}" style="--i:${i-d[c][0].length+j}">${j+1}</text>`).join("")}</g></svg>`).join("")}</div>
  <div class="ks-side"><div class="ks-k" lang="ja">${esc(k)}<i>${esc(it?it.r:"")}</i></div><div class="ks-n">${tot} nét · viết theo số thứ tự</div><button class="chip" type="button" id="ksAgain">▶ Viết lại</button><small class="ks-src">Nét chữ: KanjiVG (CC BY-SA 3.0)</small><button class="ks-x" type="button" id="ksClose" aria-label="Đóng thứ tự nét viết">✕</button></div>`;
  box.hidden=false;
  $("ksAgain").onclick=()=>ksShow(ksCur);$("ksClose").onclick=()=>{box.hidden=true;ksCur="";document.querySelectorAll("#qChart .qc.picked").forEach(x=>x.classList.remove("picked"))};
  const r=box.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.6)box.scrollIntoView({block:"nearest",behavior:"smooth"})}
$("qChart").addEventListener("click",e=>{const c=e.target.closest(".qc:not(.blank)");if(!c)return;const k=c.querySelector("b").textContent;c.classList.remove("saying");void c.offsetWidth;c.classList.add("saying");say(k);document.querySelectorAll("#qChart .qc.picked").forEach(x=>x.classList.remove("picked"));c.classList.add("picked");ksShow(k)});
$("qCTabs").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(!b)return;chartTab=Number(b.dataset.c);
  [...$("qCTabs").children].forEach(x=>{const on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-selected",on)});qChart()});

/* pages in one file: #on-tap = Ôn tập, #bai-hoc = danh sách bài, #bai-N = một bài */
