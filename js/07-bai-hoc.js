/* ---------- Bài học: 50 bài theo số bài Minna, nội dung tự soạn ---------- */
/* nhãn tiếng Việt đầu câu ví dụ ("Hỏi:", "→ Trả lời:", "A:"): tách riêng để không đọc và không phiên âm */
const egSplit=j=>{const m=/^(→\s*)?(?:([^\u3040-\u30ff\u3400-\u9fff「」{}\[\]\n]{1,24}?):\s*)?/.exec(j);const lb=((m[1]?"→ ":"")+(m[2]||"")).trim();return [lb,j.slice(m[0].length)]};
/* ruby: 漢字{かんじ} -> <ruby> */
const rb=t=>esc(t).replace(/([一-龯々〆ヵヶ]+)\{([^}]+)\}/g,"<ruby>$1<rt>$2</rt></ruby>");
const KNUM=n=>{const d=["","一","二","三","四","五","六","七","八","九"];if(n<10)return d[n];const t=Math.floor(n/10),o=n%10;return (t>1?d[t]:"")+"十"+d[o]};
/* [số bài, tên chủ đề, các điểm ngữ pháp] */
const LS_LIST=[
[1,"Chào hỏi & giới thiệu bản thân",["N1 は N2 です", "N1 は N2 じゃ(では) ありません", "N1 は N2 ですか", "N も", "N1 の N2", "～さん"]],
[2,"Đồ vật quanh mình",["これ・それ・あれ", "この・その・あの N", "そうです", "～か、～か", "N1 の N2 (của ai)", "の thay cho danh từ", "お～", "そうですか"]],
[3,"Ở đâu thế?",["ここ・そこ・あそこ・こちら…", "N は (địa điểm) です", "どこ・どちら", "N1 の N2 (xuất xứ)", "Bảng こ・そ・あ・ど", "お～"]],
[4,"Giờ giấc & thói quen",["今 ～時～分です", "V ます・ません・ました・ませんでした", "N(thời gian) に V", "N1 から N2 まで", "N1 と N2", "～ね"]],
[5,"Đi đâu, đi bằng gì",["N(địa điểm) へ 行きます・来ます・帰ります", "どこ[へ]も 行きません", "N(phương tiện) で 行きます", "N(người) と V", "いつ", "～よ", "そうですね"]],
[6,"Ăn uống & rủ rê",["N を V (ngoại động từ)", "N を します", "何を しますか", "なん và なに", "N(địa điểm) で V", "V ませんか", "V ましょう", "～か (đồng tình)"]],
[7,"Cho và nhận",["N(công cụ, phương tiện) で V", "「từ」は ～語で 何ですか", "N(người) に あげます", "N(người) に もらいます", "もう V ました", "Tỉnh lược trợ từ"]],
[8,"Tính từ & cảm nhận",["Tính từ い・な", "N は Adj です", "Adj + N", "～が、～", "とても・あまり", "N は どうですか", "どんな N ですか", "そうですね"]],
[9,"Sở thích & khả năng",["N が あります・わかります", "N が 好き・嫌い・上手・下手です", "どんな N", "よく・だいたい・たくさん・少し…", "～から、～ (lý do)", "どうして"]],
[10,"Có ai, có gì ở đâu",["N が あります・います", "(địa điểm) に N が あります・います", "N は (địa điểm) に あります・います", "N1 の N2 (vị trí)", "N1 や N2", "N ですか (hỏi lại)"]],
[11,"Đếm số lượng",["Cách đếm số lượng", "Cách dùng lượng từ", "(khoảng thời gian) に ～回 V", "Lượng từ だけ・N だけ"]],
[12,"So sánh",["Quá khứ của N và tính từ な", "Quá khứ của tính từ い", "N1 は N2 より Adj です", "N1 と N2 と どちらが Adj ですか", "N の 中で 何が いちばん Adj ですか", "Adj の (の thay danh từ)"]],
[13,"Mong muốn",["N が 欲しいです", "V たいです", "N(địa điểm) へ V に 行きます", "どこか・何か", "ご～"]],
[14,"Thể て (1): nhờ vả",["Các nhóm động từ", "Thể て", "V て ください", "V て います (đang)", "V ましょうか", "N が V", "すみませんが"]],
[15,"Xin phép & cấm",["V ても いいですか", "V ては いけません", "V て います (trạng thái)", "N に V", "N1 に N2 を V"]],
[16,"Nối hành động",["Nối câu bằng thể て", "V1 て から、V2", "N1 は N2 が Adj", "N を V (rời khỏi, xuống)", "どうやって", "どれ・どの N"]],
[17,"Thể ない: không cần, phải làm",["Thể ない", "V ないで ください", "V なければ なりません", "V なくても いいです", "Chủ đề hóa tân ngữ", "N(thời gian) までに V"]],
[18,"Thể từ điển: có thể làm",["Thể từ điển", "N・V こと が できます", "趣味は N・V ことです", "V る・N の・lượng từ まえに", "なかなか", "ぜひ"]],
[19,"Thể た: trải nghiệm",["Thể た", "V た ことが あります", "V たり、V たり します", "Adj く・に・N に なります"]],
[20,"Thể thông thường",["Thể lịch sự và thể thông thường", "Phân biệt hai thể", "Hội thoại dùng thể thông thường"]],
[21,"Suy nghĩ & trích dẫn",["～と 思います", "「câu」と 言います", "～でしょう？", "N1(địa điểm) で N2 が あります", "N(tình huống) で", "N でも V", "V ないと…"]],
[22,"Mệnh đề bổ nghĩa",["Mệnh đề bổ nghĩa cho danh từ", "V る 時間・約束・用事", "V ましょうか"]],
[23,"Khi... / Hễ...",["～とき、～", "V る・V た とき", "V る と、～", "N が Adj", "N を V (di chuyển qua)"]],
[24,"Làm giúp nhau",["くれます", "V て あげます・もらいます・くれます", "N1 は N2 が V"]],
[25,"Nếu... / Dù...",["～たら、～ (điều kiện)", "V たら、～ (khi đã)", "～ても、～", "もし", "Chủ ngữ của mệnh đề phụ"]],
[26,"Giải thích lý do",["～んです","V て いただけませんか","なに V たら いいですか","N は (chủ đề)"]],
[27,"Thể khả năng",["Thể khả năng","みえます・きこえます","できます","しか ～ない"]],
[28,"Vừa... vừa...",["V ながら","V て います (thói quen)","～し、～し","それで"]],
[29,"Trạng thái kết quả",["V て います (kết quả)","V て しまいました","V て しまいます"]],
[30,"Chuẩn bị sẵn",["V て あります","V て おきます","まだ V て います","～とか"]],
[31,"Dự định",["Thể ý chí","V ようと おもって います","V る つもりです","よていです"]],
[32,"Lời khuyên & dự đoán",["V た ほうが いいです","～でしょう","～かもしれません","きっと・たぶん"]],
[33,"Mệnh lệnh & truyền lời",["Thể mệnh lệnh・cấm chỉ","～と よみます・～という いみです","～と いって いました","つたえて いただけませんか"]],
[34,"Làm theo",["V た・N の とおりに","V た・N の あとで","V て・V ないで (cách thức)"]],
[35,"Thể điều kiện ば",["Thể ば","～なら","～ば ～ほど"]],
[36,"Để mà... / Cố gắng",["V る・V ない ように","V る ように なります","V る ように します"]],
[37,"Thể bị động",["Thể bị động","N は N に V られます","N から・N で つくられます"]],
[38,"Danh từ hóa động từ",["V のは Adj です","V のが Adj です","V のを わすれました","V のは N です"]],
[39,"Nguyên nhân & cảm xúc",["V て・V なくて (nguyên nhân)","N で (nguyên nhân)","～ので","とちゅうで"]],
[40,"Không biết có... không",["Từ để hỏi + ～か","～か どうか","V て みます","Adj さ"]],
[41,"Kính ngữ khi cho nhận",["いただきます・くださいます","やります","V て いただきます・くださいます"]],
[42,"Mục đích",["V る・N の ために","V のに・N に (dùng để)","Lượng từ + は・も"]],
[43,"Trông có vẻ",["V そうです (sắp)","Adj そうです (trông)","V て きます (đi rồi về)"]],
[44,"Quá... / Dễ, khó...",["V すぎます","V やすい・にくい","Adj く・に します","N に します (chọn)"]],
[45,"Trường hợp & trái ý",["～ばあいは","～のに"]],
[46,"Đúng lúc / Vừa mới",["V る・V て いる・V た ところです","V た ばかりです","～はずです"]],
[47,"Nghe nói & hình như",["～そうです (nghe nói)","～ようです (hình như)","こえ・おと・におい が します"]],
[48,"Thể sai khiến",["Thể sai khiến","V させて いただけませんか"]],
[49,"Tôn kính ngữ",["Tôn kính ngữ (そんけいご)","お V に なります","いらっしゃいます・めしあがります"]],
[50,"Khiêm nhường ngữ",["Khiêm nhường ngữ (けんじょうご)","お V します","まいります・いたします"]]
];
/* nội dung từng bài (từ vựng, ngữ pháp, hội thoại, nhóm từ) dựng từ LS_HB ở dưới */
const LS_DATA={}, LS_GROUPS={};
/* từ của riêng Tài: [w,r,m,1,chỉ số,nhóm] */
const lsMine=n=>((lsSt(n).mine)||[]).map((x,k)=>x&&x.w?[x.w,x.r||"",x.m||"",1,k,x.g||""]:null).filter(Boolean);
let lsOnlyMine=false;try{lsOnlyMine=localStorage.getItem("jp-onlymine")==="1"}catch(e){}
const gKey=t=>t.replace(/^[^\p{L}\p{N}]+/u,"").trim().toLowerCase();
/* gom từ theo nhóm: nhóm có sẵn của bài, từ tự nhập vào nhóm bạn ghi (hoặc "Từ của tôi") */
function lsGrouped(n){
  const base=lsOnlyMine&&lsMine(n).length?[]:((LS_DATA[n]||{}).v||[]), defs=LS_GROUPS[n]||[], used=new Set(), out=[];
  for(const [name,ws,compact] of defs){const items=ws.map(w=>{const x=base.find(y=>y[0]===w&&!used.has(y));if(x)used.add(x);return x}).filter(Boolean);out.push({name,compact:false,items})}
  const rest=base.filter(x=>!used.has(x));if(rest.length)out.push({name:"📚 Từ khác",compact:false,items:rest});
  for(const it of lsMine(n)){
    const g=it[5]?out.find(o=>gKey(o.name)===gKey(it[5])):null;
    if(g)g.items.push(it);else{const nm=it[5]?"🏷️ "+it[5]:"✍️ Từ của tôi";let o=out.find(x=>x.name===nm);if(!o){o={name:nm,compact:false,items:[]};out.push(o)}o.items.push(it)}
  }
  return out.filter(o=>o.items.length);
}
const lsVocab=n=>lsGrouped(n).flatMap(o=>o.items);
for(const n in LS_HB){const h=LS_HB[n];
  LS_DATA[n]={hb:true,jp:h.jp,jpf:h.jpf,v:h.v.map(([w,r,m,hv])=>[w,r,m,0,0,"",hv]),g:h.g.map(([t,html,eg,th])=>[t,{html},eg,th]),t:h.t,s:h.s,ref:h.ref||[],ex:h.ex||[],p:h.p,e:h.e,c:h.c,d:{t:h.dt,ctx:h.d.ctx,l:h.d.l}};
  LS_GROUPS[n]=h.groups;
  /* chỉnh vài mục cho đầy đủ */
  LS_DATA[n].v.forEach(x=>{if(x[0]==="どうぞよろしく"){x[0]="どうぞ よろしく お願いします";x[1]="どうぞ よろしく おねがいします";x[2]="rất mong được giúp đỡ (nói gọn: どうぞ よろしく)"}});
  LS_GROUPS[n].forEach(g=>{g[1]=g[1].map(w=>w==="どうぞよろしく"?"どうぞ よろしく お願いします":w)});
  LS_LIST[n-1][1]=h.title;LS_LIST[n-1][2]=h.g.map(x=>x[0]);
}
const LS_PASS=.8;
const lsSt=n=>((state.lessons||{})[n])||{};
const lsDone=n=>!!lsSt(n).done;
const lsOpen=n=>n===1||lsDone(n-1);
const lsCur=()=>{for(const [n] of LS_LIST)if(!lsDone(n))return n;return 50};
let lsN=null, lsTab="v", LQ=null, fcI=0, fcFlip=false, fcOrder=null, lsSig="";
function lsSet(n,patch){state.lessons={...(state.lessons||{})};state.lessons[n]={...lsSt(n),...patch};persist()}

