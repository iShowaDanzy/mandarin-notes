"use strict";
/* The five stories. Every line said on stage is either a sentence from the units, or built here with X()
   from words in the units. EXTRA words are not in the slides and never go into the drills or the mock. */
const EXTRA={
"伯伯":{h:"伯伯",p:"bóbo",m:"uncle (dad's older brother)"},"叔叔":{h:"叔叔",p:"shūshu",m:"uncle (dad's younger brother)"},"姑姑":{h:"姑姑",p:"gūgu",m:"aunt (dad's sister)"},"舅舅":{h:"舅舅",p:"jiùjiu",m:"uncle (mum's brother)"},"阿姨":{h:"阿姨",p:"āyí",m:"aunt (mum's sister)"}};
/* X("我 wǒ|是 shì|学生 xuésheng|。","I am a student.") adds a line with its pinyin */
const LINES={};
const X=(t,m)=>{const seg=t.split("|").map(b=>{const i=b.indexOf(" ");return i<0?[b,""]:[b.slice(0,i),b.slice(i+1)]}),h=seg.map(s=>s[0]).join("");
  let p="";for(const[z,q]of seg)p+=q?(p&&!/\s$/.test(p)?" ":"")+q:({"。":".","？":"?","！":"!","，":",","、":","}[z]||z);p=p.trim();p=p[0].toUpperCase()+p.slice(1);SEG[h]=seg;LINES[h]={h,p,m};return h};

/* ---------- painted sets ---------- */
const SETS={},skyArt=()=>{const{R,O,E,F,L,moon,star}=DRAW,N=[];let s=R(0,0,3200,1000,"#2a030a")+`<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22020a"/><stop offset=".55" stop-color="#5c0a1c"/><stop offset="1" stop-color="#a3182f"/></linearGradient></defs>`+R(0,0,3200,1000,"url(#g)");
  for(let i=0;i<150;i++)s+=O((i*397)%3200,(i*211)%560,1.5+i%3,"#ffd9d2",'opacity=".7"');
  s+=O(1810,430,92,"#ffe7a8")+O(1810,430,130,"#ffe7a8",'opacity=".14"')+O(1810,430,180,"#ffe7a8",'opacity=".08"');
  const hill=(y,a,k,h)=>{let d=`M0 1000V${y}`;for(let x=0;x<=3200;x+=100)d+=`L${x} ${(y-Math.abs(Math.sin(x/k)*h)-Math.abs(Math.sin(x/(k*.37)))*h*.4).toFixed(0)}`;return F(d+"V1000Z",a)};
  s+=hill(700,"#4d0613",420,220)+hill(770,"#3a0510",290,130);
  const pag=(x,y,k)=>{let g="";for(let i=0;i<5;i++){const w=(150-i*22)*k,yy=y-i*58*k;g+=R(x-w*.36,yy-44*k,w*.72,46*k,"#2a030a")+F(`M${x-w*.75} ${yy-34*k}Q${x-w*.4} ${yy-42*k} ${x-w*.3} ${yy-66*k}H${x+w*.3}Q${x+w*.4} ${yy-42*k} ${x+w*.75} ${yy-34*k}Z`,"#1b0207");for(const q of[-.18,0,.18])g+=R(x+q*w-5*k,yy-26*k,10*k,18*k,"#ffc845")}return g+L(`M${x} ${y-300*k}V${y-350*k}`,"#ffc845",5*k)};
  s+=pag(520,790,1.25)+pag(2720,800,1.05)+pag(1520,760,.7);
  for(let i=0;i<34;i++){const x=i*98+(i*37)%40,h=50+(i*53)%70;s+=R(x,800-h,84,h+200,i%2?"#1f0208":"#2a030a")+F(`M${x-12} ${800-h}Q${x+18} ${790-h} ${x+22} ${772-h}H${x+62}Q${x+66} ${790-h} ${x+96} ${800-h}Z`,"#160106");for(let k=0;k<2;k++)if((i+k)%3)s+=R(x+16+k*32,815-h,16,20,"#ffc845",2,'opacity=".85"')}
  return s};
