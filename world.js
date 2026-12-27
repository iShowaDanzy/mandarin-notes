"use strict";
/* The paper theatre: a night street of five gates, and a little stage behind each one.
   Needs THREE, DRAW (pics.js), STORY (stories.js) and APP (app.js). Works without WebGL too, on a flat stage. */
const World=(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const wait=ms=>new Promise(r=>setTimeout(r,ms)),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const lerp=(a,b,t)=>a+(b-a)*t;
let root,cv,tags,talk,game,hud,dock,curt,R,scene,cam,ray,T3=true,on=false,raf=0;
const D=()=>DRAW;

/* ---------- pictures into paper cut-outs ---------- */
const url=(inner,vb,w,h)=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}">${inner}</svg>`);
const pictures=u=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=u});
const canvas=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c};
const tex=new Map();
const dress=c=>{const t=new THREE.CanvasTexture(c);t.anisotropy=Math.min(4,R.capabilities.getMaxAnisotropy());if(!R.capabilities.isWebGL2){t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping}return t};
/* white sticker edge all the way round, so every picture reads as cut paper on any background */
function sticker(key,inner,n=384){if(!tex.has(key))tex.set(key,(async()=>{
  const i=await pictures(url(inner,"-7 -7 114 114",n,n)),a=canvas(n,n),x=a.getContext("2d"),b=canvas(n,n),y=b.getContext("2d");
  y.drawImage(i,0,0,n,n);y.globalCompositeOperation="source-in";y.fillStyle="#fffaf2";y.fillRect(0,0,n,n);
  const r=n*.02;for(let k=0;k<16;k++)x.drawImage(b,Math.cos(k*.3927)*r,Math.sin(k*.3927)*r);x.drawImage(i,0,0,n,n);return dress(a)})());return tex.get(key)}
const paint=(key,inner,w,h,pw=w,ph=h)=>{if(!tex.has(key))tex.set(key,(async()=>{const i=await pictures(url(inner,`0 0 ${w} ${h}`,pw,ph)),a=canvas(pw,ph);a.getContext("2d").drawImage(i,0,0,pw,ph);return dress(a)})());return tex.get(key)};
const trim=()=>{while(tex.size>90){const[k,p]=tex.entries().next().value;tex.delete(k);p.then(t=>t.dispose())}};

/* ---------- the 3D stage ---------- */
let set,items=[],me,bits,lights,view={x:0,y:1.4,z:0,w:7,h:4,tilt:.3},eye=null,span=6,floorY=()=>0,near=null,lob=false,frame=0,slow=0,last=0;
const flat=(t,w,h,o={})=>new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t||null,color:o.color||0xffffff,transparent:o.t!==false,opacity:t||o.color?1:0,alphaTest:o.a??.02,depthWrite:o.d!==false,fog:o.fog!==false,side:o.side||THREE.FrontSide}));
const box=(w,h,d,c,x=0,y=0,z=0,p=set)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);p&&p.add(m);return m};
let blob;const shadow=(s=1)=>{if(!blob){const c=canvas(64,64),x=c.getContext("2d"),g=x.createRadialGradient(32,32,4,32,32,31);g.addColorStop(0,"rgba(30,0,8,.5)");g.addColorStop(1,"rgba(30,0,8,0)");x.fillStyle=g;x.fillRect(0,0,64,64);blob=new THREE.CanvasTexture(c)}
  const m=new THREE.Mesh(new THREE.PlaneGeometry(s,s*.5),new THREE.MeshBasicMaterial({map:blob,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.renderOrder=1;return m};
function wipe(){for(const i of items)i.tag?.remove();items=[];me=null;tags.innerHTML="";if(set){scene.remove(set);set.traverse(o=>{o.geometry?.dispose();if(o.material&&!o.material.keep)o.material.dispose()})}set=new THREE.Group();scene.add(set);trim()}
/* one cut-out standing on the stage */
function stand(o){const h=o.size||1.75,g=new THREE.Group(),m=flat(null,h*1.14,h*1.14);m.position.y=h*.51;m.renderOrder=2;m.material.alphaTest=.35;m.material.transparent=true;g.add(m);const s=shadow(h*.85);s.position.y=.02;g.add(s);
  g.position.set(o.x||0,o.y||0,o.z||0);set.add(g);const it={...o,g,m,h,jump:0,shake:0,talk:0,seed:Math.random()*9,drop:o.drop?1:0};
  sticker(o.key,o.art).then(t=>{m.material.map=t;m.material.opacity=1;m.material.needsUpdate=true}).catch(()=>{});
  return it}
function tagFor(it,html,cls=""){if(!it.tag){it.tag=document.createElement("button");it.tag.className="wtag";it.tag.onclick=()=>tap(it);tags.append(it.tag)}it.tag.className="wtag "+cls;it.tag.innerHTML=html;it.tag.hidden=!html;it.tag.setAttribute("aria-label",cls.includes("hush")?"One of the pictures":it.tag.textContent)}

const portrait=()=>innerWidth/innerHeight<.85,sideways=()=>root.clientHeight<470&&innerWidth>root.clientHeight;
/* rows of cut-outs on steps, like a choir, so nobody hides behind anybody */
function rows(n){const per=sideways()?(n<=4?n:n<=8?4:6):portrait()?(n<=4?2:n>9?4:3):n<=7?7:n<=12?6:8,k=Math.ceil(n/per),out=[];let left=n;for(let r=0;r<k;r++){const m=Math.ceil(left/(k-r));out.push(m);left-=m}return out}
function layout(list){const rr=rows(list.length),port=portrait(),rise=port?1.5:.95,gap=port?(rr[0]>3?1.62:rr[0]<3?2.3:1.95):list.length<6?2.5:2.05;let i=0;const pos=[];
  rr.forEach((m,r)=>{for(let k=0;k<m;k++)pos.push({x:(k-(m-1)/2)*gap+(rr.length>1&&r%2&&m===rr[0]?gap*.0:0),y:.3+r*rise,z:-r*1.35,row:r})});
  rr.forEach((m,r)=>{const w=26;const y=.3+r*rise,z=-r*1.35,f=(h,c,yy)=>{const m=flat(null,w,h,{color:c,t:false,a:0});m.position.set(0,yy,z+.675);set.add(m)};f(y,r%2?0xa50f27:0x8f0b20,y/2);f(.09,0xffc845,y-.04);for(let k=-6;k<7;k++){const l=flat(null,.05,y,{color:0x6d0a1a,t:false,a:0});l.position.set(k*1.95+.97,y/2-.05,z+.68);set.add(l)}
   const top=new THREE.Mesh(new THREE.PlaneGeometry(w,1.35),new THREE.MeshBasicMaterial({color:0xf0bd84}));top.rotation.x=-Math.PI/2;top.position.set(0,y,z);set.add(top)});
  view={x:0,y:.55+(rr.length-1)*rise*.5+.35,z:-.4,w:Math.max(...rr)*gap+(port?.5:1),h:(rr.length-1)*rise+2.75,tilt:.27};span=Math.max(2.6,view.w/2-.3);floorY=()=>0;
  return list.map((o,i)=>({...o,...pos[i],size:port&&rr[0]>3?1.5:1.75}))}
const lantern3=(x,y,z,s=1,lit=1)=>{const g=new THREE.Group(),a=new THREE.Mesh(new THREE.SphereGeometry(.42,14,10),new THREE.MeshBasicMaterial({color:lit>.03?new THREE.Color(0x9c1424).lerp(new THREE.Color(0xff5a38),lit):0x6d0a1a}));a.scale.y=.86;g.add(a);
  for(const t of[.37,-.37]){const c=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.1,12),new THREE.MeshBasicMaterial({color:0xffc845}));c.position.y=t;g.add(c)}
  const f=new THREE.Mesh(new THREE.CylinderGeometry(.03,.06,.42,6),new THREE.MeshBasicMaterial({color:0xffc845}));f.position.y=-.62;g.add(f);
  const w=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,2.5,4),new THREE.MeshBasicMaterial({color:0xc98d10}));w.position.y=1.65;g.add(w);
  if(lit>.03){const h=flat(null,2.6,2.6);h.material.map=glow();h.material.opacity=.25+.5*lit;h.material.depthWrite=false;h.material.alphaTest=0;h.material.blending=THREE.AdditiveBlending;h.position.z=.1;h.renderOrder=3;g.add(h)}
  g.scale.setScalar(s);g.position.set(x,y,z);g.sway=Math.random()*6;set.add(g);(set.sway=set.sway||[]).push(g);return g};
