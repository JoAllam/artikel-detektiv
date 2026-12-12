try{if(performance.getEntriesByType("navigation")[0].type==="reload")Object.keys(sessionStorage).filter(k=>k.startsWith("ad_")).forEach(k=>sessionStorage.removeItem(k))}catch(e){}
const GRID=["....HHHH....","...HHHHHH...","...SSSSSS...","...SKSSKS...","...SSSSSS...","....SSSS....","..CCCCCCCC..",".CCCCCCCCCC.",".SCCCCCCCCS.",".SCCCCCCCCS.","..CCCCCCCC..","..PPP..PPP..","..PPP..PPP..","..BBB..BBB.."];
function draw(cv,p){const c=cv.getContext("2d"),m={H:p.hat,C:p.coat,S:"#f1c27d",K:"#222",P:"#34406b",B:"#222"};
c.clearRect(0,0,12,14);GRID.forEach((r,y)=>[...r].forEach((ch,x)=>{if(m[ch]){c.fillStyle=m[ch];c.fillRect(x,y,1,1)}}))}
const DET={n:"Detektiv",hat:"#6b4f2a",coat:"#888888"};
function mkBtn(l,f){const b=document.createElement("button");b.textContent=l;b.onclick=f;return b}
function mkLink(l,h){const a=document.createElement("a");a.className="btn";a.textContent=l;a.href=h;return a}
function startCase(C){
const $=i=>document.getElementById(i),actor=$("actor"),box=$("box"),nm=$("name"),cl=$("clues");
document.documentElement.style.setProperty("--sky",C.sky);document.documentElement.style.setProperty("--floor",C.floor);
let cur=null,tm;const who=k=>k==="det"?DET:C.victim;
function show(k){if(k===cur)return;cur=k;actor.classList.add("hide");setTimeout(()=>{if(cur!==k)return;draw(actor,who(k));nm.textContent=who(k).n;actor.classList.remove("hide")},300)}
function type(el,t,done){clearInterval(tm);el.textContent="";let i=0;actor.classList.add("talk");
tm=setInterval(()=>{el.textContent+=t[i++]||"";if(i>=t.length){clearInterval(tm);actor.classList.remove("talk");done&&done()}},26)}
const shake=()=>{box.classList.remove("shake");void box.offsetWidth;box.classList.add("shake")};
function scene(k,de,en,next){show(k);box.innerHTML='<div class="say"></div><div class="en"></div><div class="opts"></div>';
setTimeout(()=>type(box.querySelector(".say"),de,()=>{box.querySelector(".en").textContent=en;box.querySelector(".opts").append(mkBtn("Weiter",next))}),350)}
function intro(i){if(i>=C.intro.length)return ask(0);const[k,de,en]=C.intro[i];scene(k,de,en,()=>intro(i+1))}
function ask(n){if(n>=C.q.length)return accuse();const q=C.q[n];show("v");
box.innerHTML='<div class="say"></div><div class="en"></div><div class="opts"></div><div class="fb"></div>';
const say=box.querySelector(".say"),opts=box.querySelector(".opts"),fb=box.querySelector(".fb");
setTimeout(()=>type(say,q.t,()=>{box.querySelector(".en").textContent="("+(n+1)+"/"+C.q.length+") "+q.en;
q.o.forEach((o,i)=>opts.append(mkBtn(o,()=>{
if(i===q.a){opts.innerHTML="";fb.className="fb ok";fb.textContent="✅ Richtig! "+q.ok;
box.querySelector(".en").textContent=q.en+" "+q.men;type(say,q.t.replace("___",o)+" "+q.more,()=>{if(q.clue){document.getElementById("empty")?.remove();const li=document.createElement("li");li.textContent="🔍 "+q.clue;cl.append(li)}opts.append(mkBtn("Weiter",()=>ask(n+1)))})}
else{fb.className="fb bad";fb.textContent="❌ "+q.bad[i];shake()}})))}),350)}
function accuse(){show("det");
box.innerHTML='<div class="say">Wer ist der Dieb? Vergleiche die Hinweise im Notizbuch mit den Verdächtigen!</div><div class="sus"></div><div class="fb"></div>';
const wrap=box.querySelector(".sus"),fb=box.querySelector(".fb");
C.sus.forEach((s,i)=>{const d=document.createElement("div");d.className="card";d.style.display="flex";d.style.flexDirection="column";d.style.alignItems="center";d.style.justifyContent="flex-end";
const cv=document.createElement("canvas");cv.width=12;cv.height=14;draw(cv,s);if(s.h){cv.style.height=s.h+'px';cv.style.width=(s.h*72/84)+'px'}
const t=document.createElement("div");t.style.whiteSpace="pre-line";t.textContent=s.n+"\n\n"+s.d.join("\n");d.append(cv,t);
d.onclick=()=>{if(i===C.thief){wrap.remove();fb.className="fb ok";fb.textContent="🎉 "+C.win;
try{sessionStorage.setItem("ad_"+C.id,"1")}catch(e){}
const o=document.createElement("div");o.className="opts";o.append(mkLink(C.next[0],C.next[1]),mkLink("Menü","index.html"));fb.append(o)}
else{fb.className="fb bad";fb.textContent="❌ "+s.n+" passt nicht zu allen Hinweisen. Lies das Notizbuch noch einmal.";shake()}};
wrap.append(d)});}
document.getElementById("box").innerHTML='<div class="say">'+C.blurb+'</div><div class="opts"></div>';box.querySelector(".opts").append(mkBtn("Fall starten",()=>intro(0)));}
