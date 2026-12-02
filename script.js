"use strict";
/* PixAIガチャガチャ — data & logic. Save key: pixaiGachaV1 */
var SAVE_KEY = "pixaiGachaV1";
var NEED_DEG = 320; /* degrees of manual turning needed to drop a capsule */

var PAIRS = function(jp, en){ return jp.map(function(j,i){ return {jp:j, en:en[i]};});};

var DATA = {
theme: {
name: "生成テーマ", en: "THEME GACHA", title: "生成テーマガチャ",
copyLabel: "PixAI用プロンプト（英語）",
slots: [
{label:"ジャンル / 世界観", items: PAIRS(
["学園ファンタジー","近未来都市","和風幻想","スチームパンク","深海の世界","天空の島々","魔法図書館","お菓子の国","レトロ喫茶街","宇宙ステーション","妖怪の住む町","砂漠のオアシス","雪国の温泉街","植物に覆われた廃墟","月面基地","異世界市場","サイバー神社","海底神殿","時計塔の街","星降る高原","吸血鬼の館","錬金術アトリエ","空中庭園","鏡の迷宮"],
["school fantasy","near-future city","japanese fantasy","steampunk","deep sea world","floating sky islands","magical library","sweets kingdom","retro cafe street","space station","town of yokai spirits","desert oasis","snowy hot spring town","ruins overgrown with plants","moon base","another world market","cyber shrine","undersea temple","clock tower town","starry highland","vampire mansion","alchemy atelier","sky garden","mirror labyrinth"])},
{label:"衣装テーマ", items: PAIRS(
["制服アレンジ","ゴシックドレス","和風メイド","パンクロック","清楚ワンピース","騎士の鎧風コーデ","アイドルステージ衣装","探偵コート","巫女装束アレンジ","パジャマパーティー","執事風スーツ","ロリータ","軍服風ジャケット","チャイナドレス","魔法使いローブ","スポーティストリート","着物ドレス","セーラー服アレンジ","バレエ衣装","錬金術師の作業着","星空ドレス","レースたっぷりブラウス","デニムカジュアル","正装パーティードレス"],
["arranged school uniform","gothic dress","japanese-style maid outfit","punk rock outfit","elegant one-piece dress","knight armor inspired outfit","idol stage costume","detective coat","arranged shrine maiden outfit","pajama party outfit","butler style suit","lolita fashion","military style jacket","china dress","wizard robe","sporty street fashion","kimono dress","arranged sailor uniform","ballet costume","alchemist work clothes","starry sky dress","lacy blouse","denim casual outfit","formal party dress"])},
{label:"メインカラー", items: PAIRS(
["桜ピンク","深紅","夕焼けオレンジ","レモンイエロー","ミントグリーン","エメラルド","水色","群青","ラベンダー","藤紫","モノクロ白黒","ゴールド","シルバー","ベビーピンク","ターコイズ","ワインレッド","抹茶グリーン","コバルトブルー","パールホワイト","珊瑚色","藍色","クリーム色","ローズレッド","アクアマリン"],
["sakura pink","crimson red","sunset orange","lemon yellow","mint green","emerald green","light blue","ultramarine blue","lavender","wisteria purple","monochrome black and white","gold","silver","baby pink","turquoise","wine red","matcha green","cobalt blue","pearl white","coral pink","indigo blue","cream color","rose red","aquamarine"])},
{label:"雰囲気キーワード", items: PAIRS(
["きらめく","儚い","力強い","穏やか","ミステリアス","夢の中みたい","懐かしい","爽やか","妖しい美しさ","元気いっぱい","静かな決意","甘くて切ない","誇り高い","無邪気","影のある笑顔","希望に満ちた","秘密を抱えた","凛とした","ふわふわ浮かぶような","熱い情熱","冷たい静寂","祝福された","冒険の始まり","終わらない夏"],
["sparkling","ephemeral","powerful","gentle and calm","mysterious","dreamlike","nostalgic","refreshing","bewitching beauty","full of energy","quiet determination","sweet and bittersweet","proud and noble","innocent","smile with a shadow","full of hope","holding a secret","dignified","light and floating feeling","burning passion","cold silence","blessed atmosphere","beginning of an adventure","endless summer"])}
],
buildCopy: function(picked){
return picked.map(function(p){return p.en;}).join(", ");
},
buildMain: function(picked){
return picked.map(function(p){return p.jp;}).join(" × ");
}
},
challenge: {
name: "チャレンジ", en: "CHALLENGE GACHA", title: "チャレンジガチャ",
copyLabel: "チャレンジ内容（みんなに共有できる文）",
slots: [
{label:"縛り条件", items: [
"1色縛り（メインカラーは1色だけ）","逆光だけで描く","小物を必ず3つ入れる","背景は1色ベタ塗り風に寄せる","笑顔禁止縛り","同じキャラで2コマ対比","手元アップを必ず入れる","食べ物を主役にする","鏡や反射を必ず入れる","雨か雪のどちらかを入れる","夜の場面限定","朝の光限定","文字入れスペースを空ける構図","推しカラーだけで統一","季節感を真逆にする","視線はカメラに向けない","影を主役にする","花を3種類入れる","乗り物を入れる","本か手紙を必ず入れる","左右対称シンメトリー","斜め構図オンリー","白い小物を1つだけ目立たせる","同じポーズで表情だけ変える"].map(function(s){return {jp:s,en:s};})},
{label:"構図チャレンジ", items: [
"振り返り構図","見上げアングル","見下ろしアングル","ドアや窓の枠の中に収める","階段を使った縦構図","対角線構図","被写体を端に寄せる","手前に大きな小物を置く前景構図","シルエット構図","覗き見るようなフレーム構図","床に座ったローアングル","2人で背中合わせ","片目だけ見せる寄り構図","遠景で小さく人を置く","顔アップ特大","全身が入る引き構図","動きの途中で切り取る","影だけ先に大きく入れる","円い枠（窓・鏡）の中の構図","三分割で空を広く取る"].map(function(s){return {jp:s,en:s};})},
{label:"表情チャレンジ", items: [
"照れ笑い","驚き顔","眠そうな顔","決意の真顔","泣き笑い","いたずらなウィンク","ほっぺを膨らませた顔","遠くを見る穏やかな顔","悔しそうな顔","あくびの瞬間","食べ物を前にした幸せ顔","困り眉の笑顔","真剣に集中した横顔","はしゃいだ大笑い","静かに微笑む","目を閉じた安らぎ顔","不敵な笑み","きょとん顔","怒ったけど可愛い顔","歌っている途中の顔"].map(function(s){return {jp:s,en:s};})}
],
buildCopy: function(picked){
return "" + picked.map(function(p){return p.jp;}).join(" / ");
},
buildMain: function(picked){
return picked.map(function(p){return p.jp;}).join(" / ");
}
},
scene: {
name: "シチュエーション", en: "SITUATION GACHA", title: "シチュエーションガチャ",
copyLabel: "PixAI用プロンプト（英語・場面と光と小物だけ）",
slots: [
{label:"場所", items: PAIRS(
["雨上がりの駅前","屋上のフェンス際","カフェの窓際の席","放課後の教室","商店街の軒下","川沿いの土手","図書室の本棚の間","自転車置き場","夕方の公園のベンチ","古い映画館の入り口","市場の魚屋の前","踏切の手前","団地の階段の踊り場","港の倉庫街","神社の石段","コンビニの明かりの下","橋の真ん中","田んぼ道のバス停","温室の中","観覧車の下","路地裏の自販機前","学校の下駄箱前","海辺の防波堤","山道の茶屋の前"],
["in front of a station after the rain","by the fence on a rooftop","window seat at a cafe","classroom after school","under the eaves of a shopping street","embankment along a river","between bookshelves in a library","bicycle parking area","park bench in the evening","entrance of an old cinema","in front of a fish shop at a market","before a railroad crossing","landing of apartment stairs","warehouse district at a port","stone steps of a shrine","under the lights of a convenience store","in the middle of a bridge","bus stop on a country road","inside a greenhouse","under a ferris wheel","in front of a vending machine in an alley","school shoe lockers","seaside breakwater","in front of a teahouse on a mountain path"])},
{label:"時間帯と光", items: PAIRS(
["朝の光が横から差す","夕日の逆光","夕方の西日が長く伸びる","曇り空の柔らかい光","雨上がりの反射する光","夜の街灯の光だけ","早朝の薄い光","真昼の強い日差しと濃い影","夕立の前の暗い空と一筋の光","月明かりと街灯の混ざった光","室内灯の暖かい光","窓から差す午後の光","薄暮の青い光","電車の窓から漏れる光","看板の色つきの光","朝焼けのピンクの光","蛍光灯の白い光","祭りの提灯の光","影が長く伸びる夕方5時","光と影が半分ずつ分かれる逆光","雪の反射で明るい曇り空","夕日が建物の隙間から差す","夜明け前の静かな青","ランプの光が作る丸い明かり"],
["morning light coming from the side","backlight of the setting sun","long evening sunlight","soft light under a cloudy sky","reflective light after the rain","only streetlamp light at night","pale early morning light","strong midday sun and deep shadows","dark sky before an evening shower with a single ray of light","moonlight mixed with streetlamp light","warm indoor lamp light","afternoon light through a window","blue twilight light","light leaking from a train window","colored light from a signboard","pink light of dawn","white fluorescent light","light of festival lanterns","long shadows at 5 pm","backlight splitting light and shadow in half","bright cloudy sky reflected by snow","sunset shining through a gap between buildings","quiet blue before dawn","round pool of lamplight"])},
{label:"動作の瞬間", items: PAIRS(
["振り返った瞬間","傘を閉じたところ","缶を拾おうと屈んだ瞬間","風で髪がなびいた瞬間","走り出そうと一歩踏み出したところ","本のページをめくる途中","コップに手を伸ばした瞬間","靴ひもを結び直しているところ","あくびを噛み殺した瞬間","写真を撮ろうと構えたところ","落としたハンカチを追う瞬間","階段を駆け下りる途中","手紙を読みながら歩いているところ","笑いがこらえきれなくなった瞬間","寝落ちから目を覚ましたところ","買い物袋を持ち替えた瞬間","信号待ちで空を見上げたところ","自転車にまたがろうとした瞬間","雨に気づいて空を見た瞬間","友達の声に振り向いたところ","ドアを開けて出てきた瞬間","頬に付いたクリームを拭うところ","ポケットを探っている瞬間","大きく伸びをした瞬間"],
["the moment of looking back","just closed an umbrella","bending down to pick up a can","hair blown by the wind","taking the first step to start running","in the middle of turning a book page","reaching out for a cup","retying shoelaces","holding back a yawn","raising a camera to take a photo","chasing a dropped handkerchief","running down the stairs","walking while reading a letter","bursting into laughter","waking up from a doze","switching a shopping bag to the other hand","looking up at the sky while waiting for the signal","about to get on a bicycle","noticing the rain and looking at the sky","turning around at a friend's voice","coming out through a door","wiping cream off a cheek","searching through pockets","taking a big stretch"])},
{label:"生活感のある小物", items: PAIRS(
["落とした空き缶","濡れた傘","コンビニの袋","読みかけの文庫本","落としたレシート","片方だけのイヤホン","買い物メモの紙","折れた鉛筆","使いかけの切符","濡れたハンカチ","鍵の束","ほつれたマフラー","食べかけのパン","古いカメラ","水筒","落としそうなプリントの束","小さな植木鉢","色褪せたステッカー","予備のマスク","くたびれたトートバッグ","読み終えた新聞","小さな鈴","クリームの付いたスプーン","落としたボタン"],
["a dropped empty can","a wet umbrella","a convenience store bag","a half-read paperback book","a dropped receipt","a single earphone","a shopping memo note","a broken pencil","a used ticket stub","a damp handkerchief","a bunch of keys","a frayed scarf","a half-eaten piece of bread","an old camera","a water bottle","a stack of papers about to fall","a small flower pot","a faded sticker","a spare mask","a worn tote bag","a finished newspaper","a small bell","a spoon with cream on it","a dropped button"])},
{label:"感情", items: PAIRS(
["少し寂しい","ほっとした安心感","言えない秘密を抱えた","待ち合わせのワクワク","後悔と決意が混ざった","何気ない幸せ","疲れたけど満足","ドキドキする緊張","懐かしさに浸る","一人でいる静かな時間","言い出せない感謝","焦りと期待","穏やかな諦め","新しい始まりへの期待","照れくさい喜び","遠くを思う切なさ","日常に飽きた退屈","小さな勇気","誰かを待つ不安","笑いをこらえた楽しさ","静かな誇り","別れの予感","再会の喜び","眠る前のぼんやりした気分"],
["a little lonely","relieved and at ease","holding an unspeakable secret","excited while waiting to meet someone","regret mixed with determination","casual everyday happiness","tired but satisfied","nervous heartbeat","immersed in nostalgia","quiet time alone","unspoken gratitude","impatience and expectation","calm resignation","hope for a new beginning","embarrassed joy","longing for someone far away","bored with everyday life","a small bit of courage","anxious while waiting for someone","holding back laughter","quiet pride","a premonition of parting","joy of reunion","drowsy mood before sleep"])}
],
buildCopy: function(picked){
return picked.map(function(p){return p.en;}).join(", ");
},
buildMain: function(picked){
return picked.map(function(p){return p.jp;}).join(" / ");
}
}
};