let glo;const glow=()=>{if(!glo){const c=canvas(128,128),x=c.getContext("2d"),g=x.createRadialGradient(64,64,2,64,64,63);g.addColorStop(0,"rgba(255,190,90,.9)");g.addColorStop(.4,"rgba(255,130,60,.35)");g.addColorStop(1,"rgba(255,90,40,0)");x.fillStyle=g;x.fillRect(0,0,128,128);glo=new THREE.CanvasTexture(c)}return glo};

function theatre(name){wipe();lob=false;const s=SETS[name]||SETS.living;scene.background=new THREE.Color(s.top);scene.fog=null;
  const W=22,H=11,w=flat(null,W,H,{t:false,a:0});w.material.color.set(s.top);w.position.set(0,H/2-.02,-6.2);set.add(w);paint("wall:"+name,s.wall(),2200,1100,1536,768).then(t=>{w.material.map=t;w.material.color.set(0xffffff);w.material.opacity=1;w.material.needsUpdate=true});
  const f=new THREE.Mesh(new THREE.PlaneGeometry(26,14),new THREE.MeshBasicMaterial({color:s.floor}));f.rotation.x=-Math.PI/2;f.position.z=1;set.add(f);
  if(s.planks){for(let i=-9;i<=9;i++){const p=new THREE.Mesh(new THREE.PlaneGeometry(.05,14),new THREE.MeshBasicMaterial({color:s.planks}));p.rotation.x=-Math.PI/2;p.position.set(i*1.35,.005,1);set.add(p)}}
  for(const x of s.lamps||[-3.2,0,3.2])lantern3(x,6.6,-3.4,.95)}
function lit(){lights=new THREE.HemisphereLight(0xfff1e6,0x9a4050,.95);scene.add(lights);const d=new THREE.DirectionalLight(0xffffff,.45);d.position.set(3,6,8);scene.add(d)}

/* little gold and red bits, for a right answer and for blossom in the street */
function confetti(x,y,z,n=26){if(!T3||calm)return;for(let i=0;i<n;i++){const b=bits.free.pop();if(!b)return;b.life=1.1;b.p=[x,y,z];b.v=[(Math.random()-.5)*4,2+Math.random()*3,(Math.random()-.2)*2];b.on=1}}
function makeBits(){const N=90,g=new THREE.PlaneGeometry(.12,.17),m=new THREE.MeshBasicMaterial({side:THREE.DoubleSide});m.keep=1;const mesh=new THREE.InstancedMesh(g,m,N);mesh.frustumCulled=false;mesh.renderOrder=4;const list=[];for(let i=0;i<N;i++){list.push({i,on:0});mesh.setColorAt(i,new THREE.Color([0xffc845,0xff5a45,0xffb3b8,0xffffff][i%4]))}bits={mesh,list,free:[...list],o:new THREE.Object3D};scene.add(mesh)}
function moveBits(dt,t){const o=bits.o;for(const b of bits.list){if(!b.on){if(lob&&!calm&&bits.free.length>50&&Math.random()<.02){bits.free.splice(bits.free.indexOf(b),1);b.on=2;b.life=9;b.p=[cam.position.x+(Math.random()-.5)*16,7,(Math.random()-.7)*7];b.v=[-.5,-.8,0]}o.position.set(0,-50,0)}
  else{b.life-=dt;if(b.on===1)b.v[1]-=9*dt;for(let k=0;k<3;k++)b.p[k]+=b.v[k]*dt;if(b.on===2)b.p[0]+=Math.sin(t*2+b.i)*.01;if(b.life<0||b.p[1]<.03){b.on=0;bits.free.push(b)}o.position.set(...b.p);o.rotation.set(t*3+b.i,t*2+b.i,0)}
  o.updateMatrix();bits.mesh.setMatrixAt(b.i,o.matrix)}bits.mesh.instanceMatrix.needsUpdate=true}

function player(x,z,size=1.45){me=stand({key:"me",art:KIN.我,x,z,size});me.to=null;me.y=0;return me}
const goTo=(x,z,then)=>{if(!me)return then&&then();me.to=[Math.max(-span,Math.min(span,x)),Math.max(me.z0??.9,Math.min(me.z1??2.4,z))];me.then=then};
const keys={};let held=null;
function tick(now){raf=requestAnimationFrame(tick);const dt=Math.min(.05,(now-last)/1000||.016),t=now/1000;last=now;
  /* drop the sharpness if this device can't keep up */
  if(++frame>30&&!R.low){slow=slow*.95+dt*.05;if(frame>90&&slow>.03){R.low=1;R.setPixelRatio(1.1);size()}}
  if(me){let kx=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0),kz=(keys.ArrowDown||keys.s?1:0)-(keys.ArrowUp||keys.w?1:0);
    const g=me.g.position;if(kx||kz){me.to=null;me.then=null;goTo(g.x+kx*.5,g.z+kz*.5)}
    if(held&&held.floor){const p=floorAt(held.x,held.y);if(p){goTo(p.x,p.z)}}
    if(me.to){const dx=me.to[0]-g.x,dz=me.to[1]-g.z,d=Math.hypot(dx,dz),v=dt*(lob?Math.max(5.2,d*1.5):6.5);if(d<v+.02){g.x=me.to[0];g.z=me.to[1];me.to=null;const f=me.then;me.then=null;me.step=0;f&&f()}else{g.x+=dx/d*v;g.z+=dz/d*v;me.step=(me.step||0)+dt*11;if(Math.abs(dx)>.05)me.m.scale.x=dx<0?-1:1}}
    me.m.position.y=me.h*.51+Math.abs(Math.sin(me.step||0))*.13;me.m.rotation.z=me.to?Math.sin(me.step)*.09:lerp(me.m.rotation.z,0,.2)}
  for(const i of items){if(i===me)continue;let y=i.y||0;if(i.drop>0){i.drop=Math.max(0,i.drop-dt*1.7);const k=1-i.drop;y+=calm?0:5*Math.abs(Math.cos(k*k*Math.PI*1.5))*(1-k)}
    if(i.jump>0){i.jump=Math.max(0,i.jump-dt*2.2);y+=Math.abs(Math.sin(i.jump*Math.PI*2))*.32}
    if(i.shake>0)i.shake=Math.max(0,i.shake-dt*2);
    i.g.position.y=y;if(i.free)continue;i.m.rotation.z=i.shake?Math.sin(i.shake*30)*.12*i.shake:i.talk&&!calm?Math.sin(t*9)*.045:0;i.m.scale.y=calm?1:1+Math.sin(t*1.8+i.seed)*.012+(i.talk?Math.abs(Math.sin(t*8))*.03:0)}
  if(set.sway&&!calm)for(const g of set.sway)g.rotation.z=Math.sin(t*.9+g.sway)*.06;
  if(set.spin)for(const g of set.spin)g.rotation.z=t*g.rate;
  if(lob)streetTick(t);moveBits(dt,t);look(dt);R.render(scene,cam);place()}
