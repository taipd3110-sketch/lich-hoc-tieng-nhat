/* ---------- phiên âm Latin (Hepburn) và giọng đọc ---------- */
const RO=(()=>{const m={},rows="あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をo んn がga ぎgi ぐgu げge ごgo ざza じji ずzu ぜze ぞzo だda ぢji づzu でde どdo ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo ぁa ぃi ぅu ぇe ぉo ゔvu";
  rows.split(" ").forEach(x=>{m[x[0]]=x.slice(1)});return m})();
const RPUN={"。":".","、":",","？":"?","！":"!","・":" · ","～":"~","「":"“","」":"”","（":"(","）":")","　":" "};
const hira=t=>t.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
function romaWord(w){
  const k=hira(w);let out="",i=0;
  while(i<k.length){
    const c=k[i],n=k[i+1];
    if(c==="っ"){const nx=RO[n]||"";out+=nx?(nx.startsWith("ch")?"t":nx[0]):"!";i++;continue}
    if(c==="ー"){const v=out.match(/[aiueo](?=[^aiueo]*$)/);out+=v?v[0]:"-";i++;continue}
    if(c==="ん"){out+=/^[aiueoy]/.test(RO[n]||"")?"n'":"n";i++;continue}
    let r=RO[c];
    if(r==null){out+=RPUN[c]??c;i++;continue}
    if(n&&"ゃゅょ".includes(n)){const y={ゃ:"a",ゅ:"u",ょ:"o"}[n];r=/^(sh|ch|j)/.test(r)?r.slice(0,-1)+y:r.slice(0,-1)+"y"+y;i+=2;out+=r;continue}
    if(n&&"ぁぃぅぇぉ".includes(n)&&r.length>1){r=r.slice(0,-1).replace(/^(sh|ch|j|f|ts)$/,"$1")+RO[n];i+=2;out+=r;continue}
    out+=r;i++;
  }
  return out;
}
/* đổi cả câu sang romaji: tách trợ từ và です ở cuối cụm cho dễ đọc; は/へ làm trợ từ đọc wa/e */
const RKEEP=new Set(["とても","いつも","どうも","なかなか","にぎやか","しずか","いかが","おくに","くに","おかね","くだもの","たべもの","のみもの","たてもの","きもの","もの","しごと","こども","おとうと","いもうと","ふるさと","めがね","いなか","おなか","えいが","ふつか","むいか","なのか","ようか","ここのか","とおか","はつか","じんじゃ","えーと","ひと","おかげさまで","しんおおさか"]);
const RKEEP_END=["もの","ひと","にぎやか","しずか","とても","いつも","おなか"];
const RPAIR={"では":"de wa","には":"ni wa","とは":"to wa","へは":"e wa","では、":"de wa,"};
const RTAIL=["さん","から","まで","です","でした","じゃ","は","へ","を","の","も","と","で","に","が","か","ね","よ"];
function romaChunk(core){
  const parts=[];let c=core,guard=0;
  while(guard++<4&&!c.endsWith("\u0002")){if(!c.includes("\u0002")&&(RKEEP.has(c)||RKEEP_END.some(w=>c.endsWith(w))))break;const t=RTAIL.find(x=>c.endsWith(x)&&c.replace(/[\u0001\u0002]/g,"").length-x.length>=2&&!/[っッ]$/.test(c.slice(0,-x.length)));if(!t)break;parts.unshift(t);c=c.slice(0,-t.length)}
  return [romaWord(c.replace(/[\u0001\u0002]/g,"")),...parts.map(x=>x==="は"?"wa":x==="へ"?"e":x==="さん"?"-san":romaWord(x))].join(" ").replace(/ -san/g,"-san");
}
function roma(t){
  t=t.replace(/[０-９]/g,d=>String.fromCharCode(d.charCodeAt(0)-0xFEE0)).replace(/([A-Z]{2,}|[A-Za-z]{3,})(?=[ぁ-ゖァ-ヺ一-龯\u0001])/g,"$1 ").replace(/\u0002([はへをがもにでと])(?=お?\u0001)/g,"\u0002 $1 ");
  return t.split(/(\s+|[、。？！「」（）・])/).filter(x=>x!=="").map(ch=>/^\s+$/.test(ch)?" ":/^[、。？！「」（）・]$/.test(ch)?(RPUN[ch]||ch)+(/[、。？！]/.test(ch)?" ":""):ch==="は"?"wa":ch==="へ"?"e":RPAIR[ch]||romaChunk(ch)).join("").replace(/ +/g," ").replace(/ ([.,?!”)])/g,"$1").replace(/“ /g,"“").replace(/([a-z0-9])“/g,"$1 “").replace(/”([a-z])/g,"” $1").replace(/([.?!])([a-z])/g,"$1 $2").trim();
}
const kanaOf=t=>t.replace(/([一-龯々〆ヵヶ]+)\{([^}]+)\}/g,"\u0001$2\u0002");
const plainOf=t=>t.replace(/\{[^}]+\}/g,"");
/* giọng đọc: đọc theo furigana (kana) để máy không đọc sai âm Hán */
const spOf=t=>String(t).replace(/([一-龯々〆ヵヶ]+)\{([^}]+)\}/g,"$2").replace(/\{[^}]+\}/g,"").replace(/・/g," ");
/* chọn giọng: ưu tiên giọng nữ, giọng chất lượng cao; người dùng có thể tự chọn */
const VS={ja:"",vi:"",pitch:1.1};
try{Object.assign(VS,JSON.parse(localStorage.getItem("jp-voice")||"{}"))}catch(e){}
VS.pitch=Math.min(1.2,Math.max(.95,Number(VS.pitch)||1.1));
const saveVS=()=>{try{localStorage.setItem("jp-voice",JSON.stringify(VS))}catch(e){}};
const JA_F=/nanami|aoi|mayu|shiori|kyoko|o-?ren|haruka|ayumi|mizuki|sayaka|hikari|google|female|女/i, JA_M=/otoya|hattori|ichiro|keita|daichi|naoki|male|男/i;
const VI_F=/linh|hoaimy|hoai my|google|female|nữ/i, VI_M=/\ban\b|namminh|nam minh|male|nam\b/i;
const QUAL=/natural|neural|online|premium|enhanced|nâng cao/i;
const voicesOf=re=>{try{return speechSynthesis.getVoices().filter(x=>re.test(x.lang.replace("_","-")))}catch(e){return []}};
const rankV=(v,F,M)=>(F.test(v.name)&&!M.test(v.name)?4:0)+(QUAL.test(v.name)?3:0)+(/nanami|google|kyoko|linh|hoaimy/i.test(v.name)?1:0)-(M.test(v.name)?5:0)+(v.localService===false?.5:0);
const isFemale=(v,F,M)=>F.test(v.name)&&!M.test(v.name);
let jaVoice=null;
function pickVoice(){const v=voicesOf(/^ja/i);jaVoice=v.find(x=>x.name===VS.ja)||v.slice().sort((a,b)=>rankV(b,JA_F,JA_M)-rankV(a,JA_F,JA_M))[0]||null;vpFill()}
try{pickVoice();speechSynthesis.addEventListener("voiceschanged",pickVoice)}catch(e){}
let sayBtn=null, curU=null;
function sayMsg(m){toast(m,5500)}
function say(text,btn){
  const ss=window.speechSynthesis;
  if(!ss||!window.SpeechSynthesisUtterance){sayMsg("Trình duyệt này không hỗ trợ giọng đọc. Thử mở bằng Safari hoặc Chrome nhé");return}
  const t=spOf(text).replace(/[っッ](?=$|[、。！？!?\s」])/g,"！").replace(/[\/／]/g,"、").replace(/^(.*?)\s*[\[［]([\u3040-\u30ff\u4e00-\u9fff〜～~・ 　ー]+)[\]］]\s*$/,(m0,h,b)=>/[〜～~]/.test(b)&&h.trim()?b.replace(/[〜～~]/,h.trim()):h.trim()+b).replace(/\s*[\[［(（]([^\]］)）]*)[\]］)）]/g,(m0,x)=>/^[\u3040-\u30ff\u4e00-\u9fff・ 　ー〜～~]+$/.test(x.trim())?"、"+x.trim():"").replace(/[～~〜]/g,"").trim();if(!t)return;
  if(LP)lpStop();
  if(sayBtn)sayBtn.classList.remove("on");
  if(!jaVoice)pickVoice();
  const u=new SpeechSynthesisUtterance(t);curU=u;
  u.lang="ja-JP";u.rate=.85;u.volume=1;u.pitch=VS.pitch;try{if(jaVoice)u.voice=jaVoice}catch(e){}
  sayBtn=btn||null;if(btn)btn.classList.add("on");
  let started=false;
  const end=()=>{if(btn)btn.classList.remove("on")};
  u.onstart=()=>{started=true};u.onend=end;
  u.onerror=ev=>{end();if(curU===u&&!/interrupted|canceled/.test(ev.error||""))sayMsg(ev.error==="not-allowed"?"Trình duyệt chặn âm thanh, chạm lại nút 🔊 lần nữa nhé":"Không phát được giọng đọc ("+(ev.error||"lỗi")+"). Máy có thể chưa có giọng tiếng Nhật")};
  const go=()=>{try{ss.resume();ss.speak(u)}catch(e){end();sayMsg("Không phát được giọng đọc trên trình duyệt này")}};
  /* Chrome đôi khi bỏ mất câu nói ngay sau cancel(), nên đợi một nhịp nếu đang đọc dở */
  if(ss.speaking||ss.pending){ss.cancel();setTimeout(go,80)}else go();
  setTimeout(()=>{if(!started&&curU===u){end();
    const hasVoices=(()=>{try{return speechSynthesis.getVoices().length}catch(e){return 0}})();
    sayMsg(!jaVoice&&hasVoices?"Máy chưa có giọng tiếng Nhật. Vào Cài đặt › Trợ năng › Nội dung được đọc › Giọng nói để tải giọng Japanese":"Chưa nghe thấy? Tăng âm lượng và tắt chế độ im lặng (nút gạt bên hông iPhone) rồi bấm lại nhé")}},3000);
}
/* ---------- đọc hàng loạt ---------- */
const LPS={vi:true,loop:false,rate:.85};
try{Object.assign(LPS,JSON.parse(localStorage.getItem("jp-lp")||"{}"))}catch(e){}
let LP=null, viVoice=null;
function pickVi(){const v=voicesOf(/^vi/i);viVoice=v.find(x=>x.name===VS.vi)||v.slice().sort((a,b)=>rankV(b,VI_F,VI_M)-rankV(a,VI_F,VI_M))[0]||null;vpFill()}
try{pickVi();speechSynthesis.addEventListener("voiceschanged",pickVi)}catch(e){}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function speakP(text,lang,rate){return new Promise(res=>{
  const t=spOf(text).replace(/[っッ](?=$|[、。！？!?\s」])/g,"！").replace(/[\/／]/g,"、").replace(/^(.*?)\s*[\[［]([\u3040-\u30ff\u4e00-\u9fff〜～~・ 　ー]+)[\]］]\s*$/,(m0,h,b)=>/[〜～~]/.test(b)&&h.trim()?b.replace(/[〜～~]/,h.trim()):h.trim()+b).replace(/\s*[\[［(（]([^\]］)）]*)[\]］)）]/g,(m0,x)=>/^[\u3040-\u30ff\u4e00-\u9fff・ 　ー〜～~]+$/.test(x.trim())?"、"+x.trim():"").replace(/[～~〜]/g,"").trim();if(!t)return res(true);
  const ja=/^ja/.test(lang);if(!ja&&!viVoice){if(!viVoice)pickVi();if(!viVoice)return res("skip")}
  const u=new SpeechSynthesisUtterance(t);curU=u;u.lang=lang;u.rate=rate;u.volume=1;u.pitch=ja?VS.pitch:1;
  const v=/^ja/.test(lang)?jaVoice:viVoice;try{if(v)u.voice=v}catch(e){}
  let st=false,done=false;const fin=ok=>{if(!done){done=true;res(ok)}};
  u.onstart=()=>{st=true};u.onend=()=>fin(true);u.onerror=ev=>fin(/interrupted|canceled/.test(ev.error||"")?null:false);
  try{speechSynthesis.resume();speechSynthesis.speak(u)}catch(e){fin(false)}
  setTimeout(()=>{if(!st)fin(false)},4000);
})}
function lpItems(scope){
  if(scope==="g")return [...$("lkGram").querySelectorAll(".geg")].map(el=>({jp:el.dataset.jp,vi:el.dataset.vi,el}));
  if(scope==="n")return [...$("nChart").querySelectorAll("[data-jp]")].map(el=>({jp:el.dataset.jp,vi:el.dataset.vi,el}));
  if(scope==="d")return [...$("lkDlg").querySelectorAll(".dl")].map(el=>({jp:el.dataset.jp,vi:el.dataset.vi,el}));
  const v=lsVocab(lsN);
  if(!$("fcWrap").hidden){if(!fcOrder)fcOrder=v.map((_,i)=>i);return fcOrder.map(k=>({jp:v[k][1]||v[k][0],vi:v[k][2],fc:true}))}
  return [...$("lkVocab").querySelectorAll("[data-jp]")].map(el=>({jp:el.dataset.jp,vi:el.dataset.vi,el}));
}
function lpMark(el){
  document.querySelectorAll(".playing").forEach(x=>x.classList.remove("playing"));
  if(el){el.classList.add("playing");const r=el.getBoundingClientRect();if(r.top<90||r.bottom>innerHeight-40)el.scrollIntoView({block:"center",behavior:RM?"auto":"smooth"})}
}
function lpUI(){
  document.querySelectorAll(".lsplay").forEach(bar=>{
    const on=!!LP&&LP.scope===bar.dataset.scope;
    bar.classList.toggle("on",on);
    bar.querySelector(".lp-go").innerHTML=on?"⏹ Dừng đọc":({g:"▶ Đọc tất cả câu ví dụ",d:"▶ Đọc cả đoạn hội thoại",n:"▶ Đọc tất cả số"}[bar.dataset.scope]||"▶ Đọc tất cả");
    bar.querySelector(".lp-vi").checked=LPS.vi;bar.querySelector(".lp-loop").checked=LPS.loop;bar.querySelector(".lp-rate").value=String(LPS.rate);
    if(!on)bar.querySelector(".lp-st").textContent="";
  });
}
function lpStop(){if(!LP)return;LP.stop=true;LP=null;try{speechSynthesis.cancel()}catch(e){}lpMark(null);lpUI()}
async function lpPlay(scope){
  if(LP){const same=LP.scope===scope;lpStop();if(same)return}
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){sayMsg("Trình duyệt này không hỗ trợ giọng đọc. Thử mở bằng Safari hoặc Chrome nhé");return}
  if(!jaVoice)pickVoice();if(!viVoice)pickVi();
  if(LPS.vi&&!viVoice&&!lpPlay.warned){lpPlay.warned=1;toast("Máy chưa có giọng tiếng Việt nên chỉ đọc tiếng Nhật. Bấm 🎙️ Giọng để xem cách cài thêm",5000)}
  if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();await wait(80)}
  const run=LP={scope,stop:false};lpUI();
  const items=lpItems(scope), fc=scope==="v"&&!$("fcWrap").hidden, st=document.querySelector(`.lsplay[data-scope="${scope}"] .lp-st`);
  let i=fc?fcI:0;
  do{
    for(;i<items.length;i++){
      if(run.stop)break;
      const it=items[i];
      if(fc){fcI=i;fcFlip=false;fcRender();lpMark($("fcCard"))}else lpMark(it.el);
      st.textContent=`${i+1}/${items.length}`;
      const ok=await speakP(it.jp,"ja-JP",LPS.rate);
      if(run.stop)break;
      if(ok===false){sayMsg("Chưa nghe thấy? Tăng âm lượng, tắt chế độ im lặng (iPhone) và kiểm tra máy đã có giọng tiếng Nhật chưa");run.stop=true;break}
      if(LPS.vi){
        if(fc){fcFlip=true;$("fcCard").classList.add("flip")}
        await wait(300);if(run.stop)break;
        if(viVoice){await speakP(it.vi,"vi-VN",Math.min(1.1,LPS.rate+.1));if(run.stop)break}else await wait(700);
      }
      await wait(fc?900:550);
    }
    i=0;
  }while(LPS.loop&&!run.stop);
  if(LP===run){LP=null;lpMark(null);lpUI()}
}
document.addEventListener("click",e=>{const b=e.target.closest(".lp-go");if(b)lpPlay(b.closest(".lsplay").dataset.scope)});
document.addEventListener("change",e=>{
  const bar=e.target.closest(".lsplay");if(!bar)return;
  if(e.target.classList.contains("lp-vi"))LPS.vi=e.target.checked;
  if(e.target.classList.contains("lp-loop"))LPS.loop=e.target.checked;
  if(e.target.classList.contains("lp-rate"))LPS.rate=Number(e.target.value);
  try{localStorage.setItem("jp-lp",JSON.stringify(LPS))}catch(err){}
  lpUI();
});

