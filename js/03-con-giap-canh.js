/* ---------- 12 con giáp chibi ---------- */
const INK="#3a2d45";
const WHISK=`<g stroke="#6b6280" stroke-width="1.5" stroke-linecap="round"><path d="M40 62 L24 58M40 65 L24 68M80 62 L96 58M80 65 L96 68"/></g>`;
const nos=y=>`<circle cx="55" cy="${y}" r="2" fill="${INK}"/><circle cx="65" cy="${y}" r="2" fill="${INK}"/>`;
const Z=[
 {vn:"Chūta",jn:"チュータ",sp:"Chuột Tý",k:"子",c:"#c3bfd4",mouth:66,
  tail:`<path d="M78 98 C100 100 104 80 92 74" stroke="#f6a9bf" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  back:`<circle cx="32" cy="26" r="14" fill="#c3bfd4" class="ol"/><circle cx="32" cy="26" r="8" fill="#f6c1cf"/><circle cx="88" cy="26" r="14" fill="#c3bfd4" class="ol"/><circle cx="88" cy="26" r="8" fill="#f6c1cf"/>`,
  front:`${WHISK}<ellipse cx="60" cy="61" rx="3.2" ry="2.4" fill="#f28aa5"/>`},
 {vn:"Ushimaru",jn:"うしまる",sp:"Trâu Sửu",k:"丑",c:"#8e9bb8",mouth:73,
  tail:`<path d="M80 96 Q96 100 98 86" stroke="#8e9bb8" stroke-width="3" fill="none"/><circle cx="98" cy="85" r="3.5" fill="#5f6a85"/>`,
  back:`<path d="M38 30 C22 26 18 12 26 6 C29 17 36 21 46 23Z" fill="#f3e7c9" class="ol"/><path d="M82 30 C98 26 102 12 94 6 C91 17 84 21 74 23Z" fill="#f3e7c9" class="ol"/><ellipse cx="26" cy="44" rx="11" ry="6" fill="#8e9bb8" transform="rotate(-20 26 44)" class="ol"/><ellipse cx="94" cy="44" rx="11" ry="6" fill="#8e9bb8" transform="rotate(20 94 44)" class="ol"/>`,
  front:`<path d="M52 24 Q60 16 68 24" stroke="#5f6a85" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="67" rx="17" ry="10" fill="#e9e2d0"/>${nos(66)}`},
 {vn:"Torako",jn:"とらこ",sp:"Hổ Dần",k:"寅",c:"#f8a54a",mouth:68,belly:`<ellipse cx="60" cy="93" rx="12" ry="11" fill="#fff4e6"/>`,
  tail:`<path d="M80 96 C98 98 100 82 94 76" stroke="#f8a54a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M95 88 l5 -2M93 81 l5 -1" stroke="#5a3a2a" stroke-width="2.5"/>`,
  back:`<circle cx="34" cy="26" r="10" fill="#f8a54a" class="ol"/><circle cx="34" cy="26" r="5" fill="#fff4e6"/><circle cx="86" cy="26" r="10" fill="#f8a54a" class="ol"/><circle cx="86" cy="26" r="5" fill="#fff4e6"/>`,
  front:`<g stroke="#5a3a2a" stroke-width="3" stroke-linecap="round"><path d="M60 22 v9M52 24 l3 7M68 24 l-3 7M28 46 h8M29 53 h6M92 46 h-8M91 53 h-6"/></g><ellipse cx="60" cy="65" rx="13" ry="9" fill="#fff4e6"/><ellipse cx="60" cy="60" rx="4" ry="2.8" fill="#5a3a2a"/>`},
 {vn:"Tama",jn:"たま",sp:"Mèo Mão",k:"卯",c:"#f7cf98",mouth:66,
  tail:`<path d="M80 98 C104 98 104 70 92 68" stroke="#f7cf98" stroke-width="6" fill="none" stroke-linecap="round"/>`,
  back:`<path d="M30 38 L32 8 L54 26Z" fill="#f7cf98" class="ol"/><path d="M35 31 L36 15 L47 25Z" fill="#f6b9c6"/><path d="M90 38 L88 8 L66 26Z" fill="#f7cf98" class="ol"/><path d="M85 31 L84 15 L73 25Z" fill="#f6b9c6"/>`,
  front:`<path d="M48 22 Q60 32 72 22 Q60 18 48 22Z" fill="#eea35e"/>${WHISK}<path d="M57 60 L63 60 L60 63.5Z" fill="#f28aa5"/>`},
 {vn:"Ryūta",jn:"りゅうた",sp:"Rồng Thìn",k:"辰",c:"#6fcf9f",mouth:69,belly:`<ellipse cx="60" cy="93" rx="12" ry="12" fill="#fff1c9"/>`,
  tail:`<path d="M80 100 C100 106 110 88 100 80" stroke="#6fcf9f" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M98 76 l8 -2 -3 8Z" fill="#ffd36b"/>`,
  wings:`<path d="M40 82 C26 72 22 86 30 92 C34 88 38 90 40 88Z" fill="#a8e6c6" class="ol"/><path d="M80 82 C94 72 98 86 90 92 C86 88 82 90 80 88Z" fill="#a8e6c6" class="ol"/>`,
  back:`<path d="M42 26 L34 2 L50 21Z" fill="#ffd36b" class="ol"/><path d="M78 26 L86 2 L70 21Z" fill="#ffd36b" class="ol"/><ellipse cx="25" cy="46" rx="10" ry="5" fill="#4fb184" transform="rotate(-25 25 46)"/><ellipse cx="95" cy="46" rx="10" ry="5" fill="#4fb184" transform="rotate(25 95 46)"/>`,
  front:`<path d="M54 22 l6 -6 6 6" fill="#4fb184"/>${nos(63)}<path d="M40 64 q-9 5 -14 -2M80 64 q9 5 14 -2" stroke="#4fb184" stroke-width="2.5" fill="none" stroke-linecap="round"/>`},
 {vn:"Nyoro",jn:"にょろ",sp:"Rắn Tỵ",k:"巳",c:"#b9a0ec",mouth:62,
  coil:`<ellipse cx="60" cy="102" rx="34" ry="11" fill="#b9a0ec" class="ol"/><ellipse cx="60" cy="90" rx="27" ry="10" fill="#b9a0ec" class="ol"/><ellipse cx="60" cy="102" rx="20" ry="4" fill="#d9c9f7"/><ellipse cx="60" cy="90" rx="14" ry="4" fill="#d9c9f7"/>`,
  front:`<circle cx="60" cy="30" r="4.5" fill="#9a7fd6"/><circle cx="48" cy="34" r="2.8" fill="#9a7fd6"/><circle cx="72" cy="34" r="2.8" fill="#9a7fd6"/><path d="M60 69 v7 l-3 3M60 76 l3 3" stroke="#ef5b6a" stroke-width="2" fill="none" stroke-linecap="round"/>`},
 {vn:"Hayate",jn:"はやて",sp:"Ngựa Ngọ",k:"午",c:"#d39a6a",mouth:73,
  tail:`<path d="M80 96 C102 94 104 112 92 114" stroke="#7a4a32" stroke-width="7" fill="none" stroke-linecap="round"/>`,
  back:`<path d="M36 32 L33 8 L51 23Z" fill="#d39a6a" class="ol"/><path d="M39 27 L37 14 L47 23Z" fill="#f2c3a6"/><path d="M84 32 L87 8 L69 23Z" fill="#d39a6a" class="ol"/><path d="M81 27 L83 14 L73 23Z" fill="#f2c3a6"/>`,
  front:`<path d="M44 26 Q48 8 60 18 Q68 4 78 24 Q62 30 44 26Z" fill="#7a4a32"/><ellipse cx="60" cy="68" rx="15" ry="9" fill="#f7e1c8"/>${nos(67)}`},
 {vn:"Meeko",jn:"めえこ",sp:"Dê Mùi",k:"未",c:"#f4eee2",mouth:65,
  back:`<circle cx="28" cy="34" r="11" fill="#e2c9a0" class="ol"/><circle cx="28" cy="34" r="5.5" fill="#cdb084"/><circle cx="92" cy="34" r="11" fill="#e2c9a0" class="ol"/><circle cx="92" cy="34" r="5.5" fill="#cdb084"/><ellipse cx="22" cy="52" rx="10" ry="5" fill="#f4eee2" transform="rotate(-15 22 52)" class="ol"/><ellipse cx="98" cy="52" rx="10" ry="5" fill="#f4eee2" transform="rotate(15 98 52)" class="ol"/>`,
  front:`<g fill="#ffffff" class="ol"><circle cx="47" cy="25" r="8"/><circle cx="60" cy="20" r="9.5"/><circle cx="73" cy="25" r="8"/></g><path d="M55 77 L60 89 L65 77Z" fill="#e6dccb"/><ellipse cx="60" cy="61" rx="3" ry="2.2" fill="#c9a98a"/>`},
 {vn:"Sarusuke",jn:"さるすけ",sp:"Khỉ Thân",k:"申",c:"#b98256",mouth:65,
  tail:`<path d="M80 98 C104 96 102 70 88 74 C82 76 86 85 93 82" stroke="#b98256" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
  back:`<circle cx="26" cy="52" r="11" fill="#b98256" class="ol"/><circle cx="26" cy="52" r="6" fill="#f7d3b0"/><circle cx="94" cy="52" r="11" fill="#b98256" class="ol"/><circle cx="94" cy="52" r="6" fill="#f7d3b0"/>`,
  front:`<path d="M60 40 C50 30 32 38 36 56 C40 74 80 74 84 56 C88 38 70 30 60 40Z" fill="#f7d3b0"/><path d="M56 22 q4 -9 9 -2" stroke="#8a5c3a" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="61" rx="3" ry="2" fill="#8a5c3a"/>`},
 {vn:"Kokko",jn:"こっこ",sp:"Gà Dậu",k:"酉",c:"#fffaf2",mouth:0,feet:"#ffb43a",
  tail:`<path d="M76 92 C86 66 104 70 102 84 C96 80 92 86 96 94Z" fill="#f7a35a" class="ol"/><path d="M80 96 C92 80 106 86 100 98Z" fill="#6fbf8a"/>`,
  wings:`<ellipse cx="40" cy="90" rx="8" ry="12" fill="#f1e6d6" class="ol"/><ellipse cx="80" cy="90" rx="8" ry="12" fill="#f1e6d6" class="ol"/>`,
  top:`<g fill="#ef5b5b"><circle cx="51" cy="21" r="7"/><circle cx="60" cy="16" r="8.5"/><circle cx="69" cy="21" r="7"/></g>`,
  front:`<path d="M53 61 L67 61 L60 70Z" fill="#ffb43a"/><ellipse cx="60" cy="74" rx="3.2" ry="5" fill="#ef5b5b"/>`},
 {vn:"Hachi",jn:"ハチ",sp:"Chó Tuất",k:"戌",c:"#ec9e55",mouth:67,
  tail:`<circle cx="86" cy="86" r="8" stroke="#ec9e55" stroke-width="5" fill="none"/>`,
  back:`<path d="M30 36 L35 10 L54 25Z" fill="#ec9e55" class="ol"/><path d="M35 30 L38 17 L47 25Z" fill="#f7c79a"/><path d="M90 36 L85 10 L66 25Z" fill="#ec9e55" class="ol"/><path d="M85 30 L82 17 L73 25Z" fill="#f7c79a"/>`,
  belly:`<ellipse cx="60" cy="94" rx="11" ry="10" fill="#fff4e6"/>`,
  front:`<path d="M34 60 Q36 76 60 77 Q84 76 86 60 Q74 56 60 60 Q46 56 34 60Z" fill="#fff4e6"/><circle cx="47" cy="43" r="2.8" fill="#fff4e6"/><circle cx="73" cy="43" r="2.8" fill="#fff4e6"/><ellipse cx="60" cy="61" rx="4.2" ry="3" fill="#4a3a3a"/>`},
 {vn:"Tonton",jn:"とんとん",sp:"Lợn Hợi",k:"亥",c:"#f8b6c8",mouth:74,
  tail:`<path d="M80 96 c6 -7 13 2 6 6 c-4 3 -6 -3 0 -4" stroke="#f591ad" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  back:`<path d="M33 30 L30 10 L49 21Z" fill="#f591ad" class="ol"/><path d="M87 30 L90 10 L71 21Z" fill="#f591ad" class="ol"/>`,
  front:`<ellipse cx="60" cy="64" rx="11" ry="7.5" fill="#f591ad"/><ellipse cx="56" cy="64" rx="1.7" ry="2.7" fill="#b4566f"/><ellipse cx="64" cy="64" rx="1.7" ry="2.7" fill="#b4566f"/>`}
];
const TH=[1,4,8];
/* ---------- con giáp lớn lên theo số ngày làm bài ôn trong tháng ---------- */
const GROW=[{t:"Sơ sinh",k:"赤ちゃん",need:0},{t:"Bé con",k:"子供",need:1},{t:"Học trò",k:"生徒",need:4},{t:"Chăm chỉ",k:"努力家",need:10},{t:"Võ sĩ",k:"侍",need:17},{t:"Bậc thầy",k:"達人",need:24}];
const dkey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const RD=()=>((state.quiz||{}).rdays)||{};
const rdaysIn=(y,m)=>{const p=`${y}-${String(m+1).padStart(2,"0")}-`;return Object.keys(RD()).filter(k=>k.startsWith(p)).length};
const gStageOf=c=>GROW.reduce((s,g,i)=>c>=g.need?i:s,0);
const gYear=i=>i<=new Date().getMonth()?new Date().getFullYear():new Date().getFullYear()-1;
const gNow=i=>gStageOf(rdaysIn(gYear(i),i));
const GSC=[.76,.83,.89,.94,.98,1];
function esCard(lv,t,sub){return `<li class="empty es"><span class="es-pet">${chibi((()=>{try{return themeM??now.getMonth()}catch(e){return new Date().getMonth()}})(),lv)}</span><span class="es-t"><b>${t}</b>${sub?`<small>${sub}</small>`:""}</span></li>`}
function chibi(i,lv,g){
  const a=Z[i];if(g==null)g=gNow(i);
  let s=`<svg viewBox="0 0 120 120" aria-hidden="true">`;
  if(g>=5)s+=`<path d="M60 8a52 52 0 1 1 -47 30" fill="none" stroke="#f0c75e" stroke-width="4" stroke-linecap="round" opacity=".8"/><g fill="#ffb3c7"><ellipse cx="14" cy="30" rx="4" ry="6" transform="rotate(-30 14 30)"/><ellipse cx="106" cy="86" rx="4" ry="6" transform="rotate(40 106 86)"/><ellipse cx="100" cy="18" rx="3" ry="5" transform="rotate(20 100 18)"/></g>`;
  s+=`<g transform="translate(60 112) scale(${GSC[g]}) translate(-60 -112)">`;
  if(lv===2||lv===3||lv===5)s+=`<path d="M102 26 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#ffcf4a"/><path d="M15 66 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5z" fill="#ff8fab"/>`;
  s+=a.tail||"";
  s+=a.coil||`<ellipse cx="60" cy="90" rx="21" ry="17" fill="${a.c}" class="ol"/>${a.belly||""}<ellipse cx="48" cy="106" rx="8" ry="5" fill="${a.feet||a.c}" class="ol"/><ellipse cx="72" cy="106" rx="8" ry="5" fill="${a.feet||a.c}" class="ol"/>`;
  s+=a.wings||"";
  if(g===1)s+=`<path d="M40 74 Q60 104 80 74Z" fill="#e5484d" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><circle cx="52" cy="85" r="2" fill="#fff"/><circle cx="60" cy="89" r="2" fill="#fff"/><circle cx="68" cy="85" r="2" fill="#fff"/>`;
  if(g>=3&&!a.coil)s+=`<path d="M39.5 88 Q40 74 60 74 Q80 74 80.5 88 Q82 101 76 105 L44 105 Q38 101 39.5 88Z" fill="#2f4b8a" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M50 75 L60 95 L70 75" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M44 100 H76" stroke="#e5484d" stroke-width="3"/><g fill="#fff" opacity=".7"><circle cx="46" cy="90" r="1.6"/><circle cx="74" cy="90" r="1.6"/><circle cx="48" cy="82" r="1.3"/><circle cx="72" cy="82" r="1.3"/></g>`;
  s+=a.back||"";
  s+=`<ellipse cx="60" cy="50" rx="33" ry="29" fill="${a.c}" class="ol"/>`;
  s+=a.front||"";
  const st=`stroke="${INK}" stroke-width="2.8" fill="none" stroke-linecap="round"`;
  if(lv===0)s+=`<path d="M42 53 q5 4 10 0M68 53 q5 4 10 0" ${st}/>`;
  else if(lv===1)s+=`<ellipse cx="47" cy="52" rx="4.6" ry="5.6" fill="${INK}"/><ellipse cx="73" cy="52" rx="4.6" ry="5.6" fill="${INK}"/><circle cx="48.6" cy="49.8" r="1.7" fill="#fff"/><circle cx="74.6" cy="49.8" r="1.7" fill="#fff"/>`;
  else if(lv===4)s+=`<path d="M40 44 L51 40.5M80 44 L69 40.5" ${st} stroke-width="2.4"/><ellipse cx="47" cy="53" rx="4" ry="4.8" fill="${INK}"/><ellipse cx="73" cy="53" rx="4" ry="4.8" fill="${INK}"/><circle cx="48.4" cy="51" r="1.5" fill="#fff"/><circle cx="74.4" cy="51" r="1.5" fill="#fff"/><path d="M93 34 q-5 8 0 11 q5 -3 0 -11Z" fill="#9fd4f5" stroke="#4a9fd8" stroke-width="1.4" stroke-linejoin="round"/>`;
  else if(lv===5)s+=`<circle cx="47" cy="51" r="7" fill="${INK}"/><circle cx="73" cy="51" r="7" fill="${INK}"/><circle cx="49.3" cy="48.3" r="2.6" fill="#fff"/><circle cx="75.3" cy="48.3" r="2.6" fill="#fff"/><circle cx="44.6" cy="54" r="1.2" fill="#fff"/><circle cx="70.6" cy="54" r="1.2" fill="#fff"/><g stroke="#ff8fab" stroke-width="3" stroke-linecap="round"><path d="M15 23 l5 7M23 15 l2 8M8 33 l7 4"/></g>`;
  else s+=`<path d="M42 55 q5 -7 10 0M68 55 q5 -7 10 0" ${st}/>`;
  s+=`<ellipse cx="37" cy="62" rx="6" ry="3.5" fill="#ff8fab" opacity=".55"/><ellipse cx="83" cy="62" rx="6" ry="3.5" fill="#ff8fab" opacity=".55"/>`;
  if(a.mouth){const y=a.mouth;
    if(lv===0)s+=`<path d="M57.5 ${y+1} h5" ${st} stroke-width="2.2"/>`;
    else if(lv===1)s+=`<path d="M55 ${y} q2.5 3 5 0 q2.5 3 5 0" ${st} stroke-width="2.2"/>`;
    else if(lv===4)s+=`<path d="M55.5 ${y+0.5} q4.5 3.5 9 0" ${st} stroke-width="2.2"/>`;
    else if(lv===5)s+=`<ellipse cx="60" cy="${y+4.5}" rx="3.4" ry="4" fill="#ef6f86" stroke="${INK}" stroke-width="1.8"/>`;
    else s+=`<path d="M54 ${y-1} q6 8 12 0Z" fill="#ef6f86" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`;}
  s+=a.top||"";
  if(g===2||g===3)s+=`<path d="M91 40 q10 -2 15 -10 M91 42 q11 3 16 -2" stroke="${INK}" stroke-width="6.5" stroke-linecap="round" fill="none"/><path d="M91 40 q10 -2 15 -10 M91 42 q11 3 16 -2" stroke="#fff" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M27.5 37 Q60 25 92.5 37 L92 44 Q60 33 28 44Z" fill="#fff" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><circle cx="60" cy="35.5" r="3.6" fill="#e5484d"/>`;
  if(g>=4)s+=`<path d="M48 18 Q38 8 36 0 Q46 6 55 13Z M72 18 Q82 8 84 0 Q74 6 65 13Z" fill="#f2bf3a" stroke="#b8861c" stroke-width="1.3" stroke-linejoin="round"/><path d="M27 40 Q27 13 60 11 Q93 13 93 40Z" fill="#2b3a67" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M33 26 Q60 17 87 26" fill="none" stroke="#5b6fa8" stroke-width="2"/><path d="M21 41 Q60 30 99 41 L96 48 Q60 38 24 48Z" fill="#3d4f86" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><circle cx="60" cy="22" r="5" fill="#f2bf3a" stroke="#b8861c" stroke-width="1.3"/>`;
  return s+`</g></svg>`;
}
const CAN=["Giáp","Ất","Bính","Đinh","Mậu","Kỷ","Canh","Tân","Nhâm","Quý"], CANK="甲乙丙丁戊己庚辛壬癸";
const CHI=["Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi","Thân","Dậu","Tuất","Hợi"];
function celebrate(){
  const M=$("mascot"),H=$("hero");M.classList.remove("jump");void M.offsetWidth;M.classList.add("jump");
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const hr=H.getBoundingClientRect(),mr=M.getBoundingClientRect(),cx=mr.left-hr.left+mr.width/2,cy=mr.top-hr.top+mr.height/2;
  const cols=["#ffcf4a","#ff8fab","#6cb8f0","#7fd39a","#f27fa1"];
  for(let i=0;i<22;i++){const b=document.createElement("span");b.className="burst";
    const ang=Math.random()*6.28,d=50+Math.random()*80;
    b.style.cssText=`left:${cx}px;top:${cy}px;background:${cols[i%5]};--dx:${Math.cos(ang)*d}px;--dy:${Math.sin(ang)*d-30}px;animation-delay:${Math.random()*80}ms`;
    H.appendChild(b);setTimeout(()=>b.remove(),1200)}
}
$("mascot").addEventListener("click",()=>nextWish());
/* ---------- month theme: colors, pattern, falling shapes, mascot ---------- */
const SHAPES={
  petal:"M10 2 C15 5 15 13 10 18 C5 13 5 5 9 3 L10 6Z",
  heart:"M10 17 C2 11 2 4 7 4 C9 4 10 6 10 6 C10 6 11 4 13 4 C18 4 18 11 10 17Z",
  star:"M10 1 L12.5 7.5 L19 8 L14 12 L15.5 19 L10 15 L4.5 19 L6 12 L1 8 L7.5 7.5Z",
  leaf:"M3 17 C3 7 9 2 18 2 C18 11 13 17 3 17Z",
  cloud:"M5 15 C1 15 1 9 5 9 C5 4 12 3 13 8 C17 7 19 11 16 14 C16 15 15 15 14 15Z",
  paw:"M10 19 C5.5 19 5 13 10 12 C15 13 14.5 19 10 19Z M2.5 9 a2 2.5 0 1 0 4 0 a2 2.5 0 1 0 -4 0Z M5.5 5 a2 2.5 0 1 0 4 0 a2 2.5 0 1 0 -4 0Z M10.5 5 a2 2.5 0 1 0 4 0 a2 2.5 0 1 0 -4 0Z M13.5 9 a2 2.5 0 1 0 4 0 a2 2.5 0 1 0 -4 0Z"
};
const TM=[
 {md:"#8a7fb8",p:"petal",g:"あけましておめでとう! Năm mới, Chūta chúc Tài học chăm nha!"},
 {md:"#5f7fb0",p:"leaf",g:"頑張ろう! Ushimaru chăm chỉ, Tài cũng chăm chỉ!"},
 {md:"#e8862a",p:"leaf",g:"がおー! Torako tiếp sức cho Tài!"},
 {md:"#d98a2f",p:"paw",g:"にゃー! Tama ngồi học cùng Tài nè."},
 {md:"#2fae74",p:"cloud",g:"Ryūta bay cao, tiếng Nhật của Tài cũng vậy!"},
 {md:"#8f6fd6",p:"star",g:"シャー! Nyoro nhắc Tài ôn bài nhé."},
 {md:"#b56f3d",p:"star",g:"ヒヒーン! Hayate phi nước đại cùng Tài!"},
 {md:"#a8905c",p:"cloud",g:"メェー! Meeko chúc Tài học thật vui."},
 {md:"#a0693e",p:"leaf",g:"ウキウキ! Sarusuke thích học tiếng Nhật lắm."},
 {md:"#d9962a",p:"leaf",g:"コケコッコー! Kokko gọi Tài dậy học bài!"},
 {md:"#d9772b",p:"paw",g:"ワンワン! Hachi cổ vũ Tài hết mình!"},
 {md:"#e0628a",p:"heart",g:"ブーブー! Tonton chúc Tài cuối năm thật vui."}
];
let PART={pa:new Path2D(SHAPES.petal),ca:"#ffb3c7",pb:new Path2D(SHAPES.paw),cb:"#ec9e55"}, themeM=null;
function applyTheme(m,dir){
  if(themeM===m)return; themeM=m;
  const a=Z[m],t=TM[m],r=document.documentElement.style;
  
  drawScene(m,dir);PART.pb=new Path2D(SHAPES[t.p]);PART.cb=a.c;
  const tile=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g fill="${t.md}" opacity=".09"><path transform="translate(6 6) rotate(-15 10 10)" d="${SHAPES[t.p]}"/><path transform="translate(38 36) rotate(20 10 10)" d="${SHAPES[t.p]}"/></g></svg>`;
  r.setProperty("--pat",`url("data:image/svg+xml,${encodeURIComponent(tile)}")`);
  $("mBody").innerHTML=chibi(m,2);
  const pk=$("peek");pk.innerHTML=`<span>${chibi(m,1)}</span>`;pk.style.animation="none";void pk.offsetWidth;pk.style.animation="";
  const M=$("mascot");M.classList.remove("jump");void M.offsetWidth;M.classList.add("jump");
  M.setAttribute("aria-label",`${a.vn}, chạm để nghe lời cổ vũ`);
  wishI=Math.floor(Math.random()*WISH[m].length);showWish();
}
const WISH=[
 [["コツコツ頑張ろう!","Tích tiểu thành đại, mỗi ngày một chút là Tài sẽ giỏi thôi!"],["継続は力なり","Kiên trì chính là sức mạnh. Đừng bỏ buổi nào nhé Tài!"],["小さな一歩から","Mỗi từ mới hôm nay là một bước gần hơn tới nước Nhật."]],
 [["努力は裏切らない","Nỗ lực không bao giờ phản bội Tài đâu, cứ cày tiếp nhé!"],["ゆっくりでも前へ","Chậm mà chắc, học đều đặn là Tài sẽ tới đích."],["今日も一歩","Hôm nay học thêm một chút, ngày mai giỏi thêm một chút."]],
 [["虎のように強く!","Mạnh mẽ lên Tài, kanji khó mấy cũng chinh phục được!"],["挑戦しよう!","Đừng ngại nói sai, cứ mạnh dạn nói tiếng Nhật đi!"],["自分を信じて","Tin vào bản thân mình, Tài làm được mà!"]],
 [["なんとかなるにゃ!","Cứ bình tĩnh mà học, rồi mọi thứ sẽ ổn thôi!"],["楽しく学ぼう","Học vui thì nhớ lâu, Tài cứ tận hưởng từng buổi nhé."],["休むのも大事","Nghỉ ngơi đủ rồi học tiếp, đầu óc sẽ minh mẫn hơn."]],
 [["夢は大きく!","Mơ lớn lên: một ngày Tài sẽ nói tiếng Nhật thật trôi chảy!"],["登竜門を越えよう","Cá chép vượt vũ môn hoá rồng, Tài cũng sẽ vượt qua JLPT!"],["限界を超えよう","Hôm nay vượt qua giới hạn của chính mình nào!"]],
 [["復習が大切","Ôn bài cũ trước khi học bài mới, nhớ lâu hơn nhiều đó."],["焦らずに","Đừng vội, học chắc từng bước một là được."],["知識は力","Mỗi mẫu ngữ pháp Tài hiểu là một chìa khoá mới."]],
 [["全力疾走!","Phi nước đại về đích N3, N2 nào Tài!"],["前を向いて","Luôn nhìn về phía trước, Tài sẽ tiến rất xa."],["毎日が成長","Mỗi ngày đi học là một ngày Tài tiến bộ."]],
 [["ゆっくりでいい","Từ từ cũng được, quan trọng là không bỏ cuộc."],["笑顔で学ぼう","Mỉm cười mà học, tiếng Nhật sẽ vào đầu dễ hơn."],["一緒に頑張ろう","Mình luôn ở đây, cùng cố gắng nhé Tài!"]],
 [["好奇心を大切に","Tò mò là thầy giỏi nhất, gặp từ lạ là tra ngay!"],["真似して覚えよう","Bắt chước người Nhật nói, Tài sẽ phát âm chuẩn hơn."],["遊びながら学ぼう","Xem anime, nghe nhạc Nhật cũng là đang học đó!"]],
 [["早起きは三文の徳","Dậy sớm ôn từ vựng, lúc đó đầu óc tỉnh táo nhất!"],["声に出して!","Đọc to lên nào, nói nhiều thì sẽ nói hay."],["今日も元気に!","Một ngày mới tràn năng lượng để học tiếng Nhật!"]],
 [["最後まで諦めない!","Giữ vững mục tiêu, đừng bỏ cuộc giữa chừng nhé Tài!"],["いつも応援してるよ","Mình luôn cổ vũ Tài hết mình!"],["一歩ずつ確実に","Từng bước chắc chắn, rồi Tài sẽ thành công."]],
 [["よく頑張ったね!","Một năm cố gắng rồi, Tài giỏi lắm!"],["来年も頑張ろう","Năm sau mình cùng bứt phá thêm nữa nhé!"],["自分にご褒美を","Tự thưởng một món ngon vì đã chăm học nào!"]]
];
let wishI=0, tw=null;
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
function showWish(soft){
  const [jp,vn]=WISH[themeM][wishI], b=$("bubble"), v=$("bVn");
  const cls=soft?"soft":"pop";b.classList.remove("pop","soft");void b.offsetWidth;b.classList.add(cls);
  $("bJp").textContent=jp;
  clearInterval(tw);
  if(RM){v.textContent=vn;return}
  let i=0;v.textContent="";b.classList.add("typing");
  tw=setInterval(()=>{i++;v.textContent=vn.slice(0,i);if(i>=vn.length){clearInterval(tw);b.classList.remove("typing")}},26);
}
function nextWish(auto){
  wishI=(wishI+1)%WISH[themeM].length;
  if(!auto){const M=$("mascot");M.classList.remove("jump");void M.offsetWidth;M.classList.add("jump")}
  showWish(auto===true);
}
$("bubble").addEventListener("click",nextWish);

/* ---------- Japanese scenery ---------- */
(function(){
  const flower=(x,y,s,d)=>{let p="";for(let i=0;i<5;i++)p+=`<ellipse cx="0" cy="-7" rx="5" ry="7.5" transform="rotate(${i*72})"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})"><g class="fl" style="animation-delay:${d}ms"><g class="bl">${p}</g><circle r="3" fill="#ffcf4a"/></g></g>`};
  $("branch").innerHTML=`<svg viewBox="0 0 220 150"><path d="M224 4 C170 18 140 40 104 70 C80 90 50 104 18 112M150 38 C150 60 140 80 126 96M104 70 C112 40 100 24 86 16" fill="none" class="bk" stroke-width="5" stroke-linecap="round"/>
  ${flower(196,18,1.1,100)}${flower(160,34,1,200)}${flower(124,56,1.2,300)}${flower(88,82,1,400)}${flower(52,100,1.1,500)}${flower(20,110,.8,600)}${flower(148,64,.9,350)}${flower(128,94,1,450)}${flower(88,18,.9,550)}${flower(100,40,.7,650)}</svg>`;
})();

