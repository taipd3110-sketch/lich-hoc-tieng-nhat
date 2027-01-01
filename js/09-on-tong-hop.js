/* ---------- Ôn tổng hợp: gom nhiều bài đã học, nhiều câu hơn bài ôn từng bài ---------- */
const TQ_N={v:40,g:30,x:20,all:50,allG:20};
let TQ=null, tqSel=null, tqExList=null;
try{const s=JSON.parse(localStorage.getItem("jp-tq-sel")||"null");if(Array.isArray(s))tqSel=s.map(Number).filter(n=>n>=1&&n<=50)}catch(e){}
const tqHas=n=>!!(LS_DATA[n]||lsMine(n).length);
const tqOpenList=()=>LS_LIST.map(x=>x[0]).filter(n=>lsOpen(n)&&tqHas(n));
function tqCur(){const open=tqOpenList();
  if(tqSel){const s=tqSel.filter(n=>open.includes(n));if(s.length||!tqSel.length)return s}
  const d=open.filter(lsDone);return d.length?d:open.slice(-1)}
function tqSave(s){tqSel=[...s].sort((a,b)=>a-b);try{localStorage.setItem("jp-tq-sel",JSON.stringify(tqSel))}catch(e){}}
/* lấy lần lượt từ từng bài để câu hỏi chia đều */
function tqRR(lists,total){const L=lists.map(l=>[...l]).filter(l=>l.length),out=[];
  while(out.length<total&&L.some(l=>l.length))for(const l of shuffle([...L])){if(out.length>=total)break;if(l.length)out.push(l.shift())}
  return out}
