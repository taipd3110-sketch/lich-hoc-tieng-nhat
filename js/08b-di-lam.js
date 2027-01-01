/* ---------- minigame "Đi làm ở Nhật": khách nói tiếng Nhật, Tài trả lời bằng miệng hoặc gõ phím ---------- */
const WK_RANK=[[0,"Người mới đến"],[150,"Nhân viên tập sự"],[450,"Nhân viên quen việc"],[1000,"Nhân viên giỏi"],[2000,"Trưởng ca"],[3500,"Cửa hàng trưởng"]];
const WK_LV={de:["Dễ","gợi ý sau 5 giây",5,60],vua:["Vừa","gợi ý sau 12 giây",12,45],kho:["Khó","tự nhớ, không dịch câu của khách",0,35]};
const WK_RENT=10000, WK_WEEK=7, WK_VEST=12000, WK_N=5;
const WK_SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const WK0={day:1,money:3000,xp:0,served:0,best:0,vest:false,notes:[],last:{}};
const wkOpt={mode:WK_SR?"mic":"key",lv:"de"};
try{Object.assign(wkOpt,JSON.parse(localStorage.getItem("jp-dilam-opt")||"{}"))}catch(e){}
if(!WK_SR)wkOpt.mode="key";if(!WK_LV[wkOpt.lv])wkOpt.lv="de";
let wkS=null, wkRec=null, wkTick=0;
/* tiến độ: máy nào cũng lưu tại chỗ; Tài đăng nhập thì lưu thêm lên đám mây cùng kết quả ôn tập */
function wkGet(){let l=null;try{l=JSON.parse(localStorage.getItem("jp-dilam")||"null")}catch(e){}
  const c=canEdit&&state.quiz?state.quiz.dilam:null;return {...WK0,...(c&&(!l||(c.t||0)>=(l.t||0))?c:l||{})}}
function wkPut(w,review){w.t=Date.now();try{localStorage.setItem("jp-dilam",JSON.stringify(w))}catch(e){}
  if(canEdit){state.quiz=state.quiz||{};state.quiz.dilam=w;if(review)markReview();persist()}}
const wkOptSave=()=>{try{localStorage.setItem("jp-dilam-opt",JSON.stringify(wkOpt))}catch(e){}};
const wkYen=n=>"¥"+nFmt(n);
const wkRankI=xp=>WK_RANK.reduce((a,r,i)=>xp>=r[0]?i:a,0);
const wkFind=id=>{for(const j in WK_JOBS){const s=WK_JOBS[j].sc.find(x=>x.id===id);if(s)return {j,s}}return null};

/* ---------- hiểu câu trả lời: đưa mọi cách viết (chữ Hán, kana, romaji, số) về cùng một dạng Latin ---------- */
const wkDict=(()=>{const m={...WK_KANJI};
  JSON.stringify(WK_JOBS).replace(/([一-龯々〆ヵヶ]+)\{([^}]+)\}/g,(_,k,r)=>{if(!/^[一二三四五六七八九十]$/.test(k)&&!m[k])m[k]=r;return _});
  m["何"]="なん";return Object.entries(m).sort((a,b)=>b[0].length-a[0].length)})();