function lsRenderList(force){
  const done=LS_LIST.filter(([n])=>lsDone(n)).length, cur=lsCur();
  const sig=JSON.stringify(state.lessons||{});
  if(!force&&sig===lsSig&&$("lsGrid").children.length){lsSetView(lsView);return}lsSig=sig;
  const words=LS_LIST.filter(([n])=>lsDone(n)).reduce((a,[n])=>a+lsVocab(n).length,0);
  $("lsDone").textContent=done;$("lsWords").textContent=words;
  const pct=done/50;$("lsRing").style.setProperty("--p",pct);$("lsPct").textContent=Math.round(pct*100)+"%";
  $("lsHeroPet").innerHTML=`<span>${chibi(themeM??now.getMonth(),2)}</span>`;
  const tile=([n,t,g],i)=>{
    const open=lsOpen(n), d=lsDone(n), has=!!LS_DATA[n]||lsMine(n).length>0, st=lsSt(n), isCur=n===cur&&open&&!d;
    const cls=["lt",d?"done":"",!open?"lock":"",isCur?"cur":"",!has?"soon":""].join(" ");
    const badge=d?`<span class="lt-seal" aria-label="Đã hoàn thành">合格</span>`:!open?`<span class="lt-lock" aria-hidden="true">🔒</span>`:"";
    const meta=d?`Đã xong${st.best!=null?` · ${st.best}/${st.bestN}`:""}`:!open?"Hoàn thành bài trước để mở":has?(isCur?"Học tiếp nào ›":"Sẵn sàng"):"Đang soạn nội dung";
    return `<button type="button" class="${cls}" data-n="${n}" style="--d:${Math.min(i,24)*35}ms" aria-label="Bài ${n}: ${esc(t)}${!open?" (đang khóa)":""}">
      <span class="lt-no"><small>第</small><b>${n}</b><small>課</small></span>
      <span class="lt-body"><span class="lt-t">${esc(t)}</span><span class="lt-g">${esc(g[0])}</span><span class="lt-m">${meta}</span></span>${badge}</button>`};
  $("lsGrid").innerHTML=LS_LIST.slice(0,25).map(tile).join("");
  $("lsGrid2").innerHTML=LS_LIST.slice(25).map((x,i)=>tile(x,i)).join("");
  lsSetView(lsView);
}
/* ---------- Tōkaidō: 50 bài = 50 trạm dừng từ Edo tới Kyoto ---------- */
const TK_ST=[["品川","Shinagawa"],["川崎","Kawasaki"],["神奈川","Kanagawa"],["保土ヶ谷","Hodogaya"],["戸塚","Totsuka"],["藤沢","Fujisawa"],["平塚","Hiratsuka"],["大磯","Ōiso"],["小田原","Odawara"],["箱根","Hakone"],
 ["三島","Mishima"],["沼津","Numazu"],["原","Hara"],["吉原","Yoshiwara"],["蒲原","Kanbara"],["由比","Yui"],["興津","Okitsu"],["江尻","Ejiri"],["府中","Fuchū"],["鞠子","Mariko"],
 ["岡部","Okabe"],["藤枝","Fujieda"],["島田","Shimada"],["金谷","Kanaya"],["日坂","Nissaka"],["掛川","Kakegawa"],["袋井","Fukuroi"],["見附","Mitsuke"],["浜松","Hamamatsu"],["舞阪","Maisaka"],
 ["新居","Arai"],["白須賀","Shirasuka"],["二川","Futagawa"],["吉田","Yoshida"],["御油","Goyu"],["赤坂","Akasaka"],["藤川","Fujikawa"],["岡崎","Okazaki"],["知立","Chiryū"],["鳴海","Narumi"],
 ["宮","Miya"],["桑名","Kuwana"],["四日市","Yokkaichi"],["石薬師","Ishiyakushi"],["庄野","Shōno"],["亀山","Kameyama"],["関","Seki"],["坂下","Sakanoshita"],["土山","Tsuchiyama"],["水口","Minakuchi"],
 ["石部","Ishibe"],["草津","Kusatsu"],["大津","Ōtsu"]];
const tkSt=n=>TK_ST[Math.round(n*53/50)-1];
const TK_REG=[
 ["相模","Sagami","Biển Kanagawa & đèo Hakone","sea"],["駿河","Suruga","Dưới chân núi Phú Sĩ","fuji"],["遠江","Tōtōmi","Đồi chè & hồ Hamana","tea"],
 ["三河・尾張","Mikawa · Owari","Lâu đài & cầu gỗ Yahagi","castle"],["伊勢・近江","Ise · Ōmi","Đèo Suzuka & hồ Biwa","lake"]];