/* keep the stage inside the part of the screen the talking card leaves free */
let pad={r:0,b:0};
function look(dt){const W=innerWidth,H=cv.clientHeight||1,side=talk.classList.contains("side"),r=talk.hidden?0:side?talk.offsetWidth+10:0,b=talk.hidden?(dock.hidden?0:dock.offsetHeight):side?0:talk.offsetHeight+14,k=eye?Math.min(1,dt*7):1;
  pad.r=lerp(pad.r,r,k);pad.b=lerp(pad.b,b,k);const fw=Math.max(120,W-pad.r),fh=Math.max(120,H-pad.b-56),tn=Math.tan(cam.fov*Math.PI/360);
  const d=Math.max(view.h/(2*tn)*H/fh,view.w/(2*tn*cam.aspect)*W/fw),tx=lob&&me?me.g.position.x*.92:me&&view.w>9?me.g.position.x*.12:view.x;
  const want=[tx,view.y,view.z,d,view.tilt];eye=eye?eye.map((v,i)=>lerp(v,want[i],i?k*.8:Math.min(1,dt*4.5))):want;
  cam.position.set(eye[0],eye[1]+Math.sin(eye[4])*eye[3],eye[2]+Math.cos(eye[4])*eye[3]);cam.lookAt(eye[0],eye[1],eye[2]);
  cam.setViewOffset(W,H,pad.r/2,(pad.b-46)/2,W,H)}
const V=()=>V.v||(V.v=new THREE.Vector3);
function place(){const W=innerWidth,H=cv.clientHeight;for(const i of items){if(!i.tag||i.tag.hidden)continue;const v=V().set(i.g.position.x,i.g.position.y+(i.tagY??-.02),i.g.position.z+.02).project(cam);i.tag.style.transform=`translate(-50%,0) translate(${((v.x+1)/2*W).toFixed(1)}px,${((1-v.y)/2*H).toFixed(1)}px)`;i.tag.style.visibility=v.z<1?"":"hidden"}}
const ndc=(x,y)=>({x:x/innerWidth*2-1,y:-(y-cv.getBoundingClientRect().top)/cv.clientHeight*2+1});
const floorAt=(x,y)=>{ray.setFromCamera(ndc(x,y),cam);const o=ray.ray.origin,d=ray.ray.direction;if(d.y>-.01)return null;const k=-o.y/d.y;return{x:o.x+d.x*k,z:o.z+d.z*k}};
const hit=(x,y)=>{ray.setFromCamera(ndc(x,y),cam);const l=ray.intersectObjects(items.filter(i=>i!==me&&!i.mute).map(i=>i.hit||i.m),false)[0];return l&&items.find(i=>(i.hit||i.m)===l.object)};
function size(){if(!T3||!on)return;const w=innerWidth,h=root.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();talk.classList.toggle("side",h<470&&w>h)}

/* ---------- flat stage, for a browser with no 3D ---------- */
function flatStage(name,list){items.forEach(i=>i.el?.remove());items=[];const s=SETS[name]||SETS.living;cv.style.background=s.top;tags.innerHTML=`<div class="flatset"></div>`;const box=$(".flatset",tags);
  for(const o of list){const el=document.createElement("button");el.className="flatcut";el.innerHTML=`<svg viewBox="0 0 100 100">${o.art}</svg><span class="wtag" hidden></span>`;const it={...o,el,tag:$("span",el),m:{},g:{position:{x:0,y:0,z:0}}};el.onclick=()=>tap(it);box.append(el);items.push(it)}}

/* ---------- who is who ---------- */
const CAST={me:["我",""],dad:["爸爸","m:"],mum:["妈妈",""],ge:["哥哥","m:"],di:["弟弟","m:"],jie:["姐姐",""],mei:["妹妹",""],ye:["爷爷","m:"],nai:["奶奶",""],gong:["外公","m:"],po:["外婆",""],bo:["伯伯","m:"],shu:["叔叔","m:"],gu:["姑姑",""],jiu:["舅舅","m:"],yi:["阿姨",""],ali:["Ali","m:"],aisha:["Aisha",""],teach:["老师",""]};
const artOf=k=>CAST[k]?(KIN[CAST[k][0]]||DRAW.who(k)):KIN[k]||DRAW.PIC[k]||DRAW.PIC.字;
const wordOf=k=>CAST[k]?(CAST[k][0]):k;
const info=h=>APP.W[h]||EXTRA[h]||{h,p:"",m:""};
const lineOf=h=>APP.S[h]||APP.W[h]||{h,p:"",m:""};
/* two words with one meaning can't be told apart by a picture, so those keep their label by ear, and either counts by eye */
const same=(a,b)=>{const x=APP.W[wordOf(a)],y=APP.W[wordOf(b)];return a===b||!!(x&&y&&x.g&&x.g===y.g)};
const short=m=>m.replace(/\s*\(.*?\)/g,"").trim()||m;

/* ---------- the talking card ---------- */
let ans=-1,want=[],onTap=null;const tap=it=>{if(onTap&&!curt.classList.contains("shut"))onTap(it)};
let tok=0;const alive=t=>t===tok&&on;
const card=(html,cls="")=>{talk.hidden=false;talk.className="wtalk "+cls+(talk.classList.contains("side")?" side":"");talk.innerHTML=html;talk.scrollTop=0};
const press=(sel,all)=>new Promise(r=>{const f=e=>{const b=e.target.closest(sel);if(!b||b.disabled)return;talk.removeEventListener("click",f);r(b)};talk.addEventListener("click",f)});
const EAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9.5v5h4l5 4.5v-14l-5 4.5z" fill="currentColor"/><path d="M15.5 9a4 4 0 010 6M18 6.5a8 8 0 010 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const zh=h=>`<div class="ws">${APP.ws(h)}</div>`;
const face=k=>`<svg class="wface" viewBox="14 ${k==="di"||k==="mei"?28:14} 72 60" aria-hidden="true">${artOf(k)}</svg>`;
const speaker=k=>items.find(i=>i.id===k);
const NEXT='<button class="go" data-next>Next</button>';
const extraMark=h=>EXTRA[h]?'<em class="wx">extra, not in your slides</em>':"";

