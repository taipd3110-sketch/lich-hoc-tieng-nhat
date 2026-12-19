/* ---------- scenery viewing mode: hide the interface, keep the landscape ---------- */
const SEASON=["Mùa đông","Mùa đông","Mùa xuân","Mùa xuân","Mùa xuân","Mùa hè","Mùa hè","Mùa hè","Mùa thu","Mùa thu","Mùa thu","Mùa đông"];
function updSceneBar(){$("scPlace").textContent=SCENE[view.m].name;$("scMonth").textContent=`Tháng ${view.m+1} · ${SEASON[view.m]}`}
function setSceneView(on){
  document.body.classList.toggle("sceneview",on);
  $("sceneBar").hidden=!on;$("sceneBtn").setAttribute("aria-pressed",on);$("sceneBtn2").setAttribute("aria-pressed",on);
  if(on){updSceneBar();setTimeout(()=>$("sceneBack").focus({preventScroll:true}),60)}
  else $("sceneBtn2").focus({preventScroll:true});
}
$("sceneBtn").onclick=()=>{sceneFrom=/^#(pho|canh)-/.test(location.hash)?"#":(location.hash||"#");location.hash="#canh-"+((themeM??now.getMonth())+1)};
$("sceneBack").onclick=()=>setSceneView(false);
$("sceneBtn2").onclick=()=>$("sceneBtn").click();
$("scPrev").onclick=()=>{$("prev").click();updSceneBar()};
$("scNext").onclick=()=>{$("next").click();updSceneBar()};
document.addEventListener("keydown",e=>{
  if(!document.body.classList.contains("sceneview"))return;
  if(e.key==="Escape")setSceneView(false);
  else if(e.key==="ArrowLeft")$("scPrev").click();
  else if(e.key==="ArrowRight")$("scNext").click();
});

/* ---------- month & year picker ---------- */
let pickY=null;
function renderPicker(dir){
  const studied=compute().studied, cnt=Array(12).fill(0);
  studied.forEach(k=>{if(k.startsWith(pickY+"-"))cnt[Number(k.slice(5,7))-1]++});
  const ci=((pickY-4)%10+10)%10, zi=((pickY-4)%12+12)%12, tot=cnt.reduce((a,b)=>a+b,0);
  $("pyLabel").textContent=pickY;
  $("pyCan").textContent=`Năm ${CAN[ci]} ${CHI[zi]} ${CANK[ci]}${Z[zi].k}`;
  $("pyTotal").textContent=tot?`Năm này: ${tot} buổi học`:"Năm này chưa có buổi học";
  const g=$("pkGrid");
  g.innerHTML=Z.map((a,i)=>{
    const sel=pickY===view.y&&i===view.m, now=pickY===now0.y&&i===now0.m;
    return `<button type="button" class="pk-m${sel?" sel":""}${now?" now":""}${cnt[i]?"":" empty"}" data-m="${i}" aria-label="Tháng ${i+1} năm ${pickY}${cnt[i]?", "+cnt[i]+" buổi":""}">${cnt[i]?`<span class="cnt">${cnt[i]}</span>`:""}${chibi(i,cnt[i]?2:1)}<span>Th.${i+1}</span></button>`}).join("");
  if(dir){g.classList.remove("anim-l","anim-r");void g.offsetWidth;g.classList.add(dir>0?"anim-l":"anim-r")}
}
const now0={y:now.getFullYear(),m:now.getMonth()};
function openPicker(){pickY=view.y;renderPicker();$("picker").hidden=false;$("mPick").setAttribute("aria-expanded","true");
  setTimeout(()=>{const s=$("pkGrid").querySelector(".sel")||$("pkGrid").firstElementChild;s&&s.focus({preventScroll:true})},30)}
function closePicker(focus){if($("picker").hidden)return;$("picker").hidden=true;$("mPick").setAttribute("aria-expanded","false");if(focus)$("mPick").focus({preventScroll:true})}
function goMonth(y,m){const d=(y*12+m)-(view.y*12+view.m);if(!d)return;view={y,m};render(d>0?1:-1)}
$("mPick").addEventListener("click",e=>{e.stopPropagation();$("picker").hidden?openPicker():closePicker()});
$("pyPrev").onclick=()=>{pickY--;renderPicker(-1)};
$("pyNext").onclick=()=>{pickY++;renderPicker(1)};
$("pkGrid").addEventListener("click",e=>{const b=e.target.closest(".pk-m");if(!b)return;goMonth(pickY,Number(b.dataset.m));closePicker(true)});
$("pkToday").onclick=()=>{goMonth(now0.y,now0.m);closePicker(true)};
document.addEventListener("click",e=>{const p=$("picker");if(!p.hidden&&!p.contains(e.target)&&!$("mPick").contains(e.target))closePicker()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("picker").hidden)closePicker(true)});

