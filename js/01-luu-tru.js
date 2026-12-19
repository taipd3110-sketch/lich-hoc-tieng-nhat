const PRICE=250000;
const $=id=>document.getElementById(id);
const fmt=n=>n.toLocaleString("vi-VN")+"đ";
const pad=n=>String(n).padStart(2,"0");
const key=(y,m,d)=>`${y}-${pad(m+1)}-${pad(d)}`;
const esc=s=>s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const now=new Date();
const todayKey=key(now.getFullYear(),now.getMonth(),now.getDate());
let view={y:now.getFullYear(),m:now.getMonth()};
let canEdit=true;
const HINT_EDIT="Chạm vào một ngày để đánh dấu đã học, viết ghi chú và ghi phạt nếu làm bài tập về nhà chưa tốt.";
const HINT_RO="Chạm vào ngày có vòng tròn để xem ghi chú và tình hình buổi học.";
function applyRO(){document.body.classList.toggle("ro",!canEdit);$("calHint").textContent=canEdit?HINT_EDIT:HINT_RO;
  try{lsSync()}catch(e){}
}
const DEF_FTYPES=["Chép phạt","Học thuộc thêm","Làm thêm bài tập"];
let state={days:{},payments:[],notes:{},quiz:{},fines:{},fineTypes:[...DEF_FTYPES],lessons:{}};
let prevPaid=new Set(), justMarked=null, firstRender=true;
const KAN=["一月","二月","三月","四月","五月","六月","七月","八月","九月","十月","十一月","十二月"];
const WD=["Chủ nhật","Thứ hai","Thứ ba","Thứ tư","Thứ năm","Thứ sáu","Thứ bảy"];
const WDJ=["日曜日","月曜日","火曜日","水曜日","木曜日","金曜日","土曜日"];
const TAGS=["📖 Từ vựng","✍️ Ngữ pháp","🗣️ Hội thoại","🈷️ Kanji","📝 Bài tập về nhà","🎧 Nghe"];