var CAP_COLORS = ["#ff5d8f","#38a8ff","#ffd23e","#5ec95e","#b07fe8","#ff8a3e"];
var current = "theme";
var turned = 0; /* accumulated degrees in current turn */
var dragging = false;
var lastAngle = null;
var tapSpin = 0; /* fallback accumulation from taps */
var dropped = false; /* capsule is in the outlet, waiting to be opened */
var gachaHistory = [];

var $ = function(id){ return document.getElementById(id);};
var handleEl, capsulesEl, progressFill, progressText, dropEl, hintEl;

function pick(arr){ return arr[Math.floor(Math.random()*arr.length)];}

function buildCapsules(){
capsulesEl.innerHTML = "";
var pos = [
[8,58],[30,66],[54,60],[74,64],[18,38],[44,44],[66,38],[84,44],
[6,20],[28,24],[52,18],[76,22],[38,72],[62,74],[88,60],[14,76]
];
pos.forEach(function(p,i){
var c = document.createElement("div");
c.className = "capsule";
c.style.left = p[0] + "%";
c.style.top = p[1] + "%";
c.style.setProperty("--c1", CAP_COLORS[i % CAP_COLORS.length]);
c.style.transform = "rotate(" + ((i*47)%70-35) + "deg)";
var d = document.createElement("div"); d.className = "cap-dot"; c.appendChild(d);
capsulesEl.appendChild(c);
});
}