const TK_ART={
 sea:`<path d="M0 180V118Q36 100 66 112Q104 58 166 68Q214 76 222 108Q204 92 182 100Q198 112 188 130Q172 110 150 122Q142 150 118 162Q200 152 320 142V180Z" fill="#2c4f8c"/><path d="M166 68Q214 76 222 108Q206 96 190 98Q206 84 166 68Z" fill="#fff"/><path d="M118 162Q134 150 144 130" stroke="#fff" stroke-width="3" fill="none"/><path d="M232 130L262 98Q268 93 274 98L304 130Z" fill="#6f8fc4"/><path d="M252 108L262 98Q268 93 274 98L284 108Q276 113 268 106Q260 113 252 108Z" fill="#fff"/>${[0,40,80,120,160,200,240,280].map(x=>`<path d="M${x} 180a20 20 0 0 1 40 0M${x+6} 180a14 14 0 0 1 28 0" stroke="#8fb0de" stroke-width="2" fill="none"/>`).join("")}`,
 fuji:`<path d="M8 180L138 52Q160 34 182 52L312 180Z" fill="#5d87c4"/><path d="M160 40Q172 44 182 52L312 180H230Z" fill="#000" opacity=".1"/><path d="M108 82L138 52Q160 34 182 52L212 82Q198 92 186 82Q174 96 160 84Q148 96 136 84Q122 94 108 82Z" fill="#fff"/><path d="M0 180V150Q60 138 120 156Q200 140 320 152V180Z" fill="#6aa66f"/><g fill="#2f6f4a"><path d="M40 160L58 120L76 160Z"/><path d="M262 166L278 130L294 166Z"/></g>`,
 tea:`<path d="M0 180Q70 104 168 138Q244 112 320 132V180Z" fill="#5aa86a"/>${[118,130,142,154,166].map(y=>`<path d="M0 ${y+14}Q90 ${y-24} 180 ${y+2}Q250 ${y-12} 320 ${y+4}" stroke="#3f8a52" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("")}<ellipse cx="250" cy="170" rx="74" ry="12" fill="#7fb6e0"/><path d="M236 166h28l-5 6h-18z" fill="#6b4433"/><path d="M250 165V138L265 163Z" fill="#fff8e8" stroke="#6b4433" stroke-width="1.5"/>`,
 castle:`<path d="M30 180L44 150H136L150 180Z" fill="#a9a3b8"/><rect x="54" y="122" width="72" height="28" fill="#fff"/><path d="M44 124Q52 120 58 110H122Q128 120 136 124Z" fill="#3a3f5c"/><rect x="66" y="92" width="48" height="20" fill="#fff"/><path d="M58 96Q64 92 68 84H112Q116 92 122 96Z" fill="#3a3f5c"/><path d="M70 86L90 64L110 86Z" fill="#3a3f5c"/><path d="M87 66L90 58L93 66Z" fill="#f2bf3a"/>${[62,82,102].map(x=>`<rect x="${x}" y="130" width="8" height="9" fill="#3a3f5c"/>`).join("")}<path d="M170 176Q236 128 310 176" stroke="#9a5b3c" stroke-width="7" fill="none"/><path d="M170 176Q236 136 310 176" stroke="#c97f52" stroke-width="2" fill="none"/>${[190,214,238,262,286].map(x=>`<path d="M${x} ${176-Math.round(40*Math.sin((x-170)/140*Math.PI))}V180" stroke="#9a5b3c" stroke-width="4"/>`).join("")}`,
 lake:`<path d="M0 156Q56 104 116 142Q178 96 248 136Q288 112 320 128V180H0Z" fill="#8a7fb8" opacity=".75"/><rect y="150" width="320" height="30" fill="#7fb6e0"/><g fill="#d24a36"><path d="M56 132Q86 126 116 132L114 137Q86 131 58 137Z"/><rect x="62" y="142" width="48" height="4"/><rect x="68" y="134" width="5" height="40"/><rect x="99" y="134" width="5" height="40"/></g><g transform="translate(250 176)">${[0,1,2,3].map(i=>{const w=40-i*8,y=-i*18;return `<rect x="${-w*.3}" y="${y-14}" width="${w*.6}" height="14" fill="#d24a36"/><path d="M${-w/2-6} ${y-12}L${-w/2+4} ${y-20}H${w/2-4}L${w/2+6} ${y-12}Z" fill="#3a3f5c"/>`}).join("")}<rect x="-1.5" y="-96" width="3" height="22" fill="#e0a62a"/></g>`
};
const TK_START=`<svg viewBox="0 0 220 90" aria-hidden="true"><path d="M8 72Q110 26 212 72" stroke="#8a5a3c" stroke-width="9" fill="none"/><path d="M8 66Q110 20 212 66" stroke="#c9875a" stroke-width="3" fill="none"/>${[30,62,94,126,158,190].map(x=>`<path d="M${x} ${72-Math.round(46*Math.sin((x-8)/204*Math.PI))}V86" stroke="#8a5a3c" stroke-width="4"/>`).join("")}<path d="M0 86H220" stroke="#7fb6e0" stroke-width="8"/></svg>`;
const TK_END=`<svg viewBox="0 0 220 110" aria-hidden="true"><path d="M8 96Q110 66 212 96" stroke="#8a5a3c" stroke-width="8" fill="none"/>${[40,80,120,160,200].map(x=>`<path d="M${x} ${96-Math.round(28*Math.sin((x-8)/204*Math.PI))}V108" stroke="#8a5a3c" stroke-width="4"/>`).join("")}<g transform="translate(160 76)">${[0,1,2,3,4].map(i=>{const w=46-i*7,y=-i*14;return `<rect x="${-w*.3}" y="${y-11}" width="${w*.6}" height="11" fill="#d24a36"/><path d="M${-w/2-5} ${y-9}L${-w/2+3} ${y-16}H${w/2-3}L${w/2+5} ${y-9}Z" fill="#3a3f5c"/>`}).join("")}<rect x="-1.5" y="-88" width="3" height="18" fill="#e0a62a"/></g><path d="M0 108H220" stroke="#7fb6e0" stroke-width="6"/></svg>`;

function tkPerfect(n){const s=lsSt(n);return !!(s.done&&s.best!=null&&s.bestN&&s.best>=s.bestN)}
function seal(n,gold){
  const [k]=tkSt(n), col=gold?"#c99a2e":"#c23b2a", ch=[...k], fs=ch.length<=1?40:ch.length===2?30:ch.length===3?23:17, rot=((n*37)%15)-7, round=n%2===1;
  const t=ch.map((c,i)=>`<text x="50" y="${(50+(i-(ch.length-1)/2)*fs*1.04+fs*.36).toFixed(1)}" text-anchor="middle" font-size="${fs}">${c}</text>`).join("");
  const fr=round?`<circle cx="50" cy="50" r="44" stroke-width="5"/><circle cx="50" cy="50" r="37" stroke-width="1.6"/>`:`<rect x="7" y="7" width="86" height="86" rx="9" stroke-width="5"/><rect x="14" y="14" width="72" height="72" rx="5" stroke-width="1.6"/>`;
  return `<svg viewBox="0 0 100 100" class="seal${gold?" gold":""}" style="transform:rotate(${rot}deg)" aria-hidden="true"><g fill="none" stroke="${col}" filter="url(#tkInk)">${fr}</g><g fill="${col}" font-family="'Kaisei Decol','Hiragino Mincho ProN','Yu Mincho',serif" font-weight="700" filter="url(#tkInk)">${t}</g></svg>`;
}
let lsView="map";try{lsView=localStorage.getItem("ls-view")||"map"}catch(e){}
function lsSetView(v){
  lsView=v;try{localStorage.setItem("ls-view",v)}catch(e){}
  document.querySelectorAll("#lsSwitch button").forEach(b=>{const on=b.dataset.v===v;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)});
  $("lsMapSec").hidden=v!=="map";$("lsBookSec").hidden=v!=="book";document.querySelectorAll("#viewLessons .lsec").forEach(s=>s.hidden=v!=="list");
  if(v==="map")tkRender();if(v==="book")bookRender();
}
$("lsSwitch").addEventListener("click",e=>{const b=e.target.closest("[data-v]");if(b)lsSetView(b.dataset.v)});

let tkW=0;
function tkPoints(W){
  const P=[],desk=W>=720,bands=[];
  if(desk){const pad=Math.max(70,W*.09),gx=(W-2*pad)/4,rowH=150,gap=96;let y=150;
    for(let r=0;r<10;r++){if(r%2===0){bands.push(y);y+=gap}for(let c=0;c<5;c++){P[r*5+c+1]={x:pad+(r%2?4-c:c)*gx,y,side:"B"}}y+=rowH}
    P[0]={x:pad,y:58};P[51]={x:pad,y:y+20};bands.push(y-40);return {P,bands,H:y+150,desk,gx}}
  const A=W*.24;let y=150;
  for(let n=1;n<=50;n++){if((n-1)%10===0){bands.push(y);y+=112}const x=W/2+A*Math.sin((n-1)*.62+.9);P[n]={x,y,side:x>W/2?"L":"R"};y+=100}
  P[0]={x:W/2+A*Math.sin(.28),y:58};P[51]={x:W/2+A*Math.sin(49*.62+1.52),y:y+10};bands.push(y-40);
  return {P,bands,H:y+150,desk,gx:0};
}
function tkPath(P,a,b){let d=`M${P[a].x.toFixed(1)} ${P[a].y.toFixed(1)}`;
  for(let i=a;i<b;i++){const p0=P[Math.max(a,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(b,i+2)];
    d+=` C${(p1.x+(p2.x-p0.x)/6).toFixed(1)} ${(p1.y+(p2.y-p0.y)/6).toFixed(1)} ${(p2.x-(p3.x-p1.x)/6).toFixed(1)} ${(p2.y-(p3.y-p1.y)/6).toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`}
  return d}
function tkRender(){
  const box=$("tkMap");if(!box||$("lsMapSec").hidden)return;
  const W=box.clientWidth;if(!W)return;tkW=W;
  const {P,bands,H,desk,gx}=tkPoints(W), cur=lsCur(), all=lsDone(50), reach=all?51:cur;
  const doneN=LS_LIST.filter(([n])=>lsDone(n)).length;
  let h=`<svg class="tk-road" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">`;
  h+=`<path d="${tkPath(P,0,51)}" class="tk-r0"/><path d="${tkPath(P,0,51)}" class="tk-r1"/>`;
  if(reach>0)h+=`<path d="${tkPath(P,0,reach)}" class="tk-r2" id="tkDone"/>`;
  h+=`</svg>`;
  TK_REG.forEach(([k,ro,vn,art],i)=>{const top=bands[i]-10,bot=(bands[i+1]||H)-10;
    h+=`<div class="tk-band b-${art}" style="top:${top}px;height:${bot-top}px"><svg class="tk-art" viewBox="0 0 320 180" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">${TK_ART[art]}</svg></div>`;
    h+=`<div class="tk-reg" style="top:${bands[i]+8}px"><b>${k}</b><span>${ro} · ${vn}</span><small>Bài ${i*10+1}–${i*10+10}</small></div>`});
  h+=`<div class="tk-end tk-start" style="left:${P[0].x}px;top:${P[0].y}px">${TK_START}<span><b>日本橋</b> Nihonbashi · Edo</span></div>`;
  h+=`<div class="tk-end tk-goal${all?" on":""}" style="left:${P[51].x}px;top:${P[51].y}px">${TK_END}<span><b>京都 三条大橋</b> Kyoto${all?" · Đã tới nơi!":""}</span></div>`;
  for(let n=1;n<=50;n++){const [,t]=LS_LIST[n-1],[k,ro]=tkSt(n),p=P[n],d=lsDone(n),open=lsOpen(n),st=lsSt(n),isCur=n===cur&&!d&&open,gold=tkPerfect(n);
    const cls=["tk-st",p.side,d?"done":"",gold?"gold":"",isCur?"cur":"",!open?"lock":""].join(" ");
    const meta=d?`Đã qua trạm${st.best!=null?` · ${st.best}/${st.bestN}`:""}`:!open?"Chưa tới":isCur?"Bạn đang ở đây":"Sẵn sàng";
    const lw=desk?Math.min(gx-14,186):Math.max(110,(p.side==="R"?W-p.x:p.x)-44);
    h+=`<button type="button" class="${cls}" data-n="${n}" style="left:${p.x.toFixed(1)}px;top:${p.y.toFixed(1)}px;--lw:${lw.toFixed(0)}px" aria-label="Bài ${n}, trạm ${ro}: ${esc(t)}. ${meta}">
      <span class="tk-n"><b>${n}</b>${d?`<i aria-hidden="true">済</i>`:""}</span>
      <span class="tk-l"><span class="tk-s"><span lang="ja">${k}</span> · ${ro}</span><span class="tk-t">${esc(t)}</span><span class="tk-m">${meta}${GAME_N.includes(n)?` · <b class="tk-3d">3D</b>`:""}</span></span></button>`}
  h+=`<div class="tk-pet" id="tkPet" aria-hidden="true"><span>${chibi(themeM??now.getMonth(),2)}</span></div><div class="tk-walker" id="tkWalker" aria-hidden="true"><span class="tkw-a">${cbWalker(0)}</span><span class="tkw-b">${cbWalker(1)}</span></div>`;
  box.style.height=H+"px";box.innerHTML=h;
  $("tkSub").textContent=all?"Bạn đã đi hết 53 trạm Tōkaidō tới Kyoto. お疲れさま!":`Đã qua ${doneN}/50 trạm · Đang ở trạm ${tkSt(cur)[1]} (bài ${cur})`;
  let last=0;try{last=Number(sessionStorage.getItem("tk-reach")||0)}catch(e){}
  const dp=$("tkDone");
  if(dp&&reach>last&&last>0&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
    const L=dp.getTotalLength(),L0=last>0?(()=>{const t=document.createElementNS("http://www.w3.org/2000/svg","path");t.setAttribute("d",tkPath(P,0,last));dp.parentNode.appendChild(t);const v=t.getTotalLength();t.remove();return v})():0;
    dp.style.strokeDasharray=L;dp.style.strokeDashoffset=L-L0;requestAnimationFrame(()=>requestAnimationFrame(()=>{dp.style.transition="stroke-dashoffset 1.6s cubic-bezier(.4,0,.2,1)";dp.style.strokeDashoffset=0}));
  }
  try{sessionStorage.setItem("tk-reach",reach)}catch(e){}
  tkRun(P,last,reach);
}
let tkRunId=0,tkFlip=false,tkAnim=null;const TK_RAD=27;
function tkRun(P,last,reach){
  const road=document.querySelector("#tkMap .tk-r0"),W=$("tkWalker"),Pt=$("tkPet");if(!road||!W)return;const id=++tkRunId;
  const lenTo=k=>{if(k<=0)return 0;const t=document.createElementNS("http://www.w3.org/2000/svg","path");t.setAttribute("d",tkPath(P,0,k));road.parentNode.appendChild(t);const v=t.getTotalLength();t.remove();return v};
  const LEAD=30,GAP=44;
  let ran=false;try{ran=sessionStorage.getItem("tk-ran")==="1"}catch(e){}
  const now0=performance.now();let An=tkAnim&&tkAnim.toK===reach&&now0<tkAnim.t0+tkAnim.dur?tkAnim:null;
  if(!An){const fk=reach>last?last:(!ran?Math.max(0,reach-1):reach);if(fk!==reach)An=tkAnim={fromK:fk,toK:reach,t0:now0,dur:0}}
  const to=lenTo(reach),from=An?lenTo(An.fromK):to;if(An&&!An.dur)An.dur=Math.min(4200,Math.max(1400,(to-from)*4));
  const at=l=>road.getPointAtLength(Math.max(0,l));
  const put=(l,rest)=>{const a=at(l-LEAD),b=at(l-LEAD-GAP),d=at(l-LEAD+3);if(Math.abs(d.x-a.x)>.3)tkFlip=d.x<a.x;
    if(rest){/* đứng yên: Tài đứng trên đồng xu trạm hiện tại, Tonton đứng cạnh, không đè lên trạm đã qua */
      const s=at(l),R=TK_RAD;W.style.left=s.x+"px";W.style.top=(s.y-R+6)+"px";Pt.style.left=(s.x+(tkFlip?34:-34))+"px";Pt.style.top=(s.y-R+12)+"px"}
    else{W.style.left=a.x+"px";W.style.top=a.y+"px";Pt.style.left=b.x+"px";Pt.style.top=b.y+"px"}
    W.classList.toggle("flip",tkFlip);Pt.classList.toggle("flip",tkFlip)};
  if(matchMedia("(prefers-reduced-motion: reduce)").matches||to-from<1){put(to,1);return}
  try{sessionStorage.setItem("tk-ran","1")}catch(e){}
  const dur=An.dur,t0=An.t0;W.classList.add("run");Pt.classList.add("run");
  (function step(t){if(id!==tkRunId)return;const k=Math.min(1,(t-t0)/dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;put(from+(to-from)*e);W.classList.toggle("f2",Math.floor(t/140)%2===1);
    if(k<1)requestAnimationFrame(step);else{tkAnim=null;W.classList.remove("run","f2");Pt.classList.remove("run");put(to,1)}})(performance.now());
}

$("tkMap").addEventListener("click",e=>{const b=e.target.closest(".tk-st");if(b)lsOpenLesson(Number(b.dataset.n))});
$("tkGo").onclick=()=>{const c=document.querySelector("#tkMap .tk-st.cur")||document.querySelector("#tkMap .tk-walker");if(c)c.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"center"});const b=document.querySelector("#tkMap .tk-st.cur");if(b)b.focus({preventScroll:true})};
if(window.ResizeObserver)new ResizeObserver(()=>{const b=$("tkMap");if(b&&b.clientWidth&&Math.abs(b.clientWidth-tkW)>4)tkRender()}).observe($("tkMap"));