const FLAG={MY:()=>DRAW.flagMY(5,6,90),CN:()=>DRAW.flagCN(5,6,90),JP:()=>DRAW.flagJP(5,6,90),KR:()=>DRAW.flagKR(5,6,90)};
const bare=()=>items.forEach(i=>i.tag&&tagFor(i,"","hush"));
const STEP={
 async tell(s,t){card(`<p class="wsay">${esc(s[1])}</p><div class="wbtn">${NEXT}</div>`);await press("[data-next]")},
 async say(s,t){bare();const[,k,h]=s,l=lineOf(h),v=CAST[k]?.[1]||"",a=speaker(k),who=CAST[k]?wordOf(k):"";
  card(`${face(k)}<div class="wmid"><b class="wname" ${/[a-z]/i.test(who)?"":'lang="zh"'}>${k==="me"?"You":esc(who)}</b>${zh(h)}<p class="en">${esc(l.m)}</p></div><div class="wbtn"><button class="alt wear" data-ear aria-label="Play again">${EAR}</button>${NEXT}</div>`,"face");
  if(a)a.talk=1;const go=()=>APP.say(v+h);go().then(()=>{if(a)a.talk=0});const e=$("[data-ear]",talk);e.onclick=go;await press("[data-next]");if(a)a.talk=0},
 async meet(s,t){const l=s[1],seen=new Set;const head=()=>`<p class="wgoal">${esc(s[2]||"Tap each one to hear it")}<i>${seen.size}/${l.length}</i></p>`;
  for(const i of items)if(l.includes(i.id))tagFor(i,"?","ask");card(head()+'<p class="wsay dim">Tap a picture on the stage.</p>');
  await new Promise(done=>{onTap=async i=>{const h=wordOf(i.id),w=info(h);if(!l.includes(i.id))return;near=i;walkBy(i);i.jump=1;seen.add(i.id);APP.say(h);tagFor(i,`<b lang="zh">${esc(h)}</b>`,"got");
    card(head()+`<button class="wword" data-say="${esc(h)}"><b lang="zh">${esc(h)}</b><span><i class="py">${esc(w.p)}</i>${esc(w.m)}${extraMark(h)}</span></button>${seen.size===l.length?`<div class="wbtn">${NEXT}</div>`:""}`);
    if(seen.size===l.length){await press("[data-next]");if(t===tok)done()}}});onTap=null},
 /* hear it (or read it), then tap the right picture */
 async find(s,t){const[,l,how="a",ask]=s,q=how==="o"?[...l]:shuffle(l),eyes=how!=="a",rest=i=>!eyes&&items.some(j=>j!==i&&!j.mute&&j!==me&&same(i.id,j.id))?tagFor(i,`<b lang="zh">${esc(wordOf(i.id))}</b>`):tagFor(i,"","hush");items.forEach(rest);let n=0;
  for(const id of q){const h=wordOf(id),w=info(h);let tries=0;want=[id];
   const show=(m="",c="")=>card(`<p class="wgoal">${esc(ask||(eyes?"Read it, then tap the picture":"Listen, then tap the picture"))}<i>${n}/${q.length}</i></p><div class="wfind">${eyes?`<b lang="zh" class="big">${esc(h)}</b>`:""}${eyes&&!tries?"":`<button class="wplay" data-ear aria-label="Play again">${EAR}</button>`}</div>${m?`<p class="wmsg ${c}">${m}</p>`:""}`);
   const hear=()=>{return APP.say(h)};show();if(!eyes)hear();talk.onclick=e=>{if(e.target.closest("[data-ear]"))hear()};
   await new Promise(done=>{onTap=i=>{if(!alive(t))return;walkBy(i);if(i.id===id||eyes&&same(i.id,id)){onTap=null;n++;i.jump=1;hear();if(!tries)APP.learn(h,true,eyes?"s":"a");confetti(i.g.position.x,i.g.position.y+1.2,i.g.position.z+.4);tagFor(i,`<b lang="zh">${esc(h)}</b>`,"got");
      card(`<p class="wgoal">Yes!<i>${n}/${q.length}</i></p><div class="wword"><b lang="zh">${esc(h)}</b><span><i class="py">${esc(w.p)}</i>${esc(w.m)}</span></div>`,"good");setTimeout(()=>{rest(i);done()},1250)}
     
     else{i.shake=1;if(!tries)APP.learn(h,false,eyes?"s":"a");tries++;const x=info(wordOf(i.id));show(`That one is <b lang="zh">${esc(x.h||wordOf(i.id))}</b>, ${esc(short(x.m||""))}. Try again.`,"bad");if(!eyes||tries>0)setTimeout(()=>alive(t)&&onTap&&hear(),500)}}});
   if(!alive(t))return}talk.onclick=null},
 /* pick a reply, a picture or a time. first option is right */
 async pick(s,t){bare();const o=s[1],opt=shuffle(o.opts.map((x,i)=>({x,ok:!i}))),k=o.who,a=speaker(k),v=o.v==="m"?"m:":CAST[k]?.[1]||"";let tries=0;ans=opt.findIndex(x=>x.ok);
  const isPic=x=>x.clock||x.pic||x.svg,art=x=>x.clock?`<svg viewBox="0 0 100 100">${DRAW.clock(50,50,46,x.clock[0],x.clock[1])}</svg>`:x.svg?`<svg viewBox="0 0 100 66">${FLAG[x.svg]()}</svg>`:`<svg viewBox="0 0 100 100">${artOf(x.pic)}</svg>`;
  card(`${o.goal?`<p class="wgoal">${esc(o.goal)}</p>`:""}${o.line?`<div class="wask">${k?face(k):""}<div class="wmid">${o.deaf?"":zh(o.line)}<p class="en">${o.deaf?"Listen first.":esc(lineOf(o.line).m)}</p></div><button class="alt wear" data-ear aria-label="Play again">${EAR}</button></div>`:""}
   <div class="wopts ${isPic(o.opts[0])?"pics":""}">${opt.map(({x},i)=>`<button class="wopt" data-i="${i}">${typeof x==="string"?`<span ${/[\u4e00-\u9fff]/.test(x)?'lang="zh"':""}>${esc(x)}</span>`:art(x)+(x.t?`<span ${/[\u4e00-\u9fff]/.test(x.t)?'lang="zh"':""}>${esc(x.t)}</span>`:"")}</button>`).join("")}</div>`,"wq");
  const hear=()=>{if(!o.line)return;if(a)a.talk=1;return APP.say(v+o.line).then(()=>{if(a)a.talk=0})};hear();$("[data-ear]",talk)?.addEventListener("click",hear);
  for(;;){const b=await press(".wopt");if(!alive(t))return;const{x,ok}=opt[b.dataset.i],h=typeof x==="string"?x:"";
   const mean=h&&/[\u4e00-\u9fff]/.test(h)?`<small><i class="py">${esc(lineOf(h).p)}</i>${esc(lineOf(h).m)}</small>`:"";if(mean&&!b.querySelector("small"))b.insertAdjacentHTML("beforeend",mean);
   if(ok){b.classList.add("ok");if(me)confetti(me.g.position.x,1.6,me.g.position.z);if(o.word)APP.learn(o.word,!tries,o.deaf?"a":"s");$$(".wopt",talk).forEach(z=>z.disabled=true);if(h&&/[\u4e00-\u9fff]/.test(h))APP.say(h);else if(o.after)APP.say(o.after);
     talk.insertAdjacentHTML("beforeend",`${o.why?`<p class="wmsg good">${esc(o.why)}</p>`:""}<div class="wbtn">${NEXT}</div>`);talk.scrollTop=1e4;await press("[data-next]");if(a)a.talk=0;return}
   tries++;b.classList.add("no");b.disabled=true;if(h&&/[\u4e00-\u9fff]/.test(h))APP.say(h)}},
 async order(s,t){bare();const v=s[1].split(" "),h=v.join("")+(s[3]||"。"),m=s[2],mix=()=>{let a;do a=shuffle(v.map((x,i)=>i));while(v.length>1&&a.map(i=>v[i]).join("")===v.join(""));return a};
  for(;;){card(`<p class="wgoal">Build it: ${esc(m)}</p><div class="wslot" aria-label="Your sentence"></div><div class="wbank">${mix().map(i=>`<button class="wtile" lang="zh" data-t="${i}">${esc(v[i])}</button>`).join("")}</div>`,"wq");
   const slot=$(".wslot",talk),bank=$(".wbank",talk);await new Promise(r=>{talk.onclick=e=>{const b=e.target.closest(".wtile");if(!b)return;(b.parentNode===slot?bank:slot).append(b);APP.say(v[b.dataset.t]);if(!bank.children.length){talk.onclick=null;r()}}});if(!alive(t))return;
   const ok=$$(".wtile",slot).map(b=>v[b.dataset.t]).join("")===v.join("");slot.classList.add(ok?"ok":"no");await wait(ok?500:300);if(!alive(t))return;
   if(ok){if(me)confetti(me.g.position.x,1.6,me.g.position.z);APP.say(h);talk.insertAdjacentHTML("beforeend",`<div class="wdone">${zh(h)}</div><div class="wbtn">${NEXT}</div>`);bank.remove();await press("[data-next]");return}
   talk.insertAdjacentHTML("beforeend",`<p class="wmsg bad">${esc(s[4]||"Not quite. Who comes first, then when, then the action.")}</p><div class="wbtn"><button class="go" data-next>Try again</button></div>`);await press("[data-next]");if(!alive(t))return}},
 /* two pictures that make a third word */
 async fuse(s,t){for(const[a,b,r]of s[1]){const w=info(r);let got=[];want=[a,b];for(const i of items)tagFor(i,"","hush");
   const show=(m="",c="")=>card(`<p class="wgoal">Tap the two parts that make “${esc(short(w.m))}”</p><div class="wfuse">${[0,1].map(k=>`<span lang="zh">${got[k]||"?"}</span>`).join("<i>+</i>")}<i>=</i><svg viewBox="0 0 100 100">${artOf(r)}</svg></div>${m?`<p class="wmsg ${c}">${m}</p>`:""}`);show();
   await new Promise(done=>{onTap=i=>{const h=wordOf(i.id);walkBy(i);i.jump=1;APP.say(h);got.push(h);show();if(got.length<2)return;const ok=(got[0]===a&&got[1]===b)||(got[0]===b&&got[1]===a);
     if(!ok){i.shake=1;const g=got.join(" + ");got=[];return show(`${g} doesn't make it. Try again.`,"bad")}onTap=null;got=[a,b];confetti(i.g.position.x,i.g.position.y+1.2,i.g.position.z+.4,40);
     card(`<div class="wfuse"><span lang="zh">${a}</span><i>+</i><span lang="zh">${b}</span><i>=</i><svg viewBox="0 0 100 100">${artOf(r)}</svg></div><div class="wword"><b lang="zh">${r}</b><span><i class="py">${esc(w.p)}</i>${esc(w.m)}</span></div><div class="wbtn">${NEXT}</div>`);setTimeout(()=>alive(t)&&APP.say(r),700);press("[data-next]").then(done)}});if(!alive(t))return}},
 async enter(s,t){for(const k of s[1]){const i=items.find(x=>x.id===k);if(i){i.g.visible=true;i.mute=0;i.drop=1}if(i?.el)i.el.hidden=false;await wait(calm?80:260)}},
 async tree(s,t){await treeGame(t)},
 async photo(s,t){await photo(t,s[1],s[2])}
};
function walkBy(i){if(!me||!T3)return;const x=i.g.position.x;me.m.scale.x=x<me.g.position.x?-1:1;goTo(x+(x>me.g.position.x?-1:1),1.9)}