function wkCan(t){
  let s=String(t).normalize("NFKC").toLowerCase().replace(/(\d)[,.](?=\d{3})/g,"$1");
  for(const [k,r] of wkDict)if(s.includes(k))s=s.split(k).join(r);
  s=s.replace(/\d+/g,d=>d.length<9?nRead(Number(d)):d).replace(/ā/g,"a").replace(/ī/g,"i").replace(/ū/g,"u").replace(/ē/g,"e").replace(/ō/g,"o");
  s=romaWord(s).replace(/[^a-z]/g,"");
  return s.replace(/sy(?=[auo])/g,"sh").replace(/ty(?=[auo])/g,"ch").replace(/(zy|jy)(?=[auo])/g,"j").replace(/si/g,"shi").replace(/ti/g,"chi").replace(/tu/g,"tsu").replace(/zi/g,"ji").replace(/(^|[^cs])hu/g,"$1fu").replace(/wo/g,"o")
    .replace(/m(?=[bp])/g,"n").replace(/n+/g,"n").replace(/tch/g,"cch").replace(/ou|o{2,}/g,"o").replace(/u{2,}/g,"u").replace(/ei|e{2,}/g,"e").replace(/a{2,}/g,"a").replace(/i{2,}/g,"i");
}
const wkPrice=(s,p)=>s.replace(/＄(\d?)/g,(_,k)=>p*(Number(k)||1));
/* trả về các ý còn thiếu (rỗng là đạt) */
function wkMiss(said,turn,p){
  const c=wkCan(said);if(!c)return ["…"];
  if(c===wkCan(wkPrice(turn[4],p)))return [];
  return turn[5].split("&").filter(g=>!g.split("|").some(a=>{
    if(a[0]!=="＄")return c.includes(wkCan(a));
    /* số tiền phải đúng trọn con số, không chỉ chứa nó (80 nằm trong 180) */
    const n=p*(Number(a.slice(1))||1);return nAccept(n).some(r=>new RegExp("^(ha|hai|e|eto|zenbude|tadaima|okaikeha|okaikewa|gokeha|gokewa|gokede)*"+wkCan(r)+"(en|$)").test(c))}))
    .map(g=>{const a=g.split("|")[0];return a[0]==="＄"?nRead(p*(Number(a.slice(1))||1))+"えん":a});
}

/* ---------- trang chính ---------- */
function wkPane(id){["wkHome","wkPlay","wkEnd","wkList"].forEach(x=>$(x).hidden=x!==id);document.body.classList.toggle("wk-on",id==="wkPlay");$("wkHero").hidden=id!=="wkHome"}
/* điện thoại: kéo nút cần bấm vào màn hình sau khi hiện nhận xét */
const wkSee=id=>requestAnimationFrame(()=>$(id).scrollIntoView({block:"nearest",behavior:RM?"auto":"smooth"}));
function wkRender(){wkStop();wkS=null;const w=wkGet(),r=wkRankI(w.xp),nx=WK_RANK[r+1],due=WK_WEEK-(w.day-1)%WK_WEEK;
  $("wkFace").innerHTML=cbBust("tai",{bg:false,expr:"joy"});
  $("wkStat").innerHTML=`<span><small>Ngày</small><b>${w.day}</b></span><span><small>Tiền trong ví</small><b>${wkYen(w.money)}</b></span><span><small>Tiền nhà ${wkYen(WK_RENT)}</small><b>còn ${due} ngày</b></span>`;
  $("wkRank").innerHTML=`<b>${WK_RANK[r][1]}</b><i aria-hidden="true"><u style="width:${nx?Math.round((w.xp-WK_RANK[r][0])/(nx[0]-WK_RANK[r][0])*100):100}%"></u></i><small>${nx?`${w.xp}/${nx[0]} điểm tới "${nx[1]}"`:`${w.xp} điểm, cấp cao nhất`}</small>`;
  $("wkJobs").innerHTML=Object.entries(WK_JOBS).map(([k,J])=>{const lock=J.lock&&!w[J.lock];
    return `<article class="wk-job${lock?" locked":""}" style="--a:${J.c[0]};--b:${J.c[1]}"><span class="wk-jic">${bico(J.ic)}</span><div><h3 lang="ja">${J.jp}</h3><b>${J.vi}</b><p>${J.d}</p><small>${wkYen(J.pay)} mỗi khách</small></div>
    <div class="wk-jb">${lock?`<button class="btn blue" type="button" data-wk="vest">Mua vest ${wkYen(WK_VEST)}</button>`:`<button class="btn pink" type="button" data-wk="start" data-j="${k}">Vào ca</button>`}<button class="chip" type="button" data-wk="view" data-j="${k}">Xem trước câu</button></div>${lock?`<p class="wk-lock">Lễ tân phải mặc vest. Làm nơi khác để dành tiền trước nhé.</p>`:""}</article>`}).join("");
  $("wkMode").innerHTML=[["mic","Nói bằng micro"],["key","Gõ phím"]].map(([k,t])=>`<button type="button" class="chip${wkOpt.mode===k?" on":""}" aria-pressed="${wkOpt.mode===k}" data-wk="mode" data-k="${k}" ${k==="mic"&&!WK_SR?"disabled":""}>${t}</button>`).join("");
  $("wkModeTip").textContent=!WK_SR?"Trình duyệt này không nhận giọng nói. Dùng Chrome hoặc Safari để chơi bằng micro.":wkOpt.mode==="mic"?"Khi nói, trình duyệt gửi âm thanh tới dịch vụ nhận giọng của Google hoặc Apple.":"Gõ kana hoặc romaji đều được, ví dụ atatamemasuka. Khách chờ lâu gấp đôi.";
  $("wkLv").innerHTML=Object.entries(WK_LV).map(([k,v])=>`<button type="button" class="chip${wkOpt.lv===k?" on":""}" aria-pressed="${wkOpt.lv===k}" data-wk="lv" data-k="${k}">${v[0]}</button>`).join("");
  $("wkLvTip").textContent=WK_LV[wkOpt.lv][1][0].toUpperCase()+WK_LV[wkOpt.lv][1].slice(1)+".";
  const nt=w.notes.filter(wkNote);$("wkNotes").hidden=!nt.length;$("wkNotesN").textContent=nt.length;
  wkPane("wkHome")}