/* bảng chọn giọng */
function vpFill(){try{vpFill0()}catch(e){}}
function vpFill0(){
  const pj=document.getElementById("vpJa");if(!pj||typeof viVoice==="undefined")return;
  const opt=(list,cur,F,M)=>list.map(v=>`<option value="${esc(v.name)}"${cur&&v.name===cur.name?" selected":""}>${isFemale(v,F,M)?"♀ ":JA_M.test(v.name)||VI_M.test(v.name)?"♂ ":""}${esc(v.name)}${QUAL.test(v.name)?" ✨":""}</option>`).join("");
  const ja=voicesOf(/^ja/i).sort((a,b)=>rankV(b,JA_F,JA_M)-rankV(a,JA_F,JA_M)), vi=voicesOf(/^vi/i).sort((a,b)=>rankV(b,VI_F,VI_M)-rankV(a,VI_F,VI_M));
  pj.innerHTML=ja.length?opt(ja,jaVoice,JA_F,JA_M):`<option>Máy chưa có giọng tiếng Nhật</option>`;pj.disabled=!ja.length;
  const pv=$("vpVi");pv.innerHTML=vi.length?opt(vi,viVoice,VI_F,VI_M):`<option>Máy chưa có giọng tiếng Việt</option>`;pv.disabled=!vi.length;
  $("vpViNote").hidden=!!vi.length;$("vpJaNote").hidden=!!ja.length;
  $("vpPitch").value=VS.pitch;$("vpPitchV").textContent=VS.pitch<1.05?"Bình thường":VS.pitch<1.15?"Dễ thương":"Cao (có thể hơi rè)";
}
const DLG={};
function dlgOpen(el){if(el.hidden)DLG[el.id]=document.activeElement;el.hidden=false;const f=el.querySelector(".vp-x")||el.querySelector("button,select,input");setTimeout(()=>{if(f&&!el.hidden)f.focus({preventScroll:true})},40)}
function dlgClose(el){if(el.hidden)return;el.hidden=true;const o=DLG[el.id];if(o&&o.isConnected&&o.focus)o.focus({preventScroll:true})}
document.addEventListener("keydown",e=>{const d=[...document.querySelectorAll(".vpanel[role=dialog]")].find(x=>!x.hidden);if(!d)return;
  if(e.key==="Escape"){dlgClose(d);return}if(e.key!=="Tab")return;
  const fs=[...d.querySelectorAll('button,select,input,textarea,a[href],[tabindex]:not([tabindex="-1"])')].filter(x=>!x.disabled&&x.getClientRects().length);if(!fs.length)return;
  const a=fs[0],z=fs[fs.length-1];if(!d.contains(document.activeElement)){e.preventDefault();a.focus()}else if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
function vpOpen(){pickVoice();pickVi();vpFill();dlgOpen($("vPanel"));$("vPanel").classList.remove("vin");void $("vPanel").offsetWidth;$("vPanel").classList.add("vin")}
function vpClose(){dlgClose($("vPanel"))}
document.addEventListener("click",e=>{if(e.target.closest(".lp-voice"))vpOpen()});
$("vpClose").onclick=vpClose;$("vPanel").addEventListener("click",e=>{if(e.target===$("vPanel"))vpClose()});
$("vpJa").onchange=e=>{VS.ja=e.target.value;saveVS();pickVoice();say("こんにちは、タイさん。いっしょに がんばりましょう！")};
$("vpVi").onchange=e=>{VS.vi=e.target.value;saveVS();pickVi();speakP("Xin chào Tài, cùng cố gắng nhé!","vi-VN",1)};
$("vpPitch").oninput=e=>{VS.pitch=Number(e.target.value);saveVS();vpFill()};
$("vpPitch").onchange=()=>say("がんばって！");
$("vpTryJa").onclick=e=>say("こんにちは、タイさん。いっしょに がんばりましょう！",e.currentTarget);
$("vpTryVi").onclick=()=>{if(!viVoice){sayMsg("Máy chưa có giọng tiếng Việt");return}speakP("Xin chào Tài, cùng cố gắng nhé!","vi-VN",1)};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("vPanel").hidden)vpClose()});