function bookRender(){
  const g=$("gsGrid");if(!g||$("lsBookSec").hidden)return;
  let got=0,gold=0;
  g.innerHTML=LS_LIST.map(([n,t])=>{const d=lsDone(n),gd=tkPerfect(n),[k,ro]=tkSt(n);if(d)got++;if(gd)gold++;
    return `<button type="button" class="gs${d?" got":""}${gd?" gold":""}" data-n="${n}" aria-label="Bài ${n}, trạm ${ro}${d?gd?": dấu vàng (điểm tuyệt đối)":": đã có dấu":": chưa có dấu"}">
      <span class="gs-s">${d?seal(n,gd):`<span class="gs-empty"><b>${n}</b><span lang="ja">${k}</span></span>`}</span><span class="gs-c" title="${ro}">第${n}課</span></button>`}).join("");
  $("gsCount").innerHTML=`<b>${got}</b>/50 con dấu${gold?` · <b>${gold}</b> dấu vàng`:""}`;
}
$("gsGrid").addEventListener("click",e=>{const b=e.target.closest(".gs");if(b)lsOpenLesson(Number(b.dataset.n))});

function rStreak(){const R=RD(),d=new Date();if(!R[dkey(d)])d.setDate(d.getDate()-1);let c=0;while(R[dkey(d)]){c++;d.setDate(d.getDate()-1)}return c}
function markReview(){
  if(!canEdit)return;
  const t=new Date(),k=dkey(t),q=state.quiz=state.quiz||{},R={...(q.rdays||{})},first=!R[k],m=t.getMonth(),y=t.getFullYear();
  const before=gStageOf(rdaysIn(y,m));R[k]=(R[k]||0)+1;q.rdays=R;const after=gStageOf(rdaysIn(y,m));
  if(after>before){const a=Z[m];setTimeout(()=>{toast(`🎉 ${a.vn} đã lớn: ${GROW[after].t} (${GROW[after].k})!`,4000);try{celebrate()}catch(e){}},1200)}
  else if(first){const s=rStreak();setTimeout(()=>toast(`Đã ôn hôm nay ✓ · Chuỗi ${s} ngày liên tiếp`,3200),1200)}
}
function gcRender(){
  const box=$("gComp");if(!box)return;
  const t=new Date(),m=t.getMonth(),y=t.getFullYear(),a=Z[m],c=rdaysIn(y,m),g=gStageOf(c),s=rStreak(),R=RD(),today=!!R[dkey(t)];
  $("gcPet").innerHTML=`<span class="${today?"qdance":""}">${chibi(m,today?2:1,g)}</span>`;
  $("gcName").innerHTML=`${a.vn} <span lang="ja" class="gc-jn">${a.jn}</span>`;$("gcStage").textContent=`${GROW[g].k} · ${GROW[g].t}`;$("gcPet").title=`${a.vn} – bạn đồng hành tháng ${m+1} (năm ${a.sp.split(" ")[1]})`;
  $("gcStreak").innerHTML=`<b>${s}</b><span>ngày liên tiếp</span>`;$("gcStreak").classList.toggle("hot",s>=3);
  const nx=GROW[g+1];
  $("gcBar").style.width=(nx?Math.min(100,(c-GROW[g].need)/(nx.need-GROW[g].need)*100):100)+"%";
  $("gcNext").textContent=nx?`${c} ngày ôn trong tháng ${m+1} · Còn ${nx.need-c} ngày nữa để lớn thành ${nx.t}`:`${c} ngày ôn trong tháng ${m+1} · Đã thành Bậc thầy!`;
  $("gcSay").textContent=today?`${a.vn}: Hôm nay Tài đã ôn rồi, giỏi quá! また明日ね!`:`${a.vn}: Hôm nay mình chưa làm bài ôn nào. Làm một bài để mình lớn thêm nhé!`;
  const wd=["CN","T2","T3","T4","T5","T6","T7"];let w="";
  for(let i=6;i>=0;i--){const d=new Date(t);d.setDate(t.getDate()-i);const on=!!R[dkey(d)];w+=`<li class="${on?"on":""}${i===0?" td":""}"><i aria-hidden="true">${on?"✓":""}</i><span>${i===0?"Nay":wd[d.getDay()]}</span><span class="sr">${on?"đã ôn":"chưa ôn"}</span></li>`}
  $("gcWeek").innerHTML=w;
  $("gcSteps").innerHTML=GROW.map((G,i)=>`<li class="${i<g?"past":i===g?"now":"next"}"><span class="gs-pet">${chibi(m,i<=g?2:1,i)}</span><b>${G.t}</b><small>${G.need} ngày</small></li>`).join("");
}