function wkNote(id){const [s,i]=id.split("."),f=wkFind(s),t=f&&f.s.t[i];return t&&t[0]==="s"?{f,t,i:Number(i)}:null}
function wkView(j){const J=WK_JOBS[j],seen=new Set();
  $("wkList").innerHTML=`<div class="qhead"><h2>${J.vi} <small lang="ja">${J.jp}</small></h2><button class="chip" type="button" data-wk="home">‹ Chọn việc</button></div>
   <h3 class="wk-sub">Câu Tài sẽ nói</h3><ul class="wk-pv">${J.sc.flatMap(s=>s.t).filter(t=>t[0]==="s"&&!seen.has(t[4])&&seen.add(t[4])).map(t=>{const jp=t[4].replace(/＄3?/g,"550");return `<li>${sayBtnHtml(jp)}<div><p lang="ja">${rb(jp)}</p><em>${esc(wkRo(jp))}</em><small>${esc(t[3].replace(/＄3?/g,"550"))}</small></div></li>`}).join("")}</ul>
   <h3 class="wk-sub">Đồ trên kệ</h3><ul class="wk-pv it">${Object.values(J.items).map(x=>`<li>${sayBtnHtml(x[0])}<div><p lang="ja">${rb(x[0])}</p><small>${x[1]}</small></div></li>`).join("")}</ul>`;
  wkPane("wkList");scrollTo(0,0)}
const wkRo=jp=>roma(kanaOf(jp.replace(/\d+/g,d=>nRead(Number(d))+" ")));

/* ---------- một ca làm ---------- */
function wkBegin(job){const w=wkGet(),J=WK_JOBS[job];if(J.lock&&!w[J.lock])return;
  const last=new Set(w.last[job]||[]),pool=nShuf(J.sc);
  wkGo({job,first:!w.served,list:[...pool.filter(s=>!last.has(s.id)),...pool.filter(s=>last.has(s.id))].slice(0,WK_N).map(s=>({s,t:s.t.map((_,i)=>i)}))})}
function wkReview(){const by={};for(const id of wkGet().notes){const n=wkNote(id);if(n)(by[n.f.s.id]=by[n.f.s.id]||{s:n.f.s,job:n.f.j,t:[]}).t.push(n.i)}
  const list=nShuf(Object.values(by)).slice(0,8);if(list.length)wkGo({review:true,list})}
function wkGo(o){wkS={i:0,k:0,pay:0,xp:0,streak:0,best:0,served:0,left:0,hints:0,fix:[],good:[],turns:0,ok1:0,...o};wkPane("wkPlay");scrollTo(0,0);wkCust();clearInterval(wkTick);wkTick=setInterval(wkTime,200)}
function wkCust(){const S=wkS,c=S.list[S.i],[a,b,st]=c.s.p||[100,100,1];S.k=0;S.cur=c.s;S.J=WK_JOBS[c.job||S.job];S.p=a+st*nRi(0,Math.round((b-a)/st));S.clean=true;S.pat=1;S.bad=0;
  $("wkScene").style.setProperty("--a",S.J.c[0]);$("wkScene").style.setProperty("--b",S.J.c[1]);$("wkSign").textContent=S.J.jp;wkFaceSet("");
  const f=$("wkCustomer");f.classList.remove("in","out");void f.offsetWidth;f.classList.add("in");wkTurn()}