/* ---------- playing a story ---------- */
function stageFor(a){const list=a.put.map(id=>({id,key:"p:"+(CAST[id]?CAST[id][0]:id),art:artOf(id)}));eye=null;
  if(!T3){flatStage(a.set,list)}else{theatre(a.set);items=layout(list).map(o=>stand(o));player(portrait()?-1.4:-3,1.9,1.3);me.z0=1.7;me.z1=2.4}
  for(const i of items)if(a.later?.includes(i.id)){i.g.visible=false;i.mute=1;if(i.el)i.el.hidden=true}}
const curtain=async shut=>{curt.classList.toggle("shut",shut);await wait(calm?30:760)};
const actsDone=n=>APP.P.story?.[n]?.a||0;
async function play(n,at=0){const st=STORY.find(s=>s.n===n);if(!st)return;const t=++tok;onTap=null;game.hidden=true;talk.hidden=true;dock.hidden=true;hud.hidden=false;
  for(let i=at;i<st.acts.length;i++){const a=st.acts[i];APP.hush();await curtain(true);if(!alive(t))return;talk.hidden=true;stageFor(a);$(".whud b",root).textContent=a.title;$(".wbar i",root).style.width="0";
   playbill(`<span class="wsmall">${esc(st.title)}, act ${i+1} of ${st.acts.length}</span><h2>${esc(a.title)}</h2><p>${esc(a.about)}</p><button class="go" data-open>Open the curtain</button>`);
   await new Promise(r=>$("[data-open]",curt).onclick=r);if(!alive(t))return;playbill("");await curtain(false);if(!alive(t))return;
   for(let k=0;k<a.steps.length;k++){const s=a.steps[k];$(".wbar i",root).style.width=100*k/a.steps.length+"%";onTap=null;talk.onclick=null;await STEP[s[0]](s,t);if(!alive(t))return}
   $(".wbar i",root).style.width="100%";APP.story(n,i+1,i+1===st.acts.length);APP.hush();talk.hidden=true;await curtain(true);if(!alive(t))return;
   const w=[...new Set(a.steps.flatMap(s=>s[0]==="meet"||s[0]==="find"?s[1]:[]).map(wordOf))].filter(h=>info(h).p),end=i+1===st.acts.length;
   playbill(`<span class="wsmall">${end?"The end":"Act "+(i+1)+" done"}</span><h2>${end?esc(st.end||"What a show!"):"You used "+w.length+" words"}</h2><div class="wgot">${w.map(h=>`<button data-say="${esc(h)}" lang="zh">${esc(h)}</button>`).join("")}</div><button class="go" data-open>${end?"Back to the lobby":"Next: "+esc(st.acts[i+1].title)}</button>${end?`<button class="alt" data-drill>Test me on Unit ${n<5?n:"1 to 4"}</button>`:'<button class="alt" data-lob>Stop here for now</button>'}`);
   const b=await new Promise(r=>{curt.onclick=e=>{const b=e.target.closest("[data-open],[data-lob],[data-drill]");if(b){curt.onclick=null;r(b)}}});if(!alive(t))return;playbill("");
   if("drill"in b.dataset)return APP.go("practice");if(end||"lob"in b.dataset)return APP.go("lobby")}}