/* ---------- celebration when a session is added ---------- */
const CHEER=[
 ["やったね!","Thêm một buổi nữa rồi! Cố gắng tiếp nhé Tài, sắp tới đích rồi!"],
 ["すごい!","Tháng này Tài đã học {n} buổi rồi. Giữ vững phong độ nha!"],
 ["その調子!","Đúng rồi, cứ thế mà tiến! Mục tiêu đang ở rất gần rồi."],
 ["おめでとう!","Buổi thứ {t} trên hành trình tiếng Nhật! Tài đang đi đúng hướng."],
 ["頑張ってるね!","Mỗi buổi học là một bước lên đỉnh. Sắp đạt mục tiêu rồi, đừng dừng lại!"],
 ["最高!","Chăm thế này thì nói tiếng Nhật trôi chảy chỉ là chuyện sớm muộn thôi!"]
];
let partyT=null, ptw=null;
function burst(box,cx,cy){
  if(RM)return;
  const cols=["#ffcf4a","#ff8fab","#6cb8f0","#7fd39a",getComputedStyle(document.documentElement).getPropertyValue("--md").trim()||"#f27fa1"];
  for(let i=0;i<24;i++){const b=document.createElement("span");b.className="burst";
    const ang=Math.random()*6.28,d=45+Math.random()*85;
    b.style.cssText=`left:${cx}px;top:${cy}px;background:${cols[i%5]};--dx:${Math.cos(ang)*d}px;--dy:${Math.sin(ang)*d-35}px;animation-delay:${Math.random()*90}ms;border-radius:${i%2?"50%":"2px"}`;
    box.appendChild(b);setTimeout(()=>b.remove(),1300)}
}
function dance(el){el.classList.remove("dance","jump");void el.offsetWidth;el.classList.add("dance");setTimeout(()=>el.classList.remove("dance"),2800)}
function cheer(k){
  const m=Number(k.slice(5,7))-1, studied=compute().studied;
  const n=studied.filter(x=>x.slice(0,7)===k.slice(0,7)).length, t=studied.length;
  const [jp,vnT]=CHEER[Math.floor(Math.random()*CHEER.length)], vn=vnT.replace("{n}",n).replace("{t}",t);
  const P=$("party"), I=$("partyIn");
  $("partyPet").innerHTML=`<span>${chibi(m,2)}</span>`;
  $("pJp").textContent=jp;
  const fm=fineMoney(k), ff=fineOf(k);
  const alts=altItems(k).map(i=>i.type).join(", ");
  $("pMoney").textContent=(fm?`+${fmt(PRICE+fm)} vào tiền tháng (gồm ${fmt(fm)} phạt BTVN)`:`+${fmt(PRICE)} vào tiền tháng`)+(alts?` · ${alts}`:"");
  clearInterval(ptw);clearTimeout(partyT);
  P.classList.remove("out");P.hidden=false;I.style.animation="none";void I.offsetWidth;I.style.animation="";
  const v=$("pVn");
  if(RM)v.textContent=vn;else{let i=0;v.textContent="";ptw=setInterval(()=>{i++;v.textContent=vn.slice(0,i);if(i>=vn.length)clearInterval(ptw)},24)}
  setTimeout(()=>burst(I,48,40),120);
  dance($("mascot"));dance($("peek"));
  if(themeM===m){clearInterval(tw);$("bubble").classList.remove("typing");$("bJp").textContent=jp;$("bVn").textContent=vn;const b=$("bubble");b.classList.remove("pop");void b.offsetWidth;b.classList.add("pop")}
  partyT=setTimeout(hideParty,4200);
}
function hideParty(){const P=$("party");if(P.hidden)return;P.classList.add("out");setTimeout(()=>{P.hidden=true;P.classList.remove("out")},350)}
$("party").addEventListener("click",hideParty);
setInterval(()=>{if(!document.hidden&&$("modal").hidden&&themeM!==null&&location.hash!=="#on-tap")nextWish(true)},30000);