function wkFaceSet(ex){$("wkCustomer").innerHTML=cbBust(wkS.cur.who,{bg:false,expr:ex})}
function wkTurn(){const S=wkS,c=S.list[S.i],t=S.t=S.cur.t[c.t[S.k]];S.tries=0;S.hinted=false;S.done=false;S.wait=0;S.trOn=wkOpt.lv!=="kho";
  $("wkNum").textContent=`${S.review?"Ôn câu sai":"Khách"} ${S.i+1}/${S.list.length}`;$("wkGain").textContent=S.review?"":wkYen(S.pay);$("wkProg").style.width=S.i/S.list.length*100+"%";
  $("wkPat").hidden=!!(S.review||S.first);$("wkFb").innerHTML="";$("wkHint").innerHTML="";$("wkAct").innerHTML="";
  if(t[0]==="g"){const J=S.J,ks=nShuf([t[2],...nShuf(Object.keys(J.items).filter(k=>k!==t[2])).slice(0,5)]);
    $("wkBub").hidden=true;$("wkGoal").innerHTML=`<small>Việc cần làm</small><b lang="vi">${rb(t[1])}</b>`;
    $("wkIn").innerHTML=`<div class="wk-shelf" role="group" aria-label="Kệ đồ">${ks.map(k=>`<button type="button" data-wk="item" data-k="${k}" lang="ja">${rb(J.items[k][0])}</button>`).join("")}</div>`;return}
  wkBubble();$("wkGoal").innerHTML=`<small>Tài cần nói</small><b>${esc(wkPrice(t[3],S.p))}</b>`;wkInput();
  if(t[1]&&!S.review)wkSpeak(t[1])}
function wkBubble(){const S=wkS,t=S.t,jp=wkPrice(t[1],S.p);$("wkBub").hidden=false;
  $("wkBub").innerHTML=jp?`<p lang="ja">${rb(jp)}</p>${S.trOn?`<small>${esc(t[2])}</small>`:""}<div class="wk-bb">${sayBtnHtml(jp,"Nghe khách nói lại")}${S.trOn?"":`<button class="chip" type="button" data-wk="tr">Dịch câu này</button>`}</div>`:`<p class="wk-nar">${esc(t[2])}</p>`}
/* tự đọc câu của khách; máy không có giọng Nhật thì im lặng thay vì báo lỗi mỗi lượt */
function wkSpeak(jp){try{if(!jaVoice)pickVoice();if(jaVoice)say(wkPrice(jp,wkS.p))}catch(e){}}
function wkInput(){const mic=wkOpt.mode==="mic";
  $("wkIn").innerHTML=(mic?`<button class="wk-mic" type="button" data-wk="mic">${bico("mic")}<span id="wkMicT">Bấm rồi nói tiếng Nhật</span></button>`
   :`<form class="wk-form" id="wkForm"><input id="wkText" lang="ja" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="Câu trả lời bằng tiếng Nhật" placeholder="Gõ kana hoặc romaji"><button class="btn pink">Gửi</button></form>`)
   +`<div class="wk-tools"><button class="chip" type="button" data-wk="hint">Gợi ý</button>${WK_SR?`<button class="chip" type="button" data-wk="swap">${mic?"Đổi sang gõ phím":"Đổi sang micro"}</button>`:""}</div>`;
  if(!mic&&matchMedia("(pointer:fine)").matches)$("wkText").focus({preventScroll:true})}
function wkHint(auto){const S=wkS;if(!S||S.done||!S.t||S.t[0]!=="s"||S.hinted)return;S.hinted=true;S.hints++;if(!auto)S.clean=false;const jp=wkPrice(S.t[4],S.p);
  $("wkHint").innerHTML=`<div class="wk-model">${sayBtnHtml(jp,"Nghe câu mẫu")}<div><p lang="ja">${rb(jp)}</p><em>${esc(wkRo(jp))}</em></div></div>`}
