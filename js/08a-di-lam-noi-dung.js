/* ---------- minigame "Đi làm ở Nhật": nội dung ----------
   Mỗi nơi làm có kệ đồ (items) và các tình huống khách (sc). Một tình huống là danh sách lượt:
     ["s", khách nói, nghĩa, việc cần nói, câu mẫu, ý bắt buộc]  -> Tài trả lời
     ["g", việc cần làm, khoá đồ]                                 -> tìm đồ trên kệ
   Ý bắt buộc viết bằng kana: "&" là phải có cả hai, "|" là có một trong các cách nói.
   "＄" là giá tiền ngẫu nhiên lấy từ p:[thấp, cao, bước]; "＄3" là giá nhân ba; ý "＄" nghĩa là phải nói đúng số tiền.
   Chữ Hán nào cũng phải kèm cách đọc 漢字{かな}: máy dùng luôn phần này để hiểu câu Tài nói. */
const WK_HI=["s","","Khách bước vào.","Chào khách vào cửa hàng","いらっしゃいませ。","いらっしゃい"];
const WK_PAY=(jp,vi)=>["s",jp,vi,"Nói tổng số tiền: ＄ yên","＄円{えん}です。","＄"];
const WK_WAIT="少々{しょうしょう} お待{ま}ちください。", WK_WAITK="おまち|まって";
const WK_YW=["いいえ、どういたしまして。","どういたしまして|いいえ|いえ"];
const WK_JOBS={
konbini:{jp:"コンビニ",vi:"Nhân viên konbini",ic:"store",pay:700,c:["#dff1ec","#8fcdbd"],d:"Hâm cơm hộp, lấy túi, tính tiền, tìm đồ khách để quên.",
 items:{onigiri:["おにぎり","cơm nắm"],bento:["お弁当{べんとう}","cơm hộp"],ocha:["お茶{ちゃ}","trà"],kohi:["コーヒー","cà phê"],kasa:["傘{かさ}","ô (dù)"],zasshi:["雑誌{ざっし}","tạp chí"],shinbun:["新聞{しんぶん}","báo"],pan:["パン","bánh mì"],fukuro:["袋{ふくろ}","túi"],hashi:["お箸{はし}","đũa"],akai:["赤{あか}い 財布{さいふ}","ví màu đỏ"],kuroi:["黒{くろ}い 財布{さいふ}","ví màu đen"]},
 sc:[
 {id:"k1",who:"yui",p:[120,480,10],t:[WK_HI,WK_PAY("これを ください。","Cho em mua cái này."),["s","はい、どうぞ。","Vâng, tiền đây ạ.","Cảm ơn khách","ありがとうございます。","ありがとう"]]},
 {id:"k2",who:"sato",p:[450,790,10],t:[["s","この お弁当{べんとう}を お願{ねが}いします。","Cho tôi hộp cơm này.","Hỏi khách có hâm nóng không","温{あたた}めますか。","あたため"],["s","はい、お願{ねが}いします。","Vâng, nhờ bạn.","Bảo khách chờ một chút",WK_WAIT,WK_WAITK],["g","Lấy đũa cho khách","hashi"],WK_PAY("ありがとう。いくらですか。","Cảm ơn. Bao nhiêu tiền?")]},
 {id:"k3",who:"tanaka",p:[500,900,50],t:[["s","すみません。傘{かさ}は ありますか。","Xin lỗi, có bán ô không?","Trả lời là có","はい、あります。","あります|ございます"],["s","どこですか。","Ở đâu vậy?","Chỉ chỗ: ở đằng kia","あそこです。","あそこ|あちら|むこう"],["g","Lấy ô giúp khách","kasa"],WK_PAY("これを ください。","Cho tôi cái này.")]},
 {id:"k4",who:"driver",t:[["s","すみません、トイレは どこですか。","Xin lỗi, nhà vệ sinh ở đâu?","Chỉ chỗ lịch sự: ở phía kia","あちらです。","あそこ|あちら|むこう"],["s","ありがとうございます。","Cảm ơn bạn.","Đáp lại lời cảm ơn",...WK_YW]]},
 {id:"k5",who:"rin",p:[300,990,10],t:[WK_HI,["s","これ、お願{ねが}いします。","Tính tiền cái này giúp mình.","Hỏi khách có cần túi không","袋{ふくろ}は いりますか。","ふくろ"],["g","Khách nói 「はい、一枚{いちまい} お願{ねが}いします」. Lấy túi","fukuro"],WK_PAY("いくらですか。","Bao nhiêu tiền?")]},
 {id:"k6",who:"kimura",p:[200,400,20],t:[["s","お茶{ちゃ}を 二{ふた}つ ください。","Cho bác 2 chai trà.","Nhắc lại để xác nhận: 2 chai trà nhé","お茶{ちゃ}を 二{ふた}つですね。","ふたつ|にほん"],["g","Lấy trà cho bác","ocha"],WK_PAY("いくらですか。","Bao nhiêu tiền?"),["s","はい、どうぞ。","Đây, tiền đây.","Cảm ơn khách","ありがとうございます。","ありがとう"]]},
 {id:"k7",who:"oldman",p:[150,220,10],t:[["s","すみません、切手{きって}は ありますか。","Xin lỗi, có bán tem không?","Xin lỗi và nói là không có","すみません、ありません。","ありません|ないです|ございません"],["s","そうですか。じゃ、新聞{しんぶん}を ください。","Vậy à. Thế cho tôi tờ báo.","Nhận lời: vâng, chờ một chút","はい、"+WK_WAIT,WK_WAITK+"|わかりました|かしこまり"],["g","Lấy báo cho ông","shinbun"],WK_PAY("いくらですか。","Bao nhiêu tiền?")]},
 {id:"k8",who:"alex",t:[["s","すみません、赤{あか}い 財布{さいふ}は ありませんか。","Xin lỗi, có thấy cái ví đỏ nào không?","Bảo khách chờ một chút",WK_WAIT,WK_WAITK],["g","Tìm chiếc ví của khách","akai"],["s","あ、それです！ ありがとうございます。","A, đúng cái đó! Cảm ơn bạn.","Chia vui: tốt quá rồi nhỉ","よかったですね。","よかった"]]}
 ]},
resto:{jp:"レストラン",vi:"Phục vụ nhà hàng",ic:"dining",pay:800,c:["#fdeadb","#eda876"],d:"Đón khách, nhận gọi món, bưng món, tính tiền.",
 items:{mizu:["お水{みず}","nước"],menu:["メニュー","thực đơn"],kare:["カレー","cơm cà ri"],ramen:["ラーメン","mì ramen"],biru:["ビール","bia"],aisu:["アイスクリーム","kem"],ocha:["お茶{ちゃ}","trà"],sarada:["サラダ","rau trộn"],spoon:["スプーン","thìa"],gyoza:["餃子{ぎょうざ}","há cảo chiên"],sakana:["魚{さかな}の 料理{りょうり}","món cá"],isu:["子供{こども}の 椅子{いす}","ghế trẻ em"]},
 sc:[
 {id:"r1",who:"tanaka",t:[["s","","Hai người bước vào quán.","Chào và hỏi đi mấy người","いらっしゃいませ。何名様{なんめいさま}ですか。","なんめい|なんにん"],["s","二人{ふたり}です。","Hai người.","Mời khách đi lối này","こちらへ どうぞ。","こちら|どうぞ"],["g","Mang thực đơn cho khách","menu"],["s","ありがとう。","Cảm ơn.","Chúc khách thong thả","ごゆっくり どうぞ。","ゆっくり|どうぞ"]]},
 {id:"r2",who:"student",t:[["s","すみません。","Bạn ơi!","Thưa và hỏi khách gọi món gì","はい、ご注文{ちゅうもん}は？","ちゅうもん|なに|なん"],["s","カレーを 一{ひと}つ ください。","Cho mình một phần cà ri.","Nhắc lại: một phần cà ri nhé","カレーを 一{ひと}つですね。","かれー&ひとつ"],["g","Bưng món khách gọi","kare"],["s","いただきます。","Mình ăn đây.","Chúc khách ăn thong thả","ごゆっくり どうぞ。","ゆっくり|どうぞ"]]},
 {id:"r3",who:"watt",t:[["s","すみません、これは 肉{にく}ですか。","Xin lỗi, món này là thịt à?","Nói không, là cá","いいえ、魚{さかな}です。","さかな"],["s","じゃ、それを お願{ねが}いします。","Vậy cho tôi món đó.","Nhận lời lịch sự","かしこまりました。","かしこまり|わかりました|しょうち"],["g","Bưng món khách gọi","sakana"]]},
 {id:"r4",who:"oldman",t:[["s","すみません、お水{みず}を ください。","Cho tôi xin cốc nước.","Vâng, và bảo khách chờ một chút","はい、"+WK_WAIT,WK_WAITK],["g","Lấy nước cho khách","mizu"],["s","ありがとう。ここの 料理{りょうり}は おいしいですね。","Cảm ơn. Đồ ăn ở đây ngon nhỉ.","Cảm ơn lời khen","ありがとうございます。","ありがとう"]]},
 {id:"r5",who:"jean",t:[["s","おすすめは 何{なん}ですか。","Quán có món gì nên thử?","Giới thiệu món ramen","おすすめは ラーメンです。","らーめん"],["s","じゃ、それを ください。","Vậy cho tôi món đó.","Hỏi khách uống gì","飲{の}み物{もの}は 何{なに}が いいですか。","のみもの"],["g","Khách nói 「ビールを お願{ねが}いします」. Mang ra cho khách","biru"],["s","ありがとう！","Cảm ơn!","Chúc khách thong thả","ごゆっくり どうぞ。","ゆっくり|どうぞ"]]},
 {id:"r6",who:"manager",p:[1200,4800,100],t:[WK_PAY("お会計{かいけい}を お願{ねが}いします。","Cho tôi tính tiền."),["s","カードで いいですか。","Trả bằng thẻ được không?","Nói được, không sao","はい、大丈夫{だいじょうぶ}です。","だいじょうぶ|はい|どうぞ|できます"],["s","ごちそうさまでした。","Cảm ơn vì bữa ăn.","Cảm ơn khách đã đến","ありがとうございました。","ありがとう"]]},
 {id:"r7",who:"hayashi",t:[["s","すみません、子供{こども}の 椅子{いす}は ありますか。","Xin lỗi, có ghế trẻ em không?","Trả lời là có","はい、あります。","あります|ございます"],["g","Lấy ghế cho em bé","isu"],["s","ありがとうございます。","Cảm ơn bạn.","Đáp lại lời cảm ơn",...WK_YW]]},
 {id:"r8",who:"nam",t:[["s","すみません、これは 餃子{ぎょうざ}じゃ ありません。","Xin lỗi, đây không phải há cảo.","Xin lỗi khách","すみません。","すみません|もうしわけ|ごめん"],["g","Khách gọi há cảo. Lấy lại đúng món","gyoza"],["s","ありがとう。","Cảm ơn.","Chúc khách ăn thong thả","ごゆっくり どうぞ。","ゆっくり|どうぞ"]]}
 ]},
super:{jp:"スーパー",vi:"Nhân viên siêu thị",ic:"bag",pay:750,c:["#e6f3dc","#a5cc82"],d:"Chỉ chỗ để hàng, nói giá, cân thịt cá, trả lời giờ mở cửa.",
 items:{tamago:["卵{たまご}","trứng"],gyunyu:["牛乳{ぎゅうにゅう}","sữa bò"],ringo:["りんご","táo"],sakana:["魚{さかな}","cá"],yasai:["野菜{やさい}","rau"],kome:["お米{こめ}","gạo"],sato:["砂糖{さとう}","đường"],shio:["塩{しお}","muối"],banana:["バナナ","chuối"],gyuniku:["牛肉{ぎゅうにく}","thịt bò"],butaniku:["豚肉{ぶたにく}","thịt lợn"],toriniku:["鶏肉{とりにく}","thịt gà"]},
 sc:[
 {id:"s1",who:"kimura",t:[["s","すみません、卵{たまご}は どこですか。","Xin lỗi, trứng để ở đâu?","Chỉ chỗ: ở đằng kia","あそこです。","あそこ|あちら|むこう"],["g","Bác không nhìn thấy. Lấy trứng giúp bác","tamago"],["s","あ、それです。","A, đúng cái đó.","Đưa cho bác: đây ạ, xin mời","はい、どうぞ。","どうぞ"]]},
 {id:"s2",who:"stafff",p:[80,190,10],t:[["s","この りんごは いくらですか。","Táo này bao nhiêu tiền?","Nói giá một quả: ＄ yên","＄円{えん}です。","＄"],["s","じゃ、三{みっ}つ ください。","Vậy cho tôi 3 quả.","Nhắc lại: 3 quả nhé","三{みっ}つですね。","みっつ|さんこ"],["g","Lấy táo cho khách","ringo"],["s","全部{ぜんぶ}で いくらですか。","Tất cả bao nhiêu?","Tính 3 quả rồi nói: ＄3 yên","＄3円{えん}です。","＄3"]]},
 {id:"s3",who:"tanaka",p:[180,290,10],t:[["s","この 牛乳{ぎゅうにゅう}は 新{あたら}しいですか。","Sữa này có mới không?","Nói vâng, mới","はい、新{あたら}しいです。","あたらしい"],["g","Khách lấy một hộp. Tìm sữa bò","gyunyu"],WK_PAY("いくらですか。","Bao nhiêu tiền?")]},
 {id:"s4",who:"staffm",p:[800,3900,10],t:[["s","これを お願{ねが}いします。","Tính tiền giúp tôi.","Hỏi khách có thẻ tích điểm không","ポイントカードは ありますか。","かーど"],WK_PAY("いいえ、ありません。","Không, tôi không có."),["s","はい、どうぞ。","Đây ạ.","Cảm ơn khách","ありがとうございます。","ありがとう"]]},
 {id:"s5",who:"thawa",p:[150,390,10],t:[["s","これは どこの 野菜{やさい}ですか。","Rau này ở đâu vậy?","Nói là rau của Hokkaidō","北海道{ほっかいどう}の 野菜{やさい}です。","ほっかいどう"],["g","Khách nói 「じゃ、これを ください」. Lấy rau","yasai"],WK_PAY("いくらですか。","Bao nhiêu tiền?")]},
 {id:"s6",who:"mori",t:[["s","この 店{みせ}は 何時{なんじ}までですか。","Cửa hàng mở đến mấy giờ?","Nói đến 9 giờ","九時{くじ}までです。","くじ"],["s","明日{あした}は 休{やす}みですか。","Ngày mai có nghỉ không?","Nói không, không nghỉ","いいえ、休{やす}みじゃ ありません。","いいえ|いえ|やすみじゃ|やすみでは|あいて|やって"],["s","わかりました。ありがとう。","Tôi hiểu rồi. Cảm ơn.","Đáp lại lời cảm ơn",...WK_YW]]},
 {id:"s7",who:"manager",t:[["s","すみません、この 魚{さかな}は 古{ふる}いです。","Xin lỗi, con cá này cũ rồi.","Xin lỗi khách","すみません。","すみません|もうしわけ|ごめん"],["g","Lấy cá mới đổi cho khách","sakana"],["s","ありがとう。","Cảm ơn.","Đáp: không có gì, tôi xin lỗi","いいえ、すみませんでした。","すみません|もうしわけ|いいえ|いえ"]]},
 {id:"s8",who:"ed",p:[400,980,10],t:[["s","すみません、肉{にく}を ください。","Cho tôi mua thịt.","Hỏi khách cần thịt gì","何{なん}の 肉{にく}ですか。","なんの|なにの|どの|どんな"],["g","Khách nói 「鶏肉{とりにく}です」. Lấy đúng loại","toriniku"],WK_PAY("いくらですか。","Bao nhiêu tiền?")]}
 ]},
hotel:{jp:"ホテル",vi:"Lễ tân khách sạn",ic:"key",pay:1200,lock:"vest",c:["#e9e4f5","#a997d3"],d:"Làm thủ tục nhận phòng, chỉ đường, mang đồ lên phòng.",
 items:{kagi:["鍵{かぎ}","chìa khoá"],taoru:["タオル","khăn tắm"],chizu:["地図{ちず}","bản đồ"],kasa:["傘{かさ}","ô (dù)"],nimotsu:["荷物{にもつ}","hành lý"],mofu:["毛布{もうふ}","chăn"],denwa:["電話{でんわ}","điện thoại"],shinbun:["新聞{しんぶん}","báo"],pen:["ペン","bút"],kusuri:["薬{くすり}","thuốc"],isu:["椅子{いす}","ghế"],tokei:["時計{とけい}","đồng hồ"]},
 sc:[
 {id:"h1",who:"alex",t:[["s","チェックインを お願{ねが}いします。","Cho tôi nhận phòng.","Hỏi tên khách","お名前{なまえ}は？","なまえ"],["s","アレックスです。","Tôi là Alex.","Xin xem hộ chiếu","パスポートを お願{ねが}いします。","ぱすぽーと"],["s","はい、どうぞ。","Đây ạ.","Nói phòng của khách là phòng 305","お部屋{へや}は 305号室{ごうしつ}です。","さんびゃくご|さんまるご|さんぜろご"],["g","Đưa chìa khoá phòng","kagi"]]},
 {id:"h2",who:"hayashi",t:[["s","朝{あさ}ご飯{はん}は 何時{なんじ}からですか。","Bữa sáng từ mấy giờ?","Nói từ 7 giờ","七時{しちじ}からです。","しちじ|ななじ"],["s","どこですか。","Ở đâu vậy?","Nói ở tầng 1","一階{いっかい}です。","いっかい"],["s","わかりました。ありがとう。","Tôi hiểu rồi. Cảm ơn.","Chúc khách nghỉ ngơi thong thả","ごゆっくり どうぞ。","ゆっくり"]]},
 {id:"h3",who:"watt",t:[["s","すみません、タオルを ください。","Cho tôi xin khăn tắm.","Hỏi khách cần mấy cái","何枚{なんまい}ですか。","なんまい|いくつ"],["g","Khách nói 「二枚{にまい} お願{ねが}いします」. Lấy cho khách","taoru"],["s","ありがとうございます。","Cảm ơn bạn.","Đáp lại lời cảm ơn",...WK_YW]]},
 {id:"h4",who:"student",t:[["s","ホテルに Wi-Fiは ありますか。","Khách sạn có Wi-Fi không?","Trả lời là có","はい、あります。","あります|ございます"],["s","パスワードは 何{なん}ですか。","Mật khẩu là gì?","Đưa tờ giấy: đây ạ, xin mời","これです。どうぞ。","どうぞ|これ|こちら"],["s","ありがとうございます。","Cảm ơn bạn.","Đáp lại lời cảm ơn",...WK_YW]]},
 {id:"h5",who:"jean",t:[["s","駅{えき}へ 行{い}きたいです。","Tôi muốn ra ga.","Hỏi khách có bản đồ không","地図{ちず}は ありますか。","ちず"],["g","Khách nói 「いいえ、ありません」. Lấy bản đồ cho khách","chizu"],["s","駅{えき}まで 何分{なんぷん}ですか。","Ra ga mất mấy phút?","Nói 10 phút","十分{じゅっぷん}です。","じゅっぷん|じっぷん"]]},
 {id:"h6",who:"oldman",t:[["s","荷物{にもつ}が 重{おも}いです。","Hành lý nặng quá.","Nói để tôi giúp","手伝{てつだ}います。","てつだ|もちます|もちし"],["g","Mang đồ lên giúp ông","nimotsu"],["s","ありがとう。部屋{へや}は 何階{なんがい}ですか。","Cảm ơn. Phòng ở tầng mấy?","Nói ở tầng 2","二階{にかい}です。","にかい"]]},
 {id:"h7",who:"manager",p:[7000,14500,500],t:[["s","チェックアウトを お願{ねが}いします。","Cho tôi trả phòng.","Xin lại chìa khoá","鍵{かぎ}を お願{ねが}いします。","かぎ"],WK_PAY("はい、どうぞ。いくらですか。","Đây ạ. Bao nhiêu tiền?"),["s","とても いい ホテルですね。","Khách sạn rất tốt.","Cảm ơn và mời khách lần sau lại đến","ありがとうございます。また 来{き}て ください。","ありがとう|また"]]},
 {id:"h8",who:"rin",t:[["s","すみません、部屋{へや}が 寒{さむ}いです。","Xin lỗi, phòng lạnh quá.","Xin lỗi và nói có chăn đây","すみません。毛布{もうふ}が あります。","もうふ"],["g","Lấy chăn cho khách","mofu"],["s","ありがとう。もう 寝{ね}ます。","Cảm ơn. Mình đi ngủ đây.","Chúc ngủ ngon","おやすみなさい。","おやすみ"]]}
 ]}
};
/* chữ Hán máy nhận giọng nói hay viết ra mà trong câu mẫu không có */
const WK_KANJI={"一つ":"ひとつ","二つ":"ふたつ","三つ":"みっつ","1つ":"ひとつ","2つ":"ふたつ","3つ":"みっつ","1個":"いっこ","3個":"さんこ","三個":"さんこ","2本":"にほん","二本":"にほん","1階":"いっかい","2階":"にかい","4時":"よじ","7時":"しちじ","9時":"くじ","10分":"じゅっぷん","何人":"なんにん","何名":"なんめい","持ち":"もち","承知":"しょうち","承り":"うけたまわり","申し訳":"もうしわけ","有難う":"ありがとう","有り難う":"ありがとう","御座":"ござ","下さい":"ください","良かった":"よかった","待って":"まって","待ち":"まち","向こう":"むこう","開いて":"あいて","致し":"いたし","要り":"いり","必要":"ひつよう","利用":"りよう","飲み物":"のみもの","飲物":"のみもの","彼処":"あそこ","御免":"ごめん","お休みなさい":"おやすみなさい","此方":"こちら"};