/* ---------- day sheet ---------- */
let openKey=null, lastFocus=null;
function openDay(k){
  if(!canEdit&&!state.days[k]){toast("Ngày này chưa có buổi học");return}
  openKey=k; lastFocus=document.activeElement;
  const dt=new Date(k+"T00:00");
  $("dTitle").textContent=`${WD[dt.getDay()]}, ${dt.getDate()}/${dt.getMonth()+1}/${dt.getFullYear()}`;
  $("dKan").textContent=`${dt.getMonth()+1}月${dt.getDate()}日 · ${WDJ[dt.getDay()]}`;
  $("dOn").checked=!!state.days[k];
  $("dNote").value=state.notes[k]||"";
  const f0=fineOf(k);
  $("dFine").checked=!!f0;
  fDraft={sel:{}};
  if(f0)f0.items.forEach(i=>{fDraft.sel[i.type]={amount:i.amount,detail:i.detail,done:i.done}});
  else fDraft.sel.money={amount:FINE};
  $("dFineR").value=f0?f0.reason:"";
  const am=fDraft.sel.money&&fDraft.sel.money.amount;
  $("dFAmt").value=am&&!FINE_AMTS.includes(am)?am.toLocaleString("vi-VN"):"";
  $("dFAddRow").hidden=true;renderFineEditor();
  updatePayBadge();
  $("dTags").innerHTML=TAGS.map(t=>`<button type="button" class="chip" data-t="${t}">${t}</button>`).join("");
  $("modal").hidden=false;
  document.body.style.overflow="hidden";
  fillView(k);
  setMode(!!state.days[k]);
}
function fillView(k){
  const m=Number(k.slice(5,7))-1, paid=compute().paidSet.has(k), note=(state.notes[k]||"").trim();
  $("vPet").innerHTML=`<span>${chibi(m,2)}</span>`;
  const f=fineOf(k), fined=!!f, fr=fined?f.reason:"";
  $("vBadges").innerHTML=`<span class="vb ok">✓ Đã học</span>`+(paid?`<span class="vb paid">済 Đã thanh toán</span>`:`<span class="vb due">Chưa thanh toán</span>`)
    +(!fined?`<span class="vb good">✓ BTVN tốt</span>`:f.items.map(i=>i.type==="money"?`<span class="vb fine">罰 Phạt tiền +${fmt(i.amount)}</span>`
      :`<span class="vb fine alt">${ficon(i.type)} ${esc(i.type)}${i.detail?`: ${esc(i.detail)}`:""} · ${i.done?"✓ đã làm":"chưa làm"}</span>`).join(""))+`<span class="vb money">${fmt(cost1(k))}</span>`
    +(fr?`<span class="vfr">Lý do phạt: ${esc(fr)}</span>`:"");
  const n=$("vNote");n.textContent=note||"Chưa có ghi chú cho buổi này. Chạm để thêm.";n.classList.toggle("empty",!note);
}
function setMode(view){
  const v=$("dView"),e=$("dEdit"),show=view?v:e;
  if(!canEdit)view=true;
  v.hidden=!view;e.hidden=view;$("vEdit").hidden=!canEdit;$("vNote").disabled=!canEdit;
  show.classList.remove("mode-in");void show.offsetWidth;show.classList.add("mode-in");
  setTimeout(()=>(view?$("vEdit"):$("dOn")).focus({preventScroll:true}),50);
}
function updatePayBadge(){
  const on=$("dOn").checked;
  $("dFineBox").hidden=!on;$("dFineOpts").hidden=!$("dFine").checked;
  if(!on){$("dPay").innerHTML="";return}
  const paid=compute().paidSet.has(openKey)&&state.days[openKey];
  $("dPay").innerHTML=paid?'<span class="paybadge p">済 Buổi này đã được thanh toán</span>':'<span class="paybadge u">Buổi này chưa thanh toán</span>';
}
function closeDay(){$("modal").hidden=true;document.body.style.overflow="";openKey=null;if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true})}
function saveDay(){
  const k=openKey, on=$("dOn").checked, note=$("dNote").value.trim(), was=!!state.days[k];
  const fine=on&&$("dFine").checked, wasFined=isFined(k);
  if(on)state.days[k]=true;else delete state.days[k];
  if(fine){
    const typed=Number($("dFAmt").value.replace(/\D/g,""));
    const items=["money",...state.fineTypes,...Object.keys(fDraft.sel)].filter((t,i,a)=>a.indexOf(t)===i&&fDraft.sel[t]).map(t=>{const d=fDraft.sel[t];
      return t==="money"?{type:"money",amount:typed||d.amount||FINE}:{type:t,amount:0,detail:(d.detail||"").trim(),done:!!d.done}});
    if(items.length)state.fines[k]={reason:$("dFineR").value.trim(),items};else delete state.fines[k];
  }else delete state.fines[k];
  if(note)state.notes[k]=note;else delete state.notes[k];
  if(on&&!was)justMarked=k;
  closeDay();render();persist();
  if(on&&!was)cheer(k);
  else if(isFined(k)&&!wasFined)toast(`Đã ghi ${fineLabel(fineOf(k))}. Buổi sau làm BTVN kỹ hơn nhé Tài!`);
  else if(!isFined(k)&&wasFined&&on)toast("Đã bỏ phạt buổi này");
  else toast(!on&&was?"Đã bỏ đánh dấu buổi học":"Đã lưu");
}
$("dOn").addEventListener("change",updatePayBadge);
$("dFine").addEventListener("change",updatePayBadge);
let fDraft={sel:{money:{amount:FINE}}};
function renderFineEditor(){
  const types=["money",...state.fineTypes];
  Object.keys(fDraft.sel).forEach(t=>{if(!types.includes(t))types.push(t)});
  $("dFType").innerHTML=types.map(t=>`<button type="button" class="chip fchip${fDraft.sel[t]?" on":""}" data-t="${esc(t)}" aria-pressed="${!!fDraft.sel[t]}">${fDraft.sel[t]?"✓ ":""}${ficon(t)} ${t==="money"?"Phạt tiền":esc(t)}${t!=="money"&&!DEF_FTYPES.includes(t)?`<span class="fx" data-rm="${esc(t)}" aria-label="Xoá hình thức ${esc(t)}">×</span>`:""}</button>`).join("")
    +`<button type="button" class="chip fchip add" id="dFAddBtn">+ Thêm hình thức</button>`;
  const money=fDraft.sel.money;
  $("dFMoney").hidden=!money;
  const typed=Number($("dFAmt").value.replace(/\D/g,""));
  $("dFAmts").innerHTML=FINE_AMTS.map(a=>`<button type="button" class="chip fchip${money&&!typed&&money.amount===a?" on":""}" data-a="${a}">${fmt(a)}</button>`).join("");
  $("dFAltRows").innerHTML=types.filter(t=>t!=="money"&&fDraft.sel[t]).map(t=>{const d=fDraft.sel[t];
    return `<div class="faltrow"><div class="faltname">${ficon(t)} ${esc(t)}</div>
      <input data-detail="${esc(t)}" value="${esc(d.detail||"")}" placeholder="Nội dung, ví dụ: chép mỗi chữ sai 10 lần" autocomplete="off">
      <label class="fdone"><input type="checkbox" data-donec="${esc(t)}"${d.done?" checked":""}> Đã làm xong</label></div>`}).join("");
}
$("dFType").addEventListener("click",e=>{
  const rm=e.target.closest("[data-rm]");
  if(rm){e.stopPropagation();const t=rm.dataset.rm;state.fineTypes=state.fineTypes.filter(x=>x!==t);delete fDraft.sel[t];renderFineEditor();persist();return}
  if(e.target.closest("#dFAddBtn")){$("dFAddRow").hidden=false;$("dFAdd").focus();return}
  const b=e.target.closest("[data-t]");if(!b)return;const t=b.dataset.t;
  if(fDraft.sel[t])delete fDraft.sel[t];else fDraft.sel[t]=t==="money"?{amount:FINE}:{detail:"",done:false};
  renderFineEditor();
  if(fDraft.sel[t]&&t!=="money"){const i=$("dFAltRows").querySelector(`[data-detail="${CSS.escape(t)}"]`);i&&setTimeout(()=>i.focus({preventScroll:true}),30)}
});
$("dFAltRows").addEventListener("input",e=>{const i=e.target.closest("[data-detail]");if(i&&fDraft.sel[i.dataset.detail])fDraft.sel[i.dataset.detail].detail=i.value});
$("dFAltRows").addEventListener("change",e=>{const c=e.target.closest("[data-donec]");if(c&&fDraft.sel[c.dataset.donec])fDraft.sel[c.dataset.donec].done=c.checked});
function addFineType(){const v=$("dFAdd").value.trim().slice(0,40);if(!v)return;
  const t=v.toLowerCase()==="phạt tiền"?"money":v;
  if(t!=="money"&&!state.fineTypes.includes(t))state.fineTypes.push(t);
  if(!fDraft.sel[t])fDraft.sel[t]=t==="money"?{amount:FINE}:{detail:"",done:false};
  $("dFAdd").value="";$("dFAddRow").hidden=true;renderFineEditor();persist()}