function wkTime(){const S=wkS;if(!S||S.done||document.hidden)return;
  let sp=false;try{sp=speechSynthesis.speaking}catch(e){}if(sp||wkRec)return;
  S.wait+=.2;const L=WK_LV[wkOpt.lv];if(L[2]&&S.wait>=L[2]&&S.t[0]==="s"&&!S.review)wkHint(true);
  if(S.review||S.first)return;S.pat-=.2/(L[3]*(wkOpt.mode==="key"?2:1));wkPat();if(S.pat<=0)wkGone()}
function wkPat(){const p=Math.max(0,wkS.pat),b=$("wkPat").firstElementChild;b.style.width=p*100+"%";$("wkPat").classList.toggle("low",p<.3)}
function wkFixAdd(){const S=wkS,id=S.cur.id+"."+S.list[S.i].t[S.k];if(!S.fix.some(x=>x.id===id))S.fix.push({id,jp:wkPrice(S.t[4],S.p),vi:wkPrice(S.t[3],S.p)})}
/* alts: các cách máy nghe được, chỉ cần một cách đạt */
function wkTry(alts){const S=wkS;if(!S||S.done||S.t[0]!=="s")return;alts=alts.map(x=>x.trim()).filter(Boolean);if(!alts.length)return;
  let best=null,said=alts[0];for(const a of alts){const m=wkMiss(a,S.t,S.p);if(!best||m.length<best.length){best=m;said=a}if(!m.length)break}
  if(!best.length)return wkOk(said);
  S.tries++;S.clean=false;S.streak=0;S.pat-=.12;wkPat();wkFixAdd();wkFaceSet("wow");
  $("wkFb").innerHTML=`<div class="wk-no"><b>Chưa đủ ý.</b> ${wkOpt.mode==="mic"?"Máy nghe được":"Tài viết"}: <span lang="ja">${esc(said)}</span><br>Còn thiếu: ${best.map(m=>`<mark lang="ja">${esc(m)}</mark>`).join(" ")}</div>`;
  wkHint();
  $("wkAct").innerHTML=(wkOpt.mode==="mic"?`<button class="chip" type="button" data-wk="claim">Máy nghe sai, mình nói đúng rồi</button>`:"")+(S.tries>1?`<button class="chip" type="button" data-wk="skip">Bỏ qua câu này</button>`:"");
  const i=$("wkText");if(i)i.select();wkSee("wkIn");if(S.pat<=0&&!S.review&&!S.first)wkGone()}
function wkOk(said,claimed){const S=wkS;S.done=true;S.turns++;const id=S.cur.id+"."+S.list[S.i].t[S.k];
  if(!S.tries){S.ok1++;S.streak++;S.best=Math.max(S.best,S.streak);if(!S.hinted||S.review)S.good.push(id)}
  S.xp+=S.tries?4:S.hinted?7:10;wkFaceSet("joy");
  const jp=wkPrice(S.t[4],S.p),same=said&&wkCan(said)===wkCan(jp);
  $("wkFb").innerHTML=`<div class="wk-yes"><b>${claimed?"Được, tính là đúng!":same?"Chuẩn như câu mẫu!":"Đúng ý rồi!"}</b>${S.streak>2?` Chuỗi ${S.streak} câu liền.`:""}${said&&!same?`<br>Câu mẫu: <span lang="ja">${rb(jp)}</span>`:""}</div>`;wkNextBtn()}
function wkNextBtn(){$("wkHint").innerHTML="";$("wkIn").innerHTML="";$("wkAct").innerHTML=`<button class="btn blue wk-next" type="button" data-wk="next">Tiếp ›</button>`;$("wkAct").firstElementChild.focus({preventScroll:true});wkSee("wkAct")}
function wkItem(k,b){const S=wkS;if(S.done||S.t[0]!=="g")return;const it=S.J.items[k];
  if(k===S.t[2]){S.done=true;S.xp+=S.tries?2:6;b.classList.add("ok");wkFaceSet("joy");$("wkFb").innerHTML=`<div class="wk-yes"><b>Đúng rồi!</b> <span lang="ja">${rb(it[0])}</span> là ${it[1]}.</div>`;wkSpeak(it[0]);
    document.querySelectorAll(".wk-shelf button").forEach(x=>x.disabled=true);$("wkAct").innerHTML=`<button class="btn blue wk-next" type="button" data-wk="next">Đưa cho khách ›</button>`;$("wkAct").firstElementChild.focus({preventScroll:true})}
  else{S.tries++;S.clean=false;S.streak=0;S.pat-=.12;wkPat();b.disabled=true;b.classList.add("no");$("wkFb").innerHTML=`<div class="wk-no"><b>Nhầm rồi.</b> <span lang="ja">${rb(it[0])}</span> là ${it[1]}. Đọc lại tên trên kệ nhé.</div>`;if(S.pat<=0&&!S.first)wkGone()}}