const tqVocab=(ls,total)=>tqRR(ls.map(n=>{const v=lsVocab(n);return v.length>=4?lqVocabQs(v,v.length*2).map(q=>({...q,n})):[]}),total);
const tqGram=(ls,total)=>tqRR(ls.map(n=>lqGramQs(LS_DATA[n]||{t:[]},999).map(q=>({...q,n}))),total);
const tqExAll=ls=>ls.map(n=>shuffle(((LS_DATA[n]||{}).ex||[]).flatMap(([t,items],pi)=>items.filter(x=>x[1]).map(([q,a],ii)=>({n,t,q,a,pi,ii})))));
function tqBuild(mode,ls){
  if(mode==="v")return shuffle(tqVocab(ls,TQ_N.v));
  if(mode==="g")return shuffle(tqGram(ls,TQ_N.g));
  const g=tqGram(ls,TQ_N.allG);return shuffle([...tqVocab(ls,TQ_N.all-g.length),...g]);
}
function tqCounts(ls){let v=0,g=0,x=0;for(const n of ls){const V=lsVocab(n).length;if(V>=4)v+=V;const D=LS_DATA[n]||{};g+=(D.t||[]).length+((D.s||[]).filter(y=>y[1]).length>=4?(D.s||[]).filter(y=>y[1]).length:0);x+=(D.ex||[]).reduce((a,p)=>a+p[1].filter(y=>y[1]).length,0)}return {v,g,x}}
function tqPane(id){for(const k of ["tqStart","tqEx","tqPlay","tqEnd"])$(k).hidden=k!==id}
const tqLs=a=>a.length>2&&a.every((n,i)=>!i||n===a[i-1]+1)?`bài ${a[0]}–${a[a.length-1]}`:a.length>6?`bài ${a.slice(0,5).join(", ")} và ${a.length-5} bài khác`:`bài ${a.join(", ")}`;
function tqRender(){
  const open=tqOpenList(), sel=tqCur(), done=open.filter(lsDone);
  $("tqGrid").innerHTML=open.map(n=>{const on=sel.includes(n),st=lsDone(n)?"✓ đã qua bài":"đang học";
    return `<button type="button" class="tqb${on?" on":""}" data-n="${n}" aria-pressed="${on}"><span class="tqb-n">${n}</span><b>${esc((LS_LIST[n-1]||[])[1]||"Bài "+n)}</b><small>${st}</small></button>`}).join("")
    +(open.length<50?`<p class="tq-lock">🔒 Bài ${open.length+1}–50 mở dần khi qua bài trên hành trình.</p>`:"");
  const same=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
  [...$("tqQuick").children].forEach(b=>b.classList.toggle("on",b.dataset.q==="done"?done.length>0&&same(sel,done):b.dataset.q==="open"?same(sel,open)&&!same(open,done):!sel.length));
  const c=tqCounts(sel);
  $("tqSum").innerHTML=sel.length?`Đang chọn <b>${sel.length} bài</b> (${tqLs(sel)}) · ${c.v} từ · ${c.g} câu ngữ pháp · ${c.x} bài tập`:"Chưa chọn bài nào. Chạm vào bài để chọn nhé.";
  const T=((state.quiz||{}).tong)||{}, last=k=>T[k]?`Gần nhất ${T[k].s}/${T[k].n}`:"";
  const nv=Math.min(TQ_N.v,c.v*2), ng=Math.min(TQ_N.g,c.g), nx=Math.min(TQ_N.x,c.x), na=Math.min(TQ_N.allG,c.g)+Math.min(TQ_N.all-Math.min(TQ_N.allG,c.g),c.v*2);
  $("tqInfoV").textContent=nv>=4?`${nv} câu · nghĩa ↔ từ tiếng Nhật`:"Cần ít nhất 4 từ";
  $("tqInfoG").textContent=ng?`${ng} câu · điền trợ từ, chọn câu đúng nghĩa`:"Các bài đã chọn chưa có câu ngữ pháp";
  $("tqInfoX").textContent=nx?`${nx} câu tự làm · có đáp án`:"Các bài đã chọn chưa có bài tập";
  $("tqInfoA").textContent=na>=4?`${na} câu từ vựng và ngữ pháp · đúng từ 80% là đạt`:"Chọn bài để bắt đầu";
  $("tqLastV").textContent=last("v");$("tqLastG").textContent=last("g");$("tqLastX").textContent=T.x?"Đã làm":"";$("tqLastA").textContent=last("all");
  const btn=m=>document.querySelector(`#tqSteps .lq-step[data-mode="${m}"]`), okP=k=>!!(T[k]&&T[k].s/T[k].n>=LS_PASS);
  btn("v").disabled=nv<4;btn("g").disabled=!ng;btn("x").disabled=!nx;btn("all").disabled=na<4;
  btn("v").classList.toggle("ok",okP("v"));btn("g").classList.toggle("ok",okP("g"));btn("x").classList.toggle("ok",!!T.x);btn("all").classList.toggle("ok",okP("all"));
}
function tqHome(){TQ=null;$("viewQuiz").classList.remove("testing");tqPane("tqStart");tqRender()}
function tqBegin(mode){
  const ls=tqCur();if(!ls.length){toast("Chọn ít nhất một bài để ôn nhé");return}
  if(mode==="x"){tqExOpen(true);return}
  const list=tqBuild(mode,ls);if(list.length<4){toast("Các bài đã chọn chưa đủ câu hỏi");return}
  TQ={mode,ls:[...ls],list,i:0,score:0,wrong:[],over:false};
  tqPane("tqPlay");$("viewQuiz").classList.add("testing");$("tquiz").scrollIntoView({block:"start",behavior:RM?"auto":"smooth"});mqShow("tq",TQ);
}
function tqAnswer(j){if(!TQ||TQ.answered||$("tqPlay").hidden)return;mqAnswer("tq",TQ,j,()=>TQ,tqNext)}
function tqNext(){if(!TQ)return;TQ.i++;if(TQ.i>=TQ.list.length)tqFinish();else mqShow("tq",TQ)}
function tqSaveRes(k,v){if(!canEdit)return;const q=state.quiz=state.quiz||{},T={...(q.tong||{})};T[k]=v;T.played=(T.played||0)+1;q.tong=T;markReview();persist()}
function tqFinish(){
  const n=TQ.list.length, sc=TQ.score, pct=sc/n, mode=TQ.mode, pass=pct>=LS_PASS, t=new Date();TQ.over=true;
  $("viewQuiz").classList.remove("testing");tqPane("tqEnd");
  tqSaveRes(mode,{s:sc,n,ls:TQ.ls,d:`${t.getDate()}/${t.getMonth()+1}`});
  $("tqScore").innerHTML=`<b>${sc}</b>/${n} câu đúng`;
  const by={};for(const q of TQ.list){const b=by[q.n]=by[q.n]||{r:0,t:0};b.t++;if(q.res)b.r++}
  const rows=Object.keys(by).map(Number).sort((a,b)=>a-b).map(k=>({k,...by[k],p:by[k].r/by[k].t}));
  $("tqBy").innerHTML=rows.map(r=>`<span class="${r.p>=LS_PASS?"ok":r.p<.6?"low":""}"><b>Bài ${r.k}</b>${r.r}/${r.t}</span>`).join("");
  const weak=rows.filter(r=>r.p<LS_PASS).sort((a,b)=>a.p-b.p)[0];
  $("tqMsg").textContent=pass?(sc===n?"Đúng hết! Các bài này Tài nhớ rất chắc rồi 🎉":`Đạt rồi! ${weak?`Bài ${weak.k} còn sai nhiều nhất, xem lại một chút nhé.`:"Bài nào cũng vững, giỏi lắm!"}`)
    :`Cần đúng từ ${Math.ceil(n*LS_PASS)} câu để đạt. ${weak?`Bài ${weak.k} sai nhiều nhất, ôn lại bài đó trước rồi làm lại nhé.`:"Ôn lại các câu sai bên dưới rồi thử lại nhé!"}`;
  $("tqPet").innerHTML=`<span class="${pass?"qdance":""}">${chibi(themeM??now.getMonth(),pass?(sc===n?5:2):4)}</span>`;
  $("tqWrong").innerHTML=TQ.wrong.map(q=>`<li><b>Bài ${q.n}:</b> ${esc(q.why)}</li>`).join("");$("tqWrongWrap").hidden=!TQ.wrong.length;
  const nx=mode==="v"?"g":mode==="g"?"x":null;
  $("tqNextStep").hidden=!nx||document.querySelector(`#tqSteps .lq-step[data-mode="${nx}"]`).disabled;
  if(nx)$("tqNextStep").textContent=nx==="g"?"Tiếp: Ôn ngữ pháp ›":"Tiếp: Bài tập tình huống ›";
  if(pass&&!RM){const c=$("tquiz").getBoundingClientRect(),r=$("tqEnd").getBoundingClientRect();setTimeout(()=>{try{burst($("tquiz"),r.left-c.left+r.width/2,r.top-c.top+60)}catch(e){}},250)}
}
function tqExOpen(fresh){
  const ls=tqCur();if(!ls.length){toast("Chọn ít nhất một bài để ôn nhé");return}
  if(fresh||!tqExList)tqExList=tqRR(tqExAll(ls),TQ_N.x);
  TQ=null;tqPane("tqEx");
  const by={};for(const it of tqExList)(by[it.n]=by[it.n]||[]).push(it);
  $("tqExBody").innerHTML=Object.keys(by).map(Number).sort((a,b)=>a-b).map((k,si)=>{const its=by[k].sort((a,b)=>a.pi-b.pi||a.ii-b.ii);
    return `<section class="exp" style="--d:${si*70}ms"><div class="exp-h"><span class="gidx">${k}</span><b>Bài ${k} · ${esc((LS_LIST[k-1]||[])[1]||"")}</b><button class="chip exp-all" type="button">Hiện tất cả đáp án</button></div><ol class="exl">${its.map((it,i)=>exItemHtml(it.q,it.a,(i===0||its[i-1].pi!==it.pi)?`<span class="tq-part">${esc(it.t)}</span>`:"")).join("")}</ol></section>`}).join("");
  $("tqEx").classList.remove("tabin");void $("tqEx").offsetWidth;$("tqEx").classList.add("tabin");
  $("tquiz").scrollIntoView({block:"start",behavior:RM?"auto":"smooth"});
  const T=((state.quiz||{}).tong)||{};if(canEdit&&!T.x){const t=new Date();tqSaveRes("x",{n:tqExList.length,ls,d:`${t.getDate()}/${t.getMonth()+1}`})}
}
$("tqExBody").addEventListener("click",exClick);
$("tqExBack").onclick=()=>tqHome();
$("tqExNew").onclick=()=>tqExOpen(true);
$("tqExNext").onclick=()=>tqBegin("all");
$("tqSteps").addEventListener("click",e=>{const b=e.target.closest(".lq-step");if(b&&!b.disabled)tqBegin(b.dataset.mode)});
$("tqGrid").addEventListener("click",e=>{const b=e.target.closest(".tqb");if(!b)return;const n=Number(b.dataset.n),s=new Set(tqCur());s.has(n)?s.delete(n):s.add(n);tqSave(s);tqExList=null;tqRender()});
$("tqQuick").addEventListener("click",e=>{const b=e.target.closest("[data-q]");if(!b)return;const open=tqOpenList(),q=b.dataset.q;
  if(q==="done"){const d=open.filter(lsDone);if(!d.length){toast("Chưa qua bài nào trên hành trình, mình chọn bài đang học nhé");tqSave(open.slice(-1))}else tqSave(d)}else tqSave(q==="open"?open:[]);tqExList=null;tqRender()});
