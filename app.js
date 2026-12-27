"use strict";
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const app=$("#app"),sheet=$("#sheet"),alertBox=$("#alert");
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pickN=(a,n)=>shuffle(a).slice(0,n),one=a=>a[Math.random()*a.length|0];
const isZh=s=>/[\u4e00-\u9fff]/.test(s)&&!/[a-z]{3}/i.test(s);
const zl=t=>isZh(t)?' lang="zh"':"";
const PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9.5v5h4l5 4.5v-14l-5 4.5z" fill="#fff"/><path d="M15.5 9a4 4 0 010 6M18 6.5a8 8 0 010 11" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';

/* ---------- content ---------- */
const PARTS=[],WORDS=[],W={},SENTS=[],S={};
const COURSE=UNITS.map(u=>u.n);
for(const u of UNITS)for(const p of u.parts){
  p.u=u;PARTS.push(p);p.w=[];p.s=[];
  for(const l of p.words.trim().split("\n")){const[h,py,m,c,g]=l.split("|"),w={h,p:py,m,c,g:g||"",u:u.n,part:p.id};p.w.push(w);WORDS.push(w);W[h]=w}
  if(p.sents)for(const l of p.sents.trim().split("\n")){const[h,py,m]=l.split("|"),s={h,p:py,m,u:u.n,part:p.id};p.s.push(s);if(!S[h]){SENTS.push(s);S[h]=s}}
}
for(const d of DIALOG){d.l=d.lines.map(l=>{const[a,h,p,m]=l.split("|");if(!S[h])S[h]={h,p,m,u:d.u,part:d.part,only:1};return{a,h,p,m}})}
for(const h in LINES)S[h]=S[h]||{...LINES[h],u:0,only:1};
for(const[h,p,m]of[["谢谢！","Xièxie!","Thank you!"],["很高兴认识你。","Hěn gāoxìng rènshi nǐ.","Nice to meet you."]])S[h]=S[h]||{h,p,m,u:1,only:1};

/* numbers, times and dates, built the same way as the sound files */
const D="零一二三四五六七八九",DP=["líng","yī","èr","sān","sì","wǔ","liù","qī","bā","jiǔ"];
const num=(n,two)=>{
  if(n===2&&two)return["两","liǎng"];if(n<10)return[D[n],DP[n]];
  let h="",p=[];
  if(n<100){const t=n/10|0,o=n%10;if(t>1){h+=D[t];p.push(DP[t])}h+="十";p.push("shí");if(o){h+=D[o];p.push(DP[o])}return[h,p.join(" ")]}
  const q=n/1000|0,r=n%1000,b=r/100|0,z=r%100;
  if(q){h+=(q===2?"两":D[q])+"千";p.push(q===2?"liǎng":DP[q],"qiān")}
  if(b){h+=D[b]+"百";p.push(DP[b],"bǎi")}
  if(z){if(z<10||(q&&!b)){h+="零";p.push("líng")}const t=z/10|0,o=z%10;if(t){h+=D[t]+"十";p.push(DP[t],"shí")}if(o){h+=D[o];p.push(DP[o])}}
  return[h,p.join(" ")]};
const clockZh=(H,M,ke)=>{let[h,p]=num(H,1);h+="点";p+=" diǎn";if(!M)return[h,p];if(M===30)return[h+"半",p+" bàn"];if(M===15&&ke)return[h+"一刻",p+" yí kè"];let[a,b]=num(M);if(M<10){a="零"+a;b="líng "+b}return[h+a+"分",p+" "+b+" fēn"]};
const pad=n=>String(n).padStart(2,"0"),dig=(H,M)=>H+":"+pad(M);
const MON=["January","February","March","April","May","June","July","August","September","October","November","December"];
const dateZh=(m,d)=>[num(m)[0]+"月"+num(d)[0]+"号",num(m)[1]+" yuè "+num(d)[1]+" hào"];

/* ---------- saved progress ---------- */
const KEY="mandarin-notes";let P={w:{},mock:[],custom:[],mode:null,py:true,at:0};
const load=()=>{try{const x=JSON.parse(localStorage.getItem(KEY));if(x)P={...P,...x}}catch{}};
let saveT,cloud=null;
const save=()=>{P.at=Date.now();try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}if(cloud){clearTimeout(saveT);saveT=setTimeout(push,2500)}};
const merge=o=>{ // newest answer per word wins, so phone and laptop can both be used
  for(const h in o.w||{}){const a=P.w[h],b=o.w[h];if(!a||(b.t||0)>(a.t||0))P.w[h]=b}
  const seen=new Set(P.mock.map(m=>m.t));for(const m of o.mock||[])if(!seen.has(m.t))P.mock.push(m);P.mock.sort((a,b)=>a.t-b.t);
  for(const n in o.story||{}){const a=(P.story||={})[n],b=o.story[n];if(!a||b.a>a.a)P.story[n]=b}
  const ids=new Map(P.custom.map(c=>[c.id,c]));for(const c of o.custom||[]){const a=ids.get(c.id);if(!a||(c.t||0)>(a.t||0))ids.set(c.id,c)}P.custom=[...ids.values()]};
let busy=false,again=false;
async function push(){if(!cloud)return;if(busy){again=true;return}busy=true;
  try{const s=await cloud.get();if(s.exists)merge(JSON.parse(JSON.stringify(s.data())));await cloud.set(JSON.parse(JSON.stringify({w:P.w,mock:P.mock.slice(-30),custom:P.custom,story:P.story||{},at:P.at})));try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}}catch{}
  busy=false;if(again){again=false;push()}}
async function connect(){try{const[db,user]=await Promise.all([claude.use("db"),claude.use("user")]);if(!db||!user)return;const id=await user.id();if(!id)return;
  const ref=db.doc("data/users/"+id+"/progress"),s=await ref.get();cloud=ref;if(s.exists){merge(JSON.parse(JSON.stringify(s.data())));addCustom();try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}if(!ses)route()}if(Object.keys(P.w).length)push()}catch{}}

/* words he adds himself */
function addCustom(){for(const c of P.custom)if(!c.del&&!W[c.h]){const w={h:c.h,p:c.p,m:c.m,c:"mine",g:"",u:99,part:"mine",id:c.id};W[c.h]=w;WORDS.push(w)}
  for(const c of P.custom)if(c.del&&W[c.h]&&W[c.h].id===c.id){WORDS.splice(WORDS.indexOf(W[c.h]),1);delete W[c.h]}}
const mine=()=>WORDS.filter(w=>w.u===99);

/* strength: s = by sight, a = by ear, 0 to 6 */
const st=h=>P.w[h]||{s:0,a:0,m:0,t:0};
const GAP=[0,.01,1,3,7,16,35];
const learn=(h,ok,skill)=>{if(!W[h])return;const x={...st(h)};x[skill]=ok?Math.min(6,(x[skill]||0)+1):Math.max(0,(x[skill]||0)-2);
  if(ok){if(x.m>0)x.m--}else x.m=Math.min(4,(x.m||0)+2);x.t=Date.now();x.d=x.t+GAP[Math.min(x.s||0,x.a||0)]*864e5;P.w[h]=x};
const ready=(list,k)=>{if(!list.length)return 0;const f=v=>Math.min(v||0,2)/2;let n=0;for(const w of list){const x=st(w.h);n+=k?f(x[k]):(f(x.s)+f(x.a))/2}return Math.round(100*n/list.length)};
const known=h=>{const x=st(h);return x.s>1&&x.a>1};
const EXAM=()=>WORDS.filter(w=>w.u<=4);