function setMachine(key){
current = key;
document.body.setAttribute("data-machine", key);
document.querySelectorAll(".tab").forEach(function(t){
t.classList.toggle("active", t.getAttribute("data-machine") === key);
});
$("machineName").textContent = DATA[key].title;
$("machineNameEn").textContent = DATA[key].en;
resetTurn();
$("resultPanel").hidden = true;
}

function resetTurn(){
turned = 0; tapSpin = 0; dropped = false;
handleEl.style.transform = "rotate(0deg)";
progressFill.style.width = "0%";
progressText.textContent = "白いダイヤルを指でグルッと回してね";
dropEl.hidden = true;
dropEl.classList.remove("opening");
hintEl.textContent = "";
capsulesEl.classList.remove("jiggle");
}

function addTurn(deg){
if (dropped) return;
turned += Math.abs(deg);
var shown = Math.min(turned, NEED_DEG);
handleEl.style.transform = "rotate(" + turned + "deg)";
progressFill.style.width = Math.round(shown / NEED_DEG * 100) + "%";
capsulesEl.classList.add("jiggle");
if (turned >= NEED_DEG) {
dropCapsule();
} else if (turned > 40) {
progressText.textContent = "いい感じ、そのまま回して… あと" + Math.ceil((NEED_DEG - turned) / 3.6) + "%";
}
}