$("tqOpts").addEventListener("click",e=>{const b=e.target.closest(".qo");if(b)tqAnswer(Number(b.dataset.j))});
$("tqNext").onclick=tqNext;
$("tqQuit").onclick=()=>tqHome();
$("tqHome").onclick=()=>tqHome();
$("tqAgain").onclick=()=>tqBegin(TQ&&TQ.mode||"all");
$("tqNextStep").onclick=()=>{const m=TQ&&TQ.mode;if(m==="v")tqBegin("g");else tqExOpen(true)};
function lsSync(){if(!$("viewLessons").hidden)lsRenderList();else if(!$("viewLesson").hidden&&lsN&&!(LQ&&!LQ.over)){$("lkSeal").hidden=!lsDone(lsN);$("lkNext").classList.toggle("locked",!lsOpen(lsN+1));$("lkMark").hidden=!canEdit||!(LS_DATA[lsN]||lsMine(lsN).length);if(!$("lk_v").hidden&&!LP)lsRenderVocab();$("lkMark").textContent=lsDone(lsN)?"↺ Bỏ đánh dấu hoàn thành":"✓ Đánh dấu đã học xong"}}

let lsGateShown=null;
function bnInd(){const nav=document.querySelector(".botnav"),on=nav&&nav.querySelector(".bn.on"),ind=nav&&nav.querySelector(".bn-ind");if(!on||!ind||getComputedStyle(nav).display==="none")return;ind.style.width=on.offsetWidth+"px";ind.style.transform=`translateX(${on.offsetLeft}px)`;ind.style.opacity=1;
  const i=on.querySelector(".bn-i");i.classList.remove("pop");void i.offsetWidth;i.classList.add("pop")}