function wkNext(){const S=wkS;if(!S||!S.done)return;
  if(!S.gone&&++S.k<S.list[S.i].t.length)return wkTurn();
  if(!S.gone&&!S.review){S.served++;S.pay+=S.J.pay+(S.clean?200:0)}
  S.gone=false;if(++S.i<S.list.length)wkCust();else wkFinish()}
function wkGone(){const S=wkS;wkMicOff();S.done=S.gone=true;S.left++;S.streak=0;if(S.t[0]==="s")wkFixAdd();$("wkCustomer").classList.add("out");
  $("wkFb").innerHTML=`<div class="wk-no"><b>Khách chờ lâu quá nên đi mất rồi.</b>${S.t[0]==="s"?` Câu cần nói: <span lang="ja">${rb(wkPrice(S.t[4],S.p))}</span>`:""}</div>`;$("wkBub").hidden=true;wkNextBtn()}
function wkStop(){clearInterval(wkTick);wkMicOff();document.body.classList.remove("wk-on")}
function wkLeave(){if(!wkS)return;wkStop();wkS=null;try{speechSynthesis.cancel()}catch(e){}}
function wkFinish(){const S=wkS,w=wkGet(),r0=wkRankI(w.xp);wkStop();
  const fix=S.fix.map(x=>x.id);w.notes=[...new Set([...fix,...w.notes.filter(x=>!S.good.includes(x)||fix.includes(x))])].slice(0,40);w.xp+=S.xp;let rent="";
  if(!S.review){w.money+=S.pay;w.served+=S.served;w.best=Math.max(w.best,S.best);w.last={...w.last,[S.job]:S.list.map(c=>c.s.id)};
    if(w.day%WK_WEEK===0){if(w.money>=WK_RENT){w.money-=WK_RENT;rent=`Hôm nay đóng tiền nhà ${wkYen(WK_RENT)}. Còn lại ${wkYen(w.money)}.`}else rent="Chưa đủ tiền nhà. Bà chủ cho khất tới tuần sau, cố lên nhé."}
    w.day++}
  wkPut(w,true);const r1=wkRankI(w.xp),good=S.turns&&S.ok1/S.turns>=.7;
  $("wkEnd").innerHTML=`<div class="wk-endh"><span class="wk-ef">${cbBust("tai",{bg:false,expr:good?"joy":""})}</span><div><h2>${S.review?"Ôn xong rồi":"Hết ca, "+(good?"làm tốt lắm!":"vất vả rồi!")} <small lang="ja">お疲れ様でした</small></h2>
   <p>${S.review?`Đúng ngay lần đầu ${S.ok1}/${S.turns} câu. Câu đúng ngay được gạch khỏi sổ.`:`Phục vụ ${S.served} khách${S.left?`, ${S.left} khách bỏ về`:""}. Đúng ngay lần đầu ${S.ok1}/${S.turns} câu, xem gợi ý ${S.hints} lần.`}</p></div></div>
   <div class="wk-stat">${S.review?"":`<span><small>Lương hôm nay</small><b>${wkYen(S.pay)}</b></span>`}<span><small>Điểm</small><b>+${S.xp}</b></span><span><small>Chuỗi đúng dài nhất</small><b>${S.best}</b></span></div>
   ${r1>r0?`<p class="wk-up">Lên cấp: <b>${WK_RANK[r1][1]}</b></p>`:""}${rent?`<p class="wk-up">${rent}</p>`:""}
   ${S.fix.length?`<h3 class="wk-sub">Câu vừa ghi vào sổ ôn</h3><ul class="wk-pv">${S.fix.map(x=>`<li>${sayBtnHtml(x.jp)}<div><p lang="ja">${rb(x.jp)}</p><em>${esc(wkRo(x.jp))}</em><small>${esc(x.vi)}</small></div></li>`).join("")}</ul>`:""}
   <div class="qbtns">${S.review?"":`<button class="btn pink" type="button" data-wk="start" data-j="${S.job}">Làm ca nữa</button>`}<button class="btn ghost" type="button" data-wk="home">Về chọn việc</button></div>`;
  wkS=null;wkPane("wkEnd");scrollTo(0,0);if(good)setTimeout(()=>{try{burst($("wkEnd"),70,70)}catch(e){}},250)}