$("dFAddOk").onclick=addFineType;
$("dFAdd").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();addFineType()}});
$("dFAmts").addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b||!fDraft.sel.money)return;fDraft.sel.money.amount=Number(b.dataset.a);$("dFAmt").value="";renderFineEditor()});
$("dFAmt").addEventListener("input",()=>{const d=$("dFAmt").value.replace(/\D/g,"");$("dFAmt").value=d?Number(d).toLocaleString("vi-VN"):"";if(d&&fDraft.sel.money)fDraft.sel.money.amount=Number(d);renderFineEditor()});
$("dSave").onclick=saveDay;
$("vEdit").onclick=()=>setMode(false);
$("vNote").onclick=()=>{setMode(false);setTimeout(()=>{const t=$("dNote");t.focus({preventScroll:true});t.setSelectionRange(t.value.length,t.value.length)},60)};
$("vClose").onclick=closeDay;
$("dCancel").onclick=closeDay;$("dClose").onclick=closeDay;$("backdrop").onclick=closeDay;
document.addEventListener("keydown",e=>{if(!$("modal").hidden){if(e.key==="Escape")closeDay();if(e.key==="Enter"&&(e.metaKey||e.ctrlKey)&&!$("dEdit").hidden)saveDay()}});
$("dTags").addEventListener("click",e=>{const c=e.target.closest(".chip");if(!c)return;const ta=$("dNote");ta.value=(ta.value.trim()?ta.value.replace(/\s*$/,"\n"):"")+c.dataset.t+": ";ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length)});