/* romaji nhỏ ngay sau mỗi cụm chữ Nhật trong phần giải thích */
const romaOne=f=>{const k=kanaOf(f).replace(/[\u0001\u0002]/g,"").trim();return k==="は"?"wa":k==="へ"?"e":k==="を"?"o":roma(kanaOf(f))};
function addRomaji(root){root.querySelectorAll(".jr:not([data-r])").forEach(el=>{el.dataset.r=1;const r=romaOne(el.dataset.f||el.textContent);if(r&&/[a-z]/.test(r))el.insertAdjacentHTML("afterend",`<small class="rmi">${esc(r)}</small>`)})}
/* nút cài app (PWA) */
let instEvt=null;
const isStandalone=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();instEvt=e});
addEventListener("appinstalled",()=>{instEvt=null;toast("Đã cài app 🎉 Mở từ màn hình chính nhé",4000)});
if(!isStandalone())$("installBtn").hidden=false;
function instShow(title,steps,tip){
  $("instT").textContent=title;
  $("instBody").innerHTML=`<ol class="inst-steps">${steps.map(x=>`<li>${x}</li>`).join("")}</ol>${tip?`<p class="vp-tip">${tip}</p>`:""}`;
  dlgOpen($("instPanel"));$("instPanel").classList.remove("vin");void $("instPanel").offsetWidth;$("instPanel").classList.add("vin");
}
function instAndroidGuide(){
  const ua=navigator.userAgent, android=/Android/.test(ua), samsung=/SamsungBrowser/.test(ua);
  if(!android)return instShow("Cài app cho Android",["Mở điện thoại Android, vào Chrome và mở trang:<br><b>taipd3110-sketch.github.io/lich-hoc-tieng-nhat</b>","Bấm nút <b>Android</b> trên trang đó để cài."],"Nút này cần bấm trên chính điện thoại Android.");
  if(samsung)return instShow("Cài app cho Android",["Bấm menu <b>☰</b> ở góc dưới.","Chọn <b>Thêm trang vào</b> → <b>Màn hình chờ</b>."],"Hoặc mở trang bằng Chrome để cài nhanh hơn.");
  instShow("Cài app cho Android",["Bấm menu <b>⋮</b> ở góc trên bên phải của Chrome.","Chọn <b>Cài đặt ứng dụng</b> hoặc <b>Thêm vào màn hình chính</b> → <b>Cài đặt</b>.","Nếu chưa thấy mục này: tải lại trang 1–2 lần rồi thử lại."],"Sau khi cài, app có icon riêng, mở toàn màn hình và dùng chung dữ liệu với web.");
}
function instIOSGuide(){
  instShow(" App cho iOS",["Bản app iOS <b>đang được chuẩn bị</b>, sẽ có trong thời gian tới.","Trong lúc chờ, trên iPhone/iPad bạn có thể mở trang bằng <b>Safari</b> → nút <b>Chia sẻ</b> ⬆️ → <b>Thêm vào MH chính</b> để dùng như app."],"Dữ liệu vẫn đồng bộ với web.");
}
$("instAndroid").onclick=async()=>{if(instEvt&&/Android/.test(navigator.userAgent)){instEvt.prompt();const r=await instEvt.userChoice.catch(()=>({}));instEvt=null;if(r&&r.outcome==="accepted")toast("Đang cài app… 🎉",3000)}else instAndroidGuide()};
$("instIOS").onclick=instIOSGuide;
$("instClose").onclick=()=>dlgClose($("instPanel"));$("instPanel").addEventListener("click",e=>{if(e.target===$("instPanel"))dlgClose($("instPanel"))});
const sayBtnHtml=(text,label)=>`<button type="button" class="say" data-say="${esc(text)}" aria-label="${label||"Nghe phát âm"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="w1" d="M16 8.5a5 5 0 0 1 0 7"/><path class="w2" d="M18.5 6a8.5 8.5 0 0 1 0 12"/></svg></button>`;
document.addEventListener("click",e=>{const b=e.target.closest(".say");if(!b)return;e.stopPropagation();e.preventDefault();say(b.dataset.say,b)},true);