/* ---------- seasonal Japanese scenes: ukiyo-e flat style, three layers (far/mid/near) for smooth transitions ---------- */
SHAPES.snow="M10 3 a7 7 0 1 0 0.01 0Z";
SHAPES.maple="M10 1 L11.6 6 L16 3.6 L14.4 8.6 L19 9 L15.2 12 L17 16.4 L11.4 14.2 L10.6 19 L9.4 19 L8.6 14.2 L3 16.4 L4.8 12 L1 9 L5.6 8.6 L4 3.6 L8.4 6Z";
SHAPES.drop="M10 2 C10 2 16 10 16 13.5 a6 6 0 0 1 -12 0 C4 10 10 2 10 2Z";
let U="s0_", defs="", gid=0;
const uid=n=>U+n;
const cir=(x,y,r,f,e="")=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const pth=(d,f,e="")=>`<path d="${d}" fill="${f}" ${e}/>`;
const rct=(x,y,w,h,f,e="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const G=(x,y,s,inner,cls="",st="")=>`<g class="${cls}" style="${st}"><g transform="translate(${x} ${y}) scale(${s})">${inner}</g></g>`;
function lg(stops,vert=true){const id=uid("g"+(gid++));defs+=`<linearGradient id="${id}" x1="0" y1="0" x2="${vert?0:1}" y2="${vert?1:0}">${stops.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:""}/>`).join("")}</linearGradient>`;return `url(#${id})`}
function rg(c,a=.55){const id=uid("g"+(gid++));defs+=`<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${a}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;return `url(#${id})`}
const sg=()=>`url(#${uid("sg")})`;
const waveD=y=>{let d=`M-60 440 V${y}`;for(let i=0;i<22;i++)d+=" q30 -16 60 0";return d+" V440Z"};
const mist=(y,o=.55,h=28)=>`<rect x="-60" y="${y}" width="1320" height="${h}" rx="${h/2}" fill="#fff" opacity="${o}" filter="url(#${uid("blur")})"/>`;

/* sky things */
const sun=(x,y,r,c)=>`<g class="a-float">${cir(x,y,r*2.4,rg(c,.45))}${cir(x,y,r,lg([[0,"#fff3c4"],[.35,c],[1,c]]))}</g>`;
const moon=(x,y,r)=>`<g class="a-float">${cir(x,y,r*2.4,rg("#fff6cf",.6))}${cir(x,y,r,"#fff6d6")}${cir(x-r*.3,y-r*.22,r*.16,"#f3e4ad")}${cir(x+r*.3,y+r*.28,r*.11,"#f3e4ad")}${cir(x+r*.05,y+r*.5,r*.07,"#f3e4ad")}</g>`;
const kasumi=(w,h,x,y)=>{let bumps="";for(let i=1;i<w/40;i++)bumps+=cir(x+i*40,y+2,10,"#fffaf0");return rct(x,y,w,h,"#fffaf0",`rx="${h/2}"`)+bumps+rct(x+h/2,y+h-3.5,w-h,3,"#e2bf72",'rx="1.5"')};
const cloud=(x,y,s,b)=>G(x,y,s*1.35,kasumi(140,22,40,4)+kasumi(210,24,0,28)+kasumi(126,20,64,54)+`<path d="M3 40 a11 11 0 0 1 12 -12 M207 40 a11 11 0 0 0 -12 -12" fill="none" stroke="#e2bf72" stroke-width="3" stroke-linecap="round"/>`,"s-cl"+(b?" b":""),"opacity:.97");
const wagasa=(x,b,s)=>G(x,b,s,rct(-2,-96,4,96,"#6b4433")+pth("M-66 -92 Q0 -150 66 -92 Q44 -98 22 -92 Q0 -100 -22 -92 Q-44 -98 -66 -92Z","#d63b3b")+pth("M-30 -96 Q0 -138 30 -96 Q15 -100 0 -97 Q-15 -100 -30 -96Z","#fff")+pth("M-14 -98 Q0 -124 14 -98Z","#d63b3b")+[-48,-24,24,48].map(o=>`<path d="M0 -128 L${o} -94" stroke="#a82828" stroke-width="1.4" opacity=".5"/>`).join("")+cir(0,-130,3.5,"#33304a"),"a-sway");
const ishidoro=(x,b,s)=>G(x,b,s,rct(-16,-8,32,8,"#a39e94")+rct(-6,-40,12,32,"#b8b2a6")+rct(-14,-46,28,6,"#a39e94")+rct(-11,-64,22,18,"#c9c3b6")+rct(-6,-60,12,10,"#ffd36b")+pth("M-20 -64 L0 -78 L20 -64Z","#8f897e")+cir(0,-80,3,"#8f897e"));
const gull=(x,y,d=0)=>`<g class="a-float" style="animation-delay:${d}s"><path d="M${x-13} ${y} q6.5 -8 13 0 q6.5 -8 13 0" fill="none" stroke="#52607a" stroke-width="2.6" stroke-linecap="round"/></g>`;
function fw(x,y,r,c,d){let g="";for(let i=0;i<16;i++){const a=i/16*6.283,x1=(Math.cos(a)*r*.3).toFixed(1),y1=(Math.sin(a)*r*.3).toFixed(1),x2=(Math.cos(a)*r).toFixed(1),y2=(Math.sin(a)*r).toFixed(1);
  g+=`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`+cir(x2,y2,3.6,i%2?"#fff":c)}
  return `<g transform="translate(${x} ${y})"><g class="a-fw" style="animation-delay:${d}s">${cir(0,0,r*1.25,rg(c,.35))}${g}${cir(0,0,5,"#fff")}</g></g>`}

/* land */
function ridge(y,amp,fill,seed,step=150){let d=`M-60 440 L-60 ${y}`;for(let x=-60;x<1260;x+=step){const h=y-amp*(.55+.45*Math.sin(x*.013+seed)*Math.cos(x*.005+seed*2));d+=` Q${x+step/2} ${h.toFixed(0)} ${x+step} ${(y-amp*.25).toFixed(0)}`}return pth(d+" L1260 440Z",fill)}
const hill=(d,top,bot)=>pth(d,lg([[0,top],[1,bot]]));
function fuji(cx,b,w,h){const l=cx-w/2,r=cx+w/2,py=b-h;
  const d=`M${l} ${b} Q${cx-w*.18} ${b-h*.2} ${cx-15} ${py} Q${cx} ${py-7} ${cx+15} ${py} Q${cx+w*.18} ${b-h*.2} ${r} ${b}Z`;
  const ys=py+h*.3;let z=`M${l-20} ${py-30} H${r+20} V${ys}`;for(let x=r;x>=l;x-=24){const k=Math.abs(Math.sin(x*1.37));z+=` L${x} ${(ys+6+k*26).toFixed(0)} L${x-12} ${ys-2}`}z+=` L${l-20} ${ys}Z`;
  const cid=uid("c"+(gid++));defs+=`<clipPath id="${cid}"><path d="${z}"/></clipPath>`;
  return pth(d,lg([[0,"#b3d6f7"],[.495,"#93c0ee"],[.5,"#729fdc"],[1,"#5f8ed1"]],false))
    +`<path d="${d}" fill="${lg([[0,"#ffffff"],[.495,"#ffffff"],[.5,"#e4eefb"],[1,"#d3e3f7"]],false)}" clip-path="url(#${cid})"/>`}
const water=(y,top="#9be0f7",bot="#58b6e8")=>rct(-60,y,1320,440-y,lg([[0,top],[1,bot]]))+[[180,y+18,50],[420,y+34,70],[760,y+22,60],[1000,y+40,46],[600,y+52,40]].map(([x,yy,w],i)=>`<path class="a-shim" style="animation-delay:${i*.4}s" d="M${x} ${yy} h${w}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`).join("");

/* plants */
const SAKURA=["#ee8fb0","#f7b2ca","#ffdce8"], PLUM=["#e0668f","#f08db0","#ffc9dc"], MOMIJI=["#d4433a","#ee6141","#ff9a68"], AMBER=["#e57a2c","#f59c3c","#ffc871"], GREENT=["#2f9e64","#48b97b","#86dba6"];
function tree(x,b,s,[d,m,l],dots){let g=pth("M-5 0 L-3 -36 L-17 -52 L-13 -55 L0 -42 L12 -60 L16 -57 L4 -36 L5 0Z","#7d5140");
  [[-24,-52,19,d],[24,-50,19,d],[0,-38,17,d],[-14,-66,22,m],[16,-64,22,m],[0,-80,22,m],[-27,-52,14,m],[27,-50,14,m],[0,-54,20,m],[-8,-86,11,l],[12,-74,8,l],[-19,-68,7,l]].forEach(([a,c,r,f])=>g+=cir(a,c,r,f));
  if(dots)[[-20,-60],[6,-90],[22,-56],[-4,-46],[14,-78],[-27,-44],[28,-66]].forEach(([a,c])=>g+=cir(a,c,2.4,"#fff",'opacity=".9"'));
  return G(x,b,s,g,"a-sway",`animation-delay:${-(x%7)*.5}s`)}
function pine(x,b,s,snow){let g=rct(-4,-18,8,18,"#6b4433");[[-16,30,34],[-40,24,30],[-60,17,26]].forEach(([y,w,h])=>{g+=pth(`M${-w} ${y} L0 ${y-h} L${w} ${y}Z`,"#2f8f5b")+pth(`M0 ${y-h} L${w} ${y} L0 ${y}Z`,"#22744a");
  if(snow)g+=pth(`M${-w*.55} ${y-h*.45} L0 ${y-h} L${w*.55} ${y-h*.45} Q${w*.27} ${y-h*.33} 0 ${y-h*.45} Q${-w*.27} ${y-h*.33} ${-w*.55} ${y-h*.45}Z`,"#fff")});
  return G(x,b,s,g,"a-sway",`animation-delay:${-(x%5)*.6}s`)}
const hyd=(x,y,s,c,c2)=>{let g=pth("M-38 4 Q-44 -16 -16 -10Z","#3f9d62")+pth("M38 4 Q44 -16 16 -10Z","#2f8c55");[[-14,-14],[0,-21],[14,-14],[-21,-2],[-7,-7],[7,-7],[21,-2],[-11,6],[4,7],[0,-10]].forEach(([a,c3],i)=>g+=cir(a,c3,8.5,i%3?c:c2)+cir(a-2,c3-2,2.2,"#fff",'opacity=".55"'));
  return G(x,y,s,g,"a-sway",`animation-delay:${-(x%6)*.4}s`)};
const susuki=(x,b,s)=>{let g="";[-14,-4,6,16].forEach((o,i)=>{const px=o+15+i*3;g+=`<path d="M${o} 0 Q${o-4} -50 ${px} -88" fill="none" stroke="#a8955f" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="${px}" cy="-96" rx="5" ry="14" fill="#f3e6bf" transform="rotate(${20+i*4} ${px} -96)"/>`});
  return G(x,b,s,g,"a-sway",`animation-delay:${-(x%5)*.5}s`)};

/* buildings */
const torii=(x,b,s,c="#e24a3b")=>G(x,b,s,pth("M-56 -88 Q0 -102 56 -88 L53 -78 Q0 -90 -53 -78Z","#33304a")+pth("M-52 -80 Q0 -91 52 -80 L50 -72 Q0 -82 -50 -72Z",c)+rct(-42,-64,84,8,c,'rx="2"')+rct(-32,-74,10,74,c,'rx="2"')+rct(22,-74,10,74,c,'rx="2"')+rct(-32,-74,4,74,"#000",'opacity=".12"')+rct(22,-74,4,74,"#000",'opacity=".12"')+rct(-5,-74,10,10,"#33304a")+rct(-36,-6,18,6,"#33304a")+rct(18,-6,18,6,"#33304a"));
function pagoda(x,b,s){let g=rct(-46,-10,92,10,"#bdb7cc");for(let i=0;i<5;i++){const w=78-i*11,y=-10-i*30;
  g+=rct(-w*.34,y-22,w*.68,22,"#e0453a")+rct(0,y-22,w*.34,22,"#000",'opacity=".1"')+rct(-w*.24,y-18,w*.14,10,"#ffd36b")+rct(w*.1,y-18,w*.14,10,"#ffd36b")
   +pth(`M${-w/2-10} ${y-20} Q${-w/2} ${y-22} ${-w/2+8} ${y-32} L${w/2-8} ${y-32} Q${w/2} ${y-22} ${w/2+10} ${y-20}Z`,"#33304a")}
  return G(x,b,s,g+rct(-2,-190,4,30,"#e0a62a")+cir(0,-176,4,"#ffcf4a")+cir(0,-186,3,"#ffcf4a"))}
const castle=(x,b,s)=>{const rf="#5d6f86",w="#33304a",sh='opacity=".08"';return G(x,b,s,pth("M-80 0 L-64 -42 L64 -42 L80 0Z","#b4b0c4")+pth("M0 -42 L64 -42 L80 0 L0 0Z","#000",sh)+rct(-58,-80,116,38,"#fff")+rct(0,-80,58,38,"#000",sh)+rct(-40,-70,10,12,w)+rct(-15,-70,10,12,w)+rct(10,-70,10,12,w)+rct(32,-70,10,12,w)
  +pth("M-72 -78 Q-62 -82 -56 -94 L56 -94 Q62 -82 72 -78Z",rf)+rct(-42,-118,84,26,"#fff")+rct(0,-118,42,26,"#000",sh)+rct(-14,-112,28,12,w)+pth("M-56 -116 Q-48 -120 -42 -130 L42 -130 Q48 -120 56 -116Z",rf)
  +rct(-28,-152,56,24,"#fff")+rct(0,-152,28,24,"#000",sh)+rct(-8,-146,16,10,w)+pth("M-40 -150 L0 -182 L40 -150Z",rf)+pth("M-6 -176 L0 -188 L6 -176Z","#ffcf4a"))};
const gassho=(x,b,s)=>G(x,b,s,rct(-44,-42,88,42,"#7a5a44")+rct(-30,-30,16,14,"#ffd36b")+rct(14,-30,16,14,"#ffd36b")+rct(-8,-26,16,26,"#4a3528")+pth("M-60 -38 L0 -120 L60 -38Z","#c09058")+pth("M0 -120 L60 -38 L0 -38Z","#000",'opacity=".1"')
  +pth("M-52 -50 L0 -120 L52 -50 Q36 -58 26 -48 Q12 -62 0 -50 Q-12 -62 -26 -48 Q-36 -58 -52 -50Z","#fff")+rct(-6,-92,12,12,"#ffd36b"));
const house=(x,b,s,wall,roof,snow)=>G(x,b,s,rct(-30,-32,60,32,wall)+rct(0,-32,30,32,"#000",'opacity=".06"')+rct(-20,-24,12,12,"#ffd36b")+rct(8,-24,12,12,"#ffd36b")+pth("M-40 -30 L0 -58 L40 -30Z",roof)
  +(snow?pth("M-40 -30 L0 -58 L40 -30 Q26 -36 14 -30 Q0 -40 -14 -30 Q-26 -36 -40 -30Z","#fff"):""));
const snowman=(x,b,s)=>G(x,b,s,cir(0,-22,22,"#fff")+cir(6,-18,18,"#e3eefb")+cir(0,-58,16,"#fff")+cir(-5,-61,2.2,"#3a2d45")+cir(5,-61,2.2,"#3a2d45")+cir(-9,-55,3,"#ffb3c7",'opacity=".7"')+cir(9,-55,3,"#ffb3c7",'opacity=".7"')
  +pth("M0 -57 L13 -55 L0 -52Z","#ff8a3c")+rct(-16,-46,32,7,"#e5484d",'rx="3"')+rct(6,-46,7,18,"#e5484d",'rx="3"')+pth("M-14 -72 L-10 -92 H10 L14 -72Z","#e5484d")+rct(-15,-75,30,4,"#b83236",'rx="2"'),"a-sway");
function carp(y,w,c,d){return `<g class="a-flag" style="animation-delay:${d}s">${pth(`M0 ${y-12} Q${w*.6} ${y-17} ${w} ${y-6} L${w+18} ${y-16} L${w+11} ${y} L${w+18} ${y+16} L${w} ${y+6} Q${w*.6} ${y+17} 0 ${y+12}Z`,c)}<path d="M${w*.32} ${y-6} q8 6 0 12 M${w*.52} ${y-7} q8 7 0 14" fill="none" stroke="#fff" stroke-width="2.5" opacity=".7"/>${cir(9,y-2,5.5,"#fff")}${cir(10,y-2,2.6,"#3a2d45")}</g>`}
const koi=(x,b)=>`<g transform="translate(${x} ${b})">${rct(-3,-232,6,232,"#8a5a44")}${cir(0,-236,7,"#ffcf4a")}<g transform="translate(3 0)">${carp(-205,92,"#3d6fd6",0)}${carp(-165,78,"#e5484d",.3)}${carp(-128,62,"#ff8fab",.6)}</g></g>`;
const temple=(x,b,s)=>G(x,b,s,rct(-74,-8,148,8,"#cdc6bc")+rct(-58,-58,116,50,"#8a5a44")+rct(-48,-50,96,38,"#f5e6ca")+cir(0,-31,15,"#7a5a44")+cir(0,-31,12,"#9fe08f")+cir(-4,-34,4,"#ff9fc8")
  +pth("M-90 -56 Q-72 -60 -64 -80 L64 -80 Q72 -60 90 -56Z","#33304a")+pth("M-42 -80 L0 -104 L42 -80Z","#33304a"));
function lanterns(x1,x2,y,n){let g=`<path d="M${x1} ${y} Q${(x1+x2)/2} ${y+40} ${x2} ${y}" fill="none" stroke="#33304a" stroke-width="2"/>`;
  for(let i=1;i<n;i++){const t=i/n,lx=x1+(x2-x1)*t,ly=y+80*t*(1-t);
    g+=`<g class="a-glow" style="animation-delay:${i*.3}s">${cir(lx,ly+18,24,rg("#ffcf4a",.6))}<ellipse cx="${lx}" cy="${ly+18}" rx="11" ry="14" fill="${i%2?"#e5484d":"#ff8a3c"}"/><ellipse cx="${lx-3}" cy="${ly+14}" rx="3" ry="6" fill="#fff" opacity=".35"/>${rct(lx-6,ly+2,12,4,"#33304a")}${rct(lx-6,ly+30,12,4,"#33304a")}</g>`}return g}
const dango=(x,b,s)=>G(x,b,s,pth("M-34 0 L-26 -14 L26 -14 L34 0Z","#c9a27a")+[-14,0,14].map(o=>rct(o-1.5,-82,3,68,"#c9a27a")+cir(o,-72,8,"#ff9fb8")+cir(o,-56,8,"#fffaf0")+cir(o,-40,8,"#9fe08f")).join(""));
function kin(x,b,s){const g="#f2bf3a",rf="#4a3b2a";const body=rct(-64,-40,128,40,"#efe2c9")+[-52,-26,0,26,52].map(o=>rct(o-3,-40,6,40,"#8a5a44")).join("")
  +pth("M-82 -40 Q-70 -44 -64 -54 L64 -54 Q70 -44 82 -40Z",rf)+rct(-54,-82,108,28,g)+rct(0,-82,54,28,"#000",'opacity=".08"')+rct(-40,-76,14,14,"#fff1b8")+rct(26,-76,14,14,"#fff1b8")
  +pth("M-70 -80 Q-62 -84 -56 -94 L56 -94 Q62 -84 70 -80Z",rf)+rct(-32,-118,64,24,g)+pth("M-48 -116 L0 -146 L48 -116Z",rf)+pth("M-6 -144 L0 -158 L8 -146Z",g);
  return G(x,b,s,body)+`<g opacity=".3"><g transform="translate(${x} ${b}) scale(${s} ${-s*.9})">${body}</g></g>`}
const tower=(x,b,s)=>G(x,b,s,rct(-60,-50,120,50,"#fff")+rct(0,-50,60,50,"#000",'opacity=".05"')+[-46,-18,8,36].map(o=>rct(o,-38,12,20,"#8ec5ff")).join("")+pth("M-70 -48 L-40 -76 L40 -76 L70 -48Z","#e5484d")
  +pth("M-70 -48 L-40 -76 L40 -76 L70 -48 Q40 -56 20 -48 Q0 -60 -20 -48 Q-40 -56 -70 -48Z","#fff")+rct(-20,-122,40,48,"#fff")+rct(0,-122,20,48,"#000",'opacity=".05"')
  +cir(0,-100,13,"#fff",'stroke="#33304a" stroke-width="3"')+`<path d="M0 -100 V-109 M0 -100 H7" stroke="#33304a" stroke-width="2.5" stroke-linecap="round"/>`+pth("M-28 -120 L0 -148 L28 -120Z","#e5484d")+pth("M-28 -120 L0 -148 L28 -120 Q14 -126 0 -120 Q-14 -126 -28 -120Z","#fff"));

/* palettes for land */
const SNOWG=["#ffffff","#e3eefb"], SPRG=["#c8eeb4","#93d48a"], SUMG=["#a6e39a","#6cc26a"], NIGHTG=["#a79bd6","#7f72b8"];
const FARB=(a,b)=>lg([[0,a],[1,b]]);

const SCENE=[
 {name:"Đền Fushimi Inari đón năm mới",sky:"#cfe6ff",ps:"snow",pc:"#ffffff",bloom:"#ff8fb1",d:()=>[
   sun(600,170,62,"#ff6f4f")+cloud(110,70,.9)+cloud(860,46,.75,1)+ridge(330,70,FARB("#eaf2fd","#d6e5f8"),1.2)+mist(316,.6),
   hill("M-60 440 Q300 330 640 368 Q920 330 1260 352 V440Z",...SNOWG)+torii(600,330,.45)+torii(600,346,.6)+torii(600,364,.78)+torii(600,386,.98),
   torii(600,414,1.22)+hill("M-60 440 Q250 404 600 424 Q950 404 1260 416 V440Z","#ffffff","#eef4fc")+pine(360,430,1,1)+pine(850,430,1.1,1)+pine(270,440,.8,1)+pine(940,440,.8,1)]},
 {name:"Làng tuyết Shirakawa-go",sky:"#d6ebff",ps:"snow",pc:"#ffffff",bloom:"#ff8fb1",d:()=>[
   cloud(180,70,.85)+cloud(900,90,.75,1)+fuji(400,336,520,150)+fuji(820,336,600,196)+mist(320,.65),
   hill("M-60 440 Q300 344 640 364 Q900 338 1260 360 V440Z",...SNOWG)+gassho(470,388,.85)+gassho(640,380,1.05)+gassho(800,394,.8),
   hill("M-60 440 Q400 408 700 424 Q1000 408 1260 420 V440Z","#ffffff","#eef4fc")+tree(905,436,.85,PLUM,1)+snowman(340,436,.95)+pine(245,432,1,1)+pine(1000,432,1,1)]},
 {name:"Chùa Chureito & núi Phú Sĩ",sky:"#ffe2ee",ps:"petal",pc:"#ffb3c7",bloom:"#ffb3c7",d:()=>[
   sun(990,110,44,"#ffb067")+cloud(110,60,.9)+cloud(540,34,.65,1)+fuji(720,366,640,250)+mist(340,.6),
   hill("M-60 440 Q260 304 560 386 Q800 348 1260 386 V440Z",...SPRG)+pagoda(470,352,.9)+tree(330,388,1.1,SAKURA,1)+tree(575,404,.95,SAKURA,1),
   hill("M-60 440 Q500 404 1260 422 V440Z","#a8dc96","#7cc472")+tree(410,436,.95,SAKURA,1)+tree(830,436,1.05,SAKURA,1)+tree(955,438,.85,SAKURA,1)]},
 {name:"Lâu đài Himeji mùa hoa anh đào",sky:"#ffe7f1",ps:"petal",pc:"#ffb3c7",bloom:"#ffb3c7",d:()=>[
   sun(250,110,44,"#ffb067")+cloud(700,50,.85)+cloud(1010,110,.65,1)+ridge(320,60,FARB("#cfe5f2","#b4d6e6"),2.1)+mist(300,.55),
   hill("M-60 440 Q600 264 1260 440Z",...SPRG)+castle(600,354,1.1)+tree(430,384,1.05,SAKURA,1)+tree(770,384,1.05,SAKURA,1),
   hill("M-60 440 Q600 390 1260 440Z","#a8dc96","#7cc472")+tree(330,432,.95,SAKURA,1)+tree(880,432,.95,SAKURA,1)+tree(520,446,.8,SAKURA,1)+tree(690,446,.8,SAKURA,1)]},
 {name:"Lễ hội cá chép Koinobori",sky:"#c9eeff",ps:"leaf",pc:"#8fdc7a",bloom:"#ffb3c7",d:()=>[
   sun(990,100,48,"#ffb067")+cloud(110,70,.9)+cloud(540,40,.75,1)+fuji(820,366,560,214)+mist(342,.55),
   hill("M-60 440 Q300 334 700 384 Q1000 346 1260 374 V440Z",...SUMG)+house(700,404,1,"#fff3e0","#4a8fd6")+house(790,410,.8,"#fff3e0","#e5484d")+koi(500,414),
   hill("M-60 440 Q600 410 1260 432 V440Z","#86d47a","#5fb95a")+tree(330,436,1,GREENT)+tree(905,438,1,GREENT)]},
 {name:"Chùa Meigetsu-in mùa cẩm tú cầu",sky:"#d9e4ff",ps:"drop",pc:"#8ec5ff",bloom:"#a9c4ff",d:()=>[
   cloud(150,80,.85)+cloud(950,60,.75,1)+ridge(330,60,FARB("#c9e3d6","#a9d2bf"),.7)+mist(312,.5),
   hill("M-60 440 Q600 300 1260 440Z",...SUMG)+temple(600,364,1.05)+tree(410,386,1,GREENT)+tree(790,386,1,GREENT)+wagasa(880,408,.9),
   hill("M-60 440 Q600 396 1260 440Z","#86d47a","#5fb95a")+hyd(330,418,1.25,"#7aa7ff","#a9c4ff")+hyd(470,428,1.15,"#b48cf0","#d2b8ff")+hyd(615,434,1.25,"#ff9fc8","#ffc2dc")+hyd(760,428,1.15,"#7aa7ff","#a9c4ff")+hyd(890,418,1.25,"#b48cf0","#d2b8ff")]},
 {name:"Cổng torii nổi Itsukushima",sky:"#a8e7ff",ps:"star",pc:"#ffd43b",bloom:"#ffd43b",d:()=>[
   sun(300,110,52,"#ffb03b")+cloud(560,50,.9)+cloud(930,90,.75,1)+gull(760,150)+gull(820,124,.6)+gull(200,176,1.2)+ridge(338,70,FARB("#7cc49a","#4f9f78"),3.1,120)+pth("M560 338 Q700 250 860 338Z","#3f8e68")+mist(328,.5),
   water(334,"#7fe0f2","#2fb4e3")+`<g opacity=".28"><g transform="translate(0 820) scale(1 -1)">${torii(820,410,1.35,"#e8553f")}</g></g>`+torii(820,410,1.35,"#e8553f")+`<path class="s-waves" fill="${sg()}" d="${waveD(404)}"/>`,
   hill("M-60 440 Q260 382 560 420 Q860 404 1260 430 V440Z","#ffeab5","#f2cf86")+pine(250,428,1.15)+pine(140,440,.85)+ishidoro(430,432,.9)+ishidoro(1060,440,.75)]},
 {name:"Lễ hội pháo hoa mùa hè",sky:"#ffc4da",ps:"star",pc:"#ffe066",bloom:"#ff9fc8",d:()=>[
   fw(380,120,58,"#ff6b9a",0)+fw(620,84,74,"#ffd43b",.8)+fw(860,140,54,"#6cc4ff",1.6)+fw(500,210,38,"#7fe0a0",1.2)+fw(760,224,44,"#c49bff",.4)+ridge(330,50,FARB("#b8aee0","#9b8fd0"),1.7),
   hill("M-60 440 Q300 304 640 346 Q900 306 1260 336 V440Z",...NIGHTG)+house(360,390,.85,"#fff3e0","#6b5a8f")+house(860,386,.85,"#fff3e0","#6b5a8f")+water(390,"#8fc9f5","#5d9fe0"),
   lanterns(220,980,300,10)]},
 {name:"Ngắm trăng Tsukimi trên đồng lúa",sky:"#e2ddfa",ps:"leaf",pc:"#f2c94c",bloom:"#f2d08a",d:()=>[
   moon(620,130,66)+cloud(240,90,.75)+cloud(950,70,.65,1)+ridge(336,60,FARB("#c9d6ee","#b2c2e2"),2.6)+mist(318,.55),
   hill("M-60 440 Q300 324 640 354 Q900 324 1260 344 V440Z","#b6d6a4","#97c18a")+house(860,384,.85,"#fff3e0","#6b5a8f")
   +hill("M-60 440 L-60 374 Q600 348 1260 374 L1260 440Z","#f6d363","#e9b93c")+[388,404,420,434].map(y=>`<path d="M-60 ${y} Q600 ${y-22} 1260 ${y}" fill="none" stroke="#d9a730" stroke-width="2.5" opacity=".6"/>`).join(""),
   susuki(370,436,1.15)+susuki(460,442,.95)+susuki(770,442,1.05)+dango(610,438,.95)]},
 {name:"Chùa Vàng Kinkaku-ji mùa thu",sky:"#ffe3bd",ps:"maple",pc:"#ff8a3c",bloom:"#ff8a3c",d:()=>[
   sun(250,100,42,"#ffb067")+cloud(800,60,.8,1)+ridge(320,70,FARB("#e6d3a6","#cdb98a"),.4)+mist(304,.5)+pine(360,350,.95)+pine(850,350,1.05),
   water(382,"#8fd6f2","#4fa9e0")+kin(600,376,1),
   tree(430,392,1,AMBER)+tree(780,394,1,MOMIJI)+hill("M-60 440 Q600 418 1260 440Z","#c9b067","#a8914f")+tree(300,440,1,AMBER)+tree(920,440,1,MOMIJI)]},
 {name:"Núi Phú Sĩ & hồ Kawaguchi lá đỏ",sky:"#ffdcc7",ps:"maple",pc:"#e5484d",bloom:"#e5484d",d:()=>[
   sun(1000,92,38,"#ffb067")+cloud(140,60,.85)+cloud(600,30,.65,1)+fuji(600,354,700,256)+water(354,"#a3ddf5","#62b9e6")
   +`<g opacity=".22"><g transform="translate(0 708) scale(1 -1)">${fuji(600,354,700,256)}</g></g>`+mist(346,.45,20),
   hill("M-60 440 Q260 380 540 440Z","#b3d98f","#8fc472")+hill("M660 440 Q940 380 1260 440Z","#b3d98f","#8fc472"),
   tree(300,424,1.15,MOMIJI)+tree(430,438,.95,AMBER)+tree(800,434,1.05,AMBER)+tree(930,424,1.15,MOMIJI)]},
 {name:"Lễ hội tuyết Sapporo",sky:"#d9ecff",ps:"snow",pc:"#ffffff",bloom:"#ffffff",d:()=>[
   cloud(150,60,.85)+cloud(850,50,.75,1)+fuji(300,338,520,140)+fuji(900,338,620,170)+mist(322,.6),
   hill("M-60 440 Q300 352 640 374 Q900 348 1260 368 V440Z",...SNOWG)+tower(600,390,.95)+house(430,402,.95,"#fff3e0","#e5484d",1)+house(780,402,.95,"#fff3e0","#4a8fd6",1),
   hill("M-60 440 Q600 412 1260 432 V440Z","#ffffff","#eef4fc")+pine(300,432,1,1)+pine(905,432,1,1)+snowman(700,440,.9)]}
];
let sceneN=0;
function drawScene(m,dir){
  const S=SCENE[m];U="s"+(++sceneN)+"_";gid=0;
  const sgc=(x,y)=>`<circle cx="${x}" cy="${y}" r="19" class="s-wv"/><circle cx="${x}" cy="${y}" r="19" class="s-wl"/><circle cx="${x}" cy="${y}" r="13" class="s-wl"/><circle cx="${x}" cy="${y}" r="7" class="s-wl"/>`;
  defs=`<filter id="${uid("blur")}" x="-5%" y="-150%" width="110%" height="400%"><feGaussianBlur stdDeviation="9"/></filter><pattern id="${uid("sg")}" width="40" height="20" patternUnits="userSpaceOnUse"><rect width="40" height="20" class="s-wv"/>${sgc(20,0)}${sgc(0,10)}${sgc(40,10)}${sgc(20,20)}</pattern>`;
  const [far,mid,near]=S.d();
  const box=$("scenery"), olds=[...box.children];
  box.style.setProperty("--dx",((dir||0)*70)+"px");
  olds.forEach(o=>{o.classList.remove("enter","first");o.classList.add("leave");setTimeout(()=>o.remove(),1200)});
  box.insertAdjacentHTML("beforeend",`<svg class="sv ${olds.length&&olds[0].classList.contains("sv")?"enter":"first"}" viewBox="0 0 1200 440" preserveAspectRatio="xMidYMax slice"><defs>${defs}</defs><g class="L1">${far}</g><g class="L2">${mid}</g><g class="L3">${near}</g></svg>`);
  document.documentElement.style.setProperty("--sky",S.sky);document.documentElement.style.setProperty("--bk",["#2e4a8a", "#2e4a8a", "#b8577a", "#b8577a", "#2e4a8a", "#2f6a7a", "#2e4a8a", "#4a3a8a", "#2e4a8a", "#b8562f", "#b8562f", "#2e4a8a"][m]);
  $("branch").style.setProperty("--bloom",S.bloom);
  $("place").innerHTML=bico("pin","bt-in")+esc(S.name);
  PART.pa=new Path2D(SHAPES[S.ps]);PART.ca=S.pc;
}