const gateArt=s=>{const{R,O,E,F,L,G,T,sun,moon,star,tree,clock,PIC,who,lan}=DRAW,at=(h,x,y,k)=>G(x,y,k,(KIN[h]||PIC[h])),sky=(a,b)=>`<defs><radialGradient id="q" cy=".35"><stop stop-color="${b}"/><stop offset="1" stop-color="${a}"/></radialGradient></defs>`+R(0,0,200,200,"url(#q)");
  return{1:()=>sky("#b3122a","#ff9d6b")+T(48,72,44,"字","#ffe7a8",'opacity=".8"')+T(158,64,34,"你","#ffe7a8",'opacity=".6"')+E(100,190,120,34,"#6d0a1a")+at("老师",20,76,1.02)+at("我",92,80,.98),
  2:()=>sky("#7a0a1c","#8fd3ea")+E(100,196,130,40,"#2a9d78")+at("朋友",28,54,1.42),
  3:()=>sky("#4d0613","#ffc845")+clock(100,84,58,2,30)+E(100,200,120,30,"#8f0b20")+at("今天",12,128,.6)+at("星期一",128,128,.6),
  4:()=>sky("#8f0b20","#ffd9a0")+E(100,196,130,36,"#6d0a1a")+at("爷爷",2,56,.8)+at("奶奶",46,56,.8)+at("外公",88,56,.8)+at("外婆",128,56,.8)+at("爸爸",22,88,.86)+at("我",60,96,.84)+at("妈妈",98,88,.86),
  5:()=>R(0,0,100,200,"#8fd3ea")+R(100,0,100,200,"#2a1240")+sun(56,58,20,"#ffc845")+moon(142,56,20)+star(168,92,6)+star(120,96,5)+F("M0 150Q100 118 200 150V200H0Z","#c4142d")+F("M100 134V200H200V150Q150 134 100 134Z","#8f0b20")+at("我",56,88,.92)}[s.n]()};
{
const wall=(a,b,h="")=>{const{R,L}=DRAW;let s=R(0,0,2200,1100,a);for(let i=0;i<44;i++)s+=R(i*50,0,25,1100,b,0,'opacity=".5"');return s+h};
const win=(x,y,w,h,k)=>{const{R,L,sun,moon,star,F,O}=DRAW,sk={day:"#bfe8f5",dusk:"#ff9d6b",night:"#2a1240"}[k];return R(x-16,y-16,w+32,h+32,"#8f0b20",10)+R(x,y,w,h,sk)+(k==="night"?moon(x+w*.7,y+h*.3,h*.13)+star(x+w*.25,y+h*.25,10)+star(x+w*.4,y+h*.5,7):sun(x+w*.68,y+h*(k==="dusk"?.68:.3),h*.13,k==="dusk"?"#ffe7a8":"#ffc845"))+F(`M${x} ${y+h}V${y+h*.8}Q${x+w*.3} ${y+h*.62} ${x+w*.55} ${y+h*.8}T${x+w} ${y+h*.76}V${y+h}Z`,k==="night"?"#1b0207":k==="dusk"?"#a3182f":"#8ccf7e")+L(`M${x+w/2} ${y}V${y+h}M${x} ${y+h/2}H${x+w}`,"#8f0b20",10)};
const paint=(x,y,h)=>{const{R,G,T}=DRAW;return R(x-8,y-8,136,176,"#a8683c",4)+R(x,y,120,160,"#fff6e6")+T(x+60,y+108,82,h,"#c4142d")};
const scroll=(x,y,t)=>{const{R,T}=DRAW;return R(x,y,110,70+[...t].length*105,"#c4142d",4,'stroke="#ffc845" stroke-width="8"')+[...t].map((c,i)=>T(x+55,y+110+i*105,78,c,"#ffe7a8")).join("")};
const base=a=>DRAW.R(0,980,2200,120,a)+DRAW.R(0,968,2200,16,"#ffc845");
const plant=(x,s=1)=>{const{G,F,L,E}=DRAW;return G(x,975,s*2.6,F("M-20 0H20L14-34H-14Z","#c4142d")+[-34,-16,4,22,38].map(k=>L(`M0-34Q${k*.4}-70 ${k}-${88+k%7*3}`,"#2a9d78",7)+E(k,-92-k%7*3,8,15,"#2a9d78")).join(""))};
const sofa=x=>{const{R}=DRAW;return R(x,760,560,170,"#a3182f",40)+R(x-40,820,90,150,"#8f0b20",30)+R(x+510,820,90,150,"#8f0b20",30)+R(x+40,860,480,100,"#c4142d",24)+R(x+90,790,120,100,"#ffc845",20)+R(x+350,790,120,100,"#ffd9d2",20)};
const hills=(sky,h1,h2,g,x="")=>{const{R,F}=DRAW;return`<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>`+R(0,0,2200,1100,"url(#s)")+F("M0 860Q260 560 520 800T1040 760 1560 800 2200 720V1100H0Z",h1)+F("M0 940Q400 760 800 900T1500 880 2200 900V1100H0Z",h2)+x+R(0,1010,2200,90,g)};
const house=(x,y,w,h,a,t,k)=>{const{R,F,T}=DRAW;let s=R(x,y,w,h,a)+F(`M${x-40} ${y+10}Q${x+30} ${y-6} ${x+56} ${y-70}H${x+w-56}Q${x+w-30} ${y-6} ${x+w+40} ${y+10}Z`,"#4d0613")+R(x+w/2-36,y+h-130,72,130,"#4d0613",6);for(const q of[.14,.7])s+=R(x+w*q,y+50,w*.17,70,k?"#ffc845":"#fff6e6",4);return s+(t?R(x+w/2-50*[...t].length/2-10,y+34,50*[...t].length+20,66,"#2a030a",6,'stroke="#ffc845" stroke-width="5"')+T(x+w/2,y+84,46,t,"#ffc845"):"")};
const trees=(l,a)=>l.map(([x,s])=>DRAW.tree(x,1015,s*4,a)).join("");
const indoor=(k,o={})=>()=>wall(o.a||"#ffe3c4",o.b||"#ffd7b0",base(o.base||"#a8683c")+(o.x||"")+win(o.w1||560,300,300,300,k)+win(o.w2||1340,300,300,300,k)+(o.y?o.y():""));
Object.assign(SETS,{
 living:{top:"#ffe3c4",floor:"#c98a55",planks:0xb0733f,wall:indoor("day",{y:()=>scroll(1045,230,"家")+paint(940,430,"福").replace(/^/,"")+plant(500)+plant(1720)+sofa(820)})},
 home2:{top:"#ffd9c0",floor:"#b87848",planks:0xa3673a,wall:indoor("dusk",{a:"#ffd9c0",b:"#ffcaa8",y:()=>sofa(820)+paint(1040,420,"福")+plant(520)+plant(1700)})},
 court:{top:"#9fdcf0",floor:"#d8b48a",planks:0xc79f72,wall:()=>hills(["#8fd3ea","#fff1d6"],"#8ccf7e","#5fb58a","#d8b48a",house(700,720,360,300,"#c4142d","家")+house(1150,720,360,300,"#c4142d","")+trees([[560,1.2],[1640,1.3],[300,1],[1900,1]]))},
 bedroom:{top:"#ffe9d0",floor:"#c98a55",planks:0xb0733f,wall:indoor("day",{a:"#ffe9d0",b:"#ffdcb8",y:()=>{const{R,E}=DRAW;return R(800,700,600,60,"#8f0b20",20)+R(760,820,680,160,"#c4142d",24)+R(800,770,230,90,"#fff",26)+R(760,850,680,70,"#ffd9d2",20)+paint(1040,420,"早")+plant(1730)}})},
 town:{top:"#9fdcf0",floor:"#b9b1ad",planks:0xa79e9a,wall:()=>hills(["#8fd3ea","#fff6e0"],"#a7dba0","#8ccf7e","#b9b1ad",house(420,700,300,320,"#f08a24","")+house(760,640,340,380,"#c4142d","学校")+house(1140,690,300,330,"#2f7fae","")+house(1480,650,320,370,"#c4142d","")+trees([[380,1],[1840,1.1]]))},
 night:{top:"#2a1240",floor:"#7a4a2c",planks:0x693d22,wall:indoor("night",{a:"#8f3a46",b:"#83323f",base:"#5a2a1a",y:()=>sofa(820)+paint(1040,420,"晚")+plant(520)+plant(1700)})},
 forest:{top:"#9fdcf0",floor:"#7cc07a",lamps:[],wall:()=>hills(["#8fd3ea","#fff6e0"],"#5fb58a","#2a9d78","#7cc07a",trees([[420,1.3],[600,1.6],[780,1.2],[960,1.5],[1140,1.7],[1330,1.3],[1500,1.6],[1700,1.4],[1880,1.2]],"#1f7d5e"))},
 park:{top:"#9fdcf0",floor:"#8ccf7e",lamps:[],wall:()=>hills(["#8fd3ea","#fff1d6"],"#a7dba0","#8ccf7e","#8ccf7e",DRAW.E(1100,985,420,46,"#8fd3ea")+DRAW.E(1100,980,380,34,"#bfe8f5")+trees([[560,1.4],[700,1.1],[1500,1.2],[1650,1.5],[1850,1.2]]))},
 campus:{top:"#9fdcf0",floor:"#e3c9a4",planks:0xd3b78f,wall:()=>hills(["#8fd3ea","#fff6e0"],"#a7dba0","#8ccf7e","#e3c9a4",house(760,600,680,420,"#c4142d","学校")+trees([[560,1.4],[1640,1.4],[380,1],[1820,1]]))},
 fair:{top:"#ffb27a",floor:"#c98a6a",planks:0xb87a5b,wall:()=>{const{R,F,flagMY,flagCN,L}=DRAW;let x="";[[420,"#c4142d"],[760,"#2a9d78"],[1100,"#f08a24"],[1440,"#2f7fae"]].forEach(([a,c])=>{x+=R(a+20,800,280,215,"#8a5a3a")+R(a+10,860,300,30,"#ffe3c4");for(let i=0;i<8;i++)x+=F(`M${a+i*40} 720H${a+40+i*40}V800Q${a+20+i*40} 830 ${a+i*40} 800Z`,i%2?"#fff6e6":c)});x+=L("M0 470Q550 640 1100 520T2200 470","#8f0b20",8);for(let i=0;i<22;i++)x+=F(`M${60+i*98} ${545+Math.sin(i*.8)*18}h60l-30 60Z`,["#ffc845","#c4142d","#fff6e6","#2a9d78"][i%4]);return hills(["#ff9d6b","#ffe7a8"],"#d9614a","#b3122a","#c98a6a",x)}},
 works:{top:"#e8eef0",floor:"#a79e9a",planks:0x978e8a,lamps:[-4,4],wall:()=>{const{R,O,L}=DRAW,gear=(x,y,r,c)=>{let g="";for(let i=0;i<10;i++){const a=i*.628;g+=L(`M${(x+Math.cos(a)*r*.8).toFixed(0)} ${(y+Math.sin(a)*r*.8).toFixed(0)}L${(x+Math.cos(a)*r*1.18).toFixed(0)} ${(y+Math.sin(a)*r*1.18).toFixed(0)}`,c,r*.3)}return g+O(x,y,r,c)+O(x,y,r*.42,"#fff1d6")};return wall("#fff1d6","#ffe9c4",base("#8f0b20")+gear(700,470,130,"#f08a24")+gear(905,600,90,"#c4142d")+gear(1500,480,150,"#2f7fae")+gear(1290,620,80,"#ffc845")+win(990,300,220,240,"day")+R(560,800,1080,40,"#4d0613",10)+R(600,840,40,130,"#4d0613")+R(1560,840,40,130,"#4d0613"))}},
 clock:{top:"#ffb27a",floor:"#b87848",planks:0xa3673a,wall:()=>{const{R,F,clock}=DRAW;return hills(["#ff9d6b","#ffe7a8"],"#d9614a","#8f0b20","#b87848",R(920,430,360,600,"#c4142d")+F("M860 450Q940 430 960 330H1240Q1260 430 1340 450Z","#4d0613")+F("M1000 340L1100 220 1200 340Z","#4d0613")+clock(1100,620,140,10,10)+R(1050,850,100,180,"#4d0613",10)+house(480,740,300,290,"#a3182f","")+house(1420,740,300,290,"#a3182f","")+trees([[400,1],[1800,1]]))}},
 school:{top:"#fff1d6",floor:"#c98a55",planks:0xb0733f,lamps:[-4,4],wall:()=>{const{R,T}=DRAW;return wall("#fff1d6","#ffe9c4",base("#2a9d78")+R(640,250,920,460,"#a8683c",14)+R(664,274,872,412,"#1f5e4b",6)+T(1100,520,150,"中文","#fff6e6")+win(300,320,230,280,"day")+win(1680,320,230,280,"day"))}}
});
}