function lsOpenLesson(n){
  if(!lsOpen(n)){toast(`Hoàn thành bài ${n-1} để mở khóa bài ${n} nhé 🔒`);const b=document.querySelector(`.lt[data-n="${n}"]`);if(b){b.classList.remove("nope");void b.offsetWidth;b.classList.add("nope")}return}
  location.hash="bai-"+n;
}

/* ---------- ngữ pháp: tô màu mẫu câu trong câu ví dụ, sơ đồ こ・そ・あ・ど ---------- */
const GK_JP=/[ぁ-ゖァ-ヺー一-龯々]+/g,KOSO_W=new Set("これ それ あれ どれ この その あの どの ここ そこ あそこ どこ こちら そちら あちら どちら".split(" "));
const kosoCls=k=>KOSO_W.has(k)?({"こ":"ko","そ":"so","あ":"a","ど":"do"})[k[0]]:"";
function gKeys(title,ex){const s=new Set(),a=title.indexOf("["),b=title.lastIndexOf("]");
  if(a>=0&&b>a)(title.slice(a,b+1).match(GK_JP)||[]).forEach(x=>s.add(x));
  const h=typeof ex==="string"?ex:(ex&&ex.html)||"";
  for(const m of h.matchAll(/<b class="gk">([\s\S]*?)<\/b>/g))(m[1].replace(/<rt>[\s\S]*?<\/rt>/g,"").replace(/<[^>]+>/g," ").match(GK_JP)||[]).forEach(x=>s.add(x));
  return [...s].filter(x=>x!=="ー").sort((x,y)=>y.length-x.length)}
