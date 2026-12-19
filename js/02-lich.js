/* ---------- render ---------- */
const RING=`<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 8 C76 8 93 26 92 50 C91 76 72 93 48 92 C24 91 8 73 9 49 C10 27 28 10 54 11"/></svg>`;
const NOTE=`<svg class="notedot" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="8" fill="currentColor"/><path d="M5 9.8 9.6 5.2l1.2 1.2L6.2 11H5z" fill="#fff"/></svg>`;
let lastSig="", quietRender=false;
function renderQuiet(){quietRender=true;try{render()}finally{quietRender=false}}
function render(dir){
  const sig=JSON.stringify([state.days,state.notes,state.payments,state.fines,view.y,view.m,canEdit]);
  if(!dir&&sig===lastSig)return;
  lastSig=sig;
  const {y,m}=view;
  $("mName").textContent=`Tháng ${m+1}, ${y}`;
  $("mKan").textContent=`${y}年 ${KAN[m]}`;
  $("sMonth").textContent=m+1;
  $("goToday").hidden=(y===now.getFullYear()&&m===now.getMonth());
  const {studied,totalPaid,paidSet}=compute();
  const newly=[...paidSet].filter(x=>!prevPaid.has(x));
  const offset=(new Date(y,m,1).getDay()+6)%7, dim=new Date(y,m+1,0).getDate();
  let html="";
  for(let i=0;i<offset;i++)html+=`<div class="day out" aria-hidden="true"></div>`;
  for(let d=1;d<=dim;d++){
    const k=key(y,m,d), on=!!state.days[k], paid=paidSet.has(k), note=!!(state.notes[k]||"").trim(), fined=isFined(k);
    const dow=(offset+d-1)%7;
    const stampNew=paid&&!firstRender&&!quietRender&&newly.includes(k);
    const cls=["day",dow===5?"sat":"",dow===6?"sun":"",k===todayKey?"today":"",on?"studied":"",paid?"paid":"",fined?"fined":"",k===justMarked&&on?"new":""].join(" ");
    html+=`<button class="${cls}" data-k="${k}" aria-label="Ngày ${d}${on?", đã học":""}${paid?", đã thanh toán":""}${note?", có ghi chú":""}${fined?", bị phạt bài tập về nhà":""}"><span class="n">${d}</span>${on?RING:""}${note?NOTE:""}${fined?(()=>{const m=fineMoney(k)>0,al=altItems(k),dn=al.length&&al.every(i=>i.done);return (m?'<span class="finemk" aria-hidden="true">罰</span>':"")+(al.length?`<span class="finemk alt${dn?" done":""}${m?" second":""}" aria-hidden="true">${dn?"✓":"✍"}</span>`:"")})():""}${paid?`<span class="hanko${stampNew?" stamp":""}" style="animation-delay:${stampNew?newly.indexOf(k)*90:0}ms">済</span>`:""}${stampNew?'<span class="ripple"></span>':""}</button>`;
  }
  const daysEl=$("days");daysEl.innerHTML=html;
  if(dir){daysEl.classList.remove("anim-l","anim-r");void daysEl.offsetWidth;daysEl.classList.add(dir>0?"anim-l":"anim-r")}

  const prefix=`${y}-${pad(m+1)}-`;
  const mStudied=studied.filter(k=>k.startsWith(prefix));
  const mPaid=mStudied.filter(k=>paidSet.has(k)).length;
  const mFined=mStudied.filter(isFined);
  const mDue=mStudied.filter(k=>!paidSet.has(k)).reduce((a,k)=>a+cost1(k),0);
  countTo($("mCount"),mStudied.length,v=>v);
  countTo($("mTotal"),mStudied.reduce((a,k)=>a+cost1(k),0),fmt);
  const mFineMoney=mStudied.reduce((a,k)=>a+fineMoney(k),0);
  $("mSub").textContent=mFineMoney?`gồm ${fmt(mFineMoney)} phạt`:"";
  countTo($("mDue"),mDue,fmt);
  const ok=mStudied.length>0&&mDue===0;
  $("dueBox").classList.toggle("ok",ok);
  $("mDueK").textContent=ok?"Đã trả đủ 🎉":"Còn phải trả";
  $("mPaid").textContent=`${mPaid} / ${mStudied.length}`;
  applyTheme(m,dir);

  const allFined=studied.filter(isFined), fineTotal=studied.reduce((a,k)=>a+fineMoney(k),0);
  const cost=studied.length*PRICE, bal=totalPaid-cost-fineTotal;
  $("allCount").textContent=studied.length;
  $("allCost").textContent=fmt(cost);
  $("allFine").textContent=fmt(fineTotal);
  $("allDue").textContent=fmt(cost+fineTotal);
  renderFines(studied,allFined,mStudied,mFined);
  $("allPaid").textContent=fmt(totalPaid);
  $("balK").textContent=bal>0?"Tiền dư (trả trước)":"Còn nợ";
  $("bal").textContent=fmt(Math.abs(bal));
  $("bal").style.color=bal>=0?"var(--matcha-ink)":"var(--shu-ink)";

  /* journal for this month */
  const nk=Object.keys(state.notes).filter(k=>k.startsWith(prefix)&&state.notes[k].trim()).sort().reverse();
  $("notes").innerHTML=nk.length?nk.map(k=>{
    const dt=new Date(k+"T00:00");
    const tag=(state.days[k]?(paidSet.has(k)?'<span class="ntag p">済 Đã học · đã trả</span>':'<span class="ntag">Đã học</span>'):'<span class="ntag" style="color:var(--muted)">Không tính buổi</span>')+(isFined(k)?' <span class="ntag p">· 罰 Bị phạt BTVN</span>':"");
    return `<li><button data-k="${k}"><span class="ndate"><b>${dt.getDate()}</b><span>${WD[dt.getDay()].replace("Thứ ","T.").replace("Chủ nhật","CN")}</span></span><span style="min-width:0">${tag}<div class="ntext">${esc(state.notes[k])}</div></span></button></li>`;
  }).join(""):esCard(1,"Tháng này chưa có ghi chú",canEdit?"Chạm vào một ngày trên lịch để ghi lại bài đã học.":"Khi Tài ghi lại bài đã học, nhật ký sẽ hiện ở đây.");

  /* payments */
  const ps=state.payments.map((p,i)=>({...p,i})).sort((a,b)=>b.date.localeCompare(a.date));
  $("plist").innerHTML=ps.length?ps.map(p=>`<li><div><div class="a">${fmt(p.amount)}</div><div class="d">Nộp ngày ${p.date.split("-").reverse().join("/")}</div></div><button class="del" data-i="${p.i}" aria-label="Xoá khoản này">Xoá</button></li>`).join(""):esCard(1,"Chưa có khoản nào",canEdit?"Nhập số tiền đã nộp ở trên.":"Khoản đã nộp sẽ hiện ở đây.");

  const due=Math.max(0,-bal), opts=[];
  if(mDue>0)opts.push(["Trả tháng này",mDue]);
  if(due>0&&due!==mDue)opts.push(["Trả hết nợ",due]);
  opts.push(["4 buổi",4*PRICE],["8 buổi",8*PRICE]);
  $("quick").innerHTML=opts.map(([t,v])=>`<button type="button" class="chip" data-v="${v}">${t} · ${fmt(v)}</button>`).join("");

  prevPaid=paidSet; justMarked=null; firstRender=false;
}
/* số đếm lên: mỗi ô chỉ chạy một hiệu ứng, bắt đầu từ số đang hiện; mốc thời gian lấy từ khung hình đầu
   (khung hình có thể mang mốc sớm hơn performance.now(), trước đây làm tiến độ âm nên hiện số âm / vượt quá) */
const counters=new WeakMap();
function countTo(el,target,f){
  const c=counters.get(el)||{shown:0,raf:0}; counters.set(el,c);
  if(c.raf){cancelAnimationFrame(c.raf);c.raf=0}
  const from=c.shown;
  if(from===target||quietRender||matchMedia("(prefers-reduced-motion: reduce)").matches){c.shown=target;el.textContent=f(target);return}
  let t0=null;
  const step=t=>{if(t0===null)t0=t;const p=Math.min(1,Math.max(0,(t-t0)/550)),e=1-Math.pow(1-p,3),v=from+(target-from)*e;
    if(p<1){c.shown=v;el.textContent=f(f===fmt?Math.round(v/1000)*1000:Math.round(v));c.raf=requestAnimationFrame(step)}
    else{c.raf=0;c.shown=target;el.textContent=f(target)}};
  c.raf=requestAnimationFrame(step);
}
function toast(msg,ms){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("show"),ms||2300)}