const playbill=h=>{$(".wbill",root).innerHTML=h;$(".wbill",root).hidden=!h;$(".wbill .go",root)?.focus({preventScroll:true})};

/* ---------- the street of gates ---------- */
let gates=[],nearGate=-1;
function street(){const t=++tok;talk.hidden=true;game.hidden=true;hud.hidden=true;dock.hidden=false;onTap=null;playbill("");eye=null;nearGate=-1;
  if(!T3){items=[];cv.style.background="#4d0613";tags.innerHTML=`<div class="flatlob">${STORY.map((s,i)=>`<button class="pick" data-gate="${i}"><i lang="zh">${s.zh[0]}</i><b>${esc(s.title)}</b><span>${esc(s.blurb)}</span></button>`).join("")}</div>`;tags.onclick=e=>{const b=e.target.closest("[data-gate]");if(b)showGate(+b.dataset.gate)};curtain(false);return}
  tags.onclick=null;wipe();lob=true;const c=0x2a030a;scene.background=new THREE.Color(0x3a0510);scene.fog=new THREE.Fog(0x4d0613,16,34);
  const back=flat(null,64,20,{t:false,a:0,fog:false});back.material.color.set(0x3a0510);back.position.set(0,8.6,-11);set.add(back);paint("sky",skyArt(),3200,1000,2048,640).then(x=>{back.material.map=x;back.material.color.set(0xffffff);back.material.opacity=1;back.material.needsUpdate=true});
  const f=new THREE.Mesh(new THREE.PlaneGeometry(64,18),new THREE.MeshBasicMaterial({color:0x5e0918}));f.rotation.x=-Math.PI/2;f.position.z=3.6;set.add(f);
  const m=new THREE.MeshBasicMaterial({color:0x4a0612});for(let r=0;r<7;r++){const p=new THREE.Mesh(new THREE.PlaneGeometry(64,.06),m);p.rotation.x=-Math.PI/2;p.position.set(0,.006,-3.6+r*1.4);set.add(p);for(let i=-15;i<16;i++){const q=new THREE.Mesh(new THREE.PlaneGeometry(.06,1.4),m);q.rotation.x=-Math.PI/2;q.position.set(i*2.1+(r%2?1.05:0),.006,-2.9+r*1.4);if(Math.abs(q.position.x)<17)set.add(q)}}
  box(40,.5,.6,0x6d0a1a,0,.25,-3.2);box(40,2.6,.3,0xb3122a,0,1.7,-3.35);box(40,.22,.8,c,0,3.05,-3.3);
  gates=STORY.map((s,i)=>gate(s,(i-2)*4.7,i));
  player(P0(),2.1,1.6);me.z0=.3;me.z1=3.4;span=10.8;for(let x=-11.75;x<12;x+=4.7)lantern3(x,4.6,-1.6,.75,1);
  view={x:0,y:2.05,z:0,w:portrait()?6.3:Math.min(24,13),h:5.6,tilt:.12};
  $$("[data-spot]",dock).forEach(b=>b.setAttribute("aria-pressed","false"));curtain(false)}
const P0=()=>{const i=STORY.findIndex(s=>s.n===(APP.P.last||0));return i<0?0:(i-2)*4.7};
function gate(s,x,i){const g=new THREE.Group(),big=s.n===5?1.12:1;g.position.set(x,0,-2.7);g.scale.setScalar(big);set.add(g);
  const M=c=>new THREE.MeshLambertMaterial({color:c}),add=(geo,mat,px,py,pz)=>{const m=new THREE.Mesh(geo,mat);m.position.set(px,py,pz);g.add(m);return m};
  add(new THREE.BoxGeometry(3.7,3.5,.5),M(0xc4142d),0,1.75,-.2);
  add(new THREE.TorusGeometry(1.3,.13,10,40),M(0xffc845),0,1.62,.12);
  const disc=add(new THREE.CircleGeometry(1.26,40),new THREE.MeshBasicMaterial({color:0x4d0613}),0,1.62,.1);paint("gate"+s.n,gateArt(s),200,200,512,512).then(t=>{disc.material.map=t;disc.material.color.set(0xffffff);disc.material.needsUpdate=true});
  const ring=add(new THREE.RingGeometry(1.08,1.25,40,1,0,4.9),new THREE.MeshBasicMaterial({color:s.glow,transparent:true,opacity:.85}),0,1.62,.13);ring.rate=.5+i*.1;(set.spin=set.spin||[]).push(ring);const r2=add(new THREE.RingGeometry(.98,1.04,40,1,0,4),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6}),0,1.62,.135);r2.rate=-.8;set.spin.push(r2);
  for(const k of[-1.72,1.72])add(new THREE.CylinderGeometry(.14,.14,3.7,10),M(0x8f0b20),k,1.85,.15);
  /* roof with lifted corners */
  const sh=new THREE.Shape();sh.moveTo(-2.45,.25);sh.quadraticCurveTo(-1.5,.1,-1.15,.95);sh.lineTo(1.15,.95);sh.quadraticCurveTo(1.5,.1,2.45,.25);sh.quadraticCurveTo(2.3,-.12,1.9,-.12);sh.lineTo(-1.9,-.12);sh.quadraticCurveTo(-2.3,-.12,-2.45,.25);
  const rf=add(new THREE.ExtrudeGeometry(sh,{depth:.9,bevelEnabled:false}),M(0x2a030a),0,3.55,-.55);add(new THREE.BoxGeometry(2.5,.12,.98),M(0xffc845),0,4.52,-.1);
  const sign=add(new THREE.PlaneGeometry(1.9,.62),new THREE.MeshBasicMaterial({color:0x2a030a}),0,3.3,.36);paint("sign"+s.n,`<rect width="190" height="62" rx="8" fill="#2a030a" stroke="#ffc845" stroke-width="5"/>`+DRAW.T(95,45,38,s.zh,"#ffc845"),190,62,380,124).then(t=>{sign.material.map=t;sign.material.color.set(0xffffff);sign.material.needsUpdate=true});
  const w=s.n<5?APP.WORDS.filter(w=>w.u===s.n):APP.EXAM(),lit=Math.max(.06,APP.ready(w)/100);for(const k of[-2.05,2.05]){const l=lantern3(x+k*big,3.05*big,-1.9,.62,lit)}
  const spots=s.beside||[];spots.forEach((h,k)=>{const c=stand({id:"deco",key:"p:"+h,art:artOf(h),x:x+(k?1.75:-1.75),z:-1.35,size:1.05});c.mute=1;items.push(c)});
  const it={id:"gate"+i,gate:i,g,m:disc,hit:disc,x,h:3,seed:0,jump:0,shake:0,drop:0,talk:0,y:0,tagY:0,free:1};items.push(it);tagFor(it,`<b>${s.n<5?"Unit "+s.n:"Daily life"}</b><span>${esc(s.title)}</span>`,"gate");it.tagY=.3;return it}