/* ---------- events ---------- */
$("days").addEventListener("click",e=>{const b=e.target.closest(".day[data-k]");if(b)openDay(b.dataset.k)});
$("notes").addEventListener("click",e=>{const b=e.target.closest("button[data-k]");if(b)openDay(b.dataset.k)});
$("prev").onclick=()=>{view.m--;if(view.m<0){view.m=11;view.y--}render(-1)};
$("next").onclick=()=>{view.m++;if(view.m>11){view.m=0;view.y++}render(1)};
$("goToday").onclick=()=>{const d=(now.getFullYear()*12+now.getMonth())-(view.y*12+view.m);view={y:now.getFullYear(),m:now.getMonth()};render(d>0?1:-1)};
/* swipe between months on phone */
(()=>{let sx=null,sy=0;const el=$("days");
  el.addEventListener("touchstart",e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
  el.addEventListener("touchend",e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;sx=null;
    if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)(dx<0?$("next"):$("prev")).click()},{passive:true});})();
$("pdate").value=todayKey;
const amt=$("amt");
amt.addEventListener("input",()=>{const d=amt.value.replace(/\D/g,"");amt.value=d?Number(d).toLocaleString("vi-VN"):""});
$("quick").addEventListener("click",e=>{const c=e.target.closest(".chip");if(c)amt.value=Number(c.dataset.v).toLocaleString("vi-VN")});
$("payForm").addEventListener("submit",e=>{
  e.preventDefault();
  const v=Number(amt.value.replace(/\D/g,""));
  if(!v){toast("Nhập số tiền đã nộp trước nhé");amt.focus();return}
  state.payments.push({amount:v,date:$("pdate").value||todayKey});
  amt.value="";render();persist();
  toast(`Đã ghi đã nộp ${fmt(v)}`);
});
$("plist").addEventListener("click",e=>{
  const b=e.target.closest(".del");if(!b)return;
  if(!b.classList.contains("confirm")){b.classList.add("confirm");b.textContent="Chắc chưa?";setTimeout(()=>{if(b.isConnected&&b.classList.contains("confirm")){b.classList.remove("confirm");b.textContent="Xoá";toast("Chưa xoá khoản này. Muốn xoá thì bấm Xoá rồi bấm “Chắc chưa?”",3200)}},4000);return}
  state.payments.splice(Number(b.dataset.i),1);render();persist();toast("Đã xoá khoản thanh toán");
});
render();