/* ---------- new lines, all from words in the units ---------- */
const N={
 sis7:X("我 wǒ|有 yǒu|一个 yí ge|哥哥 gēge|、|一个 yí ge|姐姐 jiějie|、|一个 yí ge|弟弟 dìdi|和 hé|一个 yí ge|妹妹 mèimei|。","I have an older brother, an older sister, a younger brother and a younger sister."),
 seven:X("我 wǒ|家 jiā|有 yǒu|七 qī|口 kǒu|人 rén|。","There are seven people in my family."),
 mydi:X("这 zhè|是 shì|我的 wǒ de|弟弟 dìdi|。","This is my younger brother."),
 eat:X("我们 wǒmen|一起 yìqǐ|吃饭 chīfàn|。","We eat together."),
 park:X("好 hǎo|，|一起 yìqǐ|去公园 qù gōngyuán|！","Okay, let's go to the park together!"),
 three:X("一 yī|、|二 èr|、|三 sān|！","One, two, three!"),
 fam:X("这 zhè|是 shì|我的 wǒ de|家人 jiārén|。","This is my family.")
};
X("这 zhè|是 shì|我的 wǒ de|丈夫 zhàngfu|。","This is my husband.");X("这 zhè|是 shì|我的 wǒ de|妻子 qīzi|。","This is my wife.");X("这 zhè|是 shì|我的 wǒ de|儿子 érzi|。","This is my son.");X("这 zhè|是 shì|我的 wǒ de|女儿 nǚ'ér|。","This is my daughter.");
X("这 zhè|是 shì|我的 wǒ de|书 shū|。","This is my book.");X("这 zhè|是 shì|你的 nǐ de|手机 shǒujī|吗 ma|？","Is this your phone?");X("不是 bú shì|，|这 zhè|不是 bú shì|我的 wǒ de|手机 shǒujī|。","No, this is not my phone.");
X("他 tā|是 shì|日本人 Rìběn rén|。","He is Japanese.");X("她 tā|是 shì|韩国人 Hánguó rén|。","She is Korean.");X("我 wǒ|是 shì|医生 yīshēng|。","I am a doctor.");X("我 wǒ|是 shì|律师 lǜshī|。","I am a lawyer.");
X("今天 jīntiān|是 shì|我的 wǒ de|生日 shēngrì|！","Today is my birthday!");X("我 wǒ|很 hěn|忙 máng|。","I am very busy.");X("好 hǎo|，|一 yī|、|二 èr|、|三 sān|！","Okay, one, two, three!");
X("您 nín|好 hǎo|！","Hello! (polite)");X("你 nǐ|去 qù|哪里 nǎlǐ|？","Where are you going?");X("我 wǒ|去 qù|学校 xuéxiào|。","I am going to school.");X("我 wǒ|也 yě|去 qù|学校 xuéxiào|。","I am going to school too.");X("我们 wǒmen|一起 yìqǐ|去 qù|学校 xuéxiào|。","We go to school together.");
X("老师 lǎoshī|，|我明白了 wǒ míngbái le|，|谢谢 xièxie|！","Teacher, I understand, thank you!");X("你 nǐ|喜欢 xǐhuan|奶茶 nǎichá|吗 ma|？","Do you like milk tea?");X("喜欢 xǐhuan|！","I do!");X("我们 wǒmen|一起 yìqǐ|吃午餐 chī wǔcān|。","We eat lunch together.");
X("你 nǐ|星期六 xīngqī liù|有空 yǒu kòng|吗 ma|？","Are you free on Saturday?");X("星期六 xīngqī liù|下午 xiàwǔ|三点 sān diǎn|可以 kěyǐ|吗 ma|？","Is Saturday 3 p.m. okay?");X("明天 míngtiān|几点 jǐ diǎn|上课 shàngkè|？","What time is class tomorrow?");X("明天见 míngtiān jiàn|！","See you tomorrow!");
X("那 nà|是 shì|我的 wǒ de|奶奶 nǎinai|。","That is my grandmother (dad's mum).");X("那 nà|是 shì|我的 wǒ de|外婆 wàipó|。","That is my grandmother (mum's mum).");
const STORY=[
{n:1,title:"The first day",zh:"问候",glow:0xff9d6b,beside:["你好","字"],blurb:"Walk through a forest of characters, say hello all day long, and survive your first Mandarin class.",end:"First day, done",acts:[
 {title:"The picture forest",about:"Long ago, characters were little drawings. Can you still see them?",set:"forest",put:["木","林","森","山","日","月","明","火","马"],steps:[
  ["tell","Many characters began as drawings. Walk in and look closely."],["meet",["木","林","森","山","日","月","明","火","马"],"Tap each picture"],
  ["fuse",[["木","木","林"],["日","月","明"]]],["find",["山","火","月","马","木","日"],"a"],["find",["森","明","林","日","月","山"],"s"]]},
 {title:"The word machine",about:"Put two characters in, get a new word out.",set:"works",put:["电","话","脑","火","车","电话","电脑","火车"],steps:[
  ["meet",["电","话","脑","火","车","电话","电脑","火车"],"Tap each part"],["fuse",[["电","话","电话"],["电","脑","电脑"],["火","车","火车"]]],
  ["find",["电话","火车","电脑","车","话"],"a"],["find",["电脑","电话","火车","脑","电"],"s"]]},
 {title:"Up, down, old, new",about:"Ideas you can't draw as a thing.",set:"forest",put:["上","下","女","学","生","老","字","词","普通话"],steps:[
  ["meet",["上","下","女","学","生","老","字","词","普通话"],"Tap each idea"],["fuse",[["学","生","学生"]]],
  ["pick",{goal:"上 has its short line above the long one. What does it mean?",opts:["up / above","down / below","old"],word:"上"}],
  ["find",["下","老","女","普通话","上","词"],"a"],["find",["字","学","生","下","老"],"s"]]},
 {title:"Hello, all day long",about:"Morning, afternoon, evening. The greeting changes with the sky.",set:"town",put:["你好","早上好","早安","早","下午好","晚上好","谢谢","好"],steps:[
  ["meet",["你好","早上好","早安","早","下午好","晚上好","谢谢","好"],"Tap to hear each greeting"],
  ["pick",{goal:"You meet your teacher at 8 in the morning. What do you say?",opts:["早上好","晚上好","下午好"],word:"早上好"}],
  ["pick",{goal:"It's 3 in the afternoon.",opts:["下午好","早安","晚上好"],word:"下午好"}],
  ["pick",{goal:"The moon is up.",opts:["晚上好","早上好","下午好"],word:"晚上好"}],
  ["find",["早安","晚上好","谢谢","下午好","早","你好"],"a"]]},
 {title:"How are you?",about:"Ali is at the gate. Keep the conversation going.",set:"campus",put:["你","我","你好吗","我很好","你呢","很","也","吗","高兴"],steps:[
  ["meet",["你","我","你好吗","我很好","你呢","很","也","吗","高兴"],"Tap each word"],
  ["say","ali","你好！"],["pick",{who:"ali",line:"你好吗？",opts:["我很好，谢谢。你呢？","我叫 Anna。你呢？","再见"],word:"你好吗"}],
  ["say","ali","我也很好。"],["order","我 也 很 好","I am also very well","。","也 goes right after the person, before 很."],
  ["find",["你好吗","也","我很好","你呢","你","高兴"],"a"],["find",["很","吗","我","也","你"],"s"]]},
 {title:"What's your name?",about:"A new classmate walks up to you.",set:"campus",put:["叫","名字","什么","你叫什么名字","很高兴认识你","认识"],steps:[
  ["meet",["叫","名字","什么","你叫什么名字","很高兴认识你","认识"],"Tap each word"],
  ["pick",{who:"aisha",line:"你叫什么名字？",opts:["我叫 Daniel。很高兴认识你。","我很好，谢谢。你呢？","我也很好。"],word:"你叫什么名字",why:"我叫 + your name."}],
  ["say","aisha","我也很高兴认识你。"],["order","你 叫 什么 名字","What is your name?","？","The question word sits where the answer would go."],
  ["find",["名字","很高兴认识你","认识","你叫什么名字","叫","什么"],"a"]]},
 {title:"Teacher says",about:"The teacher calls it out, you do it.",set:"school",put:["teach","同学","学生","老师好","请","请听","请说","请读","请写","请看"],steps:[
  ["say","teach","老师好！"],["meet",["teach","同学","学生","老师好","请","请听","请说","请读","请写","请看"],"Look around the classroom"],
  ["find",["请看","请写","请听","请读","请说"],"a","Teacher says it, you tap it"],["find",["请写","请听","请说","请看","请读"],"s"],
  ["pick",{goal:"The teacher walks in. What does the class say?",opts:["老师好！","再见","我是学生。"],word:"老师好"}],["order","我 是 学生","I am a student"]]},
 {title:"I don't understand",about:"The words that save you when you're lost, and the way out.",set:"school",put:["我不明白","我不知道","请重复","再说一次","可以吗","我明白了","不好意思","不客气","再见","明天见","下次见"],steps:[
  ["meet",["我不明白","我不知道","请重复","再说一次","可以吗","我明白了","不好意思","不客气","再见","明天见","下次见"],"Tap each one"],
  ["pick",{goal:"The teacher spoke too fast. What do you say?",opts:["老师，请再说一次。","老师好！","明天见"],word:"再说一次"}],
  ["pick",{goal:"You heard every word, but it makes no sense.",opts:["老师，我不明白。","我明白了","不客气"],word:"我不明白"}],
  ["pick",{who:"aisha",line:"谢谢！",goal:"You lent Aisha a pen.",opts:["不客气","不好意思","我不知道"],word:"不客气"}],
  ["pick",{goal:"Class is over. You'll see everyone again tomorrow.",opts:["明天见","早上好","请重复"],word:"明天见"}],
  ["find",["我不知道","我明白了","下次见","可以吗","不好意思","再见","请重复"],"a"],["find",["我不明白","再说一次","明天见","不客气","我明白了"],"s"]]}
]},
{n:2,title:"New friends",zh:"认识人",glow:0x8fd3ea,beside:["朋友","书"],blurb:"Show your photo album, hand back a lost phone, meet the world, and find out what everyone does.",end:"So many new friends",acts:[
 {title:"My photo album",about:"Show Ali who's who at home.",set:"living",put:["家","家人","dad","mum","ge","jie","di","mei","这"],steps:[
  ["meet",["家","家人","dad","mum","ge","jie","di","mei","这"],"Turn the pages"],
  ["pick",{who:"ali",line:"这是谁？",goal:"He points at the girl with the two buns.",opts:["这是我的妹妹。","这是我的姐姐。","这是我的妈妈。"],word:"妹妹"}],
  ["pick",{who:"ali",line:"你有哥哥吗？",goal:"You do.",opts:["有，我有一个哥哥。","我没有妹妹。","他是我的同学。"],word:"有"}],
  ["order","这 是 我的 爸爸","This is my father"],["find",["jie","di","家人","ge","mei","家"],"s"]]},
 {title:"Whose shoes?",about:"The same people get new names when someone else is talking.",set:"home2",put:["丈夫","妻子","儿子","女儿","他","她","人","个"],steps:[
  ["meet",["丈夫","妻子","儿子","女儿","他","她","人","个"],"Tap each one"],
  ["pick",{goal:"You are Mum now. Who is Dad to you?",opts:["这是我的丈夫。","这是我的妻子。","这是我的儿子。"],word:"丈夫"}],
  ["pick",{goal:"You are Dad now. Who is Mum to you?",opts:["这是我的妻子。","这是我的女儿。","这是我的丈夫。"],word:"妻子"}],
  ["pick",{who:"dad",line:"这是我的女儿。",goal:"Dad is showing you a photo. Who is in it?",opts:[{pic:"妹妹"},{pic:"弟弟"},{pic:"妈妈"}],word:"女儿",why:"Dad's 女儿 is your sister."}],
  ["pick",{goal:"Same sound, two characters. Which one is “she”?",opts:["她","他"],word:"她",why:"她 has 女, female, on the left."}],
  ["find",["儿子","妻子","女儿","丈夫","人"],"a"],["find",["他","她","个","儿子","丈夫"],"s"]]},
 {title:"My people",about:"Friend, best friend, roommate, classmate.",set:"campus",put:["朋友","好朋友","大学同学","室友","我的","的","是","有","没有"],steps:[
  ["meet",["朋友","好朋友","大学同学","室友","我的","的","是","有","没有"],"Tap each one"],
  ["pick",{who:"ali",line:"这是谁？",goal:"She shares your room.",opts:["她是我的室友。","他是我的同学。","她是我的好朋友。"],word:"室友"}],
  ["pick",{who:"aisha",line:"你有姐姐吗？",goal:"This time, say no.",opts:["没有","有","是"],word:"没有",why:"The opposite of 有 is 没有, never 不有."}],
  ["order","她 是 我的 好朋友","She is my good friend","。","Who, then 是, then whose, then the person."],["find",["室友","朋友","没有","大学同学","好朋友"],"a"],["find",["的","是","我的","有","没有"],"s"]]},
 {title:"Lost and found",about:"Someone left a phone and a book behind.",set:"school",put:["书","手机","学校","谁","谁的","哪","哪里","哪儿","不是"],steps:[
  ["meet",["书","手机","学校","谁","谁的","哪","哪里","哪儿","不是"],"Look at everything on the table"],
  ["pick",{who:"teach",line:"这是谁的书？",goal:"The book is yours.",opts:["这是我的书。","这是我的手机。","我在学校。"],word:"书"}],
  ["pick",{who:"aisha",line:"这是你的手机吗？",goal:"This phone isn't yours.",opts:["不是，这不是我的手机。","这是我的手机。","我在学校。"],word:"不是"}],
  ["pick",{who:"ali",line:"你在哪里？",goal:"Ali calls. Where are you?",opts:["我在学校。","我在家。","我是学生。"],word:"哪里"}],
  ["find",["谁","手机","哪里","学校","谁的","书"],"a"],["find",["哪","谁的","不是","哪儿","谁"],"s"]]},
 {title:"The world fair",about:"Four countries, one question.",set:"fair",put:["国","哪国人","马来西亚人","中国人","日本人","韩国人","您"],steps:[
  ["meet",["国","哪国人","马来西亚人","中国人","日本人","韩国人","您"],"Visit every flag"],
  ["pick",{who:"aisha",line:"你是哪国人？",goal:"You're from Malaysia.",opts:["我是马来西亚人。","他是中国人。","我二十岁。"],word:"哪国人"}],
  ["pick",{line:"他是日本人。",goal:"Which flag is his?",deaf:1,opts:[{svg:"JP"},{svg:"CN"},{svg:"KR"}],word:"日本人"}],
  ["pick",{line:"她是韩国人。",goal:"And hers?",deaf:1,opts:[{svg:"KR"},{svg:"JP"},{svg:"MY"}],word:"韩国人"}],
  ["pick",{goal:"You greet an elderly guest. Which “you” is polite?",opts:["您","你"],word:"您",why:"您 has 心, a heart, under 你."}],
  ["find",["中国人","韩国人","马来西亚人","日本人","国"],"a"],["find",["哪国人","日本人","您","中国人","韩国人"],"s"]]},
 {title:"How many, how old",about:"Small numbers, big numbers, birthdays.",set:"campus",put:["几","多少","多大","几岁","岁","什么时候"],steps:[
  ["meet",["几","多少","多大","几岁","岁","什么时候"],"Tap each question word"],
  ["pick",{goal:"You ask a five-year-old's age.",opts:["几岁","多大","多少"],word:"几岁"}],
  ["pick",{who:"ali",line:"你多大？",goal:"You're twenty.",opts:["我二十岁。","我家有五个人。","我星期一上中文课。"],word:"多大"}],
  ["pick",{who:"aisha",line:"你家有几个人？",goal:"Five.",opts:["我家有五个人。","我二十岁。","我有一个哥哥。"],word:"几"}],
  ["pick",{who:"ali",line:"你什么时候上中文课？",goal:"Monday.",opts:["我星期一上中文课。","我坐巴士去学校。","因为我喜欢中文。"],word:"什么时候"}],
  ["find",["多少","几","什么时候","多大","几岁","岁"],"s"]]},
 {title:"The bus to class",about:"How do you get there, and why do you learn Chinese?",set:"town",put:["怎么","坐巴士","去","坐","做","为什么","因为","喜欢","中文","有趣"],steps:[
  ["meet",["怎么","坐巴士","去","坐","做","为什么","因为","喜欢","中文","有趣"],"Tap everything at the stop"],
  ["pick",{who:"ali",line:"你怎么去学校？",opts:["我坐巴士去学校。","因为中文很有趣。","我在学校。"],word:"怎么"}],
  ["pick",{who:"aisha",line:"你为什么学中文？",opts:["因为我喜欢中文。","我坐巴士去学校。","我二十岁。"],word:"为什么"}],
  ["order","我 坐巴士 去 学校","I go to school by bus","。","How you travel comes before where you go."],
  ["find",["喜欢","坐巴士","为什么","中文","有趣"],"a"],["find",["因为","怎么","去","坐","做"],"s"]]},
 {title:"Job day",about:"Eleven grown-ups, eleven jobs.",set:"works",put:["工作","医生","护士","律师","工程师","警察","商人","经理","司机","会计","社会工作者"],steps:[
  ["meet",["工作","医生","护士","律师","工程师","警察","商人","经理","司机","会计","社会工作者"],"Ask each one: 你做什么工作？"],
  ["pick",{line:"我是医生。",v:"m",goal:"Who is talking?",deaf:1,opts:[{pic:"医生"},{pic:"警察"},{pic:"司机"}],word:"医生"}],
  ["pick",{line:"我是律师。",goal:"And now?",deaf:1,opts:[{pic:"律师"},{pic:"护士"},{pic:"会计"}],word:"律师"}],
  ["order","你 做 什么 工作","What work do you do?","？","你, then 做, then what kind of 工作."],
  ["find",["司机","会计","警察","护士","经理","商人"],"a"],["find",["工程师","社会工作者","律师","医生","警察","工作"],"s"]]}
]},
{n:5,title:"One whole day",zh:"每天",glow:0xffe7a8,beside:["早","晚上"],blurb:"Seven in the morning to ten at night: home, bus, class, lunch, friends, dinner, bed. Everything from Units 1 to 4, mixed.",end:"Goodnight",acts:[
 {title:"7:00, home",about:"The alarm rings. Mum is already up.",set:"bedroom",put:["mum","起床","洗脸","刷牙","穿衣服","吃早餐"],steps:[
  ["say","mum","早上好"],["pick",{who:"mum",line:"现在几点？",goal:"What time is it now? Look at the clock: 7:00.",opts:[{clock:[7,0]},{clock:[8,30]},{clock:[12,0]}],after:"七点",word:"现在几点"}],
  ["find",["刷牙","穿衣服","起床","吃早餐","洗脸"],"a","Mum calls it out, you do it"],
  ["pick",{who:"mum",line:"你几点上课？",opts:["我八点上课。","我每天七点起床。","我下午五点回家。"],word:"上课"}],["order","我 每天 七点 起床","I get up at 7:00 every day"]]},
 {title:"7:30, the bus stop",about:"The driver, a neighbour, and a very old question: where are you going?",set:"town",put:["司机","坐巴士","ali","学校","去","怎么"],steps:[
  ["pick",{goal:"Greet the driver, politely.",opts:["您好！","再见","晚上好"],word:"您"}],
  ["pick",{who:"ali",line:"你去哪里？",opts:["我去学校。","我在家。","我是学生。"],word:"哪里"}],
  ["say","ali","我也去学校。"],["pick",{who:"ali",line:"你怎么去学校？",opts:["我坐巴士去学校。","因为中文很有趣。","我八点上课。"],word:"怎么"}],
  ["order","我们 一起 去 学校","We go to school together"],["find",["司机","去","坐巴士","学校","怎么"],"s"]]},
 {title:"8:00, Chinese class",about:"The teacher starts, and she speaks fast.",set:"school",put:["teach","同学","请听","请写","请读","书","中文","我不明白"],steps:[
  ["pick",{who:"teach",line:"早上好",opts:["老师好！","晚上好","下次见"],word:"老师好"}],
  ["find",["请听","请读","书","请写"],"a","Teacher says it, you do it"],
  ["pick",{goal:"That was too fast.",opts:["老师，请再说一次。","老师，我明白了，谢谢！","不客气"],word:"再说一次"}],
  ["pick",{who:"teach",line:"你为什么学中文？",opts:["因为中文很有趣。","我坐巴士去学校。","我在学校。"],word:"为什么"}],
  ["pick",{goal:"Now it makes sense.",opts:["老师，我明白了，谢谢！","老师，我不明白。","我不知道"],word:"我明白了"}]]},
 {title:"12:00, lunch",about:"Hungry people, two cups of milk tea, and a price to catch.",set:"fair",put:["aisha","两杯奶茶","吃午餐","聊天","一起","喝水","喜欢"],steps:[
  ["pick",{who:"aisha",line:"你喜欢奶茶吗？",opts:["喜欢！","不是，我不是学生。","我很好，谢谢。你呢？"],word:"喜欢"}],
  ["pick",{line:"两杯奶茶",goal:"Your order is called. How many cups?",deaf:1,opts:["2","4","10"],word:"两杯奶茶"}],
  ["pick",{line:"十二",goal:"The price, in ringgit?",deaf:1,opts:["12","20","2"]}],
  ["say","aisha","我们一起吃午餐。"],["pick",{who:"aisha",line:"你家有几口人？",opts:["我家有七口人。","我二十岁。","我有两个弟弟。"],word:"口"}],
  ["find",["聊天","两杯奶茶","喝水","吃午餐","一起"],"s"]]},
 {title:"3:00, a new friend",about:"Someone new sits down next to you in the park.",set:"park",put:["ali","朋友","去公园","看书","手机","名字"],steps:[
  ["pick",{who:"aisha",line:"他是谁？",opts:["他是我的朋友。","我在学校。","这是我的手机。"],word:"他"}],
  ["pick",{who:"ali",line:"你叫什么名字？",opts:["我叫 Daniel。很高兴认识你。","我是学生。","我也很好。"],word:"名字"}],
  ["pick",{who:"ali",line:"你是哪国人？",opts:["我是马来西亚人。","我二十岁。","我在学校。"],word:"哪国人"}],
  ["pick",{who:"ali",line:"你多大？",opts:["我二十岁。","我家有五口人。","我八点上课。"],word:"多大"}],
  ["pick",{who:"ali",line:"你星期六有空吗？",goal:"You're free that afternoon.",opts:["我星期六下午有空。","我星期三上课。","我很忙。"],word:"有空"}],
  ["pick",{who:"ali",line:"星期六下午三点可以吗？",goal:"Which one did he say?",deaf:1,opts:["Saturday, 3 p.m.","Sunday, 3 p.m.","Saturday, 10 a.m."],word:"可以"}]]},
 {title:"5:00, home again",about:"Grandma is visiting, and she has questions.",set:"home2",put:["nai","ye","mum","dad","di","做作业","看电视","回家"],steps:[
  ["pick",{who:"nai",line:"你几点回家？",goal:"Five o'clock.",opts:["我下午五点回家。","我早上七点起床。","我晚上十点睡觉。"],word:"回家"}],
  ["find",["nai","ye","di","dad","mum"],"a","Everyone's home. Find them"],
  ["pick",{who:"nai",line:"你的爸爸做什么工作？",goal:"Grandma is testing you. He's a teacher.",opts:["我的爸爸是老师。","她是医生。","这是我的爸爸。"],word:"工作"}],
  ["pick",{who:"mum",line:"今天星期几？",goal:"It's Friday.",opts:["今天星期五。","今天是十月二十三号。","现在三点。"],word:"星期几"}],
  ["find",["做作业","看电视","回家"],"s"]]},
 {title:"7:00, dinner and plans",about:"The table is full. Someone's birthday is coming.",set:"night",put:["吃晚餐","dad","jie","生日","吃饭","看电影","聊天"],steps:[
  ["say","mum","我们一起吃饭。"],["pick",{who:"jie",line:"明天是我的生日！",goal:"Today is 6 August. When is her birthday?",opts:["7 August","6 August","8 July"],word:"明天"}],
  ["pick",{who:"dad",line:"你晚上做什么？",opts:["我在家做作业。","我下午一点吃午餐。","我坐巴士去学校。"],word:"做作业"}],
  ["order","我 和 朋友 一起 看电影","My friend and I watch a movie together"],["find",["生日","吃晚餐","看电影","聊天"],"a"]]},
 {title:"10:00, lights out",about:"Tell your day back, then sleep.",set:"night",put:["洗澡","看书","睡觉","休息","每天","明天"],steps:[
  ["find",["洗澡","看书","休息","睡觉"],"o","Wind down in order. Read it, tap it"],
  ["pick",{line:"我晚上十点睡觉。",goal:"When is bedtime?",deaf:1,opts:[{clock:[10,0]},{clock:[9,30]},{clock:[11,0]}],word:"睡觉"}],
  ["order","我 晚上 十点 睡觉","I go to sleep at 10:00 p.m."],["pick",{who:"mum",line:"明天几点上课？",goal:"Tomorrow, 9 in the morning.",opts:["上午九点。","下午两点半","晚上九点"],word:"上午"}],
  ["pick",{who:"ali",line:"明天见！",goal:"Ali's last message of the day. What does it mean?",deaf:1,opts:["See you tomorrow","Good morning","See you next week"],word:"明天见"}]]}
]},
{n:3,title:"The birthday plan",zh:"时间",glow:0xffc845,beside:["生日","点"],blurb:"Aisha's birthday is coming. Count, read the calendar, watch the clock, and find a time everyone is free.",end:"Everyone came",acts:[
 {title:"The number stairs",about:"Zero to ten. Climb them in order.",set:"clock",put:["零","一","二","三","四","五","六","七","八","九","十"],steps:[
  ["meet",["零","一","二","三","四","五","六","七","八","九","十"],"Tap every number"],["find",["一","二","三","四","五","六","七","八","九","十"],"o","Climb from 1 to 10. Read it, tap it"],
  ["find",["七","四","十","一","九","六","零"],"a"]]},
 {title:"Milk tea for everyone",about:"Two is special, and the bill is big.",set:"fair",put:["两","两杯奶茶","百","千","万"],steps:[
  ["meet",["两","两杯奶茶","百","千","万"],"Tap each one"],
  ["pick",{goal:"Two cups of milk tea. Which “two”?",opts:["两","二"],word:"两",why:"两 before things you count, 二 when you just count."}],
  ["pick",{line:"十五",goal:"How much?",deaf:1,opts:["15","50","5"]}],["pick",{line:"五十",goal:"How much?",deaf:1,opts:["50","15","55"]}],
  ["pick",{line:"三百八十",goal:"The cake for the party?",deaf:1,opts:["380","308","3,080"]}],["pick",{line:"一百零五",goal:"The balloons?",deaf:1,opts:["105","150","1,005"]}],
  ["find",["千","两杯奶茶","万","百","两"],"a"],["find",["百","万","千","两"],"s"]]},
 {title:"Seven days",about:"The week, one door for each day.",set:"clock",put:["星期","星期一","星期二","星期三","星期四","星期五","星期六","星期天","星期日","星期几"],steps:[
  ["meet",["星期","星期一","星期二","星期三","星期四","星期五","星期六","星期天","星期日","星期几"],"Open every door"],
  ["find",["星期一","星期二","星期三","星期四","星期五","星期六","星期日"],"o","Monday to Sunday, in order"],
  ["pick",{who:"aisha",line:"今天星期几？",goal:"It's Friday.",opts:["今天星期五。","现在三点。","今天是十月二十三号。"],word:"星期几"}],
  ["find",["星期三","星期六","星期天","星期二","星期五","星期四"],"a"]]},
 {title:"Twelve months",about:"A number, then 月. That's all there is to it.",set:"clock",put:["一月","二月","三月","四月","五月","六月","七月","八月","九月","十月","十一月","十二月"],steps:[
  ["meet",["一月","二月","三月","四月","五月","六月","七月","八月","九月","十月","十一月","十二月"],"Walk through the year"],
  ["find",["五月","十二月","三月","八月","十月","一月"],"a"],["find",["二月","十一月","七月","四月","九月","六月"],"s"]]},
 {title:"When is the birthday?",about:"Yesterday, today, tomorrow, and the big day.",set:"home2",put:["昨天","今天","明天","上个星期","这个星期","下个星期","周末","生日","日期","几月几号","年","号"],steps:[
  ["meet",["昨天","今天","明天","上个星期","这个星期","下个星期","周末","生日","日期","几月几号","年","号"],"Tap the whole calendar"],
  ["pick",{who:"ali",line:"你的生日是几月几号？",goal:"You were born on 15 May.",opts:["我的生日是五月十五号。","今天星期五。","今天是十月二十三号。"],word:"几月几号"}],
  ["pick",{who:"aisha",line:"明天是我的生日！",goal:"Today is 6 August. When is Aisha's birthday?",opts:["7 August","6 August","5 August"],word:"生日"}],
  ["pick",{line:"二零二六年",goal:"Which year?",deaf:1,opts:["2026","2006","2062"],word:"年"}],
  ["find",["明天","下个星期","周末","昨天","生日"],"a"],["find",["上个星期","日期","今天","这个星期","号"],"s"]]},
 {title:"The clock tower",about:"Hours, halves and quarters.",set:"clock",put:["现在","现在几点","点","分","半","刻","早上","上午","中午","下午","晚上"],steps:[
  ["meet",["现在","现在几点","点","分","半","刻","早上","上午","中午","下午","晚上"],"Climb the tower"],
  ["pick",{line:"下午两点半",goal:"Set the clock.",deaf:1,opts:[{clock:[2,30]},{clock:[3,30]},{clock:[2,0]}],word:"半",why:"半 is half past. And it's 两点, never 二点."}],
  ["pick",{line:"三点十分",goal:"Again.",deaf:1,opts:[{clock:[3,10]},{clock:[10,15]},{clock:[3,50]}],word:"分"}],
  ["pick",{line:"四点一刻",goal:"One more.",deaf:1,opts:[{clock:[4,15]},{clock:[4,45]},{clock:[1,20]}],word:"刻",why:"一刻 is 15 minutes."}],
  ["pick",{line:"晚上九点",goal:"Morning or evening?",deaf:1,opts:["9 p.m.","9 a.m.","5 p.m."],word:"晚上"}],
  ["find",["中午","下午","早上","晚上","上午"],"a"],["find",["现在","点","半","刻","分"],"s"]]},
 {title:"Find a time",about:"Everyone is busy. When can you all meet?",set:"school",put:["课","上课","下课","开始","结束","时间","有空","忙","可以"],steps:[
  ["meet",["课","上课","下课","开始","结束","时间","有空","忙","可以"],"Tap each one"],
  ["pick",{who:"ali",line:"你什么时候有空？",goal:"Saturday.",opts:["我星期六有空。","我星期三上课。","我八点上课。"],word:"有空"}],
  ["pick",{who:"aisha",line:"你的课几点开始？",goal:"Eight.",opts:["我的课八点开始。","我晚上有空。","今天星期五。"],word:"开始"}],
  ["order","我 星期六 下午 有空","I am free on Saturday afternoon","。","Who, then the day, then the part of the day, then 有空."],
  ["pick",{who:"ali",line:"下午三点可以吗？",goal:"That works for you.",opts:["可以。","我很忙。","再见"],word:"可以"}],
  ["find",["结束","上课","忙","有空","下课"],"a"],["find",["时间","开始","课","可以","忙"],"s"]]},
 {title:"The party",about:"Everybody made it.",set:"night",put:["aisha","ali","teach","ge","jie","生日","朋友","今天","晚上"],steps:[
  ["say","aisha","今天是我的生日！"],["find",["生日","今天","晚上","朋友"],"a"],
  ["pick",{who:"aisha",line:"现在几点？",goal:"The clock says 7:30 in the evening.",opts:[{clock:[7,30]},{clock:[6,30]},{clock:[8,30]}],after:"七点半",word:"现在几点"}],
  ["photo","她是我的好朋友。","m:好，一、二、三！"]]}
]},
{n:4,title:"The family photo",zh:"家",glow:0xffb3b8,beside:["家","口"],blurb:"Everyone is coming home today. Meet them all, hang the family tree, live a full day, then take the photo.",end:"The photo is on the wall",acts:[
 {title:"At home",about:"Mum, Dad, brothers and sisters are waiting in the living room.",set:"living",put:["dad","mum","ge","jie","di","mei"],steps:[
  ["tell","Everyone is coming home today for one big family photo. Start with the people you live with."],
  ["meet",["dad","mum","ge","jie","di","mei"],"Tap everyone to hear who they are"],
  ["find",["mum","ge","mei","dad","jie","di"],"a"],
  ["pick",{who:"ali",line:"这是谁？",goal:"Your friend Ali points at Mum, right beside him.",opts:["这是我的妈妈。","这是我的姐姐。","这是我的爸爸。"],word:"妈妈",why:"这是 for someone near you."}],
  ["pick",{who:"ali",line:"那是谁？",goal:"Now he points at the tall boy, far across the room.",opts:["那是我的哥哥。","那是我的妈妈。","这是我的弟弟。"],word:"那",why:"那是 for someone further away."}],
  ["pick",{who:"ali",line:"你有几个兄弟姐妹？",goal:"Count them on the stage. How do you answer?",opts:[N.sis7,"我有一个弟弟和一个妹妹。","我没有妹妹。"],word:"兄弟姐妹"}]]},
 {title:"The grandparents arrive",about:"A knock at the door. Four people, four different names.",set:"living",put:["ye","nai","gong","po"],later:["ye","nai","gong","po"],steps:[
  ["tell","Knock, knock! Dad's mum and dad are here."],["enter",["ye","nai"]],["meet",["ye","nai"],"Dad's side: tap them"],
  ["tell","Knock, knock! Now Mum's mum and dad."],["enter",["gong","po"]],["meet",["gong","po"],"Mum's side: tap them"],
  ["pick",{goal:"外 means outside. Whose parents are 外公 and 外婆?",opts:["Mum's","Dad's"],word:"外公"}],
  ["find",["ye","po","nai","gong"],"a"],["find",["gong","nai","po","ye"],"s"],
  ["pick",{who:"ali",line:"那是谁？",goal:"He points at Dad's mum.",opts:["那是我的奶奶。","那是我的外婆。","那是我的妈妈。"],word:"奶奶"}]]},
 {title:"Uncles and aunts",about:"The courtyard is full. Work out who is who.",set:"court",put:["bo","shu","gu","jiu","yi"],steps:[
  ["tell","The relatives are in the courtyard. These five names are extra, so your slides don't have them."],
  ["meet",["bo","shu","gu","jiu","yi"],"Tap your uncles and aunts"],
  ["pick",{who:"dad",line:"这是我的哥哥。",goal:"Dad brings someone over. What do you call him?",opts:[{pic:"伯伯",t:"伯伯"},{pic:"舅舅",t:"舅舅"},{pic:"爷爷",t:"爷爷"}],after:"伯伯",why:"Dad's older brother is 伯伯."}],
  ["pick",{who:"dad",line:"这是我的弟弟。",goal:"And him?",opts:[{pic:"叔叔",t:"叔叔"},{pic:"伯伯",t:"伯伯"},{pic:"舅舅",t:"舅舅"}],after:"叔叔",why:"Dad's younger brother is 叔叔."}],
  ["pick",{who:"mum",line:"这是我的弟弟。",goal:"Mum's turn. What do you call him?",opts:[{pic:"舅舅",t:"舅舅"},{pic:"叔叔",t:"叔叔"},{pic:"外公",t:"外公"}],after:"舅舅",why:"Mum's brother is 舅舅."}],
  ["pick",{who:"mum",line:"这是我的妹妹。",goal:"And her?",opts:[{pic:"阿姨",t:"阿姨"},{pic:"姑姑",t:"姑姑"},{pic:"外婆",t:"外婆"}],after:"阿姨",why:"Mum's sister is 阿姨. Dad's sister is 姑姑."}],
  ["find",["gu","jiu","bo","yi","shu"],"a"]]},
 {title:"Hang the family tree",about:"Fifteen photos, fifteen frames. The frames only have characters on them.",set:"living",put:["家人","亲戚","兄弟","姐妹","兄弟姐妹","口","和","那"],steps:[
  ["meet",["家人","亲戚","兄弟","姐妹","兄弟姐妹","口","和","那"],"Groups of people, and three small words"],["find",["兄弟","姐妹","亲戚","兄弟姐妹","家人"],"s"],["tree"],
  ["pick",{who:"ali",line:"你家有几口人？",goal:"Only the people you live with: Mum, Dad, five children.",opts:[N.seven,"我家有五口人。","我家有四口人。"],word:"口",why:"口, a mouth to feed, is the counting word for family."}],
  ["order","我 有 一个 弟弟 和 一个 妹妹","I have a younger brother and a younger sister"]]},
 {title:"Up in the morning",about:"Seven o'clock. Get ready, in the right order.",set:"bedroom",put:["起床","刷牙","洗澡","穿衣服","吃早餐","喝水","洗脸"],steps:[
  ["say","mum","早上好"],["meet",["起床","刷牙","洗脸","洗澡","穿衣服","吃早餐","喝水"],"Tap to see what you do each morning"],
  ["find",["起床","刷牙","洗脸","洗澡","穿衣服","吃早餐","喝水"],"o","Do your morning in order. Read it, tap it"],
  ["pick",{who:"ali",line:"你每天几点起床？",goal:"Look at the clock on the wall: 7:00.",opts:["我每天七点起床。","我晚上十点睡觉。","我八点上课。"],word:"起床"}],
  ["order","我 早上 七点 起床","I get up at 7:00 a.m."],
  ["find",["喝水","洗脸","洗澡","起床","刷牙","吃早餐","穿衣服"],"a"]]},
 {title:"Out all day",about:"Study, lunch, shopping, the park.",set:"town",put:["学习","看书","聊天","一起","吃午餐","吃饭","买东西","去公园","看电影"],steps:[
  ["meet",["学习","看书","聊天","一起","吃午餐","吃饭","买东西","去公园","看电影"],"Tap everything you can do today"],
  ["find",["买东西","去公园","看书","聊天","吃午餐"],"a"],["find",["看电影","学习","一起","吃饭","看书"],"s"],
  ["pick",{line:"我下午一点吃午餐。",goal:"When is lunch?",deaf:1,opts:[{clock:[1,0]},{clock:[12,0]},{clock:[7,0]}],word:"吃午餐"}],
  ["pick",{who:"ali",line:"你的爸爸做什么工作？",goal:"Dad is a teacher.",opts:["我的爸爸是老师。","我爸爸每天工作。","这是我的爸爸。"],word:"工作"}],
  ["order","我 和 朋友 一起 看电影","My friend and I watch a movie together"],
  ["say","ali",N.park]]},
 {title:"Back home",about:"Dinner, homework, TV, and off to bed.",set:"night",put:["回家","吃晚餐","做作业","看电视","休息","睡觉","每天","在","旅行"],steps:[
  ["pick",{who:"ali",line:"你几点回家？",goal:"You go home at 5:00.",opts:["我下午五点回家。","我每天七点起床。","我晚上十点睡觉。"],word:"回家"}],
  ["meet",["回家","吃晚餐","做作业","看电视","休息","睡觉","每天","在","旅行"],"Tap your evening"],
  ["find",["做作业","睡觉","吃晚餐","回家","看电视"],"a"],["find",["休息","旅行","每天","在","睡觉"],"s"],
  ["pick",{line:"我晚上十点睡觉。",goal:"When is bedtime?",deaf:1,opts:[{clock:[10,0]},{clock:[8,0]},{clock:[2,0]}],word:"睡觉"}],
  ["order","我 和 妈妈 一起 吃饭","My mother and I eat together"]]},
 {title:"Say cheese",about:"Sixteen people, one photo.",set:"court",put:["dad","mum","di","mei","ge","jie","gu","shu","bo","yi","jiu","ye","nai","gong","po"],steps:[
  ["find",["po","shu","jie","ye","jiu","di"],"a","Is everyone here? Listen and find them"],["photo",N.fam,"m:"+N.three]]}
]}
];