addEventListener("resize",()=>{try{bnInd()}catch(e){}});
const G3_TH={1:["はじめまして通り","Đi dạo khu phố Nhật, làm quen 7 người và tìm 22 từ mới của bài"],2:["にぎわい商店街","Phố mua sắm"],3:["さくらビル","Bên trong tòa nhà"],4:["さくら町","Phố Sakura"],5:["さくら駅前","Quảng trường trước ga"],6:["お花見まつり","Lễ hội ngắm hoa"],7:["ひだまり住宅街","Khu nhà ở"],8:["桜の丘","Đồi hoa anh đào"],9:["夜の繁華街","Phố đêm"],10:["どうぶつ公園","Công viên sở thú"],11:["ゆうびん通り","Phố bưu điện"],12:["青空ビーチ","Bãi biển"],13:["森と川","Rừng và suối"],14:["まちかど通り","Góc phố chỉ đường"],15:["ショッピング通り","Phố mua sắm"],16:["稲荷の杜","Khu đền thần"],17:["雪の温泉郷","Làng suối nước nóng"],18:["ひろびろ牧場","Nông trại"],19:["富士山の登山道","Đường lên núi Phú Sĩ"],20:["京の夕暮れ","Phố cổ Kyoto"],21:["アキバの夜","Akiba về đêm"],22:["アパート通り","Phố chung cư"],23:["運河の町","Phố bên kênh"],24:["ふるさとの村","Làng quê"],25:["夕焼けの村","Làng quê chiều tà"]};
const GAME_N=[1,...Array.from({length:24},(_,i)=>i+2).filter(n=>LS_DATA[n])], GAME_V="__GAME_V__"; /* scripts/build.mjs tự thay bằng mã của game.js */
/* dữ liệu bài học đưa sang minigame (bài 2 trở đi tự dựng môi trường theo chủ đề) */
function g3Lesson(n){const D=LS_DATA[n];if(!D)return null;const defs=LS_GROUPS[n]||[],used=new Set(),words=[];
  for(const [name,ws] of defs)for(const w of ws){const x=D.v.find(y=>y[0]===w&&!used.has(y));if(x){used.add(x);words.push({jp:x[0],kana:x[1],vi:x[2],g:name})}}
  D.v.forEach(x=>{if(!used.has(x))words.push({jp:x[0],kana:x[1],vi:x[2],g:"📚 Từ khác"})});
  const pool=lqGramQs(D,24).map(q=>({kind:q.kind,q:q.q,vn:q.vn||"",why:q.why||"",opts:q.opts.map(o=>[o.t,!!o.ok])}));
  const sents=[...(D.s||[]),...(((D.d||{}).l)||[]).map(l=>[l[1],l[2]])].filter(x=>x&&x[0]&&x[1]&&x[0].length<60);
  return {n,title:(LS_LIST[n-1]||[])[1]||"",words,pool,sents}}