/* ---------- falling sakura petals ---------- */
(function(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const c=$("petals"),x=c.getContext("2d");let W,H,dpr;
  let lastW=0,lastH=0;function size(){dpr=Math.min(2,devicePixelRatio||1);if(innerWidth===lastW&&Math.abs(innerHeight-lastH)<160)return;lastW=innerWidth;lastH=innerHeight;W=c.width=innerWidth*dpr;H=c.height=Math.max(innerHeight,screen.height||0)*dpr;c.style.width=innerWidth+"px";c.style.height=H/dpr+"px"}
  size();addEventListener("resize",size);
  const cs=getComputedStyle(document.documentElement);
  const N=innerWidth<600?12:22, P=[];
  const mk=top=>({x:Math.random()*W,y:top?-20*dpr:Math.random()*H,s:(5+Math.random()*6)*dpr,v:(.5+Math.random()*.9)*dpr,r:Math.random()*6.28,vr:(Math.random()-.5)*.04,sw:Math.random()*6.28,f:Math.random()*6.28,c:Math.random()<.28});
  for(let i=0;i<N;i++)P.push(mk(false));
  function petal(s,flip){x.beginPath();x.moveTo(0,-s);x.bezierCurveTo(s*.9*flip,-s*.6,s*.7*flip,s*.7,0,s);x.bezierCurveTo(-s*.7*flip,s*.7,-s*.9*flip,-s*.6,-s*.15,-s*.75);x.lineTo(0,-s*.55);x.closePath();x.fill()}
  function tick(){x.clearRect(0,0,W,H);
    for(const p of P){p.y+=p.v;p.sw+=.012;p.f+=.04;p.x+=Math.sin(p.sw)*.7*dpr;p.r+=p.vr;if(p.y>H+20*dpr)Object.assign(p,mk(true));
      x.save();x.translate(p.x,p.y);x.rotate(p.r);x.scale(1,.55+Math.abs(Math.sin(p.f))*.45);x.globalAlpha=.5;x.fillStyle=p.c?PART.cb:PART.ca;const k=p.s/9;x.scale(k,k);x.translate(-10,-10);x.fill(p.c?PART.pb:PART.pa);x.restore()}
    requestAnimationFrame(tick)}
  tick();
})();
