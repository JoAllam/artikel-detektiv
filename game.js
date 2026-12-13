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
const cv=document.createElement("canvas");cv.width=12;cv.height=14;draw(cv,s);if(s.h){cv.style.height=s.h*1.25+'px';cv.style.width=(s.h*1.25*72/84)+'px'}
const t=document.createElement("div");t.style.whiteSpace="pre-line";t.textContent=s.n+"\n\n"+s.d.join("\n");d.append(cv,t);arab(d,s.ar.join("\n"));d.lastChild.style.whiteSpace="pre-line";d.lastChild.style.textAlign="center";
d.onclick=()=>{if(i===C.thief){wrap.remove();fb.className="fb ok";SFX.win();confetti();fb.textContent="🎉 "+C.win;arab(fb,C.winAr);
try{sessionStorage.setItem("ad_"+C.id,"1")}catch(e){}
const o=document.createElement("div");o.className="opts";o.append(mkLink(C.next[0],C.next[1]),mkLink("Menü","index.html"));fb.append(o)}
else{fb.className="fb bad";SFX.wrong();fb.textContent="❌ "+s.n+" passt nicht. Lies das Notizbuch noch einmal.";arab(fb,"هذا المشتبه به لا يطابق كل الأدلة. اقرأ الدفتر مرة أخرى.");shake()}};
d.tabIndex=0;d.setAttribute("role","button");d.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();d.click()}};wrap.append(d)});}
document.getElementById("box").innerHTML='<div class="say">'+C.blurb+'</div><div class="en" lang="ar" dir="rtl">'+C.blurbAr+'</div><div class="opts"></div>';box.querySelector(".opts").append(mkBtn("Fall starten",()=>intro(0)));}