function streetTick(t){if(!me)return;const x=me.g.position.x;let n=-1;gates.forEach((g,i)=>{if(Math.abs(g.x-x)<1.9)n=i});if(n!==nearGate){nearGate=n;$$("[data-spot]",dock).forEach((b,i)=>b.setAttribute("aria-pressed",i===n));gates.forEach((g,i)=>g.tag&&(g.tag.hidden=i===n));const s=STORY[n],b=$(".wenter",dock);b.hidden=!s;if(s){const d=actsDone(s.n);b.innerHTML=`<span><b>${esc(s.title)}</b><small>${esc(s.blurb)}</small></span><em>${!s.acts.length?"Look":d?d>=s.acts.length?"Play again":"Carry on":"Enter"}</em>`}}}
function showGate(i){const s=STORY[i],d=actsDone(s.n),nx=d>=s.acts.length?0:d;
  card(`<div class="wacts"><div class="row"><h2>${esc(s.title)}</h2><button class="alt wx2" data-x aria-label="Close">Close</button></div><p class="en">${esc(s.blurb)}</p><div class="wlist">${s.acts.map((a,k)=>`<button data-act="${k}" class="${k<d?"done":k===nx?"now":""}"><i>${k<d?"✓":k+1}</i><b>${esc(a.title)}</b><span>${esc(a.about)}</span></button>`).join("")}</div><div class="wbtn">${s.n<5?`<button class="alt" data-les="${s.n}">Lessons</button>`:""}${s.acts.length?`<button class="go" data-act="${nx}">${d&&nx?"Carry on":"Start"}</button>`:""}</div></div>`,"tall");
  dock.hidden=true;talk.onclick=e=>{const b=e.target.closest("button");if(!b)return;if("x"in b.dataset){talk.hidden=true;dock.hidden=false;talk.onclick=null}else if(b.dataset.les){talk.onclick=null;APP.go("unit-"+b.dataset.les+"a")}else if(b.dataset.act){talk.onclick=null;enter(i,+b.dataset.act)}}}
async function enter(i,act){const s=STORY[i];APP.P.last=s.n;APP.save();talk.hidden=true;dock.hidden=true;pendingAct=act;
  if(T3&&me&&!calm){goTo(gates[i].x,.3);const t=tok;view={...view,w:2.6,h:2.8,y:1.7,z:-2.4};confetti(gates[i].x,2,-1.6,30);await wait(750);if(t!==tok)return}APP.go("story-"+s.n)}
let pendingAct=null;

/* ---------- getting on and off the page ---------- */
function build(){root=document.createElement("div");root.id="world";root.hidden=true;root.innerHTML=`<canvas id="wcv"></canvas><div class="wtags"></div>
  <div class="whud" hidden><button class="wback" aria-label="Back to the lobby"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div><b></b><div class="wbar"><i></i></div></div><button class="wpy" aria-pressed="true">Pinyin</button></div>
  <div class="wtalk" hidden aria-live="polite"></div><div class="wgame" hidden></div>
  <div class="wdock" hidden><button class="wenter" hidden></button><div class="wspots" role="group" aria-label="Walk to a gate">${STORY.map((s,i)=>`<button data-spot="${i}" aria-label="${esc(s.title)}"><span lang="zh">${s.n<5?"一二三四"[s.n-1]:"日"}</span></button>`).join("")}</div>
  <div class="wquick"><button data-to="mock">Mock test</button><button data-to="practice">Practice drills</button></div></div>
  <div class="wcurt"><div class="l"></div><div class="r"></div><div class="wbill" hidden></div></div>`;
  document.body.append(root);cv=$("#wcv");tags=$(".wtags",root);talk=$(".wtalk",root);game=$(".wgame",root);hud=$(".whud",root);dock=$(".wdock",root);curt=$(".wcurt",root);
  $(".wback",root).onclick=()=>APP.go("lobby");$(".wpy",root).onclick=e=>{APP.P.py=!APP.P.py;APP.save();root.classList.toggle("nopy",!APP.P.py);e.target.setAttribute("aria-pressed",APP.P.py)};
  dock.onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.to)return APP.go(b.dataset.to);if(b.dataset.spot){return goTo(gates[+b.dataset.spot].x,2.1)}if(b.classList.contains("wenter")&&nearGate>=0)showGate(nearGate)};
  root.addEventListener("click",e=>{const b=e.target.closest("[data-say],[data-bit]");if(b)APP.say(b.dataset.say||b.dataset.bit)});
  try{if(self.NO3D||!self.THREE)throw 0;R=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:"high-performance"});R.setPixelRatio(Math.min(devicePixelRatio||1,2))}catch{T3=false;root.classList.add("flat");return}
  scene=new THREE.Scene;cam=new THREE.PerspectiveCamera(38,1,.1,80);ray=new THREE.Raycaster;lit();makeBits();set=new THREE.Group;scene.add(set);
  cv.addEventListener("webglcontextlost",e=>{e.preventDefault();cancelAnimationFrame(raf)});cv.addEventListener("webglcontextrestored",()=>{tex.clear();on&&location.reload()});
  let down=null;cv.style.touchAction="none";
  cv.addEventListener("pointerdown",e=>{down={x:e.clientX,y:e.clientY,t:performance.now()};const i=hit(e.clientX,e.clientY);held={x:e.clientX,y:e.clientY,floor:!i&&lob};cv.setPointerCapture?.(e.pointerId)});
  cv.addEventListener("pointermove",e=>{if(held){held.x=e.clientX;held.y=e.clientY;if(lob&&down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>14)held.floor=true}});
  const up=e=>{if(!down)return;const moved=Math.hypot(e.clientX-down.x,e.clientY-down.y),i=moved<14&&hit(e.clientX,e.clientY);held=null;down=null;if(e.type==="pointercancel")return;
    if(i&&lob){if(i.gate!==undefined){const g=i.gate;goTo(i.x,1.2,()=>showGate(g))}return}if(i)return tap(i);const p=floorAt(e.clientX,e.clientY);if(p&&(lob||onTap||talk.hidden))goTo(p.x,p.z)};
  cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
  addEventListener("resize",()=>{size()});
  addEventListener("keydown",e=>{if(!on||/INPUT|TEXTAREA/.test(e.target.tagName))return;keys[e.key]=1;if(e.key==="Enter"&&lob&&nearGate>=0&&talk.hidden&&e.target===document.body)showGate(nearGate);if(/^Arrow/.test(e.key))e.preventDefault()});addEventListener("keyup",e=>{delete keys[e.key]});addEventListener("blur",()=>{for(const k in keys)delete keys[k]});
}
function show(what,n){if(!root)build();const first=!on;on=true;root.hidden=false;document.body.classList.add("inworld");root.classList.toggle("nopy",!APP.P.py);$(".wpy",root).setAttribute("aria-pressed",APP.P.py);
  if(T3){size();if(first){last=performance.now();frame=0;cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)}}
  if(what==="lobby")street();else{let a=pendingAct;pendingAct=null;if(a===null){const s=STORY.find(x=>x.n===n);a=actsDone(n);if(!s||!s.acts.length)return APP.go("lobby");if(a>=s.acts.length)a=0}play(n,a)}}