/* ---------- micro ---------- */
function wkMicOff(){const r=wkRec;wkRec=null;if(r){r.onresult=r.onerror=r.onend=null;try{r.abort()}catch(e){}}}
function wkMicUI(on,t){const b=document.querySelector(".wk-mic");if(!b)return;b.classList.toggle("on",on);$("wkMicT").textContent=t}
function wkMic(){const S=wkS;if(!S||S.done)return;if(wkRec){try{wkRec.stop()}catch(e){}return}
  try{speechSynthesis.cancel()}catch(e){}
  const r=new WK_SR();r.lang="ja-JP";r.interimResults=true;r.maxAlternatives=5;r.continuous=false;let got=null,err="";
  r.onresult=e=>{const x=e.results[e.results.length-1];wkMicUI(true,x[0].transcript);if(x.isFinal)got=[...x].map(a=>a.transcript)};
  r.onerror=e=>{err=e.error||"lỗi"};
  r.onend=()=>{if(wkRec!==r)return;wkRec=null;wkMicUI(false,"Bấm rồi nói tiếng Nhật");if(got)return wkTry(got);
    if(/not-allowed|service-not-allowed|audio-capture/.test(err)){wkOpt.mode="key";wkInput();toast("Chưa dùng được micro nên chuyển sang gõ phím. Muốn nói thì cho phép micro trong cài đặt trình duyệt.",5000)}
    else if(err==="network"||err==="language-not-supported")toast("Dịch vụ nhận giọng nói chưa chạy được. Thử lại hoặc đổi sang gõ phím nhé.",4500);
    else toast("Chưa nghe rõ, bấm rồi nói lại nhé")};
  wkRec=r;wkMicUI(true,"Đang nghe…");try{r.start()}catch(e){wkRec=null;wkMicUI(false,"Bấm rồi nói tiếng Nhật")}}

$("viewWork").addEventListener("submit",e=>{e.preventDefault();const i=$("wkText");if(i)wkTry([i.value])});
$("viewWork").addEventListener("click",e=>{const b=e.target.closest("[data-wk]");if(!b)return;const a=b.dataset.wk;
  if(a==="start")wkBegin(b.dataset.j);else if(a==="view")wkView(b.dataset.j);else if(a==="home")wkRender();else if(a==="review")wkReview();
  else if(a==="quit"){wkLeave();wkRender()}
  else if(a==="mode"){wkOpt.mode=b.dataset.k;wkOptSave();wkRender()}
  else if(a==="lv"){wkOpt.lv=b.dataset.k;wkOptSave();wkRender()}
  else if(a==="vest"){const w=wkGet();if(w.money<WK_VEST){toast(`Còn thiếu ${wkYen(WK_VEST-w.money)} nữa mới mua được vest`);return}w.money-=WK_VEST;w.vest=true;wkPut(w);toast("Đã mua vest. Vào làm khách sạn được rồi!");wkRender()}
  else if(!wkS)return;
  else if(a==="mic")wkMic();else if(a==="hint")wkHint();else if(a==="next")wkNext();else if(a==="item")wkItem(b.dataset.k,b);
  else if(a==="swap"){wkMicOff();wkOpt.mode=wkOpt.mode==="mic"?"key":"mic";wkOptSave();wkInput()}
  else if(a==="tr"){wkS.trOn=true;wkBubble()}
  else if(a==="claim"){if(!wkS.done){const id=wkS.cur.id+"."+wkS.list[wkS.i].t[wkS.k];wkS.fix=wkS.fix.filter(x=>x.id!==id);wkOk("",true)}}
  else if(a==="skip"){if(!wkS.done){wkS.done=true;wkS.turns++;wkNext()}}
});
$("wkDoorF").innerHTML=cbBust("tai",{bg:false,expr:"joy"});
