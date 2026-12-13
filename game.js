try{if(performance.getEntriesByType("navigation")[0].type==="reload")Object.keys(sessionStorage).filter(k=>k.startsWith("ad_")).forEach(k=>sessionStorage.removeItem(k))}catch(e){}
// sound effects, generated in the browser (no audio files)
let AC,muted=false;try{muted=sessionStorage.getItem("mute")==="1"}catch(e){}
function tone(f,at,len,type,vol){if(muted)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();
const o=AC.createOscillator(),v=AC.createGain(),t=AC.currentTime+at;o.type=type;o.frequency.value=f;v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(v);v.connect(AC.destination);o.start(t);o.stop(t+len)}catch(e){}}
const SFX={talk:p=>tone(p+Math.random()*60,0,.05,"square",.025),right:()=>[660,880,1320].forEach((f,i)=>tone(f,i*.09,.16,"square",.06)),
wrong:()=>[196,147].forEach((f,i)=>tone(f,i*.16,.22,"sawtooth",.08)),win:()=>[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i*.13,.22,"square",.06))};
(function(){const b=document.createElement("button"),show=()=>{b.textContent=muted?"🔇":"🔊";b.setAttribute("aria-label",muted?"Ton an":"Ton aus")};
b.style.cssText="position:fixed;right:12px;bottom:12px;z-index:20;padding:8px 12px";b.onclick=()=>{muted=!muted;try{sessionStorage.setItem("mute",muted?"1":"0")}catch(e){}show()};show();document.body.append(b)})();
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function confetti(){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;for(let i=0;i<70;i++){const c=document.createElement("i");
c.style.cssText="position:fixed;top:-12px;width:8px;height:8px;pointer-events:none;z-index:30;left:"+Math.random()*100+"vw;background:"+["#ffc14d","#5fc9b5","#ff7272","#f1e6cf"][i%4];
document.body.append(c);c.animate([{transform:"none"},{transform:"translate("+(Math.random()*120-60)+"px,105vh) rotate(720deg)"}],{duration:1800+Math.random()*1500,easing:"ease-in",fill:"forwards"}).onfinish=()=>c.remove()}}
const GRID=["....HHHH....","...HHHHHH...","...SSSSSS...","...SKSSKS...","...SSSSSS...","....SSSS....","..CCCCCCCC..",".CCCCCCCCCC.",".SCCCCCCCCS.",".SCCCCCCCCS.","..CCCCCCCC..","..PPP..PPP..","..PPP..PPP..","..BBB..BBB.."];
function draw(cv,p){const c=cv.getContext("2d"),m={H:p.hat,C:p.coat,S:"#f1c27d",K:"#222",P:"#34406b",B:"#222"};
c.clearRect(0,0,12,14);GRID.forEach((r,y)=>[...r].forEach((ch,x)=>{if(m[ch]){c.fillStyle=m[ch];c.fillRect(x,y,1,1)}}))}
// suspect portraits, drawn from each description (44 x 52 pixel grid)
const COL={rot:"#d9443f",blau:"#3f7fd9",grün:"#3f9e5a",gelb:"#f2c233",schwarz:"#1c1c22",weiß:"#f4f4f4",braun:"#8a5a32",grau:"#9a9aa5",blond:"#f0d060"};
function portrait(cv,s,fem){
const a={};s.d.join(", ").split(/, (?=[^,:]+:)/).forEach(p=>{const[k,v]=p.split(": ");a[k]=v});
const c=cv.getContext("2d");cv.width=264;cv.height=312;c.setTransform(6,0,0,6,0,0);
const R=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)},E=(t,x,y,z)=>{c.font=(z||7)+"px sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillStyle="#fff";c.fillText(t,x,y)};
const has=k=>k in a,col=(k,d)=>COL[(a[k]||"").split(", ").find(w=>COL[w])]||d,is=(k,w)=>(a[k]||"").split(", ").includes(w);
R(0,0,44,52,"#2e2950");R(0,49,44,3,"#4a3a35");
const SK="#f1c27d",X=16,w=is("Größe","dick")?16:is("Größe","dünn")?7:11;
const leg=is("Größe","groß")?15:is("Größe","sehr klein")?4:is("Größe","klein")?7:11,body=is("Größe","sehr klein")?9:is("Größe","klein")?11:13;
const fy=49,hip=fy-leg,sh=hip-body,hy=sh-10,L=X-Math.floor(w/2),Rr=L+w;
const top=col("Mantel",col("Jacke",col("Pullover",col("Kleid",col("Anzug",fem?"#8e5fb0":"#5b7f9e")))));
const hair=col("Haare","#6b4423"),pants=col("Hose",has("Anzug")?top:"#34406b");
// long hair behind the body
const long=has("Haare")?is("Haare","lang"):fem;
if(long){R(X-6,hy+1,12,13,hair);if(is("Haare","lockig"))for(let y=2;y<14;y+=2){R(X-7,hy+y,1,1,hair);R(X+6,hy+y+1,1,1,hair);R(X-5,hy+y+1,1,1,"#a8743f");R(X+4,hy+y,1,1,"#a8743f")}}
if(has("Rucksack")){const b=is("Rucksack","groß")?5:2;R(L-b,sh+1,b+1,b*2+1,"#7a4f2a");R(L-b,sh+2,b,1,"#c99b62")}
// legs, socks, shoes
const skirt=has("Kleid")||(fem&&!has("Hose")),shorts=has("Socken");
[X-4,X+1].forEach(x=>{R(x,hip,3,leg,skirt||shorts?SK:pants);if(shorts){R(x,hip,3,Math.ceil(leg/3),pants);R(x,fy-Math.ceil(leg/2),3,Math.ceil(leg/2),col("Socken"))}R(x-(x<X?1:0),fy-2,4,2,col("Schuhe","#222"))});
// body
R(L,sh,w,body,top);
if(has("Kleid")||(skirt&&!has("Mantel")))R(L-1,hip-3,w+2,7,top);
if(has("Mantel")){R(L-1,sh+body-2,w+2,is("Mantel","lang")?Math.max(leg-1,7):2,top);R(X,sh+2,1,body-3,"#0005")}
if(has("Anzug")){R(X-1,sh,3,5,"#fff");R(X,sh+1,1,6,"#b03030")}
if(has("Jacke"))R(X,sh+1,1,body-1,"#0006");
// arms and hands
const hand=col("Handschuhe",SK),al=Math.min(body,10);[L-2,Rr].forEach(x=>{R(x,sh+1,2,al-2,top);R(x,sh+al-1,2,2,hand)});
// head
R(X-4,hy+1,8,8,SK);R(X-2,hy+9,4,1,SK);R(X-2,hy+4,1,1,"#222");R(X+1,hy+4,1,1,"#222");R(X-1,hy+7,2,1,"#a8503f");
R(X-4,hy,8,2,hair);R(X-5,hy+1,1,long?8:4,hair);R(X+4,hy+1,1,long?8:4,hair);
if(is("Haare","lockig"))for(let x=-5;x<5;x+=2)R(X+x,hy-1,1,1,hair);
if(is("Gesicht","Schokolade")){R(X-3,hy+6,2,2,"#5a3418");R(X+1,hy+7,2,1,"#5a3418");R(X+2,hy+5,1,1,"#5a3418")}
if(is("Gesicht","sauber"))E("✨",X+7,hy+5,4);
if(has("Bart")&&!is("Bart","nein")){const n=is("Bart","sehr lang")?11:is("Bart","kurz")?2:4,b=has("Haare")?hair:"#d8d8d8";R(X-4,hy+7,8,2,b);R(X-3,hy+9,6,Math.max(n-2,0),b);R(X-1,hy+7,2,1,"#a8503f")}
if(has("Brille")&&!is("Brille","nein")){c.strokeStyle="#7fe0ff";c.lineWidth=.35;c.strokeRect(X-3,hy+3,2.7,2.7);c.strokeRect(X+.3,hy+3,2.7,2.7);R(X-.3,hy+4,.6,.35,"#7fe0ff");
if(is("Brille","kaputt")){c.strokeStyle="#ff4040";c.lineWidth=.5;c.beginPath();c.moveTo(X+.5,hy+2.5);c.lineTo(X+2.2,hy+4.2);c.lineTo(X+1.2,hy+4.8);c.lineTo(X+3,hy+6.5);c.stroke()}}
if(has("Hut")){const big=is("Hut","groß"),small=is("Hut","klein"),f=col("Hut","#7a5030"),bw=big?16:small?6:11,th=big?5:small?2:3;R(X-bw/2|0,hy,bw,1,f);R(X-(big?5:small?2:4),hy-th,big?10:small?4:8,th,f);R(X-(big?5:small?2:4),hy-1,big?10:small?4:8,1,"#0006");if(is("Hut","Blume"))E("🌸",X+4,hy-2,5)}
if(has("Mütze")){const f=col("Mütze");R(X-4,hy-2,8,4,f);R(X-1,hy-4,2,2,f)}
if(has("Helm")){const f=col("Helm");R(X-4,hy-3,8,2,f);R(X-5,hy-1,10,3,f);R(X-3,hy-3,2,1,"#fff8")}
if(has("Kopfhörer")&&is("Kopfhörer","ja")){R(X-5,hy-1,10,1,"#5fc9b5");R(X-6,hy+3,2,4,"#5fc9b5");R(X+4,hy+3,2,4,"#5fc9b5")}
if(has("Schal")){const f=col("Schal");R(X-4,sh-1,8,3,f);R(X+1,sh+2,3,6,f)}
if(has("Blume")){R(X-3,sh+2,3,3,col("Blume"));R(X-2,sh+3,1,1,"#fff");R(X-2,sh+5,1,2,"#3f9e5a")}
// things the suspect carries
const hx=Rr+1,hand_y=sh+al;
if(has("Tasche")&&!is("Tasche","nein")&&!is("Tasche","keine")){const big=is("Tasche","groß"),n=big?9:is("Tasche","klein")?4:6,f=col("Tasche","#a0522d"),x=L-n-1,y=Math.min(hand_y,fy-n);R(x+1,y-2,n-2,1,f);R(x+1,y-2,1,2,f);R(x+n-2,y-2,1,2,f);R(x,y,n,n-1,f);R(x,y,n,1,"#fff6")}
if(is("Schirm","ja")){R(hx,hand_y-6,1,12,"#ddd");for(let i=0;i<4;i++)R(hx-3-i,hand_y-9+i,7+i*2,1,"#d9443f")}
if(has("Koffer")){const f=col("Koffer");R(hx+1,hand_y-1,3,2,"#888");R(hx-1,hand_y+1,8,6,f);R(hx+1,hand_y+1,1,6,"#fff5");R(hx+4,hand_y+1,1,6,"#fff5")}
if(is("Stock","dick")||is("Gehen","mit Stock")){const t=is("Stock","dick")?2:1;R(hx,hand_y-2,t,fy-hand_y+2,"#a8743f");R(hx-1,hand_y-2,t+2,1,"#a8743f")}
if(is("Zeitung","ja")){R(hx-1,hand_y-3,7,6,"#eee");for(let i=0;i<3;i++)R(hx,hand_y-2+i*2,5,1,"#777")}
if(has("Hund")&&!is("Hund","nein")){const k=is("Hund","groß")?2:is("Hund","klein")?1:1.5,x=30,d="#c58a50",r=(px,py,pw,ph,f)=>R(x+px*k,fy+(py-8)*k,pw*k,ph*k,f||d);r(0,3,5,3);r(4,0,3,4);r(4,0,1,2,"#7a4f2a");r(6,2,1,1,"#222");r(0,6,1,2);r(4,6,1,2);r(-1,2,1,2)}
// pictures for things you cannot see on a person
let n=0;const P=(t,b)=>{const y=6+n++*10;R(33,y-4,10,9,"#ffffff1f");E(t,38,y,6);if(b)E(b,41,y+3,4)};
const city={Berlin:"BER",München:"MUC",Hamburg:"HAM",Köln:"KÖL"};
if(has("Stimme"))P(is("Stimme","laut")?"📢":"🤫");
if(has("Kann"))P("🏊",is("Kann","schwimmen")?"✅":"❌");
if(has("Will"))P(is("Will","nach Rom")?"🏛️":"🗼");
if(has("Muss"))P(a.Muss.includes("arbeiten")?"💼":"📚");
if(has("Möchte"))P(is("Möchte","Pizza")?"🍕":"🍲");
if(has("Kaffee"))P("☕",is("Kaffee","erlaubt")?"✅":"🚫");
if(has("Essen"))P(is("Essen","Apfel")?"🍎":"🍌");
if(has("Getränk"))P({Kaffee:"☕",Tee:"🍵",Milch:"🥛",Saft:"🧃"}[a.Getränk]);
if(has("Karte"))P(is("Karte","Kino")?"🎬":"🦁","🎫");
if(has("Zug")){P("🚆");E(city[a.Zug],38,n*10+2,4)}
if(has("Bus")){P("🚌");E(a.Bus.replace("Nummer ",""),38,n*10+2,5)}
if(has("Weg"))P(is("Weg","Park")?"🌳":"🚉");
if(has("Fahrt"))P(is("Fahrt","Roller")?"🛵":"🚌");
if(has("Er fährt"))P(a["Er fährt"]==="Fahrrad"?"🚲":"🚗");
if(is("Gehen","langsam")||is("Laufen","langsam"))P("🐢");
if(a.Gehen==="schnell"||a.Laufen==="schnell"){P("💨")}
if(has("Auto")){const f=col("Auto");R(30,42,9,3,f);R(27,45,15,3,f);R(32,43,5,2,"#bfe3ff");R(29,47,3,3,"#111");R(37,47,3,3,"#111")}
if(has("Land")){const t=3+n++*10;R(33,t,10,7,"#d9443f");if(is("Land","Schweiz")){R(37,t+1,2,5,"#fff");R(35,t+3,6,1,"#fff")}else R(33,t+2,10,3,"#fff")}
}
const DET={n:"Detektiv",hat:"#6b4f2a",coat:"#888888"};
function mkBtn(l,f){const b=document.createElement("button");b.textContent=l;b.onclick=f;return b}
function mkLink(l,h){const a=document.createElement("a");a.className="btn";a.textContent=l;a.href=h;return a}
function note(el,mark,t){el.textContent=mark+" ";const d=document.createElement("div");d.textContent=t;if(/[\u0600-\u06ff]/.test(t)){d.lang="ar";d.dir="rtl"}el.append(d)}
function arab(el,t){const d=document.createElement("div");d.lang="ar";d.dir="rtl";d.textContent=t;el.append(d)}
function startCase(C){
const $=i=>document.getElementById(i),actor=$("actor"),box=$("box"),nm=$("name"),cl=$("clues");
document.documentElement.style.setProperty("--sky",C.sky);document.documentElement.style.setProperty("--floor",C.floor);
let cur=null,tm;const who=k=>k==="det"?DET:C.victim;
function show(k){if(k===cur)return;cur=k;actor.classList.add("hide");setTimeout(()=>{if(cur!==k)return;draw(actor,who(k));nm.textContent=who(k).n;actor.classList.remove("hide")},300)}
function type(el,t,done){clearInterval(tm);el.textContent="";let i=0;actor.classList.add("talk");
tm=setInterval(()=>{el.textContent+=t[i++]||"";if(i%3===1&&t[i-1]!==" ")SFX.talk(cur==="det"?300:480);if(i>=t.length){clearInterval(tm);actor.classList.remove("talk");done&&done()}},26)}
const shake=()=>{box.classList.remove("shake");void box.offsetWidth;box.classList.add("shake")};
function scene(k,de,en,next){show(k);box.innerHTML='<div class="say"></div><div class="en" lang="ar" dir="rtl"></div><div class="opts"></div>';
setTimeout(()=>type(box.querySelector(".say"),de,()=>{box.querySelector(".en").textContent=en;box.querySelector(".opts").append(mkBtn("Weiter",next))}),350)}
function intro(i){if(i>=C.intro.length)return ask(0);const[k,de,en]=C.intro[i];scene(k,de,en,()=>intro(i+1))}
function ask(n){if(n>=C.q.length)return accuse();const q=C.q[n];show("v");
box.innerHTML='<div class="say"></div><div class="en" lang="ar" dir="rtl"></div><div class="opts"></div><div class="fb"></div>';
const say=box.querySelector(".say"),opts=box.querySelector(".opts"),fb=box.querySelector(".fb");
setTimeout(()=>type(say,q.t,()=>{box.querySelector(".en").textContent="("+(n+1)+"/"+C.q.length+") "+q.en;
shuffle([...q.o.entries()]).forEach(([i,o])=>opts.append(mkBtn(o,()=>{
if(i===q.a){opts.innerHTML="";fb.className="fb ok";note(fb,"✅ Richtig!",q.ok);SFX.right();
box.querySelector(".en").textContent=q.en+" "+q.men;type(say,q.t.replace("___",o)+" "+q.more,()=>{if(q.clue){document.getElementById("empty")?.remove();const li=document.createElement("li");li.textContent="🔍 "+q.clue;arab(li,q.clueAr);cl.append(li)}opts.append(mkBtn("Weiter",()=>ask(n+1)))})}
else{fb.className="fb bad";SFX.wrong();note(fb,"❌",q.bad[i]);shake()}})))}),350)}
function accuse(){show("det");
box.innerHTML='<div class="say">Wer war es? Lies das Notizbuch!</div><div class="en" lang="ar" dir="rtl">من الفاعل؟ قارن الأدلة في الدفتر مع المشتبه بهم.</div><div class="sus"></div><div class="fb"></div>';
const wrap=box.querySelector(".sus"),fb=box.querySelector(".fb");
shuffle([...C.sus.entries()]).forEach(([i,s])=>{const d=document.createElement("div");d.className="card";d.style.display="flex";d.style.flexDirection="column";d.style.alignItems="center";d.style.justifyContent="flex-end";
const cv=document.createElement("canvas");portrait(cv,s,[1,2,6,9,12,14].includes(C.id));cv.style.cssText="width:154px;height:182px;image-rendering:auto";cv.setAttribute("aria-hidden","true");
const t=document.createElement("div");t.style.whiteSpace="pre-line";t.textContent=s.n+"\n\n"+s.d.join("\n");d.append(cv,t);arab(d,s.ar.join("\n"));d.lastChild.style.whiteSpace="pre-line";d.lastChild.style.textAlign="center";
d.onclick=()=>{if(i===C.thief){wrap.remove();fb.className="fb ok";SFX.win();confetti();fb.textContent="🎉 "+C.win;arab(fb,C.winAr);
try{sessionStorage.setItem("ad_"+C.id,"1")}catch(e){}
const o=document.createElement("div");o.className="opts";o.append(mkLink(C.next[0],C.next[1]),mkLink("Menü","index.html"));fb.append(o)}
else{fb.className="fb bad";SFX.wrong();fb.textContent="❌ "+s.n+" passt nicht. Lies das Notizbuch noch einmal.";arab(fb,"هذا المشتبه به لا يطابق كل الأدلة. اقرأ الدفتر مرة أخرى.");shake()}};
d.tabIndex=0;d.setAttribute("role","button");d.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();d.click()}};wrap.append(d)});}
document.getElementById("box").innerHTML='<div class="say">'+C.blurb+'</div><div class="en" lang="ar" dir="rtl">'+C.blurbAr+'</div><div class="opts"></div>';box.querySelector(".opts").append(mkBtn("Fall starten",()=>intro(0)));}