function hide(){if(!on)return;on=false;tok++;onTap=null;cancelAnimationFrame(raf);root.hidden=true;document.body.classList.remove("inworld");talk.innerHTML="";playbill("")}

/* ---------- the family tree on the wall ---------- */
const TREE=[["father's side",["爷爷","奶奶"],["伯伯","叔叔","姑姑"]],["mother's side",["外公","外婆"],["舅舅","阿姨"]]],HOME=[["爸爸","妈妈"],["哥哥","姐姐","我","弟弟","妹妹"]];
async function treeGame(t){const all=[...TREE.flatMap(s=>[...s[1],...s[2]]),...HOME.flat()].filter(h=>h!=="我"),q=shuffle(all),slot=h=>`<button class="tslot ${h==="我"?"in":""}" data-h="${h}">${h==="我"?`<svg viewBox="10 4 80 96">${KIN.我}</svg>`:`<svg viewBox="10 4 80 96"></svg>`}<b lang="zh">${h}</b></button>`;
  talk.hidden=true;game.hidden=false;game.innerHTML=`<div class="tree"><div class="thand"></div><div class="tsides">${TREE.map(s=>`<div class="tside"><small>${s[0]}</small><div class="tr">${s[1].map(slot).join("")}</div><div class="tr kids">${s[2].map(slot).join("")}</div></div>`).join("")}</div><div class="tr mid">${HOME[0].map(slot).join("")}</div><div class="tr kids">${HOME[1].map(slot).join("")}</div></div>`;
  const hand=$(".thand",game);let n=0;
  for(const h of q){if(!alive(t))return;const w=info(h);let miss=0;const show=m=>hand.innerHTML=`<svg viewBox="10 4 80 96">${KIN[h]}</svg><div><p class="wgoal">Where does this photo go?<i>${n}/${q.length}</i></p><p class="${m?"wmsg bad":"wsay"}">${m||esc(short(w.m)[0].toUpperCase()+short(w.m).slice(1))+(/\(/.test(w.m)?", "+esc(w.m.match(/\((.*?)\)/)[1]):"")}</p></div><button class="wplay" data-say="${h}" aria-label="Play">${EAR}</button>`;show("");APP.say(h);
   await new Promise(r=>{game.onclick=e=>{const b=e.target.closest(".tslot");if(!b||b.classList.contains("in"))return;if(b.dataset.h===h){n++;$("svg",b).innerHTML=KIN[h];b.classList.add("in");if(!miss&&APP.W[h])APP.learn(h,true,"s");APP.say(h);game.onclick=null;setTimeout(r,700)}else{miss++;if(miss===1&&APP.W[h])APP.learn(h,false,"s");b.classList.remove("no");void b.offsetWidth;b.classList.add("no");show(`That frame says <b lang="zh">${b.dataset.h}</b>, ${esc(info(b.dataset.h).m)}.`)}}})}
  if(!alive(t))return;hand.innerHTML=`<div><p class="wgoal">The whole family is on the wall!</p><p class="wsay">Tap anyone to hear them. The gold frames are extra, not in your slides.</p></div><button class="go" data-next>Next</button>`;$$(".tslot",game).forEach(b=>{if(EXTRA[b.dataset.h])b.classList.add("gold")});
  await new Promise(r=>game.onclick=e=>{if(e.target.closest("[data-next]"))return r();const b=e.target.closest(".tslot");if(b)APP.say(b.dataset.h)});game.onclick=null;game.hidden=true}
async function photo(t,cap,cnt){card(`<p class="wsay">Everyone is ready. Count to three, then take the photo.</p><div class="wbtn"><button class="go" data-next>一、二、三！</button></div>`);await press("[data-next]");if(!alive(t))return;talk.hidden=true;hud.hidden=true;if(me&&T3)goTo(0,1.7);await APP.say(cnt);if(!alive(t))return;if(me&&T3){me.m.position.y=me.h*.51;me.m.rotation.z=0}
  for(const i of items)i.jump=0;let u="";if(T3){const p={...pad},s=me.g.visible;R.render(scene,cam);const X=[],Y=[];for(const i of[...items,me]){const v=V(),q=i.g.position;v.set(q.x,q.y+i.h+.35,q.z).project(cam);X.push(v.x);Y.push(v.y);v.set(q.x,q.y-.2,q.z).project(cam);Y.push(v.y)}
    const w=cv.width,h=cv.height,x0=Math.max(0,(Math.min(...X)-.28+1)/2*w),x1=Math.min(w,(Math.max(...X)+.28+1)/2*w),y0=Math.max(0,(1-Math.max(...Y))/2*h-h*.03),y1=Math.min(h,(1-Math.min(...Y))/2*h+h*.01),c=canvas(x1-x0|0,y1-y0|0);c.getContext("2d").drawImage(cv,x0,y0,x1-x0,y1-y0,0,0,c.width,c.height);u=c.toDataURL("image/jpeg",.9)}hud.hidden=false;
  const f=document.createElement("div");f.className="wflash";root.append(f);setTimeout(()=>f.remove(),900);for(const i of items){i.jump=1}
  game.hidden=false;game.innerHTML=`<div class="wphoto"><figure>${u?`<img src="${u}" alt="Everyone together on the steps">`:`<div class="flatfam">${items.map(i=>`<svg viewBox="0 0 100 100">${i.art}</svg>`).join("")}</div>`}<figcaption>${zh(cap)}<span>${esc(lineOf(cap).m)}</span></figcaption></figure><button class="go" data-next>Next</button></div>`;APP.say(cap);
  await new Promise(r=>game.onclick=e=>{if(e.target.closest("[data-next]"))r()});game.onclick=null;game.hidden=true}
return{show,hide,get items(){return items},get state(){return{tok,on,T3,lob,near:nearGate,fps:slow,ans,want}},tap:id=>tap(items.find(i=>i.id===id)),goTo,showGate,info:()=>R&&R.info.render,get me(){return me}}
})();