const GK_AFTER=/^(?:[\s　。、，,.？！?!」』）)…〜~]|です|じゃ|では|は|も|を|に|が|か|よ|ね|の|と|へ|で)/;
function gMark(root){root.querySelectorAll(".gcard[data-k]").forEach(card=>{const keys=card.dataset.k.split("|").filter(Boolean);if(!keys.length)return;
  const re=new RegExp(keys.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"g");
  card.querySelectorAll(".geg .gj").forEach(gj=>{const nodes=[];const w=document.createTreeWalker(gj,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest("rt,rp,.glbl")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
    let s="",n;while((n=w.nextNode())){nodes.push([n,s.length]);s+=n.data}
    const hits=[];let m;re.lastIndex=0;
    while((m=re.exec(s))){const k=m[0],e=m.index+k.length;if(k.length===1&&/[ぁ-ゖ]/.test(k)&&e<s.length&&!GK_AFTER.test(s.slice(e)))continue;hits.push([m.index,e,kosoCls(k)])}
    for(const [a,b,c] of hits.reverse())for(const [node,off] of [...nodes].reverse()){const x=Math.max(a,off),y=Math.min(b,off+node.data.length);if(x>=y)continue;
      try{const r=document.createRange();r.setStart(node,x-off);r.setEnd(node,y-off);const mk=document.createElement("mark");mk.className="gpk"+(c?" "+c:"");r.surroundContents(mk)}catch(e){}}
  })})}
function kosoSvg(kind){
  const W={thing:["これ","それ","あれ","どれ"],det:["この〜","その〜","あの〜","どの〜"],place:["ここ","そこ","あそこ","どこ"],dir:["こちら","そちら","あちら","どちら"]}[kind];
  const C=["#23945a","#e0701c","#2f6fd6","#8a4fc7"],obj=kind==="place"||kind==="dir";
  const thing=(x,y,c)=>obj?`<path d="M${x} ${y+12}c-7-9-11-14-11-19a11 11 0 0 1 22 0c0 5-4 10-11 19z" fill="${c}"/><circle cx="${x}" cy="${y-7}" r="4" fill="#fff"/>`:`<rect x="${x-11}" y="${y-8}" width="22" height="18" rx="3" fill="${c}"/><path d="M${x-11} ${y-2}h22M${x} ${y-8}v18" stroke="#fff" stroke-width="2"/>`;
  const person=(x,k,lb)=>`<svg x="${x-24}" y="80" width="48" height="58" viewBox="10 4 80 97">${cbBust(k,{bg:false}).replace(/^<svg[^>]*>|<\/svg>$/g,"")}</svg><text class="kc" x="${x}" y="170">${lb}</text>`;
  return `<div class="koso"><svg viewBox="0 0 360 176" role="img" aria-label="Sơ đồ ${W.join(", ")}: こ gần người nói, そ gần người nghe, あ xa cả hai, ど để hỏi">
  <ellipse class="kz" cx="98" cy="112" rx="70" ry="42" fill="${C[0]}" stroke="${C[0]}"/><ellipse class="kz" cx="244" cy="112" rx="70" ry="42" fill="${C[1]}" stroke="${C[1]}"/>
  <path d="M120 60 Q230 14 316 34" fill="none" stroke="${C[2]}" stroke-width="1.5" stroke-dasharray="4 3"/>
  ${person(118,"tai","Tôi · người nói")}${person(224,"yui","Bạn · người nghe")}
  ${thing(66,108,C[0])}<text x="66" y="80" font-size="17" fill="${C[0]}">${W[0]}</text>
  ${thing(276,108,C[1])}<text x="276" y="80" font-size="17" fill="${C[1]}">${W[1]}</text>
  ${thing(330,40,C[2])}<text x="330" y="18" font-size="17" fill="${C[2]}">${W[2]}</text>
  <path d="M22 16h64a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8H52l-10 9 2-9H22a8 8 0 0 1-8-8V24a8 8 0 0 1 8-8z" fill="#f3ecfb" stroke="${C[3]}" stroke-width="1.5"/><text x="54" y="39" font-size="16" fill="${C[3]}">${W[3]}？</text>
  </svg><div class="kosoleg"><span><b style="color:${C[0]}">こ</b> gần người nói</span><span><b style="color:${C[1]}">そ</b> gần người nghe</span><span><b style="color:${C[2]}">あ</b> xa cả hai</span><span><b style="color:${C[3]}">ど</b> để hỏi</span></div></div>`}
function kosoKind(t){return /これ・それ・あれ/.test(t)?"thing":/この.{0,3}・その/.test(t)?"det":/ここ・そこ・あそこ|Ko-So-A-Do/.test(t)?"place":/こちら・そ/.test(t)?"dir":""}
/* ---------- hình người kiểu chibi mềm (đồng bộ với nhân vật 3D) ---------- */
const CB_OL="#2a2226";
const CB_LOOK={
  tai:{skin:"#ffe2cc",hair:"#2b211e",hl:"#5a463f",style:"tai",eye:"#6b4a33",acc:"round",outfit:"coat",top:"#ddd3c2",inner:"#2a2427",bg:"#f4efe6"},
  yui:{skin:"#ffe3cf",hair:"#4a2f28",hl:"#7a5649",style:"long",eye:"#6a3d2a",outfit:"sailor",top:"#f39ab8",inner:"#ffffff",fem:1,bg:"#ffe3ec"},
  kimura:{skin:"#f6d6ba",hair:"#8c8a90",hl:"#c2c0c6",style:"short",eye:"#5b4a3c",acc:"round",outfit:"knit",top:"#5d7150",inner:"#f4f1ea",bg:"#e8f2e2"},
  mori:{skin:"#ffe5d0",hair:"#1f1b24",hl:"#4a4352",style:"bun",eye:"#3a2a40",outfit:"labcoat",top:"#f6f7f9",inner:"#8fb3d9",fem:1,bg:"#e6effa"},
  yamada:{skin:"#f6d3b2",hair:"#2a2220",hl:"#584a44",style:"short",eye:"#4a3426",outfit:"labcoat",top:"#f8f9fb",inner:"#3d6f8f",bg:"#e3f2f1"},
  nam:{skin:"#fbdcc2",hair:"#1d1a20",hl:"#4a4450",style:"spiky",eye:"#3f2c22",outfit:"hoodie",top:"#3fa08a",inner:"#ffffff",bg:"#e2f4ef"},
  sato:{skin:"#ffe0c8",hair:"#3a2a22",hl:"#6a5248",style:"side",eye:"#4a3426",acc:"square",outfit:"suit",top:"#3e5577",inner:"#ffffff",tie:"#d9475a",bg:"#e5ecf8"},
  tanaka:{skin:"#ffe2cd",hair:"#5a3426",hl:"#8a5a46",style:"bob",eye:"#6a3d2a",outfit:"cardigan",top:"#f2b25c",inner:"#ffffff",fem:1,bg:"#fff2db"},
  alex:{skin:"#ffe6d6",hair:"#d9a441",hl:"#f2d27e",style:"wavy",eye:"#3f7fb5",outfit:"tee",top:"#4a9e6a",inner:"#ffffff",bg:"#e8f6ee"},
  oldman:{skin:"#f4d2b4",hair:"#b9b7bd",hl:"#e2e0e6",style:"old",eye:"#4a3a30",outfit:"cardigan",top:"#9a7b5c",inner:"#f4f1ea",bg:"#f6ede2",old:1},
  manager:{skin:"#f4d2b4",hair:"#a9a7ad",hl:"#d8d6dc",style:"old",eye:"#4a3a30",acc:"square",outfit:"suit",top:"#55505a",inner:"#ffffff",tie:"#3f6fb5",bg:"#efecf2",old:1},
  guard:{skin:"#f4d2b4",hair:"#b0aeb4",hl:"#dddbe1",style:"short",eye:"#4a3a30",cap:"#2c3f60",outfit:"uniform",top:"#33507a",inner:"#eef2f8",bg:"#e3ebf6",old:1},
  driver:{skin:"#f6d6ba",hair:"#24201f",hl:"#4e4643",style:"short",eye:"#3f2c22",cap:"#2c3f60",outfit:"uniform",top:"#33507a",inner:"#eef2f8",bg:"#e3ebf6"},
  staffm:{skin:"#ffe0c8",hair:"#26211f",hl:"#544a46",style:"side",eye:"#3f2c22",outfit:"suit",top:"#33507a",inner:"#ffffff",tie:"#d9475a",bg:"#e5ecf8"},
  stafff:{skin:"#ffe2cd",hair:"#3a2620",hl:"#6a4a40",style:"bun",eye:"#5a3a2a",outfit:"vest",top:"#33507a",inner:"#ffffff",tie:"#e85d8c",fem:1,bg:"#fde6ee"}
};
function cbWho(who){
  const w=String(who||"").toLowerCase();
  if(who==="タイ"||/^tài$/.test(w))return "tai";
  if(/yui|ゆい/.test(w))return "yui";if(/kimura|きむら/.test(w))return "kimura";if(/mori\b|もり/.test(w))return "mori";
  if(/yamada|やまだ|bác sĩ/.test(w))return "yamada";
  if(/^nam/.test(w))return "nam";if(/sato|さとう/.test(w))return "sato";if(/tanaka|たなか/.test(w))return "tanaka";if(/alex/.test(w))return "alex";
  if(/bảo vệ/.test(w))return "guard";if(/tài xế/.test(w))return "driver";if(/quản lý/.test(w))return "manager";if(/^bác/.test(w))return "oldman";
  const h=[...w].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7);return h%2?"stafff":"staffm";
}
function cbExpr(j){const s=String(j||"");return /^(え[っ！?？]|ええっ)|ほんとう|本当|えっ/.test(s)?"wow":/ありがとう|よろしく|おいしい|いいですね|すごい|おめでとう|たのしい|楽しい/.test(s)?"joy":""}
function cbBust(key,o){
  o=o||{};const L=key&&typeof key==="object"?{...CB_LOOK.staffm,...key}:(CB_LOOK[key]||CB_LOOK.staffm),ex=o.expr||"",ol=CB_OL;
  const shade="rgba(170,90,70,.16)";
  /* tóc phía sau */
  let back="";
  if(L.style==="long")back=`<path d="M19 50C15 25 31 12 50 12s35 13 31 38l6 52H13z" fill="${L.hair}" stroke="${ol}" stroke-width="2"/>`;
  else if(L.style==="bob")back=`<path d="M16 50C14 24 31 10 50 10s36 14 34 40c0 12-2 22-6 28H22c-4-6-6-16-6-28z" fill="${L.hair}" stroke="${ol}" stroke-width="2"/>`;
  else if(L.style==="bun")back=`<circle cx="50" cy="9" r="9" fill="${L.hair}" stroke="${ol}" stroke-width="2"/><path d="M45 6q5-3 9 0" stroke="${L.hl}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  /* thân và áo */
  const B=`M17 101C17 88 27 80 40 79h20c13 1 23 9 23 22Z`;
  let body=`<path d="${B}" fill="${L.top}" stroke="${ol}" stroke-width="2"/>`;
  const sh=`<path d="M17 101C17 92 21 86 28 83l3 18z" fill="rgba(0,0,0,.08)"/><path d="M44 80q6 4 12 0" stroke="rgba(0,0,0,.12)" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  switch(L.outfit){
    case"coat":body+=`<path d="M42 79h16l-3 22H45z" fill="${L.inner}"/><path d="M42 79l-8 11 7 2 4 9M58 79l8 11-7 2-4 9" fill="${L.top}" stroke="${ol}" stroke-width="1.6" stroke-linejoin="round"/><circle cx="37" cy="96" r="1.3" fill="${ol}"/><circle cx="63" cy="96" r="1.3" fill="${ol}"/>`;break;
    case"sailor":body+=`<path d="M37 80l13 15 13-15" fill="${L.inner}" stroke="${ol}" stroke-width="1.6" stroke-linejoin="round"/><path d="M41 81l9 10 9-10" fill="${L.top}"/><path d="M46 93l4 6 4-6z" fill="#d9374f" stroke="${ol}" stroke-width="1.2" stroke-linejoin="round"/>`;break;
    case"knit":body+=`<path d="M43 79l7 7 7-7z" fill="${L.inner}" stroke="${ol}" stroke-width="1.4" stroke-linejoin="round"/><path d="M24 91h52M20 97h60" stroke="rgba(255,255,255,.22)" stroke-width="1.4"/>`;break;
    case"labcoat":body+=`<path d="M42 79h16l-4 22h-8z" fill="${L.inner}"/><path d="M42 79l-7 12 6 2 4 8M58 79l7 12-6 2-4 8" fill="${L.top}" stroke="${ol}" stroke-width="1.5" stroke-linejoin="round"/><path d="M26 92h7" stroke="#9fb4c6" stroke-width="2" stroke-linecap="round"/>`;break;
    case"hoodie":body+=`<path d="M33 81c4 7 30 7 34 0" fill="none" stroke="${ol}" stroke-width="1.6"/><path d="M45 85v9M55 85v9" stroke="${L.inner}" stroke-width="1.6" stroke-linecap="round"/><circle cx="45" cy="95" r="1.4" fill="${L.inner}"/><circle cx="55" cy="95" r="1.4" fill="${L.inner}"/>`;break;
    case"suit":body+=`<path d="M42 79h16l-4 22h-8z" fill="${L.inner}"/><path d="M48 81h4l1 3-2 14-1 1-1-1-2-14z" fill="${L.tie}" stroke="${ol}" stroke-width="1" stroke-linejoin="round"/><path d="M42 79l-6 12 6 1 3 9M58 79l6 12-6 1-3 9" fill="${L.top}" stroke="${ol}" stroke-width="1.5" stroke-linejoin="round"/>`;break;
    case"vest":body+=`<path d="M42 79h16l-3 22h-10z" fill="${L.inner}"/><path d="M45 81l5 4 5-4-5 3z" fill="${L.tie}" stroke="${ol}" stroke-width="1" stroke-linejoin="round"/><path d="M42 79l-5 22M58 79l5 22" stroke="${ol}" stroke-width="1.5"/>`;break;
    case"cardigan":body+=`<path d="M43 79h14l-4 22h-6z" fill="${L.inner}"/><path d="M43 79l2 22M57 79l-2 22" stroke="${ol}" stroke-width="1.5"/><circle cx="43" cy="90" r="1.3" fill="${ol}"/><circle cx="43.5" cy="96" r="1.3" fill="${ol}"/>`;break;
    case"tee":body+=`<path d="M41 80q9 6 18 0" fill="none" stroke="${ol}" stroke-width="1.6"/><path d="M47 92l3-3 3 3-3 3z" fill="${L.inner}"/>`;break;
    case"uniform":body+=`<path d="M43 79l7 7 7-7z" fill="${L.inner}" stroke="${ol}" stroke-width="1.4" stroke-linejoin="round"/><path d="M50 86v15" stroke="${ol}" stroke-width="1.4"/><rect x="58" y="88" width="8" height="5" rx="1" fill="#f0c75e" stroke="${ol}" stroke-width="1"/>`;break;
  }
  /* cổ ngắn, thon kiểu chibi: đầu hạ xuống DROP để cằm sát cổ áo */
  const DROP=4,neck=`<path d="M44 71h12v10c-3.5 2.5-8.5 2.5-12 0z" fill="${L.skin}" stroke="${ol}" stroke-width="1.8"/><path d="M44 73h12v3.5c-3.5 2-8.5 2-12 0z" fill="${shade}"/>`;
  /* mặt */
  const ears=`<ellipse cx="20" cy="51" rx="4.5" ry="5.5" fill="${L.skin}" stroke="${ol}" stroke-width="1.8"/><ellipse cx="80" cy="51" rx="4.5" ry="5.5" fill="${L.skin}" stroke="${ol}" stroke-width="1.8"/>`;
  const face=`<path d="M21 44C21 26 34 15 50 15s29 11 29 29c0 10-4 17-10 21-5 4-12 6-19 6s-14-2-19-6c-6-4-10-11-10-21z" fill="${L.skin}" stroke="${ol}" stroke-width="2.2"/>`;
  /* tóc phía trước: các lọn nhọn tách rời */
  const LK={
    tai:[[80,53],[77,39],[72,50],[67,32],[61,46],[55,29],[48,45],[42,31],[35,47],[30,35],[24,50],[22,43]],
    spiky:[[81,50],[76,34],[71,47],[65,27],[59,44],[52,25],[46,43],[39,27],[33,45],[27,34],[22,49]],
    short:[[80,48],[76,37],[70,46],[64,32],[57,44],[50,30],[44,44],[37,32],[30,45],[25,38],[21,48]],
    side:[[80,47],[75,33],[68,43],[60,28],[52,41],[44,26],[37,38],[30,31],[24,46]],
    long:[[79,50],[76,38],[70,47],[64,32],[57,45],[50,31],[43,45],[36,32],[30,47],[24,38],[21,50]],
    bob:[[80,50],[76,37],[70,45],[64,33],[57,43],[50,32],[43,43],[36,33],[30,45],[24,37],[20,50]],
    bun:[[79,46],[74,36],[67,42],[60,30],[53,40],[47,29],[40,39],[33,31],[27,42],[21,46]],
    wavy:[[82,50],[77,37],[71,46],[64,32],[58,44],[51,30],[45,43],[38,31],[31,45],[25,36],[19,50]],
    old:[[80,45],[75,37],[69,43],[63,33],[57,41],[50,32],[44,41],[37,33],[31,42],[25,37],[20,45]]
  }[L.style]||[];
  const bow=(a,b,k)=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1];return `Q${(mx-dy*k).toFixed(1)} ${(my+dx*k).toFixed(1)} ${b[0]} ${b[1]}`};
  let FR=`M19 52C15 25 31 ${L.style==="bun"?14:11} 50 ${L.style==="bun"?14:11}S85 25 81 52`;
  let prev=[81,52];for(const p of LK){FR+=bow(prev,p,.16);prev=p}FR+=bow(prev,[19,52],.16)+"Z";
  const side=/tai|spiky|short|side/.test(L.style)?`<path d="M19 42q-3 12 3 22q1-9 4-16zM81 42q3 12-3 22q-1-9-4-16z" fill="${L.hair}" stroke="${ol}" stroke-width="1.8" stroke-linejoin="round"/>`:"";
  const front=`${side}<path d="${FR}" fill="${L.hair}" stroke="${ol}" stroke-width="2.2" stroke-linejoin="round"/>`;
  const hl=`<path d="M30 25q9-7 18-6M56 19q9 0 15 6" stroke="${L.hl}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".9"/>`;
  const ahoge=L.style==="tai"?`<path d="M50 12c-1-7 4-11 11-10-5 2-7 5-8 10z" fill="${L.hair}" stroke="${ol}" stroke-width="1.8" stroke-linejoin="round"/>`:"";
  const cap=L.cap?`<path d="M19 38c0-15 13-25 31-25s31 10 31 25z" fill="${L.cap}" stroke="${ol}" stroke-width="2" stroke-linejoin="round"/><path d="M17 37h66c0 3-2 5-5 5H22c-3 0-5-2-5-5z" fill="#1d2c45" stroke="${ol}" stroke-width="1.6"/><circle cx="50" cy="27" r="3.2" fill="#f0c75e" stroke="${ol}" stroke-width="1"/>`:"";
  /* mắt */
  const eye=(x,y)=>{
    if(ex==="joy")return `<path d="M${x-6} ${y+1}q6-7 12 0" fill="none" stroke="${ol}" stroke-width="2.4" stroke-linecap="round"/>`;
    const s=ex==="wow"?.8:1;
    return `<g class="cb-eye"><ellipse cx="${x}" cy="${y}" rx="${5.4*s}" ry="${6.6*s}" fill="#fff"/><ellipse cx="${x}" cy="${y+.6}" rx="${4.6*s}" ry="${5.8*s}" fill="${L.eye}"/><ellipse cx="${x}" cy="${y-1.2}" rx="${4.6*s}" ry="${3.6*s}" fill="rgba(20,12,14,.55)"/><ellipse cx="${x}" cy="${y+.4}" rx="${2.2*s}" ry="${3*s}" fill="#1c1214"/><circle cx="${x+1.7}" cy="${y-2.4}" r="${1.9*s}" fill="#fff"/><circle cx="${x-1.8}" cy="${y+2.6}" r="${.95*s}" fill="#fff"/><path d="M${x-6.2} ${y-4.4}q6.2-5.6 12.4 0" fill="none" stroke="${ol}" stroke-width="${L.fem?2.8:2.2}" stroke-linecap="round"/>${L.fem?`<path d="M${x+(x<50?-6:6)} ${y-4}l${x<50?-2:2} -2" stroke="${ol}" stroke-width="1.6" stroke-linecap="round"/>`:""}</g>`};
  const eyes=eye(38,50)+eye(62,50);
  const brows=key==="mori"?`<path d="M30 39q7-4 13 1M57 40q6-5 13-1" stroke="${L.hair}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`:L.old?`<path d="M31 41q6-2 11 0M58 41q5-2 11 0" stroke="${L.hair}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`:"";
  const glass=L.acc==="round"?`<g fill="rgba(255,255,255,.18)" stroke="${ol}" stroke-width="2"><circle cx="38" cy="50" r="9.5"/><circle cx="62" cy="50" r="9.5"/></g><path d="M47.5 50q2.5-2 5 0M28.5 49l-7-2M71.5 49l7-2" stroke="${ol}" stroke-width="1.8" fill="none"/>`
    :L.acc==="square"?`<g fill="rgba(255,255,255,.18)" stroke="${ol}" stroke-width="1.9"><rect x="28.5" y="43.5" width="19" height="13" rx="4"/><rect x="52.5" y="43.5" width="19" height="13" rx="4"/></g><path d="M47.5 49h5M28.5 48l-7-2M71.5 48l7-2" stroke="${ol}" stroke-width="1.7" fill="none"/>`:"";
  const blush=`<ellipse cx="29" cy="60" rx="5" ry="2.6" fill="#ff8fa8" opacity=".45"/><ellipse cx="71" cy="60" rx="5" ry="2.6" fill="#ff8fa8" opacity=".45"/>`;
  const mouth=ex==="joy"?`<path d="M45 61q5 7 10 0z" fill="#d6465f" stroke="${ol}" stroke-width="1.4" stroke-linejoin="round"/>`
    :ex==="wow"?`<ellipse cx="50" cy="63" rx="2.4" ry="3" fill="#b8434f" stroke="${ol}" stroke-width="1.2"/>`
    :`<path d="M46.5 62q3.5 2.6 7 0" fill="none" stroke="#8a3e45" stroke-width="1.6" stroke-linecap="round"/>`;
  const lines=L.old?`<path d="M26 56q2 2 4 2M74 56q-2 2-4 2" stroke="rgba(120,70,60,.35)" stroke-width="1" fill="none"/>`:"";
  const bg=o.bg===false?"":`<rect width="100" height="100" fill="${L.bg}"/>`;
  const head=`<g transform="translate(0 ${DROP})">${ears}${face}<path d="M23 38c6-6 48-6 54 0v6c-10-5-44-5-54 0z" fill="${shade}"/>${brows}${eyes}${glass}${blush}${lines}${mouth}${front}${hl}${ahoge}${cap}</g>`;
  const backG=back?`<g transform="translate(0 ${DROP})">${back}</g>`:"";
  const inner=`${bg}${backG}${o.head?"":body+sh}${neck}${head}`;
  if(o.raw)return inner;
  return `<svg class="cb" viewBox="${o.vb||"0 0 100 100"}" aria-hidden="true">${bg}${backG}${body}${sh}${neck}${head}</svg>`;
}
/* ---------- Tài cả người (đứng / chạy) cho bản đồ bài học ---------- */
function cbWalker(run){
  const L=CB_LOOK.tai,ol=CB_OL,pant="#d3cdc6",shoe="#f6f4f0",sw=`stroke="${ol}" stroke-width="2" stroke-linejoin="round"`;
  const leg=(x,r)=>`<g transform="rotate(${r} ${x+4.5} 106)"><path d="M${x} 104h9.5l-.5 21h-8.5z" fill="${pant}" ${sw}/><path d="M${x-2.5} 129.5c0-4.5 3.5-5.5 7.5-5.5s7.5 1 7.5 5.5z" fill="${shoe}" ${sw}/></g>`;
  const arm=(x,dir,r)=>`<g transform="rotate(${r} ${x} 84)"><circle cx="${x+dir*-1+.5}" cy="105.5" r="4.2" fill="${L.skin}" stroke="${ol}" stroke-width="1.8"/><path d="M${x-4.5} 84c-1 7 ${dir*-1} 13 ${dir*-1} 18h10c0-5-1-12-2-18q-4-3-8 0z" fill="${L.top}" ${sw}/><path d="M${x-4.5+dir*-1} 99.5h9.5" stroke="${ol}" stroke-width="1.3" opacity=".5"/></g>`;
  const a=run?32:6,lg=run?30:0;
  const torso=`<path d="M38 79.5Q50 77 62 79.5Q67 81 67.5 87L68 109Q50 113 32 109L32.5 87Q33 81 38 79.5Z" fill="${L.top}" ${sw}/><path d="M45 80h10l-2 20h-6z" fill="${L.inner}"/><path d="M44 80l-6 9 5 2 3 8M56 80l6 9-5 2-3 8" fill="${L.top}" stroke="${ol}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="41" cy="104" r="1.2" fill="${ol}"/><circle cx="59" cy="104" r="1.2" fill="${ol}"/><path d="M33 108Q50 112 67 108" stroke="rgba(0,0,0,.1)" stroke-width="3" fill="none"/>`;
  const shadow=`<ellipse cx="50" cy="133" rx="${run?16:19}" ry="3.2" fill="rgba(80,50,20,.18)"/>`;
  return `<svg class="cb-walk" viewBox="0 -2 100 138" aria-hidden="true">${shadow}${arm(62,-1,run?a:-a)}${leg(41,run?lg:2)}${leg(50,run?-lg:-2)}${cbBust("tai",{bg:false,head:true,raw:true,expr:run?"joy":""})}${torso}${arm(38,1,run?-a:a)}</svg>`;
}
/* ---------- hội thoại: hình nhỏ cho từng người nói ---------- */
function dlAva(who,j){return cbBust(cbWho(who),{expr:cbExpr(j)})}
function lsRenderLesson(n){
  lpStop();lpUI();try{lnStop()}catch(e){}
  lsN=n;LQ=null;fcI=0;fcFlip=false;fcOrder=null;
  const [,t,g]=LS_LIST[n-1], D=LS_DATA[n], d=lsDone(n), has=!!D||lsMine(n).length>0||canEdit;
  $("lkNo").textContent="第"+KNUM(n)+"課";
  const hd=document.querySelector(".lk-head");hd.classList.remove("hin");void hd.offsetWidth;hd.classList.add("hin");$("lkNum").innerHTML="Bài "+n+(D&&D.jp?" · "+esc(D.jp)+(D.jpf?` <small class="rmi">${esc(roma(kanaOf(D.jpf)))}</small>`:""):"");$("lkTitle").textContent=t;
  $("lkSeal").hidden=!d;
  $("lkGame").hidden=!GAME_N.includes(n);$("lkGame").href="#pho-"+n;if(GAME_N.includes(n)){const t=G3_TH[n]||G3_TH[1];$("lkGameB").innerHTML=`Khám phá 3D · <span lang="ja">${t[0]}</span>`;$("lkGameS").textContent=n===1?t[1]:`${t[1]}: trò chuyện với người dân và tìm từ mới của bài`}
  $("lkPrev").hidden=n<=1;$("lkNext").hidden=n>=50;
  $("lkNext").classList.toggle("locked",!lsOpen(n+1));
  $("lkTabs").hidden=!has;$("lkSoon").hidden=!!D||has;
  $("lkMark").hidden=!has||!canEdit;$("lkMark").textContent=d?"↺ Bỏ đánh dấu hoàn thành":"✓ Đánh dấu đã học xong";
  if(!D)$("lkSoon").innerHTML=`<div class="lk-soonpet">${chibi(themeM??now.getMonth(),1)}</div><h3>Nội dung bài ${n} đang được soạn</h3><p>${canEdit?"Bạn có thể tự thêm từ vựng của bài này ở tab Từ vựng bên dưới.":"Trong bài này bạn sẽ gặp các điểm ngữ pháp:"}</p>${canEdit?"":`<div class="lk-gtags">${g.map(x=>`<span>${esc(x)}</span>`).join("")}</div>`}`;
  if(!has){["v","g","d","n","q"].forEach(x=>$("lk_"+x).hidden=true);return}
  const hasD=!!(D&&D.d);$("lkDTab").hidden=!hasD;$("lkTabs").classList.toggle("four",hasD);$("lkTabs").style.gridTemplateColumns=`repeat(${hasD?5:4},minmax(0,1fr))`;
  lsTabTo("v",true);
  lsRenderVocab(true);
  const R=(D&&D.ref)||[];
  $("lkRef").innerHTML=R.length?`<div class="vgh-ref">${bico("books","bt-grp")}Từ và thông tin tham khảo</div>`+R.map(([t,h],i)=>`<details class="refcard"${i===0?" open":""}><summary>${esc(t)}</summary><div class="gmd">${h}</div></details>`).join(""):"";
  const G=D?D.g:g.map(x=>[x,"Phần giải thích đang được soạn.",[]]);
  $("lkGc").textContent=G.length;
  const egHtml=eg=>eg.map(([j0,v])=>{const [lb,j]=egSplit(j0);return `<div class="geg" data-jp="${esc(j)}" data-vi="${esc(v)}"><div class="gj">${lb?`<span class="glbl">${esc(lb)}</span>`:""}${rb(j)}</div><div class="rmj">${esc(j.split("\n").map(x=>roma(kanaOf(x))).join("\n"))}</div><div class="gv">${esc(v)}</div>${sayBtnHtml(j,"Nghe câu ví dụ")}</div>`}).join("");
  const exHtml=ex=>!ex?"":typeof ex==="string"?`<p class="gex">${esc(ex)}</p>`:`<div class="gex gmd">${ex.html}</div>`;
  let ci=0;const card=(idx,title,ex,eg,cls,th)=>{const ks=cls?[]:gKeys(title,ex),kk=kosoKind(title);return `<article class="gcard ${cls||""}" style="--d:${(ci++)*60}ms"${ks.length?` data-k="${esc(ks.join("|"))}"`:""}><div class="gpat"><span class="gidx">${idx}</span><span>${th||esc(title)}</span></div>${kk?kosoSvg(kk):""}${ks.length&&(eg||[]).length?`<div class="gkeys">${ks.map(k=>`<span class="gpk${kosoCls(k)?" "+kosoCls(k):""}" lang="ja">${esc(k)}</span>`).join("")}<small>tô màu trong câu ví dụ</small></div>`:""}${exHtml(ex)}${egHtml(eg||[])}</article>`};
  let html="";
  if(D&&D.p&&D.p.length)html+=card("文","Mẫu câu cơ bản (文型)",null,D.p,"gsum");
  html+=G.map(([p,ex,eg,th],i)=>card(i+1,p,ex,eg,"",th)).join("");
  if(D&&D.e&&D.e.length)html+=card("例","Ví dụ thực hành (例文)",null,D.e,"gsum");
  if(D&&D.c)html+=card("化","Góc văn hóa: "+D.c[0],{html:D.c[1]},[],"gcult");
  if(D&&D.hb)html+=`<p class="lk-src">Nội dung bài này theo tài liệu mở “Cẩm nang toàn diện tự học tiếng Nhật sơ cấp N5”.</p>`;
  $("lkGram").innerHTML=html;addRomaji($("lkGram"));try{gMark($("lkGram"))}catch(e){}
  if(hasD){
    $("dlgT").innerHTML=`<span class="dlg-ic">${bico("speech","bt-grp")}</span> ${esc(D.d.t)}`+(D.d.ctx?`<small class="dlg-ctx">${esc(D.d.ctx)}</small>`:"");
    const me=who=>who==="タイ"||/^nam\b/i.test(who);
    $("lkDlg").innerHTML=D.d.l.map(([who,j,v,ro],i)=>`<div class="dl${me(who)?" me":""}" style="--d:${i*90}ms" data-jp="${esc(j)}" data-vi="${esc(v)}"><div class="dl-who" title="${esc(who==="タイ"?"Tài":who)}">${dlAva(who,j)}</div><div class="dl-b"><div class="dl-name">${who==="タイ"?"Tài":esc(who)}</div><div class="gj">${rb(j)}</div><div class="rmj">${esc(ro||roma(kanaOf(j)))}</div><div class="gv">${esc(v)}</div></div>${sayBtnHtml(plainOf(j),"Nghe câu này")}</div>`).join("");
  }
  lqIntro();
}
let vocabSig="";
function lsRenderVocab(force){
  const G=lsGrouped(lsN), v=G.flatMap(o=>o.items), sig=lsN+"|"+canEdit+"|"+lsOnlyMine+"|"+JSON.stringify(lsSt(lsN).mine||[]);
  if(!force&&sig===vocabSig)return;vocabSig=sig;
  $("lkVc").textContent=v.length;
  $("mineF").hidden=!canEdit;$("mfOnly").checked=lsOnlyMine;
  $("mfGroups").innerHTML=(LS_GROUPS[lsN]||[]).map(([nm])=>`<option value="${esc(gKey(nm))}">`).join("");
  const word=(it,compact)=>{const [w,r,m,mine,k]=it;
    return `<${compact?"span":"li"} class="${compact?"vchip":""}${mine?" mine":""}" data-jp="${esc(r||w)}" data-vi="${esc(m)}"><span class="vtx"><span class="vw">${esc(w)}${mine&&!compact?` <i class="mtag">của tôi</i>`:""}</span><span class="vr">${esc(r)}</span><span class="rmj">${esc(/[\[［]/.test(r||w)?roma((r||w).replace(/([をにがへでと])〜/g,"$1 〜")):romaWord(r||w))}</span><span class="vm">${esc(m)}</span></span><span class="vact">${sayBtnHtml(r||w,"Nghe: "+w)}${mine&&canEdit?`<button type="button" class="mdel" data-del="${k}" aria-label="Xóa từ ${esc(w)}">✕</button>`:""}</span></${compact?"span":"li"}>`};
  let d=0;
  $("lkVocab").innerHTML=v.length?G.map(o=>`${(g=>`<li class="vgh${g.ic?" has-ic":""}" style="--d:${(d++)*40}ms">${g.ic}<span>${esc(g.text)}</span><em>${o.items.length}</em></li>`)(btGroupName(o.name))}`+(o.compact?`<li class="vrow" style="--d:${(d++)*40}ms">${o.items.map(it=>word(it,true)).join("")}</li>`:o.items.map(it=>word(it,false).replace("<li ",`<li style="--d:${Math.min(d++,24)*30}ms" `)).join(""))).join("")
    :`<li class="vempty">${lsOnlyMine?"Bạn chưa nhập từ nào cho bài này.":"Bài này chưa có từ nào."}${canEdit?" Thêm từ ở ô bên dưới nhé!":""}</li>`;
  $("lkVMode").parentElement.hidden=!v.length;
  if(!$("fcWrap").hidden){if(v.length){fcOrder=null;fcRender()}else{$("fcWrap").hidden=true;$("lkVocab").hidden=false}}
}
function lkInd(){const t=$("lkTabs"),on=t.querySelector(".ctab.on"),ind=t.querySelector(".lk-ind");if(!on||!ind||t.hidden)return;
  ind.style.width=on.offsetWidth+"px";ind.style.height=on.offsetHeight+"px";ind.style.transform=`translate(${on.offsetLeft}px,${on.offsetTop}px)`;ind.style.opacity=1}
addEventListener("resize",()=>{try{lkInd()}catch(e){}});