function angleOf(e){
var r = handleEl.getBoundingClientRect();
var cx = r.left + r.width/2, cy = r.top + r.height/2;
return Math.atan2(e.clientY - cy, e.clientX - cx) * 180 / Math.PI;
}

function onDown(e){
if (dropped) return;
dragging = true; lastAngle = angleOf(e);
handleEl.setPointerCapture && e.pointerId!== undefined && handleEl.setPointerCapture(e.pointerId);
e.preventDefault();
}
function onMove(e){
if (!dragging || dropped) return;
var a = angleOf(e);
var d = a - lastAngle;
if (d > 180) d -= 360;
if (d < -180) d += 360;
lastAngle = a;
addTurn(d);
e.preventDefault();
}
function onUp(){
dragging = false; lastAngle = null;
if (!dropped) capsulesEl.classList.remove("jiggle");
}
/* fallback: tapping the dial also turns it a bit (small screens) */
function onTapFallback(){
if (dropped || dragging) return;
tapSpin += 45;
addTurn(45);
setTimeout(function(){ if(!dropped) capsulesEl.classList.remove("jiggle");}, 250);
}

function dropCapsule(){
dropped = true;
capsulesEl.classList.remove("jiggle");
progressFill.style.width = "100%";
progressText.textContent = "カプセルが出たよ";
dropEl.style.setProperty("--capc", CAP_COLORS[Math.floor(Math.random()*CAP_COLORS.length)]);
dropEl.hidden = false;
hintEl.textContent = "カプセルをタップして開けてね";
if (navigator.vibrate) navigator.vibrate(40);
}

function openCapsule(){
if (!dropped) return;
dropped = false;
dropEl.classList.add("opening");
hintEl.textContent = "";
var key = current, conf = DATA[key];
var picked = conf.slots.map(function(s){ return pick(s.items);});
setTimeout(function(){
dropEl.hidden = true;
showResult(key, conf, picked);
turned = 0; tapSpin = 0;
handleEl.style.transform = "rotate(0deg)";
progressFill.style.width = "0%";
progressText.textContent = "白いダイヤルを指でグルッと回してね";
}, 380);
}