/* ---------- storage: Firebase (Google sign-in) with browser storage as backup ---------- */
let FIREBASE_CONFIG=null;
let ref=null, saving=Promise.resolve(), fbUser=null;
const norm=d=>({days:{...(d.days||{})},payments:[...(d.payments||[])],notes:{...(d.notes||{})},quiz:{...(d.quiz||{})},fines:{...(d.fines||{})},fineTypes:Array.isArray(d.fineTypes)&&d.fineTypes.length?[...d.fineTypes]:[...DEF_FTYPES],lessons:{...(d.lessons||{})}});
function loadLocal(){try{const s=JSON.parse(localStorage.getItem("jp-lich")||"null");if(s&&s.days)state=norm(s)}catch(e){}}
function saveLocal(){if(!canEdit)return;try{localStorage.setItem("jp-lich",JSON.stringify(state))}catch(e){}}
const OWNER_EMAIL="taipd3110@gmail.com", PUBLIC_DOC="lich/tai", PRIVATE_DOC="rieng/tai";
let privRef=null;
const hasData=d=>Object.keys(d.days||{}).length||(d.payments||[]).length||Object.keys(d.notes||{}).length;
function persist(){
  if(!canEdit)return;
  saveLocal();
  if(!ref)return;
  const snap=JSON.parse(JSON.stringify(state));
  $("sync").textContent="Đang lưu…";
  saving=saving.then(()=>ref.set(snap)).then(()=>{$("sync").textContent="Đã lưu lên đám mây ✓"}).catch(()=>{$("sync").textContent="Chưa lưu được lên đám mây, dữ liệu vẫn giữ trên máy này."});
}
loadLocal();
function showAcct(){
  const on=!!fbUser, owner=on&&fbUser.email===OWNER_EMAIL;
  canEdit=owner||!FIREBASE_CONFIG;applyRO();
  $("btnLogin").hidden=on||!FIREBASE_CONFIG;$("btnLogout").hidden=!on;
  $("loginBar").hidden=owner||!FIREBASE_CONFIG;
  $("loginMsg").textContent=on?"Tài khoản này chỉ được xem lịch. Chỉ Tài mới chỉnh sửa được.":"Bạn đang xem lịch học tiếng Nhật của Tài. Chỉ Tài mới chỉnh sửa được.";$("loginMsg").innerHTML=`${on?"":bico("eye","bt-in")}<span class="lm-l">${esc($("loginMsg").textContent)}</span><span class="lm-s">${on?"Tài khoản này chỉ được xem":"Đang xem lịch của Tài (chỉ xem)"}</span>`;
  $("loginBtn2").hidden=on;
  $("acctWho").textContent=on?`Đang đăng nhập: ${fbUser.email||fbUser.displayName||"tài khoản Google"}${owner?" (chủ lịch, được chỉnh sửa)":" (chỉ xem)"}`:"";
}
/* the Firebase web config lives in firebase-config.txt next to this page (pasted from the Firebase console) */
async function loadCfg(){try{const t=await (await fetch("firebase-config.txt",{cache:"no-store"})).text();const o={};t.replace(/(\w+)\s*:\s*["']([^"']+)["']/g,(_,k,v)=>{o[k]=v});return o.apiKey&&o.projectId?o:null}catch(e){return null}}
(async()=>{
FIREBASE_CONFIG=await loadCfg();
if(!FIREBASE_CONFIG||!window.firebase){
  $("sync").textContent="Đang lưu trên trình duyệt này (chưa kết nối Firebase).";
  showAcct();
}else{
  firebase.initializeApp(FIREBASE_CONFIG);
  const auth=firebase.auth(), fs=firebase.firestore();
  /* everyone reads the public calendar; only the owner gets a write reference */
  const pub=fs.doc(PUBLIC_DOC);
  let cloudExists=null, localSnapshot=hasData(state)?JSON.parse(JSON.stringify(state)):null;
  canEdit=false;applyRO();showAcct();
  $("sync").textContent="Đang tải lịch…";
  pub.onSnapshot(snap=>{
    cloudExists=snap.exists;
    if(snap.exists){state=norm(snap.data());saveLocal();renderQuiet();qStats();$("sync").textContent=canEdit?"Đã đồng bộ với đám mây ✓":"Đang xem bản mới nhất ✓"}
    else{if(!canEdit){state=norm({});renderQuiet();qStats()}$("sync").textContent="Lịch chưa có dữ liệu trên đám mây."}
    maybeSeed();
  },()=>{$("sync").textContent="Không tải được lịch. Thử tải lại trang."});
  function maybeSeed(){ /* first owner sign-in: upload what this browser already has */
    if(canEdit&&ref&&cloudExists===false&&localSnapshot){state=norm(localSnapshot);localSnapshot=null;renderQuiet();qStats();persist()}
  }
  auth.onAuthStateChanged(u=>{
    fbUser=u;showAcct();
    ref=canEdit&&u?pub:null;
    /* chuyển phần Bài học từng để ở kho riêng về lại bản công khai, rồi xóa kho riêng */
    if(canEdit&&u&&!privRef){
      privRef=fs.doc(PRIVATE_DOC);
      const go=()=>{if(cloudExists===null)return setTimeout(go,300); /* đợi tải xong bản công khai */
      privRef.get().then(sn=>{
        if(!sn.exists)return;
        const L=(sn.data()||{}).lessons||{};
        if(Object.keys(L).length){state.lessons={...L,...(state.lessons||{})};for(const k in L)state.lessons[k]={...L[k],...((state.lessons||{})[k]||{}),mine:[...((L[k]||{}).mine||[])]};persist();lsSync()}
        return privRef.delete();
      }).catch(()=>{})};go();
    }
    if(canEdit)$("sync").textContent="Đã đăng nhập, bạn có thể chỉnh sửa ✓";
    renderQuiet();maybeSeed();
  });
  const login=()=>{const pv=new firebase.auth.GoogleAuthProvider();
    auth.signInWithPopup(pv).catch(e=>{
      if(/popup-blocked|operation-not-supported|web-storage/.test(e.code||""))auth.signInWithRedirect(pv);
      else if(!/popup-closed|cancelled-popup/.test(e.code||""))toast("Đăng nhập chưa được: "+(e.code||e.message));
    })};
  $("btnLogin").onclick=login;$("loginBtn2").onclick=login;
  $("btnLogout").onclick=()=>auth.signOut();
}
})();
/* backup: export / import a JSON file */
$("btnExport").onclick=()=>{
  const blob=new Blob([JSON.stringify({_app:"lich-hoc-tieng-nhat",_exported:todayKey,data:state},null,2)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=`lich-hoc-tieng-nhat-${todayKey}.json`;
  document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);toast("Đã tải file sao lưu");
};
$("btnImport").onclick=()=>$("fileImport").click();
$("fileImport").onchange=async e=>{
  const f=e.target.files[0];e.target.value="";if(!f)return;
  try{
    const j=JSON.parse(await f.text()), d=j.data||j;
    if(!d||typeof d.days!=="object")throw 0;
    if(hasData(state)&&!confirm("Nhập file này sẽ thay toàn bộ dữ liệu hiện tại trên trang. Tiếp tục?"))return;
    state=norm(d);render();qStats();persist();
    toast(`Đã nhập ${Object.keys(state.days).length} buổi học`);
  }catch(err){toast("File không đúng định dạng sao lưu của trang này")}
};

/* ---------- calculation ---------- */
const FINE=50000, FINE_AMTS=[20000,50000,100000];
/* a session's fine is {reason, items:[...]}; each item is money ({type:"money",amount}) or another penalty ({type:"Chép phạt",detail,done}).
   Older saves stored a single item object, or just the reason text (= 50k money fine). */
const normItem=v=>({type:v.type||"money",amount:Number(v.amount)||0,detail:v.detail||"",done:!!v.done});
const normFine=v=>{
  if(v==null)return null;
  if(typeof v==="string")return {reason:v,items:[{type:"money",amount:FINE,detail:"",done:false}]};
  if(Array.isArray(v.items))return {reason:v.reason||"",items:v.items.map(normItem)};
  return {reason:v.reason||"",items:[normItem(v)]};
};
const fineOf=k=>{if(!state.days[k]||state.fines[k]===undefined)return null;const f=normFine(state.fines[k]);return f.items.length?f:null};
const isFined=k=>!!fineOf(k);
const fineMoney=k=>{const f=fineOf(k);return f?f.items.reduce((a,i)=>a+(i.type==="money"?i.amount:0),0):0};
const altItems=k=>{const f=fineOf(k);return f?f.items.filter(i=>i.type!=="money"):[]};
const cost1=k=>PRICE+fineMoney(k);
const ficon=t=>t==="money"?"💰":/chép/i.test(t)?"✍️":/thuộc|học/i.test(t)?"📖":"📝";
const itemLabel=i=>i.type==="money"?`phạt tiền ${fmt(i.amount)}`:i.type+(i.detail?` (${i.detail})`:"");
const fineLabel=f=>f.items.map(itemLabel).join(" + ");
/* payments cover the oldest sessions first; a money fine adds to that session's cost */
function compute(){
  const studied=Object.keys(state.days).filter(k=>state.days[k]).sort();
  const totalPaid=state.payments.reduce((s,p)=>s+p.amount,0);
  const paidSet=new Set();let left=totalPaid;
  for(const k of studied){const c=cost1(k);if(left>=c){left-=c;paidSet.add(k)}else break}
  return {studied,totalPaid,paidSet};
}