let G3=null;
async function openG3(key,run,fail){
  if(G3&&G3.key===key)return;closeGame();
  const root=document.createElement("div");root.id="g3root";document.body.appendChild(root);document.body.style.overflow="hidden";G3={key,root,h:null};
  try{const mod=await import("./game.js?v="+GAME_V);if(!G3||G3.root!==root)return;const h=await run(mod,root);if(G3&&G3.root===root)G3.h=h;else h.stop()}
  catch(e){console.error(e);if(G3&&G3.root===root){root.remove();G3=null;document.body.style.overflow=""}fail()}
}
const G3API=()=>({say,spOf,toast,markReview,roma,kanaOf,plainOf,rb,esc,bust:(k,o)=>cbBust(k,o),pet:()=>chibi(themeM??new Date().getMonth(),2)});
function openGame(n){
  if(!GAME_N.includes(n)){location.replace("#bai-"+n);return}
  openG3("pho-"+n,(mod,root)=>mod.start(root,n,{...G3API(),lesson:n>1?g3Lesson(n):null,exit:()=>{location.hash="#bai-"+n}}),()=>{toast("Chưa mở được minigame. Kiểm tra kết nối mạng rồi thử lại nhé.",4000);location.replace("#bai-"+n)});
}
let sceneFrom="#";
function openScene3D(m){
  openG3("canh-"+m,(mod,root)=>mod.startScene(root,m,{...G3API(),names:Z.map(a=>[a.vn,a.jn,a.sp]),greets:TM.map(t=>t.g),stage:gNow(m),exit:()=>{location.hash=sceneFrom},go:k=>location.replace("#canh-"+(k+1))}),
    ()=>{location.replace(sceneFrom);setTimeout(()=>setSceneView(true),300);toast("Máy chưa mở được cảnh 3D, chuyển sang chế độ ngắm cảnh thường.",4000)});
}
function closeGame(){if(!G3)return;try{G3.h&&G3.h.stop()}catch(e){}G3.root.remove();G3=null;document.body.style.overflow=""}
function route(){
  const gm=location.hash.match(/^#pho-(\d+)$/);if(gm){openGame(Number(gm[1]));return}
  const cm=location.hash.match(/^#canh-(\d+)$/);if(cm&&Number(cm[1])>=1&&Number(cm[1])<=12){openScene3D(Number(cm[1])-1);return}closeGame();
  try{lpStop()}catch(e){}
  wkLeave();
  const h=location.hash, m=h.match(/^#bai-(\d+)$/), n=m?Number(m[1]):0;
  const v=h==="#on-tap"||h==="#on-tap-tong-hop"?"quiz":h==="#di-lam"?"work":h==="#bai-hoc"?"lessons":(n>=1&&n<=50)?"lesson":"home";
  const gate=false;lsGateShown=gate; /* trang Bài học công khai cho mọi người xem */
  if(gate){for(const id of ["viewHome","viewQuiz","viewLesson"])$(id).hidden=true;$("viewLessons").hidden=false;
    [...$("viewLessons").children].forEach(c=>c.hidden=c.id!=="lsPriv");
    document.querySelectorAll(".topnav .tab").forEach(t=>{t.classList.remove("on");t.removeAttribute("aria-current")});scrollTo(0,0);return}
  [...$("viewLessons").children].forEach(c=>c.hidden=c.id==="lsPriv");
  if(v==="lesson"&&!lsOpen(n)){toast(`Hoàn thành bài ${n-1} để mở khóa bài ${n} nhé 🔒`);location.replace("#bai-hoc");return}
  const ids={home:"viewHome",quiz:"viewQuiz",work:"viewWork",lessons:"viewLessons",lesson:"viewLesson"};
  for(const k in ids)$(ids[k]).hidden=k!==v;
  const tv=v==="lesson"?"lessons":v==="work"?"quiz":v;
  document.querySelectorAll(".topnav .tab,.botnav .bn").forEach(t=>{const on=t.dataset.view===tv;t.classList.toggle("on",on);on?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")});
  requestAnimationFrame(bnInd);
  if(h==="#on-tap-tong-hop")setQMode("t");
  if(v==="quiz"){qChart();qStats();gcRender();$("qHeroPet").innerHTML=`<span>${chibi(themeM??now.getMonth(),2)}</span>`}
  if(v==="work")wkRender();
  if(v==="lessons")lsRenderList(true);
  if(v==="lesson")lsRenderLesson(n);
  const el=$(ids[v]);el.classList.remove("view-in");void el.offsetWidth;el.classList.add("view-in");
  scrollTo(0,0);
  if(routeOnce){el.tabIndex=-1;el.focus({preventScroll:true})}routeOnce=true;
}
let routeOnce=false;
addEventListener("hashchange",route);
$("skipLink").onclick=e=>{e.preventDefault();const v=document.querySelector(".view:not([hidden])")||$("mainC");v.tabIndex=-1;v.focus()};
document.addEventListener("keydown",e=>{
  if(!$("viewLesson").hidden&&$("modal").hidden&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){
    if(!$("lqPlay").hidden){if(/^[1-4]$/.test(e.key))lqAnswer(Number(e.key)-1);else if(e.key==="Enter"&&!$("lqNext").hidden){e.preventDefault();lqNext()}return}
    if(!$("fcWrap").hidden&&!$("lk_v").hidden){if(e.key==="ArrowRight")fcGo(1);else if(e.key==="ArrowLeft")fcGo(-1);else if(e.key===" "){e.preventDefault();$("fcCard").click()}}
    return;
  }
  if(!$("viewQuiz").hidden&&!$("tqPlay").hidden&&$("modal").hidden&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){
    if(/^[1-4]$/.test(e.key))tqAnswer(Number(e.key)-1);else if(e.key==="Enter"&&!$("tqNext").hidden){e.preventDefault();tqNext()}return}
  if($("qPlay").hidden||!$("modal").hidden||/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
  if(/^[1-4]$/.test(e.key))qAnswer(Number(e.key)-1);
  else if(e.key==="Enter"&&!$("qNext").hidden){e.preventDefault();qNextQ()}
});
qStats();
route();