/* ---------- sound ---------- */
const player=new Audio();player.preload="auto";
const CLIPS={},urls={};let packs=0,packFail=0,tok=0;
const FILES=["audio-u1.json","audio-u2.json","audio-u3.json","audio-u4.json","audio-numbers.json","audio-stories.json"];
const loadPack=async f=>{for(let i=0;i<3;i++){try{const r=await fetch(f);if(!r.ok)throw 0;Object.assign(CLIPS,await r.json());packs++;return}catch{await new Promise(r=>setTimeout(r,800*(i+1)))}}packFail++;warn("Some sound files didn't load. Check your connection.","Try again",()=>location.reload())};
const ALL=Promise.all(FILES.map(loadPack));
const warn=(t,b,f)=>{alertBox.hidden=false;alertBox.textContent=t+" ";if(b){const x=document.createElement("button");x.textContent=b;x.onclick=()=>{alertBox.hidden=true;f()};alertBox.append(x)}};
const urlOf=k=>{if(urls[k])return urls[k];const b=atob(CLIPS[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return urls[k]=URL.createObjectURL(new Blob([u],{type:"audio/mpeg"}))};
/* a text with no clip of its own is said piece by piece from the clips we have */
const pieces=t=>{if(CLIPS[t])return[t];const out=[];let i=0;t=t.replace(/[，。？！、\s]/g,"");while(i<t.length){let n=Math.min(8,t.length-i);while(n&&!CLIPS[t.slice(i,i+n)])n--;if(!n)return null;out.push(t.slice(i,i+n));i+=n}return out.length?out:null};
let zhVoice=null;const findVoice=()=>{try{zhVoice=speechSynthesis.getVoices().find(v=>/^(zh|cmn)[-_]?(CN|Hans)?/i.test(v.lang)&&!/HK|TW/i.test(v.lang))||null}catch{}};
try{findVoice();speechSynthesis.onvoiceschanged=findVoice}catch{}
const canSay=t=>!!pieces(t)||!!zhVoice;
const playOne=(k,rate)=>new Promise((res,rej)=>{player.onended=()=>res(true);player.onerror=()=>rej(new Error("media"));player.src=urlOf(k);player.playbackRate=rate;player.defaultPlaybackRate=rate;player.preservesPitch=true;const p=player.play();if(p)p.catch(rej)});
async function say(t,rate=1,el){ // t: text, or a list of texts played in order
  const me=++tok;$$(".on").forEach(x=>x.classList.remove("on"));if(el)el.classList.add("on");
  const list=[].concat(t);
  try{
    for(const x of list){
      let ps=CLIPS[x]?[x]:pieces(x.replace(/^m:/,""));
      if(!ps&&packs+packFail<FILES.length){await ALL;ps=CLIPS[x]?[x]:pieces(x.replace(/^m:/,""))}
      if(me!==tok)return;
      if(ps)for(const k of ps){await playOne(k,rate);if(me!==tok)return}
      else if(zhVoice){await new Promise(r=>{const u=new SpeechSynthesisUtterance(x);u.voice=zhVoice;u.lang=zhVoice.lang;u.rate=.85*rate;u.onend=u.onerror=r;speechSynthesis.cancel();speechSynthesis.speak(u)})}
      else warn("There is no sound for “"+x+"” on this device.");
      if(list.length>1)await new Promise(r=>setTimeout(r,250));if(me!==tok)return}
  }catch(e){if(me===tok&&e.name!=="AbortError"){warn(e.name==="NotAllowedError"?"Your browser blocked the sound.":"This sound couldn't play in this browser. Try Chrome or Safari.","Play it again",()=>say(t,rate,el))}}
  finally{if(el&&me===tok)el.classList.remove("on")}}
const hush=()=>{tok++;try{player.pause()}catch{}};

/* ---------- small pieces of markup ---------- */
/* words a picture can stand for without guessing */
const NOPIC=new Set("丈夫 妻子 儿子 女儿 人 家人 亲戚 字 词 普通话 学 生 老 女 个 工作 日期 大学同学 同学 国 吃饭".split(" "));
const PICOK=w=>!!w&&!!PIC[w.h]&&!NOPIC.has(w.h)&&(/^(fam|act|thing|job|num|day|month|nation|people|place|char)$/.test(w.c)||"早上 中午 下午 晚上 上课 下课 有空 忙 生日 明天 昨天 今天 请听 请说 请读 请写 请看 谢谢 再见".split(" ").includes(w.h));
const lineArt=h=>{const l=(SEG[h]||[]).map(x=>x[0]).filter(x=>PICOK(W[x])&&W[x].c!=="num").sort((a,b)=>(W[b].c==="act")-(W[a].c==="act")||b.length-a.length);return l[0]?pic(l[0],"lpic"):""};
const wordTile=w=>`<button class="word l${w.h.length>=6?5:w.h.length>=4?3:1} ${known(w.h)?"done":""}" data-word="${esc(w.h)}">${pic(w.h)}<span lang="zh">${esc(w.h)}</span><span class="py">${esc(w.p)}</span><span class="en">${esc(w.m)}</span></button>`;
const ws=h=>{const g=[];for(const[z,p]of SEG[h]||[[h,""]]){if(p)g.push(`<button data-bit="${esc(z)}"><span class="py">${esc(p)}</span><span lang="zh">${esc(z)}</span></button>`);else{const t=`<span class="p" lang="zh">${esc(z)}</span>`;if(g.length&&/^[，。？！、]/.test(z))g.push(`<span class="wg">${g.pop()}${t}</span>`);else g.push(t)}}return g.join("")};
const line=(s,who)=>`<div class="line"><button class="play" data-say="${esc((who==="B"?"m:":"")+s.h)}" aria-label="Play">${PLAY}</button><div>${who?`<div class="who">${who}</div>`:""}<div class="ws">${ws(s.h)}</div><div class="en">${esc(s.m)}</div></div>${lineArt(s.h)}</div>`;
const fit=(h,m=120)=>Math.min(m,Math.floor(Math.min(520,innerWidth-88)/[...h].length));
const paper=(h,s=fit(h))=>`<div class="paper" lang="zh" style="--s:${s}px">${[...h].map(c=>`<span>${esc(c)}</span>`).join("")}</div>`;
function card(h){const w=W[h];if(!w)return;const ss=SENTS.filter(s=>(SEG[s.h]||[]).some(x=>x[0]===h)||(h.length>1&&s.h.includes(h))).slice(0,3);
  const parts=h.length>1?[...h].filter((c,i)=>W[c]&&h.indexOf(c)===i).map(c=>W[c]):[];
  sheet.innerHTML=`<div class="big" role="dialog" aria-label="${esc(w.m)}">${pic(h,"cpic")}${paper(h)}<div class="py">${esc(w.p)}</div><div class="mean">${esc(w.m)}</div>
  ${HINT[h]?`<div class="hint">${esc(HINT[h])}</div>`:""}
  <div class="row"><button class="go" data-say="${esc(h)}">Hear it</button><button class="alt" data-slow="${esc(h)}">Slowly</button><span class="serif" title="The same word in a printed style" lang="zh" style="font-family:'Noto Serif SC','Songti SC',serif">${esc(h)}</span></div>
  ${parts.length?`<div class="eq" style="justify-content:center">${parts.map(x=>`<button data-word="${esc(x.h)}"><b lang="zh">${esc(x.h)}</b><span>${esc(x.m)}</span></button>`).join("")}</div>`:""}
  ${ss.length?`<div class="lines">${ss.map(s=>line(s)).join("")}</div>`:""}
  <div class="row"><button class="alt" data-close>Close</button></div></div>`;
  if(sheet.hidden){lastFocus=document.activeElement;sheet.hidden=false}$("[data-close]",sheet).focus({preventScroll:true});say(h)}
let lastFocus;const closeSheet=()=>{if(sheet.hidden)return;sheet.hidden=true;hush();lastFocus?.focus?.({preventScroll:true})};

/* ---------- the street ---------- */
const LAN={"1a":"字","1b":"你","1c":"名","1d":"请","2a":"家","2b":"谁","2c":"工","3a":"八","3b":"月","3c":"点","3d":"课","4a":"口","4b":"早"};
const lantern=(ch,pct)=>{const lit=pct/100,body=lit>.02?`color-mix(in srgb,#ff5238 ${30+lit*70}%,#8a1226)`:"#8a1226";
  return`<svg viewBox="0 0 80 112" style="overflow:visible" aria-hidden="true">${lit>.02?`<circle cx="40" cy="48" r="56" fill="#ffc845" opacity="${(.08+lit*.3).toFixed(2)}"/>`:""}<path d="M40-30V10" stroke="#c98d10" stroke-width="2"/><rect x="26" y="8" width="28" height="8" rx="2" fill="#ffc845"/><ellipse cx="40" cy="47" rx="36" ry="32" style="fill:${body}"/><path d="M24 18c-10 16-10 42 0 58M56 18c10 16 10 42 0 58" stroke="#ffc845" stroke-width="1.5" fill="none" opacity=".7"/><rect x="26" y="78" width="28" height="8" rx="2" fill="#ffc845"/><path d="M34 86v18M40 86v24M46 86v18" stroke="#ffc845" stroke-width="2.5"/><text x="40" y="60" text-anchor="middle" font-size="34" font-weight="700" font-family="Noto Sans SC,PingFang SC,sans-serif" fill="${lit>.02?"#fff3cf":"#ffc9b8"}">${ch}</text></svg>`};
const roof=(x,y,w,h,c)=>`<path d="M${x-16} ${y-6}C${x+8} ${y-2} ${x+w*.2} ${y-h*.7} ${x+w*.26} ${y-h}H${x+w*.74}C${x+w*.8} ${y-h*.7} ${x+w-8} ${y-2} ${x+w+16} ${y-6}Q${x+w+12} ${y+5} ${x+w} ${y+5}H${x}Q${x-12} ${y+5} ${x-16} ${y-6}Z" fill="${c}"/><path d="M${x+w*.24} ${y-h}h${w*.52}" stroke="#ffc845" stroke-width="3" stroke-linecap="round"/>`;
const win=(x,y,w,h,on=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${on?"#ffc845":"#6d0a1a"}"/><path d="M${x+w/2} ${y}v${h}M${x} ${y+h/2}h${w}" stroke="#7a0a1c" stroke-width="2"/>`;
const sign=(x,y,c)=>`<rect x="${x-15}" y="${y}" width="30" height="30" rx="3" fill="#2a030a" stroke="#ffc845" stroke-width="2"/><text x="${x}" y="${y+22}" text-anchor="middle" font-size="19" font-weight="700" font-family="Noto Sans SC,PingFang SC,sans-serif" fill="#ffc845">${c}</text>`;
function scene(u){const now=new Date,H=now.getHours()%12*30+now.getMinutes()/2,M=now.getMinutes()*6;
  const far=`<path d="M0 285q40-34 90-14t96-22 114 18v140H0z" fill="#6d0a1a"/>`,ground=`<rect y="360" width="300" height="60" fill="#8f0b20"/><path d="M0 374h300M40 360l-14 60M110 360l-6 60M190 360l6 60M262 360l14 60" stroke="#6d0a1a" stroke-width="2"/>`;
  const B={
  1:`<rect x="62" y="285" width="176" height="78" fill="#b3122a"/>${roof(56,288,188,30,"#2a030a")}<rect x="92" y="222" width="116" height="40" fill="#b3122a"/>${win(100,230,26,26)}${win(174,230,26,26)}${sign(150,228,"茶")}${roof(84,226,132,28,"#2a030a")}${win(76,302,34,36)}${win(190,302,34,36)}<rect x="126" y="298" width="48" height="65" fill="#ffc845"/><path d="M150 298v65" stroke="#7a0a1c" stroke-width="2"/><path d="M246 350h30l-4 13h-22zM276 352q9 0 5 7h-6" fill="#fff" stroke="#fff"/><path d="M255 344q-5-7 0-13t0-13M266 344q-5-7 0-13t0-13" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>`,
  2:`<rect x="0" y="282" width="300" height="82" fill="#b3122a"/>${roof(-20,284,340,22,"#2a030a")}<circle cx="150" cy="318" r="47" fill="#ffc845"/><circle cx="150" cy="318" r="40" fill="#4d0613"/><rect x="100" y="358" width="100" height="10" fill="#8f0b20"/><g fill="#ffc845"><circle cx="136" cy="318" r="8"/><path d="M124 358v-20q0-9 12-9t12 9v20z"/></g><g fill="#fff"><circle cx="163" cy="322" r="7"/><path d="M152 358v-18q0-8 11-8t11 8v18z"/></g>${win(34,300,36,36)}${win(230,300,36,36)}${sign(150,240,"友")}`,
  3:`<rect x="106" y="232" width="88" height="130" fill="#b3122a"/>${roof(98,236,104,40,"#2a030a")}<circle cx="150" cy="274" r="32" fill="#ffc845"/><circle cx="150" cy="274" r="27" fill="#fff"/><g stroke="#2a030a" stroke-linecap="round"><path d="M150 274v-14" stroke-width="4" transform="rotate(${H} 150 274)"/><path d="M150 274v-21" stroke-width="2.5" transform="rotate(${M} 150 274)"/></g><rect x="134" y="322" width="32" height="40" fill="#ffc845"/><rect x="24" y="306" width="66" height="56" fill="#9c1026"/>${roof(18,308,78,22,"#2a030a")}${win(42,322,28,26)}<rect x="212" y="306" width="66" height="56" fill="#9c1026"/>${roof(206,308,78,22,"#2a030a")}${win(230,322,28,26)}`,
  4:`<rect x="50" y="290" width="150" height="72" fill="#b3122a"/>${roof(42,293,166,38,"#2a030a")}<rect x="66" y="306" width="66" height="40" fill="#ffc845"/><g fill="#7a0a1c"><circle cx="82" cy="326" r="6"/><path d="M73 346q0-13 9-13t9 13z"/><circle cx="100" cy="323" r="7"/><path d="M90 346q0-15 10-15t10 15z"/><circle cx="117" cy="331" r="5"/><path d="M110 346q0-9 7-9t7 9z"/></g><rect x="148" y="304" width="34" height="58" fill="#2a030a"/>${sign(165,268,"家")}<path d="M246 362q4-46-8-70M243 320q16-8 24-28M241 306q-10-6-14-20" stroke="#2a030a" stroke-width="6" fill="none" stroke-linecap="round"/><g fill="#ffb3b8"><circle cx="236" cy="284" r="10"/><circle cx="222" cy="280" r="8"/><circle cx="268" cy="286" r="10"/><circle cx="254" cy="272" r="9"/><circle cx="282" cy="298" r="7"/><circle cx="246" cy="294" r="6"/></g>`};
  const moon=u.n===4?`<circle cx="262" cy="-20" r="20" fill="#ffe7a8"/>`:"",star=[[30,30],[120,14],[205,40],[270,84],[62,118],[160,150]].map(([a,b],i)=>`<circle cx="${(a+u.n*37)%300}" cy="${b-60}" r="${1+i%2*.6}" fill="#ffd9d2"/>`).join("");
  const pos=u.parts.length===4?[[24,24],[74,18],[26,152],[76,146]]:u.parts.length===3?[[24,24],[76,18],[50,120]]:[[28,40],[72,70]];
  return`<section class="scene" aria-label="Unit ${u.n}, ${esc(u.title)}"><svg viewBox="0 -70 300 470" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${star}${moon}${far}${ground}${B[u.n]||B[1]}</svg><svg class="wire" viewBox="0 0 300 50" preserveAspectRatio="none" aria-hidden="true"><path d="M0 2q150 44 300 0" stroke="#c98d10" stroke-width="2" fill="none" vector-effect="non-scaling-stroke"/></svg>
  ${u.parts.map((p,i)=>`<a class="lan" href="#unit-${p.id}" style="left:${pos[i][0]}%;top:${pos[i][1]}px">${lantern(LAN[p.id]||p.w[0].h[0],ready(p.w))}<span>${esc(p.title)}</span></a>`).join("")}<div class="place">Unit ${u.n}: ${esc(u.title)}</div></section>`}

/* ---------- pages ---------- */
const TEST=new Date("2026-12-28T14:30:00+08:00");
const left=()=>{const m=(TEST-Date.now())/6e4;if(m<=0)return null;const d=m/1440|0,h=(m%1440)/60|0;return d?`${d} day${d>1?"s":""} ${h} h`:h?`${h} h ${m%60|0} min`:`${m|0} min`};
const mode=()=>P.mode||(left()?"exam":"term");
const meter=(t,v)=>`<div class="meter"><span>${t}</span><div role="img" aria-label="${v} percent"><i style="width:${v}%"></i></div><em>${v}%</em></div>`;
const pick=(z,t,d,a)=>`<button class="pick" ${a}><i lang="zh" aria-hidden="true">${z}</i><b>${t}</b><span>${d}</span></button>`;

function home(){const m=mode(),l=left(),ex=EXAM(),missed=WORDS.filter(w=>st(w.h).m>0),due=WORDS.filter(w=>st(w.h).t&&(st(w.h).d||0)<Date.now());
  const last=P.mock.at(-1);
  app.innerHTML=`<div class="street"><div class="wrap head"><div><h1>Practise, and light the lanterns</h1><p>Each lantern is a lesson. It glows brighter as you get its words right by eye and by ear.</p></div>${l?`<div class="count"><b id="cd">${l}</b><span>until your midterm, Mon 28 Dec, 2:30 pm</span></div>`:""}</div><div class="pan" tabindex="0" aria-label="Lessons">${UNITS.map(scene).join("")}</div></div>
  <div class="band"><div class="wrap stack"><div class="modes" role="group" aria-label="Mode"><button data-mode="exam" aria-pressed="${m==="exam"}">Midterm</button><button data-mode="term" aria-pressed="${m==="term"}">Whole semester</button></div>
  ${m==="exam"?`
   <div class="card"><div class="row"><div><h2>You're ${ready(ex)}% ready</h2><p class="note">A word counts as ready once you get it right twice by eye and twice by ear.</p></div><button class="go" data-run="smart">Practise 10 now</button></div>
   <div class="meters">${UNITS.filter(u=>u.n<=4).map(u=>meter("Unit "+u.n,ready(ex.filter(w=>w.u===u.n)))).join("")}${meter("By eye",ready(ex,"s"))}${meter("By ear",ready(ex,"a"))}</div></div>
   <div class="grid">
   ${pick("考","Mock midterm",last?`Last score ${last.r} of ${last.n}`:"Listening, then multiple choice",'data-go="mock"')}
   ${pick("听","Listening","Hear it, pick what it means",'data-run="listen"')}
   ${pick("看","What does it mean?","See the characters, pick the meaning",'data-run="see"')}
   ${pick("画","Picture match","Hear it or read it, pick the picture",'data-run="pics"')}
   ${pick("找","Find the word","Read the meaning, pick the characters",'data-run="find"')}
   ${pick("像","Look-alikes","The pairs that are easy to mix up",'data-go="traps"')}
   ${pick("点","Times, dates, numbers","By ear and by eye",'data-run="nums"')}
   ${pick("句","Sentences and replies","Whole lines, like the listening section",'data-run="lines"')}
   ${pick("选","Grammar questions","吗, 的, 没有, 两, word order",'data-run="grammar"')}
   ${missed.length?pick("再","Words you missed",`${missed.length} to win back`,'data-run="missed"'):""}</div>`
  :`<div class="card"><div class="row"><div><h2>${due.length?`${due.length} word${due.length>1?"s":""} to review today`:"Nothing due, learn something new"}</h2><p class="note">Words you know come back after 1, 3, 7, 16, then 35 days, so they last all semester.</p></div><button class="go" data-run="${due.length?"due":"new"}">${due.length?"Review now":"Learn 5 new words"}</button></div></div>
   <div class="grid">${UNITS.map(u=>`<a class="pick" href="#unit-${u.parts[0].id}"><i lang="zh" aria-hidden="true">${"零一二三四五六七八九"[u.n]||u.n}</i><b>${esc(u.title)}</b><span>${u.parts.reduce((n,p)=>n+p.w.length,0)} words, ${ready(WORDS.filter(w=>w.u===u.n))}% known</span></a>`).join("")}
   ${due.length?pick("新","Learn 5 new words","Meet them first, then practise",'data-run="new"'):""}
   ${pick("排","Build the sentence","Put the words in order",'data-run="order"')}
   ${pick("加","My words",mine().length?`${mine().length} added`:"Add words from later units",'data-go="mine"')}
   ${pick("典","All words","Search by English, pinyin or character",'data-go="words"')}</div>`}
  </div></div><footer class="wrap">Word recordings: <a href="https://github.com/hugolpz/audio-cmn/">Audio-CMN</a> (CC BY-SA 4.0, 2015), Chen Wang, Yue Tan, Nicolas Vion, Hugo Pierre Lopez, trimmed and levelled. Other words, sentences and dialogues use a computer voice (Kokoro). Covers beginner Units 1 to 4. Your progress is saved in this browser, on this device only.</footer>`}

const pyBtn=()=>`<button class="chip" data-py aria-pressed="${P.py}">Pinyin</button>`;
let hideEn=false;
function lesson(id){const p=PARTS.find(x=>x.id===id);if(!p)return home();const i=PARTS.indexOf(p),dl=DIALOG.filter(d=>d.part===id);
  app.innerHTML=`<div class="band ${P.py?"":"nopy"}" id="les"><div class="wrap stack">
  <div class="tools scrolls">${p.u.parts.map(x=>`<a class="chip" style="display:inline-flex;align-items:center;text-decoration:none" href="#unit-${x.id}" ${x===p?'aria-current="page" aria-pressed="true"':""}>${esc(x.title)}</a>`).join("")}</div>
  <div class="row"><div><h1>${esc(p.title)}</h1><p>Unit ${p.u.n}, ${esc(p.u.title.toLowerCase())}. Tap any word to hear it.</p></div><div class="tools">${pyBtn()}<button class="chip" data-en aria-pressed="${!hideEn}">Meaning</button><button class="go" data-run="part" data-part="${p.id}">Practise this</button></div></div>
  <div class="words ${hideEn?"noen":""}">${p.w.map(wordTile).join("")}</div>
  ${p.toy?toyBox(p.toy):""}
  <h2>What to look for</h2><div class="tips">${p.notes.map(n=>`<div class="card tip"><h3>${esc(n.t)}</h3>${n.b?`<p>${esc(n.b)}</p>`:""}${n.f?`<div class="eq">${n.f.map((f,k)=>{const[z,e]=f.split("|");return(k===n.f.length-1?"<em>=</em>":k?"<em>+</em>":"")+`<button data-say="${esc(z)}"><b lang="zh">${esc(z)}</b><span>${esc(e)}</span></button>`}).join("")}</div>`:""}</div>`).join("")}</div>
  ${p.tones?tones():""}
  ${p.six?`<div class="tips"><div class="card"><h3>Six ways characters are made (六书)</h3><table>${p.six.map(r=>`<tr><th lang="zh">${r[0]}</th><td><b>${r[2]}</b> <span class="py">${r[1]}</span><br>${r[3]}</td></tr>`).join("")}</table></div><div class="card"><h3>How the writing changed, oldest first</h3><table>${p.scripts.map(r=>`<tr><th lang="zh">${r[0]}</th><td><b>${r[1]}</b><br>${r[2]}</td></tr>`).join("")}</table><p class="note" style="margin-top:10px">Legend says Cāngjié 仓颉 invented the characters. Scholars say they grew over generations.</p></div></div>`:""}
  ${p.s.length?`<h2>Sentences</h2><div class="lines">${p.s.map(s=>line(s)).join("")}</div>`:""}
  ${dl.length?`<h2>Conversations</h2><div class="tips">${dl.map(d=>`<div class="stack"><div class="row"><h3>${esc(d.title)}</h3><button class="alt" data-dlg="${DIALOG.indexOf(d)}">Play all</button></div><div class="lines dlg">${d.l.map(x=>line(x,x.a)).join("")}</div>${d.src==="new"?'<p class="note" style="color:inherit">Extra practice, not from your slides.</p>':""}</div>`).join("")}</div>`:""}
  <div class="row">${i?`<a class="alt" href="#unit-${PARTS[i-1].id}">Back: ${esc(PARTS[i-1].title)}</a>`:"<span></span>"}${PARTS[i+1]?`<a class="alt" href="#unit-${PARTS[i+1].id}">Next: ${esc(PARTS[i+1].title)}</a>`:""}</div></div></div>`;
  if(p.toy)TOY[p.toy]?.()}

const tones=()=>{const T=[["mā","High, flat","M4 10H36"],["má","Rising","M4 30L36 8"],["mǎ","Dips, rises","M4 16Q18 44 36 10"],["mà","Falling","M4 8L36 32"]];return`<div class="card stack"><h3>The four tones</h3><div class="tones">${T.map(t=>`<button data-say="${t[0]}"><svg viewBox="0 0 40 40"><path d="${t[2]}" stroke="var(--red)" stroke-width="5" fill="none" stroke-linecap="round"/></svg><span class="py">${t[0]}</span>${t[1]}</button>`).join("")}</div><p class="note">There is also a light, short neutral tone with no mark, like the second half of māma.</p></div>`};

/* ---------- toys ---------- */
const FACE=(o={})=>`<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="29" fill="#ffd9d2"/><path d="M10 60q2-17 20-17t20 17z" fill="${o.t||"#c4142d"}"/>${o.long?`<path d="M13 46V26q0-17 17-17t17 17v20z" fill="${o.h}"/>`:""}<circle cx="30" cy="28" r="14" fill="#f8c9a4"/><path d="${o.long?"M15 27q1-16 15-16t15 16q-9-1-12-8-6 8-18 8z":o.bun?"M15 26q0-15 15-15t15 15q-15-9-30 0z":"M16 25q0-14 14-14t14 14q-7-6-14-6t-14 6z"}" fill="${o.h}"/>${o.bun?`<circle cx="30" cy="9" r="6" fill="${o.h}"/>`:""}<circle cx="25" cy="29" r="1.7" fill="#2c070f"/><circle cx="35" cy="29" r="1.7" fill="#2c070f"/><path d="M26 35q4 4 8 0" stroke="#2c070f" stroke-width="1.7" fill="none" stroke-linecap="round"/>${o.g?'<g fill="none" stroke="#2c070f" stroke-width="1.3"><circle cx="25" cy="29" r="4.5"/><circle cx="35" cy="29" r="4.5"/></g>':""}</svg>`;
const kinX=h=>`<button class="kin xtra" data-say="${h}">${kinPic(h)}<b lang="zh">${h}</b>${esc(EXTRA[h].m.replace(/ \(.*/,""))}</button>`;
const kin=(h,o)=>`<button class="kin" data-word="${h}">${KIN[h]?kinPic(h):FACE(o)}<b lang="zh">${h}</b>${esc(W[h].m.replace(/ \(.*/,""))}</button>`;
let num0=105,clk={h:2,m:30},cal={m:4,d:15};
const toyBox=t=>({
num:`<div class="card"><h2>Number machine</h2><div class="toy two" style="margin-top:12px"><div><label for="numIn" class="note">Type any number from 0 to 9,999</label><input id="numIn" type="number" inputmode="numeric" min="0" max="9999" value="${num0}"><div class="quick">${[11,20,23,99,105,308,380,1050,2008,5002].map(n=>`<button class="chip" data-num="${n}">${n.toLocaleString("en")}</button>`).join("")}</div></div><div class="out" id="numOut" aria-live="polite"></div></div></div>`,
clock:`<div class="card"><h2>Talking clock</h2><div class="toy two" style="margin-top:12px"><svg class="clock" id="clk" viewBox="0 0 200 200" role="img" aria-label="Clock face, drag the hands"></svg><div><div class="out" id="clkOut" aria-live="polite"></div><div class="quick">${[[2,0],[3,10],[4,15],[7,30],[8,45],[12,0]].map(([h,m])=>`<button class="chip" data-clk="${h},${m}">${dig(h,m)}</button>`).join("")}</div><div class="quick"><button class="chip" data-step="-60">− hour</button><button class="chip" data-step="60">+ hour</button><button class="chip" data-step="-5">− 5 min</button><button class="chip" data-step="5">+ 5 min</button></div></div></div></div>`,
cal:`<div class="card"><h2>Talking calendar, 2027</h2><p class="note">Tap a month, a weekday or a date.</p><div class="toy" style="margin-top:12px"><div class="months" id="months"></div><div class="cal" id="cal"></div><div class="out" id="calOut" aria-live="polite"></div></div></div>`,
tree:`<div class="card"><h2>Family tree</h2><p class="note">Tap a person. Father's side is on the left, mother's side is on the right. Uncles and aunts are extra, not in your slides.</p><div class="tree" style="margin-top:14px"><div class="gen"><div class="side"><small>Father's parents</small>${kin("爷爷",{h:"#d9d3d0",g:1,t:"#4d0613"})}${kin("奶奶",{h:"#d9d3d0",bun:1})}<div class="xs">${["伯伯","叔叔","姑姑"].map(kinX).join("")}</div></div><div class="side"><small>Mother's parents</small>${kin("外公",{h:"#c9c3c0",t:"#c98d10"})}${kin("外婆",{h:"#c9c3c0",bun:1,g:1,t:"#c98d10"})}<div class="xs">${["舅舅","阿姨"].map(kinX).join("")}</div></div></div><div class="gen">${kin("爸爸",{h:"#2c1a16",g:1,t:"#4d0613"})}${kin("妈妈",{h:"#2c1a16",long:1})}</div><div class="gen">${kin("哥哥",{h:"#3a221b",t:"#8f0b20"})}${kin("姐姐",{h:"#3a221b",long:1})}<button class="kin me" data-word="我">${kinPic("我")}<b lang="zh">我</b>me</button>${kin("弟弟",{h:"#5a3426",t:"#c98d10"})}${kin("妹妹",{h:"#5a3426",bun:1})}</div></div></div>`,
day:`<div class="card"><h2>One day, start to finish</h2><p class="note">Tap a moment. The time comes first, then the action.</p><div class="day" style="margin-top:14px">${DAY.map(([t,z,p,e])=>`<button data-dayz="${z.join("|")}">${z.map(x=>pic(x,"lpic")).filter(Boolean).at(-1)||""}<b>${t}</b><span><span class="zh" lang="zh">${z.join("")}</span> <span class="py">${p}</span><span class="en">${e}</span></span></button>`).join("")}</div></div>`}[t]||"");
const DAY=[["7:00",["早上七点","起床"],"zǎoshang qī diǎn qǐchuáng","get up at 7 a.m."],["7:15",["刷牙","洗脸"],"shuāyá, xǐliǎn","brush teeth, wash face"],["7:30",["七点半","吃早餐"],"qī diǎn bàn chī zǎocān","eat breakfast at 7:30"],["8:00",["八点","上课"],"bā diǎn shàngkè","have class at 8"],["1:00",["一点","吃午餐"],"yī diǎn chī wǔcān","eat lunch at 1"],["5:00",["五点","回家"],"wǔ diǎn huí jiā","go home at 5"],["7:00",["晚上七点","吃晚餐"],"wǎnshang qī diǎn chī wǎncān","eat dinner at 7 p.m."],["8:30",["晚上八点半","做作业"],"wǎnshang bā diǎn bàn zuò zuòyè","do homework at 8:30 p.m."],["10:00",["晚上十点","睡觉"],"wǎnshang shí diǎn shuìjiào","go to sleep at 10 p.m."]];
const outBox=(z,p,k)=>`<div class="zh" lang="zh">${z}</div><div class="py">${p}</div><button class="go" style="margin-top:12px" data-say="${k||z}">Hear it</button>`;
const TOY={
num(speak){const o=$("#numOut");if(!o)return;const[z,p]=num(num0);o.innerHTML=outBox(z,p);if(speak)say(z)},
clock(speak){const s=$("#clk");if(!s)return;const{h,m}=clk,H=(h%12)*30+m/2,M=m*6;
 s.innerHTML=`<circle cx="100" cy="100" r="97" fill="var(--red)"/><circle cx="100" cy="100" r="86" fill="#fff"/>${[...Array(12)].map((_,i)=>{const a=(i+1)*Math.PI/6;return`<text x="${100+70*Math.sin(a)}" y="${100-70*Math.cos(a)+6}" text-anchor="middle" font-size="17" font-weight="700" fill="#2c070f">${i+1}</text>`}).join("")}<g stroke-linecap="round"><path d="M100 100V58" stroke="#2c070f" stroke-width="9" transform="rotate(${H} 100 100)"/><path d="M100 100V34" stroke="#c4142d" stroke-width="5" transform="rotate(${M} 100 100)"/></g><circle cx="100" cy="100" r="7" fill="#ffc845"/>`;
 const[z,p]=clockZh(h,m),ke=m===15?clockZh(h,m,1):null;$("#clkOut").innerHTML=`<div style="font-size:40px;font-weight:700;line-height:1.1">${dig(h,m)}</div>`+outBox(z,p)+(ke?`<p style="margin-top:12px">or <button class="alt" data-say="${ke[0]}"><span lang="zh">${ke[0]}</span> <span class="py" style="font-size:16px">${ke[1]}</span></button></p>`:"");
 if(speak)say(z);
 if(!s.dataset.on){s.dataset.on=1;let hand=null;const at=e=>{const r=s.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*200-100,y=(e.clientY-r.top)/r.height*200-100;return{a:(Math.atan2(x,-y)*180/Math.PI+360)%360,d:Math.hypot(x,y)}};
  const mv=e=>{const{a}=at(e);if(hand==="m"){const nm=Math.round(a/30)*5%60;if(clk.m>=50&&nm<=10)clk.h=clk.h%12+1;else if(clk.m<=10&&nm>=50)clk.h=(clk.h+10)%12+1;clk.m=nm}else clk.h=Math.round((a-clk.m/2)/30+12)%12||12;TOY.clock()};
  s.addEventListener("pointerdown",e=>{const{a,d}=at(e),H=(clk.h%12)*30+clk.m/2,df=(x,y)=>Math.min(Math.abs(x-y),360-Math.abs(x-y));hand=d<48&&df(a,H)<=df(a,clk.m*6)?"h":"m";s.setPointerCapture(e.pointerId);mv(e)});
  s.addEventListener("pointermove",e=>{if(hand)mv(e)});s.addEventListener("pointerup",()=>{if(hand){hand=null;TOY.clock(1)}});s.addEventListener("pointercancel",()=>hand=null)}},
cal(part){const c=$("#cal");if(!c)return;const y=2027,first=(new Date(y,cal.m,1).getDay()+6)%7,n=new Date(y,cal.m+1,0).getDate();if(cal.d>n)cal.d=n;
 $("#months").innerHTML=MON.map((x,i)=>`<button class="chip" data-mon="${i}" aria-pressed="${i===cal.m}" style="padding:0;width:100%"><span lang="zh">${num(i+1)[0]}月</span></button>`).join("");
 const wd=["一","二","三","四","五","六","天"],en=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
 c.innerHTML=wd.map((x,i)=>`<button class="h" data-say="星期${x}"><b lang="zh">${x}</b>${en[i]}</button>`).join("")+"<span></span>".repeat(first)+[...Array(n)].map((_,i)=>`<button data-dayn="${i+1}" class="${i+1===cal.d?"c":""}">${i+1}</button>`).join("");
 const w=(first+cal.d-1)%7,[z,p]=dateZh(cal.m+1,cal.d),wz="星期"+wd[w];$("#calOut").innerHTML=`<div style="font-size:18px;font-weight:600">${cal.d} ${MON[cal.m]}, ${["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"][w]}</div><div class="zh" lang="zh">${z}，${wz}</div><div class="py">${p}, ${W[wz].p}</div>`;
 const seq=[num(cal.m+1)[0]+"月",num(cal.d)[0]+"号",wz];if(part==="m")say(seq[0]);else if(part==="d")say(seq)}
};

/* ---------- question makers ---------- */
/* kinds: L = heard, M = read. o = options, a = index of the right one */
const mk=(q,right,wrong)=>{const o=shuffle([right,...wrong]);q.o=o;q.a=o.indexOf(right);return q};
const CLASH=(a,b)=>a.h===b.h||a.m===b.m||(a.g&&a.g===b.g);
const others=(w,pool,n=3,ear)=>{const bad=x=>CLASH(w,x)||(ear&&x.p===w.p),ok=pool.filter(x=>!bad(x));
  const near=TRAPS.filter(t=>t[0]===w.h||t[1]===w.h).map(t=>W[t[0]===w.h?t[1]:t[0]]).filter(x=>x&&ok.includes(x));
  const share=ok.filter(x=>x.c===w.c&&[...x.h].some(c=>w.h.includes(c)));const same=ok.filter(x=>x.c===w.c),len=ok.filter(x=>Math.abs(x.h.length-w.h.length)<2);
  const out=[];const add=l=>{for(const x of shuffle(l)){if(out.length>=n)return;if(!out.some(y=>CLASH(x,y)||(ear&&x.p===y.p)))out.push(x)}};
  add(pickN(near,1));add(pickN(share,2));add(same);add(len);add(ok);return out};
const Q={
 see:(w,pool)=>mk({k:"see",sec:"M",z:w.h,ask:"What does this mean?",w:[w.h],sk:"s"},w.m,others(w,pool).map(x=>x.m)),
 find:(w,pool)=>mk({k:"find",sec:"M",text:w.m,ask:"Which one is it?",w:[w.h],sk:"s"},w.h,others(w,pool,3).map(x=>x.h)),
 hear:(w,pool)=>mk({k:"hear",sec:"L",say:[w.h],ask:"What did you hear?",w:[w.h],sk:"a"},w.m,others(w,pool,3,1).map(x=>x.m)),
 hearz:(w,pool)=>mk({k:"hearz",sec:"L",say:[w.h],ask:"Which word did you hear?",w:[w.h],sk:"a"},w.h,others(w,pool,3,1).map(x=>x.h)),
 pair:(t,flip)=>{const a=W[t[flip?1:0]],b=W[t[flip?0:1]];return mk({k:"pair",sec:"M",text:a.m,ask:"Careful, they look alike",w:[a.h,b.h],lead:a.h,sk:"s",why:t[2]},a.h,[b.h])},
 sentL:(s,pool)=>mk({k:"sentL",sec:"L",say:[s.h],ask:"What did they say?",s:s.h},s.m,nearSent(s,pool,1).map(x=>x.m)),
 sentM:(s,pool)=>mk({k:"sentM",sec:"M",sent:s.h,ask:"What does this mean?",s:s.h},s.m,nearSent(s,pool).map(x=>x.m)),
 pic:(w,pool)=>mk({k:"pic",sec:"M",z:w.h,ask:"Which picture is it?",w:[w.h],sk:"s",art:1},w.h,others(w,pool.filter(PICOK),3).map(x=>x.h)),
 picl:(w,pool)=>mk({k:"picl",sec:"L",say:[w.h],ask:"Listen. Which picture is it?",w:[w.h],sk:"a",art:1},w.h,others(w,pool.filter(PICOK),3,1).map(x=>x.h)),
 pich:(w,pool)=>mk({k:"pich",sec:"M",show:w.h,ask:"Which word is this?",w:[w.h],sk:"s"},w.h,others(w,pool.filter(PICOK),3).map(x=>x.h)),
 reply:r=>mk({k:"reply",sec:"L",say:[r[1]],ask:"Pick the best reply",s:r[1],why:(S[r[1]]?.m||"")},r[2][0],r[2].slice(1)),
 dlg:(d,i)=>mk({k:"dlg",sec:"L",say:d.l.map(x=>(x.a==="B"?"m:":"")+x.h),text:d.qs[i][0],ask:"Listen to the conversation",d:DIALOG.indexOf(d)},d.qs[i][1][0],d.qs[i][1].slice(1)),
 mcq:q=>mk({k:"mcq",sec:"M",text:q[1],ask:"",why:q[3]},q[2][0],q[2].slice(1)),
 time(ear){const pm=Math.random()<.35,T=TIMES,H=1+(Math.random()*12|0),M=one([0,0,10,15,20,30,30,45]);
  if(pm){const t=one(TOD),alts=TOD.filter(x=>x!==t&&x[4]!==t[4]);const q=ear?{say:[t[0]]}:{sent:t[0]};return mk({k:"time",sec:ear?"L":"M",...q,ask:"What time is it?",why:t[0]+" ("+t[1]+")",dg:1},t[4],pickN(uniq(alts,x=>x[4]),3).map(x=>x[4]))}
  const[z,p]=clockZh(H,M,M===15&&Math.random()<.4),wr=new Set;const c=[[H%12+1,M],[(H+10)%12+1,M],[H,M===30?15:30],[H,M?0:10],[(H+4)%12+1,M]];for(const x of shuffle(c)){const d=dig(...x);if(d!==dig(H,M))wr.add(d);if(wr.size===3)break}
  return mk({k:"time",sec:ear?"L":"M",...(ear?{say:[z]}:{sent:z}),ask:"What time is it?",why:z+" ("+p+")",dg:1},dig(H,M),[...wr])},
 num(ear){const big=[100,105,110,150,200,206,250,308,380,450,555,888,1000,1050,1200,2000,2008,2500,3456,5002,9999],n=Math.random()<.4?one(big):11+(Math.random()*89|0),[z,p]=num(n),wr=new Set;
  const s=String(n),swap=n<100?+(s[1]+s[0]):+s.replace(/0(\d)$/,"$10"),c=[swap,n<100?n+10:n+50,n<100?n-1:n+5,n<100?(n+40)%90+10:n*10<10000?n*10:n/10|0,n+3,n+11,n-9,n-90];for(const x of c){if(x!==n&&x>0&&x<10000)wr.add(x);if(wr.size===3)break}
  return mk({k:"num",sec:ear?"L":"M",...(ear?{say:[z]}:{sent:z}),ask:"Which number?",why:z+" ("+p+")",dg:1},n.toLocaleString("en"),[...wr].map(x=>x.toLocaleString("en")))},
 date(ear){const[m,d]=one(DATES),[z,p]=dateZh(m,d),f=(a,b)=>b+" "+MON[a-1],wr=new Set;for(const[a,b]of[[d<=12&&d!==m?d:m%12+1,d<=12&&d!==m?m:d],[m,d>10?d-10:d+10],[(m+5)%12+1,d],[m,d+1]]){if(f(a,b)!==f(m,d)&&b<=28+(a!==2)*2)wr.add(f(a,b));if(wr.size===3)break}while(wr.size<3)wr.add(f(1+(Math.random()*12|0),d>27?20:d+2));
  return mk({k:"date",sec:ear?"L":"M",...(ear?{say:[z]}:{sent:z}),ask:"Which date?",why:z+" ("+p+")"},f(m,d),[...wr])},
 order(s){const t=SEG[s.h].filter(x=>x[1]).map(x=>x[0]);return{k:"order",sec:"M",text:s.m,ask:"Tap the words in order",s:s.h,t:shuffle(t.map((x,i)=>i)),v:t}}
};
/* short facts with a number or a day in them, heard only */
const FACTS=[...[["一","Monday"],["二","Tuesday"],["三","Wednesday"],["四","Thursday"],["五","Friday"],["六","Saturday"],["天","Sunday"]].map(([z,e])=>["d","今天星期"+z+"。","Today is "+e+"."]),...[3,4,5,6,7].map(n=>["f","我家有"+num(n)[0]+"口人。","There are "+n+" people in my family."]),...[18,19,20,21,25].map(n=>["y","我"+num(n)[0]+"岁。","I am "+n+" years old."])];
Q.fact=()=>{const f=one(FACTS);return mk({k:"fact",sec:"L",say:[f[1]],ask:"What did they say?",why:f[1]},f[2],pickN(FACTS.filter(x=>x[0]===f[0]&&x!==f),3).map(x=>x[2]))};
const uniq=(l,f)=>{const s=new Set;return l.filter(x=>!s.has(f(x))&&s.add(f(x)))};
const TOD=[["早上七点","zǎoshang qī diǎn",7,0],["早上六点半","zǎoshang liù diǎn bàn",6,30],["早上八点","zǎoshang bā diǎn",8,0],["上午九点","shàngwǔ jiǔ diǎn",9,0],["上午十点半","shàngwǔ shí diǎn bàn",10,30],["上午十一点","shàngwǔ shíyī diǎn",11,0],["下午两点","xiàwǔ liǎng diǎn",14,0],["下午四点","xiàwǔ sì diǎn",16,0],["下午五点半","xiàwǔ wǔ diǎn bàn",17,30],["晚上七点","wǎnshang qī diǎn",19,0],["晚上八点半","wǎnshang bā diǎn bàn",20,30],["晚上十点","wǎnshang shí diǎn",22,0],["晚上十一点","wǎnshang shíyī diǎn",23,0]].map(([z,p,H,M])=>[z,p,H,M,dig(H%12||12,M)+(H<12?" a.m.":" p.m.")]);
const DATES=[[1,1],[1,20],[2,14],[2,3],[3,8],[3,30],[4,5],[4,21],[5,1],[5,12],[6,6],[6,16],[7,9],[7,24],[8,31],[8,8],[9,16],[9,10],[10,2],[10,10],[11,11],[11,28],[12,28],[12,25]];
const TIMES=0;
const SAMEP=(a,b)=>a.p.toLowerCase().replace(/[^\p{L}]/gu,"")===b.p.toLowerCase().replace(/[^\p{L}]/gu,"");
/* 几个人/几口人, 是谁 and so on mean the same or sound the same: never offer both */
const nearSent=(s,pool,ear)=>{const ok=uniq(pool,x=>x.m).filter(x=>x.m!==s.m&&!(ear&&SAMEP(x,s))),sc=x=>[...new Set(x.h)].filter(c=>s.h.includes(c)&&!/[，。？！]/.test(c)).length+Math.random()*2+(/？/.test(x.h)===/？/.test(s.h)?2:0);
  return ok.map(x=>[sc(x),x]).sort((a,b)=>b[0]-a[0]).slice(0,3).map(x=>x[1])};

const weight=w=>{const x=st(w.h);return(x.m||0)*4+(2-Math.min(2,x.s||0))+(2-Math.min(2,x.a||0))+Math.random()*2.5+(x.t?.5:0)};
const top=(pool,n)=>pool.map(w=>[weight(w),w]).sort((a,b)=>b[0]-a[0]).slice(0,n).map(x=>x[1]);
const ask=(w,pool)=>{if(PICOK(w)&&Math.random()<.4)return askPic(w,pool);const x=st(w.h),ear=canSay(w.h)&&(x.a||0)<(x.s||0)||(x.a===x.s&&Math.random()<.5&&canSay(w.h));return ear?(Math.random()<.7?Q.hear:Q.hearz)(w,pool):(x.s||0)<1||Math.random()<.5?Q.see(w,pool):Q.find(w,pool)};
const askPic=(w,pool)=>{const x=st(w.h),r=Math.random();return canSay(w.h)&&((x.a||0)<(x.s||0)||r<.4)?Q.picl(w,pool):r<.7?Q.pic(w,pool):Q.pich(w,pool)};
const course=()=>mode()==="exam"?EXAM():WORDS;
const inScope=x=>mode()!=="exam"||x.u<=4;
const RUN={
 smart(){const p=EXAM(),ws=top(p,8).map(w=>ask(w,p));return shuffle([...ws,Q.sentL(one(SENTS.filter(inScope)),SENTS),Q.mcq(one(MCQ))])},
 listen(){const p=EXAM();return shuffle([...top(p,6).map(w=>Math.random()<.65?Q.hear(w,p):Q.hearz(w,p)),Q.sentL(one(SENTS),SENTS),Q.reply(one(REPLY)),one([Q.time,Q.num,Q.date])(1),dq()])},
 pics(){const p=EXAM();return top(p.filter(PICOK),12).map(w=>askPic(w,p))},
 see(){const p=EXAM();return top(p,12).map(w=>Q.see(w,p))},
 find(){const p=EXAM();return top(p,12).map(w=>Q.find(w,p))},
 nums(){return shuffle([Q.time(1),Q.time(1),Q.time(1),Q.time(0),Q.num(1),Q.num(1),Q.num(0),Q.num(0),Q.date(1),Q.date(1),Q.date(0),Q.fact(),Q.fact(),...pickN(WORDS.filter(w=>w.c==="day"||w.c==="month"),1).map(w=>Q.hear(w,WORDS))])},
 lines(){const s=pickN(SENTS,5);return shuffle([Q.sentL(s[0],SENTS),Q.sentL(s[1],SENTS),Q.sentL(s[2],SENTS),Q.sentM(s[3],SENTS),Q.sentM(s[4],SENTS),...pickN(REPLY,3).map(Q.reply),dq(),dq()])},
 grammar(){return pickN(MCQ,12).map(Q.mcq)},
 traps(){return pickN(TRAPS,12).map(t=>Q.pair(t,Math.random()<.5))},
 missed(){const l=WORDS.filter(w=>st(w.h).m>0);return shuffle(l.sort((a,b)=>st(b.h).m-st(a.h).m).slice(0,12)).map(w=>ask(w,WORDS))},
 due(){const l=WORDS.filter(w=>st(w.h).t&&(st(w.h).d||0)<Date.now()).sort((a,b)=>st(a.h).d-st(b.h).d).slice(0,15);return l.map(w=>ask(w,WORDS))},
 "new"(){const l=WORDS.filter(w=>!st(w.h).t).slice(0,5);if(!l.length)return RUN.smart();return[...l.map(w=>({k:"meet",w:[w.h]})),...shuffle(l.map(w=>Q.see(w,WORDS))),...shuffle(l.filter(w=>canSay(w.h)).map(w=>Q.hear(w,WORDS))),...shuffle(l.map(w=>Q.find(w,WORDS)))]},
 order(){return pickN(uniq(SENTS.filter(s=>{const n=SEG[s.h].filter(x=>x[1]).length;return n>=4&&n<=8&&!/[A-Z]/.test(s.h)}),s=>s.m),8).map(Q.order)},
 part(id){const p=PARTS.find(x=>x.id===id),l=top(p.w,Math.min(9,p.w.length)),q=l.map(w=>ask(w,p.w.length>7?p.w:WORDS.filter(x=>x.u===p.u.n)));if(p.s.length>3)q.push(Q.sentL(one(p.s),SENTS),Q.sentM(one(p.s),SENTS));
  if(id==="3a")q.push(Q.num(1),Q.num(0));if(id==="3b")q.push(Q.date(1));if(id==="3c")q.push(Q.time(1),Q.time(1),Q.time(0));const m=MCQ.filter(x=>x[0]===p.u.n);if(id==="1a")q.push(...pickN(MCQ.slice(1,14),3).map(Q.mcq));else q.push(Q.mcq(one(m)));return shuffle(q)},
 mine(){const l=mine();return top(l,12).map(w=>ask(w,WORDS))},
 again(){return ses.again}
};
const dq=()=>{const d=one(DIALOG);return Q.dlg(d,Math.random()*d.qs.length|0)};
/* the mock: listening first, then multiple choice, Topics 1 to 4 */
function mockPaper(n){const p=EXAM(),full=n>=40,used=new Set;let c=Math.random()*4|0;const nu=()=>1+c++%4;
  const by=(k,f)=>[...Array(k)].map(()=>f(nu())),free=(l,f)=>{const o=l.filter(x=>!used.has(f(x))),x=one(o.length?o:l);used.add(f(x));return x};
  const word=u=>free(p.filter(w=>w.u===u),w=>w.h),sen=u=>free(SENTS.filter(s=>s.u===u),s=>s.h);
  const N=full?{hear:5,hearz:3,sent:4,reply:2,dlg:2,see:6,find:4,read:2,mcq:7}:{hear:2,hearz:1,sent:2,reply:1,dlg:2,see:3,find:2,read:1,mcq:3};
  const L=[...by(N.hear,u=>Q.hear(word(u),p)),...by(N.hearz,u=>Q.hearz(word(u),p)),...by(N.sent,u=>Q.sentL(sen(u),SENTS)),...(full?[Q.time(1),Q.num(1),Q.date(1),Q.fact()]:[Q.time(1),one([Q.num,Q.date])(1)]),
    ...by(N.reply,u=>Q.reply(free(REPLY.filter(r=>r[0]===u),r=>r[1]))),...pickN(DIALOG,N.dlg).map(d=>Q.dlg(d,Math.random()*d.qs.length|0))];
  const M=[...by(N.see,u=>Q.see(word(u),p)),...by(N.find,u=>Q.find(word(u),p)),...by(N.read,u=>Q.sentM(sen(u),SENTS)),one([Q.time,Q.num,Q.date])(0),...by(N.mcq,u=>Q.mcq(free(MCQ.filter(q=>q[0]===u),q=>q[1])))];
  return[...L,...shuffle(M)]}

/* ---------- running a drill or a mock ---------- */
let ses=null;
function start(name,arg){const q=RUN[name](arg).filter(Boolean);if(!q.length)return home();ses={name,arg,q,i:0,r:[],mock:false,from:location.hash||"#practice"};draw(1)}
function startMock(n){ses={name:"mock",q:mockPaper(n),i:0,mock:true,pick:[],t0:Date.now(),n,from:"#mock"};draw(1)}
const cur=()=>ses.q[ses.i];
const optHTML=(q,i)=>{const t=q.o[i];if(q.art)return`<button class="opt art" data-opt="${i}" aria-label="Picture ${i+1}">${pic(t)}</button>`;return`<button class="opt ${q.dg?"digits":""}" data-opt="${i}"${zl(t)}>${esc(t)}</button>`};
function draw(first){hush();const q=cur(),m=ses.mock,n=ses.q.length;document.body.dataset.run=1;
  const L=q.sec==="L";
  const head=m?`<div class="bar"><button class="x" data-quit aria-label="Leave">×</button><b style="flex:1">${L?"Section A: Listening":"Section B: Multiple choice"}<br><span style="font-weight:400;font-size:14px">Question ${ses.i+1} of ${n}</span></b><span id="tm" style="font-variant-numeric:tabular-nums"></span></div>`
   :`<div class="bar"><button class="x" data-quit aria-label="Leave">×</button><div class="dots" role="img" aria-label="Question ${ses.i+1} of ${n}">${ses.q.map((_,i)=>`<i class="${ses.r[i]===true?"y":ses.r[i]===false?"n":""} ${i===ses.i?"c":""}"></i>`).join("")}</div></div>`;
  let body;
  if(q.k==="meet"){const w=W[q.w[0]];body=`<div class="card q">${pic(w.h,"cpic")}${paper(w.h)}<div class="py" style="font-size:26px;color:var(--red);margin-top:12px">${esc(w.p)}</div><div class="text">${esc(w.m)}</div>${HINT[w.h]?`<p class="note" style="margin-top:8px">${esc(HINT[w.h])}</p>`:""}<button class="alt" style="margin-top:14px" data-say="${esc(w.h)}">Hear it again</button></div><div class="fb"><button class="go" data-next>Got it</button></div>`}
  else if(q.k==="order")body=`<div class="card q"><div class="ask">${q.ask}</div><div class="text">${esc(q.text)}</div><div class="tiles slot" id="slot"></div></div><div class="tiles" id="bank" style="margin-top:14px">${q.t.map(i=>`<button data-tile="${i}" lang="zh">${esc(q.v[i])}</button>`).join("")}</div><div id="fb" class="fb" aria-live="polite"></div>`;
  else{const long=!q.art&&q.o.some(t=>t.length>22||(isZh(t)&&t.length>6));
   body=`<div class="card q">${q.ask?`<div class="ask">${q.ask}</div>`:""}${L?`<button class="ear" id="ear" aria-label="Play the sound">${PLAY}</button>${q.text?`<div class="text" style="margin-top:18px">${esc(q.text)}</div>`:""}<button class="alt slow" id="slow">Slower</button>`:q.show?pic(q.show,"cpic"):q.z?paper(q.z):q.sent?`<div class="sent" lang="zh">${esc(q.sent)}</div>`:`<div class="text">${esc(q.text)}</div>`}</div><div class="opts ${long?"long":""} ${q.art?"arts":""} ${q.o.some(isZh)||q.dg?"":"mean"}">${q.o.map((_,i)=>optHTML(q,i)).join("")}</div><div id="fb" class="fb" aria-live="polite"></div>`}
  const foot=m?`<div class="row" style="margin-top:18px"><button class="alt" data-prev ${ses.i?"":"disabled style=visibility:hidden"}>Back</button>${ses.i<n-1?'<button class="go" data-nextq>Next</button>':'<button class="go" data-hand>Finish and mark</button>'}</div><div class="steps">${ses.q.map((_,i)=>`<button data-jump="${i}" class="${ses.pick[i]!=null?"a":""} ${i===ses.i?"c":""}" aria-label="Question ${i+1}${ses.pick[i]!=null?", answered":""}">${i+1}</button>`).join("")}</div>`:"";
  app.innerHTML=`<div class="stage">${head}${body}${foot}</div>`;
  if(m&&ses.pick[ses.i]!=null)$(`[data-opt="${ses.pick[ses.i]}"]`)?.classList.add("sel");
  scrollTo(0,0);if(first)app.focus({preventScroll:true});
  if(q.k==="meet")say(q.w[0]);else if(L&&!(m&&ses.pick[ses.i]!=null))say(q.say,1,$("#ear"));tick()}
const tick=()=>{const t=$("#tm");if(t&&ses?.t0){const s=(Date.now()-ses.t0)/1e3|0;t.textContent=(s/60|0)+":"+pad(s%60)}};
setInterval(()=>{tick();const c=$("#cd");if(c)c.textContent=left()||""},1000);
function reveal(q){const h=q.lead||q.w?.[0];
  if(q.k==="mcq")return`<div style="grid-column:1/-1">${esc(q.why)}</div>`;
  if(q.k==="dlg")return`<div style="grid-column:1/-1" class="lines">${DIALOG[q.d].l.map(x=>line(x,x.a)).join("")}</div>`;
  if(q.s){const s=S[q.s];return`<button class="play" data-say="${esc(s.h)}" aria-label="Play">${PLAY}</button><div><div class="zh" style="font-size:22px" lang="zh">${esc(s.h)}</div><div class="py">${esc(s.p)}</div><div>${esc(s.m)}</div></div>`}
  if(["time","num","date","fact"].includes(q.k))return`<button class="play" data-say="${esc((q.say||[q.sent])[0])}" aria-label="Play">${PLAY}</button><div class="zh" style="font-size:20px">${esc(q.why)}</div>`;
  const w=W[h];return`<button class="play" data-say="${esc(h)}" aria-label="Play">${PLAY}</button><div class="rv">${pic(h,"lpic")}<span class="zh" lang="zh">${esc(h)}</span> <span class="py">${esc(w.p)}</span><div>${esc(w.m)}</div></div>${q.why||HINT[h]?`<div class="note" style="grid-column:1/-1">${esc(q.why||HINT[h])}</div>`:""}`}
function answer(i){const q=cur();if(ses.mock){ses.pick[ses.i]=i;$$(".opt").forEach((b,k)=>b.classList.toggle("sel",k===i));$$(".steps button")[ses.i].classList.add("a");return}
  if(q.done)return;q.done=1;mark(i===q.a,$$(".opt"),i)}
function mark(ok,btns,i){const q=cur();ses.r[ses.i]=ok;
  if(q.w&&q.sk){learn(q.lead||q.w[0],ok,q.sk);if(!ok){const pick=q.o?.[i];for(const w of WORDS)if(w!==W[q.w[0]]&&(w.h===pick||w.m===pick)){const x=st(w.h);if(x.t){x.m=Math.min(4,(x.m||0)+1);P.w[w.h]={...x,t:Date.now()}}break}}save()}
  btns?.forEach((b,k)=>{b.disabled=true;b.classList.add(k===q.a?"right":k===i?"wrong":"dim")});
  if(!ok&&!q.re&&q.k!=="order"){const c={...q,done:0,re:1};mk(c,q.o[q.a],q.o.filter((_,k)=>k!==q.a));ses.q.splice(Math.min(ses.i+4,ses.q.length),0,c)}
  const yes=["Right","Yes","Spot on","That's it"],fb=$("#fb");fb.innerHTML=`<div class="card"><div class="res">${ok?one(yes):q.k==="order"?"Not quite, here is the order":"Not this time, it will come back in a moment"}</div>${reveal(q)}</div><button class="go" data-next>Next</button>`;
  const d=$$(".dots i")[ses.i];if(d)d.classList.add(ok?"y":"n");
  $("[data-next]",fb).focus({preventScroll:true});fb.scrollIntoView({block:"nearest",behavior:"smooth"});
  if(q.sec!=="L"&&q.k!=="mcq"&&q.k!=="dlg")say(q.s||q.sent||q.lead||q.w?.[0]);}
function next(){if(!ses)return;if(cur().k==="meet"){const h=cur().w[0];if(!st(h).t)P.w[h]={s:0,a:0,m:0,t:Date.now(),d:Date.now()};ses.r[ses.i]=true;save()}
  if(++ses.i>=ses.q.length)return finish();draw()}
function finish(){hush();delete document.body.dataset.run;const q=ses.q.map((x,i)=>[x,ses.r[i]]).filter(x=>!x[0].re&&x[0].k!=="meet"),r=q.filter(x=>x[1]).length,bad=q.filter(x=>!x[1]).map(x=>x[0]);
  const name=ses.name,arg=ses.arg;const from=ses.from;ses=null;
  app.innerHTML=`<div class="stage stack" style="text-align:center;padding-top:32px"><div style="width:120px;margin:0 auto">${lantern("好",q.length?r/q.length*100:100)}</div><h1>${r} of ${q.length}</h1><p>${r===q.length?"Every one right. That set is lit.":bad.length+(bad.length>1?" slipped. They":" slipped. It")+" will come back first next time."}</p>
  <div class="row" style="justify-content:center"><button class="go" data-run="${name}" ${arg?`data-part="${arg}"`:""}>Go again</button><a class="alt" href="${from}" data-out>Done</a></div>
  ${bad.length?`<div class="words" style="margin-top:24px">${uniq(bad.flatMap(x=>x.w?[x.lead||x.w[0]]:[]),x=>x).filter(h=>W[h]).map(h=>wordTile(W[h])).join("")}</div>`:""}</div>`;scrollTo(0,0)}
function handIn(force){const miss=ses.q.filter((_,i)=>ses.pick[i]==null).length;if(miss&&!force){sheet.innerHTML=`<div class="big" role="dialog"><h2>${miss} question${miss>1?"s":""} not answered</h2><p style="margin-top:8px">They'll be marked wrong.</p><div class="row"><button class="go" data-force>Mark it now</button><button class="alt" data-close>Keep going</button></div></div>`;sheet.hidden=false;lastFocus=null;return}
  sheet.hidden=true;hush();delete document.body.dataset.run;const s=ses,ok=s.q.map((q,i)=>s.pick[i]===q.a),sc=k=>{const l=s.q.map((q,i)=>[q,ok[i]]).filter(x=>x[0].sec===k);return[l.filter(x=>x[1]).length,l.length]},[a,an]=sc("L"),[b,bn]=sc("M"),r=a+b;
  s.q.forEach((q,i)=>{if(q.w&&q.sk)learn(q.w[0],ok[i],q.sk)});P.mock.push({t:Date.now(),r,n:s.q.length,a,an,b,bn});save();
  const wrong=s.q.map((q,i)=>[q,i]).filter(x=>!ok[x[1]]);const mins=Math.max(1,Math.round((Date.now()-s.t0)/6e4));
  ses=null;window.__again=wrong.map(([q])=>{const c={...q,done:0};return mk(c,q.o[q.a],q.o.filter((_,k)=>k!==q.a))});
  app.innerHTML=`<div class="stage stack"><div style="text-align:center;padding:16px 0"><div class="score">${Math.round(100*r/s.q.length)}%</div><p>${r} of ${s.q.length} right in ${mins} min</p></div>
  <div class="card"><div class="meters" style="margin:0">${meter("Listening",Math.round(100*a/an))}${meter("Multiple choice",Math.round(100*b/bn))}</div></div>
  <div class="row" style="justify-content:center">${wrong.length?'<button class="go" data-fix>Practise what you missed</button>':""}<a class="alt" href="#mock" data-out>Another mock</a><a class="alt" href="#home" data-out>Home</a></div>
  ${wrong.length?`<h2>What to fix</h2>${wrong.map(([q,i])=>`<div class="card"><div class="note">Question ${i+1}, ${q.sec==="L"?"listening":"multiple choice"}</div>${q.text||q.z||q.sent?`<p${zl(q.z||q.sent||"")} style="font-weight:600;font-size:18px">${esc(q.z||q.sent||q.text)}</p>`:""}<p>You chose: ${s.pick[i]==null?"nothing":`<span${zl(q.o[s.pick[i]])}>${esc(q.o[s.pick[i]])}</span>`}<br><b style="color:var(--ok)">Answer: <span${zl(q.o[q.a])}>${esc(q.o[q.a])}</span></b></p><div class="fb"><div class="card" style="padding:10px 0 0">${reveal(q)}</div></div></div>`).join("")}`:"<p>Nothing to fix. Try the longer one next.</p>"}</div>`;scrollTo(0,0)}
RUN.again=()=>window.__again||[];

function mock(){const h=P.mock.slice(-6).reverse();app.innerHTML=`<div class="stage stack" style="padding-top:28px"><h1>Mock midterm</h1><p>Section A is listening, Section B is multiple choice, from Topics 1 to 4. You see your marks at the end, like the real one.</p>
  <div class="grid">${pick("半","Short mock","20 questions, 10 in each section",'data-mock="20"')}${pick("全","Full mock","40 questions, 20 in each section",'data-mock="40"')}</div>
  <p style="font-size:14px">The lengths here are a guess. You can replay every sound here. The real test may play it only once or twice.</p>
  ${h.length?`<div class="card"><h2>Your scores</h2><table style="margin-top:8px"><tr><th>When</th><th>Score</th><th>Listening</th><th>Choice</th></tr>${h.map(m=>`<tr><td>${new Date(m.t).toLocaleDateString("en-GB",{day:"numeric",month:"short"})}</td><td><b>${Math.round(100*m.r/m.n)}%</b></td><td>${+m.a}/${+m.an}</td><td>${+m.b}/${+m.bn}</td></tr>`).join("")}</table></div>`:""}</div>`}
function traps(){app.innerHTML=`<div class="band ${P.py?"":"nopy"}"><div class="wrap stack"><div class="row"><div><h1>Look-alikes</h1><p>Tap each side to hear it, then test yourself.</p></div><div class="tools">${pyBtn()}<button class="go" data-run="traps">Test me</button></div></div><div class="tips">${TRAPS.map(t=>`<div class="card"><div class="vs">${[t[0],t[1]].map(h=>`<button data-say="${h}"><b lang="zh" ${h.length>3?'style="font-size:20px"':""}>${h}</b><span class="py">${W[h].p}</span><br>${esc(W[h].m)}</button>`).join("")}</div><p style="margin-top:10px">${esc(t[2])}</p></div>`).join("")}</div></div></div>`}
const plain=s=>s.normalize("NFD").replace(/[\u0300-\u036f']/g,"").toLowerCase();
function words(){app.innerHTML=`<div class="band ${P.py?"":"nopy"}"><div class="wrap stack"><div class="row"><h1>All words</h1><div class="tools">${pyBtn()}</div></div><input class="find" id="find" type="search" placeholder="Search: teacher, laoshi or 老师" aria-label="Search words"><div class="words" id="wl"></div></div></div>`;const f=$("#find"),g=()=>{const q=plain(f.value.trim()),c=q.replace(/\s/g,"");$("#wl").innerHTML=WORDS.filter(w=>!q||w.h.includes(f.value.trim())||plain(w.m).includes(q)||plain(w.p).replace(/\s/g,"").includes(c)).map(wordTile).join("")||"<p>No word like that yet.</p>"};f.oninput=g;g()}
function minePage(){app.innerHTML=`<div class="stage stack" style="padding-top:28px"><h1>My words</h1><p>When Unit 5 arrives, paste its words here, one per line: characters, pinyin, meaning. They join your semester practice straight away.</p>
  <div class="card stack"><label for="paste"><b>Words to add</b></label><textarea id="paste" rows="5" placeholder="苹果, píngguǒ, apple"></textarea><div class="row"><button class="go" data-add>Add words</button><span id="addMsg" class="note" aria-live="polite"></span></div><p class="note">${zhVoice?"These use your device's Chinese voice.":"This device has no Chinese voice for new words, so some will be silent."}</p></div>
  ${mine().length?`<div class="row"><h2>${mine().length} added</h2><button class="alt" data-run="mine">Practise them</button></div><div class="lines">${mine().map(w=>`<div class="line"><button class="play" data-say="${esc(w.h)}" aria-label="Play">${PLAY}</button><div class="row"><div><b lang="zh" style="font-size:22px">${esc(w.h)}</b> <span class="py">${esc(w.p)}</span><div class="en">${esc(w.m)}</div></div><button class="alt" data-del="${esc(w.id)}">Remove</button></div></div>`).join("")}</div>`:""}</div>`;
  const t=$("#paste");try{t.value=localStorage.getItem(KEY+"-draft")||""}catch{}t.oninput=()=>{try{localStorage.setItem(KEY+"-draft",t.value)}catch{}}}
function addWords(){const t=$("#paste");let n=0,bad=[];for(const l of t.value.split("\n")){if(!l.trim())continue;const a=l.split(/\t|\||，|,/).map(x=>x.trim());if(a.length<3||!/[\u4e00-\u9fff]/.test(a[0])||!a[2]){bad.push(l);continue}if(W[a[0]])continue;P.custom.push({id:Date.now().toString(36)+n,h:a[0].slice(0,20),p:a[1].slice(0,60),m:a.slice(2).join(", ").slice(0,80),t:Date.now()});n++}
  addCustom();save();try{localStorage.setItem(KEY+"-draft",bad.join("\n"))}catch{}minePage();$("#addMsg").textContent=(n?n+" added. ":"Nothing new added. ")+(bad.length?bad.length+" line"+(bad.length>1?"s need":" needs")+" characters, pinyin and meaning.":"")}

/* phones only let a page make sound after a tap, so the first tap wakes the player */
document.addEventListener("click",()=>{if(player.src)return;player.src="data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==";player.play()?.catch(()=>{})},{capture:true,once:true});
/* ---------- moving around ---------- */
const NAV=[["lobby","Lobby"],["practice","Practice"],["unit-1a","Lessons"],["mock","Mock"],["words","Words"]];
function route(){hush();closeSheet();delete document.body.dataset.run;ses=null;let h=location.hash.slice(1)||"lobby";if(h==="home")h="practice";
  $("#nav").innerHTML=NAV.map(([a,t])=>`<a href="#${a}" ${a===h||(a==="unit-1a"&&h.startsWith("unit-"))?'aria-current="page"':""}>${t}</a>`).join("");
  if(h==="lobby"||h.startsWith("story-")){app.innerHTML="";return World.show(h==="lobby"?h:"story",+h.slice(6))}World.hide();
  if(h.startsWith("unit-"))lesson(h.slice(5));else({mock,traps,words,mine:minePage,practice:home}[h]||home)();scrollTo(0,0)}
addEventListener("hashchange",route);
const go=h=>{if(location.hash==="#"+h)route();else location.hash=h};

document.addEventListener("click",e=>{const b=e.target.closest("button,a");if(!b){if(e.target===sheet)closeSheet();return}const d=b.dataset;
  const to=b.getAttribute("href");if(to&&to[0]==="#"){if(to===(location.hash||"#lobby")){e.preventDefault();route()}return}if(to)return;
  if(b.id==="soundBtn")return soundCheck();
  if(b.id==="ear")return say(cur().say,1,b);if(b.id==="slow")return say(cur().say,.7,$("#ear"));
  if(d.word){if(b.classList.contains("kin")||sheet.contains(b))return card(d.word);
    if(b.classList.contains("word")){if(b.dataset.tap){delete b.dataset.tap;return card(d.word)}$$("[data-tap]").forEach(x=>delete x.dataset.tap);b.dataset.tap=1;b.title="Tap again for more";return say(d.word,1,b)}return card(d.word)}
  if(d.say)return say(d.say,1,b.closest(".line"));if(d.slow)return say(d.slow,.65);if(d.bit)return say(d.bit);
  if(d.dlg){const g=DIALOG[d.dlg],rows=$$(".line",b.closest(".stack"));(async()=>{for(let i=0;i<g.l.length;i++){const t=tok;await say((g.l[i].a==="B"?"m:":"")+g.l[i].h,1,rows[i]);if(tok!==t+1)return;await new Promise(r=>setTimeout(r,350));if(tok!==t+1)return}})();return}
  if(d.mode){P.mode=d.mode;save();const y=scrollY;home();scrollTo(0,y);return}
  if(d.go)return go(d.go);if(d.run)return start(d.run,d.part);if(d.mock)return startMock(+d.mock);
  if("fix"in d)return start("again");
  if("py"in d){P.py=!P.py;save();const y=scrollY;(b.closest(".band")).classList.toggle("nopy",!P.py);b.setAttribute("aria-pressed",P.py);return}
  if("en"in d){hideEn=!hideEn;$(".words").classList.toggle("noen",hideEn);b.setAttribute("aria-pressed",!hideEn);return}
  if("close"in d)return closeSheet();if("force"in d)return handIn(1);
  if(d.opt)return answer(+d.opt);if("next"in d)return next();
  if("nextq"in d){ses.i++;return draw()}if("prev"in d){ses.i--;return draw()}if(d.jump){ses.i=+d.jump;return draw()}if("hand"in d)return handIn();
  if("quit"in d){const f=ses.from;ses=null;return("#"+(location.hash.slice(1)||"lobby"))===f?route():go(f.slice(1))}
  if(d.tile){const q=cur();if(q.done)return;const slot=$("#slot"),bank=$("#bank");(b.parentNode===slot?bank:slot).append(b);say(q.v[d.tile]);
    if(!bank.children.length){q.done=1;const got=$$("button",slot).map(x=>q.v[x.dataset.tile]).join("");mark(got===q.v.join(""))}return}
  if(d.num){num0=+d.num;$("#numIn").value=num0;return TOY.num(1)}
  if(d.clk){const[h,m]=d.clk.split(",");clk={h:+h,m:+m};return TOY.clock(1)}
  if(d.step){let t=(clk.h%12)*60+clk.m+ +d.step;t=(t+720)%720;clk={h:(t/60|0)||12,m:t%60};return TOY.clock(1)}
  if(d.mon){cal.m=+d.mon;return TOY.cal("m")}if(d.dayn){cal.d=+d.dayn;return TOY.cal("d")}
  if(d.dayz)return say(d.dayz.split("|"));
  if("add"in d)return addWords();if(d.del){const c=P.custom.find(x=>x.id===d.del);if(c){c.del=1;c.t=Date.now()}addCustom();save();return minePage()}
});
document.addEventListener("input",e=>{if(e.target.id==="numIn"){const n=Math.floor(+e.target.value);if(e.target.value!==""&&n>=0&&n<=9999){num0=n;TOY.num()}}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!sheet.hidden)return closeSheet();if(!ses||!sheet.hidden||e.metaKey||e.ctrlKey||e.altKey)return;
  if(/^[1-4]$/.test(e.key)){const b=$$(".opt")[e.key-1];if(b&&!b.disabled)b.click()}else if(e.key==="r"&&$("#ear"))$("#ear").click()});
function soundCheck(){sheet.innerHTML=`<div class="big" role="dialog"><h2>Did you hear “nǐ hǎo”?</h2><p style="margin-top:8px">${packs===FILES.length?"All sounds are loaded.":packFail?"Some sounds didn't load. Reload the page.":"Sounds are still loading."}</p><div class="hint" style="text-align:left">If it's silent: turn the volume up, take the phone off silent, disconnect Bluetooth, or open this page in Safari or Chrome.</div><div class="row"><button class="go" data-say="你好">Play it again</button><button class="alt" data-close>I heard it</button></div></div>`;lastFocus=$("#soundBtn");sheet.hidden=false;say("你好")}

self.APP={get W(){return W},S,P0:0,get P(){return P},WORDS,EXAM,ready,ws,say,hush,learn:(h,ok,k)=>{learn(h,ok,k);save()},save,go,story:(n,a)=>{const o=P.story||={},x=o[n]||{a:0};x.a=Math.max(x.a,a);x.t=Date.now();o[n]=x;save()}};
/* ---------- start, keeping an unfinished quiz if the page updates itself ---------- */
load();addCustom();
const boot=d=>{route();if(d?.ses?.q?.length){ses=d.ses;try{draw()}catch{route()}}};
const hot=self.claude?.hot;hot?.snapshot?.(()=>({ses}));
hot?.ready?hot.ready(boot):boot(hot?.data);
if(self.claude?.use)connect();
self.__t={W,WORDS,SENTS,S,MCQ,DIALOG,REPLY,Q,RUN,mockPaper,EXAM,CLIPS,num,clockZh,pieces,say,player,ALL,P,get ses(){return ses},others};
}