function showResult(key, conf, picked){
var list = $("resultList");
list.innerHTML = "";
conf.slots.forEach(function(s, i){
var row = document.createElement("div"); row.className = "row";
var dt = document.createElement("dt"); dt.textContent = s.label;
var dd = document.createElement("dd"); dd.textContent = picked[i].jp;
row.appendChild(dt); row.appendChild(dd); list.appendChild(row);
});
$("resultTag").textContent = conf.name;
$("resultTitle").textContent = conf.title + " の結果";
$("copyLabel").textContent = conf.copyLabel;
var copy = conf.buildCopy(picked);
$("copyText").textContent = copy;
$("copyBtn").onclick = function(){ copyText(copy, $("copyDone"));};
var panel = $("resultPanel");
panel.hidden = false;
panel.scrollIntoView({behavior:"smooth", block:"start"});
saveHistory(key, conf, picked, copy);
}

function copyText(text, doneEl){
function done(){
if (doneEl){ doneEl.hidden = false; setTimeout(function(){ doneEl.hidden = true;}, 1800);}
}
if (navigator.clipboard && navigator.clipboard.writeText){
navigator.clipboard.writeText(text).then(done, function(){ fallbackCopy(text); done();});
} else { fallbackCopy(text); done();}
}
function fallbackCopy(text){
var ta = document.createElement("textarea");
ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
document.body.appendChild(ta); ta.select();
try { document.execCommand("copy");} catch(e){}
document.body.removeChild(ta);
}

/* gachaHistory */
function loadHistory(){
try { gachaHistory = JSON.parse(localStorage.getItem(SAVE_KEY) || "[]");}
catch(e){ gachaHistory = [];}
if (!Array.isArray(gachaHistory)) gachaHistory = [];
}
function saveHistory(key, conf, picked, copy){
var now = new Date();
var pad = function(n){ return (n<10?"0":"")+n;};
gachaHistory.unshift({
machine: key, name: conf.name,
main: conf.buildMain(picked),
copy: copy,
time: now.getFullYear() + "/" + pad(now.getMonth()+1) + "/" + pad(now.getDate()) + " " + pad(now.getHours()) + ":" + pad(now.getMinutes())
});
gachaHistory = gachaHistory.slice(0, 30);
try { localStorage.setItem(SAVE_KEY, JSON.stringify(gachaHistory));} catch(e){}
renderHistory();
}
function renderHistory(){
var ul = $("historyList");
ul.innerHTML = "";
$("historyEmpty").style.display = gachaHistory.length? "none": "block";
gachaHistory.forEach(function(h){
var li = document.createElement("li");
var meta = document.createElement("p"); meta.className = "history-meta";
meta.textContent = h.name + " ・ " + h.time;
var main = document.createElement("p"); main.className = "history-main";
main.textContent = h.main;
var btn = document.createElement("button"); btn.className = "history-copy";
btn.textContent = "コピーし直す";
btn.onclick = function(){ copyText(h.copy, null); btn.textContent = "コピーしました"; setTimeout(function(){ btn.textContent = "コピーし直す";}, 1500);};
li.appendChild(meta); li.appendChild(main); li.appendChild(btn);
ul.appendChild(li);
});
}

document.addEventListener("DOMContentLoaded", function(){
handleEl = $("handle"); capsulesEl = $("capsules");
progressFill = $("progressFill"); progressText = $("progressText");
dropEl = $("dropCapsule"); hintEl = $("outletHint");
buildCapsules();
loadHistory(); renderHistory();
document.querySelectorAll(".tab").forEach(function(t){
t.addEventListener("click", function(){ setMachine(t.getAttribute("data-machine"));});
});
handleEl.addEventListener("pointerdown", onDown);
handleEl.addEventListener("pointermove", onMove);
handleEl.addEventListener("pointerup", function(){ onUp();});
handleEl.addEventListener("pointercancel", onUp);
handleEl.addEventListener("click", onTapFallback);
dropEl.addEventListener("click", openCapsule);
$("againBtn").addEventListener("click", function(){
$("resultPanel").hidden = true;
document.querySelector(".machine-wrap").scrollIntoView({behavior:"smooth"});
});
$("clearHistoryBtn").addEventListener("click", function(){
gachaHistory = [];
try { localStorage.removeItem(SAVE_KEY);} catch(e){}
renderHistory();
});
setMachine("theme");
});
