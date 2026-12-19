/* ---------- homework fine tracker ---------- */
function renderFines(studied,allFined,mStudied,mFined){
  const sumM=a=>a.reduce((t,k)=>t+fineMoney(k),0);
  $("fmDays").textContent=mFined.length;$("fmMoney").textContent=fmt(sumM(mFined));
  $("faDays").textContent=allFined.length;$("faMoney").textContent=fmt(sumM(allFined));
  const alt=allFined.flatMap(altItems), pend=alt.filter(i=>!i.done).length;
  $("fAlt").innerHTML=alt.length?`<span>✍️ Hình phạt khác: <b>${pend}</b> chưa làm · <b>${alt.length-pend}</b> đã làm</span>`:"";
  $("fAlt").className="falt"+(pend?" pend":"");
  const rate=studied.length?Math.round((studied.length-allFined.length)/studied.length*100):null;
  $("fRate").textContent=rate===null?"–":rate+"%";
  $("fBar").style.width=(rate??0)+"%";
  $("fBar").style.background=rate===null||rate>=80?"linear-gradient(90deg,#7fd39a,#4fae6a)":rate>=60?"linear-gradient(90deg,#ffd27a,#f0a53c)":"linear-gradient(90deg,#ff9b9b,#e5484d)";
  let streak=0;for(let i=studied.length-1;i>=0&&!isFined(studied[i]);i--)streak++;
  const st=$("fStreak");
  if(!studied.length){st.className="fstreak";st.textContent="Chưa có buổi học nào."}
  else if(streak===0){st.className="fstreak bad";st.textContent="Buổi gần nhất bị phạt. Buổi sau làm BTVN kỹ hơn nhé Tài, cố lên! 頑張って!"}
  else{st.className="fstreak good";st.textContent=`🌸 ${streak} buổi liên tiếp làm BTVN tốt${streak>=5?". Quá giỏi!":", giữ vững nhé!"}`}
  $("fListH").textContent=`Ngày bị phạt trong tháng ${view.m+1}`;
  $("fList").innerHTML=mFined.length?[...mFined].reverse().map(k=>{const dt=new Date(k+"T00:00"),f=fineOf(k),m=fineMoney(k);
    const lines=f.items.map((i,ix)=>i.type==="money"?`<span class="fit"><b>💰 Phạt tiền</b><span class="fa">+${fmt(i.amount)}</span></span>`
      :`<span class="fit"><b>${ficon(i.type)} ${esc(i.type)}</b>${i.detail?`<span class="fdt">${esc(i.detail)}</span>`:""}<span class="fdone-b${i.done?" on":""}" role="button" tabindex="0" data-done="${k}|${ix}">${i.done?"✓ Đã làm":"Chưa làm"}</span></span>`).join("");
    return `<li><button type="button" data-k="${k}"><span class="fd"><b>${dt.getDate()}/${dt.getMonth()+1}</b><span>${WD[dt.getDay()].replace("Thứ ","T.").replace("Chủ nhật","CN")}</span></span><span class="fr">${lines}${f.reason?`<i>Lý do: ${esc(f.reason)}</i>`:""}</span></button></li>`}).join("")
    :(mStudied.length?esCard(5,"Tháng này chưa bị phạt buổi nào","Tuyệt vời! Giữ vững nhé 🎉"):esCard(1,"Tháng này chưa có buổi học nào","Ngày bị phạt BTVN sẽ hiện ở đây."));
}
$("fList").addEventListener("click",e=>{
  const d=e.target.closest("[data-done]");
  if(d&&!canEdit){e.stopPropagation();return}
  if(d){e.stopPropagation();const [k,ix]=d.dataset.done.split("|"),f=fineOf(k),it=f.items[Number(ix)];if(!it)return;it.done=!it.done;state.fines[k]=f;render();persist();toast(it.done?`Đã hoàn thành: ${it.type} 👍`:`Đánh dấu chưa làm: ${it.type}`);return}
  const b=e.target.closest("button[data-k]");if(b)openDay(b.dataset.k)});

