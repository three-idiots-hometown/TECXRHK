(function(){
const A=window.BT1_ASSETS||{},D=window.BT1_DATA||{players:[],daily:[],owner:{}};
document.querySelectorAll("[data-asset]").forEach(el=>{el.src=A[el.dataset.asset]||""});
const burger=document.getElementById("burger"),links=document.getElementById("links");
if(burger){burger.onclick=()=>{const o=links.classList.toggle("open");burger.setAttribute("aria-expanded",o)};
links.querySelectorAll("a").forEach(a=>a.onclick=()=>links.classList.remove("open"))}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");
e.target.querySelectorAll("[data-count]").forEach(el=>{if(el.dataset.done)return;el.dataset.done=1;const end=+el.dataset.count;let cur=0;const step=Math.max(1,Math.round(end/40));
const iv=setInterval(()=>{cur+=step;if(cur>=end){cur=end;clearInterval(iv)}el.textContent=cur.toLocaleString()},28)})}}),{threshold:0,rootMargin:"0px 0px 45% 0px"});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
const earlyReveal=()=>document.querySelectorAll(".reveal:not(.in)").forEach(el=>{if(el.getBoundingClientRect().top<innerHeight*1.45)el.classList.add("in")});
addEventListener("touchstart",earlyReveal,{passive:true});addEventListener("scroll",earlyReveal,{passive:true});earlyReveal();
const topBtn=document.getElementById("top");
if(topBtn){addEventListener("scroll",()=>topBtn.style.display=scrollY>600?"block":"none");
topBtn.onclick=()=>scrollTo({top:0,behavior:"smooth"})}
const y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();
window.bt1Toast=function(msg){let t=document.getElementById("toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}
t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),3200)};
/* ---------- TEC AGENT (TEC x RHK official assistant) ---------- */
const btn=document.createElement("button");btn.id="daBtn";btn.innerHTML='<img class="agent-ava" src="'+A.logo+'" alt="" aria-hidden="true"><span>TEC AGENT</span>';btn.setAttribute("aria-label","Open TEC AGENT chat");
const panel=document.createElement("div");panel.id="daPanel";panel.setAttribute("role","dialog");panel.setAttribute("aria-label","TEC AGENT chat");
panel.innerHTML=`<div class="da-head"><img class="agent-ava big" src="${A.logo}" alt="TEC x RHK logo"><div><b>TEC AGENT</b><small>● TEC x RHK Official Assistant • We Believe in Domination</small></div><button id="daVoice" type="button" aria-label="Toggle voice replies" title="Voice reply on/off">🔊</button><button id="daClose" aria-label="Close chat">✕</button></div>
<div id="daMsgs"></div>
<div class="da-chips">${["আজকের match update","Owner কে?","Player list","Latest result","FFBPL S5 result","Titan Esports Club"].map(c=>`<button type="button">${c}</button>`).join("")}</div>
<form class="da-form" id="daForm"><button type="button" id="daMic" aria-label="Voice input — speak your question" title="🎤 কথা বলে প্রশ্ন করো">🎤</button><input id="daInput" placeholder="লিখো বা 🎤 চেপে কথা বলো…" maxlength="500" autocomplete="off"><button type="submit">➤</button></form>`;
document.body.append(btn,panel);
const msgs=panel.querySelector("#daMsgs");
function addMsg(text,me){const d=document.createElement("div");d.className="msg "+(me?"me":"bot");d.innerHTML=text;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d}
let greeted=false;
btn.onclick=()=>{panel.classList.toggle("open");if(panel.classList.contains("open")&&!greeted){greeted=true;
addMsg("আসসালামু আলাইকুম! 👑 আমি <b>TEC AGENT</b>, TEC x RHK-এর official assistant।\nTeam, player, Titan Esports Club, daily tournament update সহ যেকোনো প্রশ্নের উত্তর দিতে পারি — আমি Gemini-powered smart agent! 🧠 🎤 চেপে কথা বলেও প্রশ্ন করতে পারো, আমি voice-এ উত্তরও দিতে পারি, আর বললেই যেকোনো page-এ নিয়ে যাবো — যেমন “matches page-এ নাও”, “Sajidx-এর profile খোলো”, “quiz খেলবো”।")}};
panel.querySelector("#daClose").onclick=()=>panel.classList.remove("open");
document.addEventListener("keydown",e=>{if(e.key==="Escape")panel.classList.remove("open")});
const P=id=>D.players.find(p=>p.id===id);
function playerAnswer(p){return `<b>${p.name}</b> — ${p.real}\n${p.bio}\n👉 <a href="player.html?id=${p.id}">Full Profile দেখো</a>`}
function answer(qRaw){
const q=qRaw.toLowerCase();
const has=(...ws)=>ws.some(w=>q.includes(w));
if(has("glory award","glory","award","অ্যাওয়ার্ড","ট্রফি","trophy"))return "🏆 <b>Free Fire Glory Award 2026 (30 October 2026):</b>\nOwner <b>Titan Esports Club</b> একাই ৩টা trophy জিতেছেন —\n• Best Esports Content Creator\n• Best Esports Co-Streamer\n• Best Gameplay Content\nআর Road to Glory Content Legend 2025 ও 2026 তো আছেই! 👑\n👉 <a href=\"player.html?id=raad\">Owner Profile দেখো</a>";
if(has("titan","owner","মালিক","org","club"))return `<b>Titan Esports Club</b> 🦅\nChinese esports organization (founded March 2021)। 27 April 2026-এ Red Hawks roster acquire করে TEC x RHK গঠন হয়।\n👉 <a href="player.html?id=owner">Organization Profile দেখো</a>`;
if(has("blade","ব্লেড"))return playerAnswer(P("blade"));
if(has("kaafi","কাফি"))return playerAnswer(P("kaafi"));
if(has("kuttush","কুট্টুশ"))return playerAnswer(P("kuttush"));
if(has("nejad","নেজাদ"))return playerAnswer(P("nejad"));
if(has("rahat","রাহাত"))return playerAnswer(P("rahat"));
if(has("flicker"))return playerAnswer(P("flicker"));
if(has("rewake"))return playerAnswer(P("rewake"));
if(has("xtrov"))return playerAnswer(P("xtrove"));
if(has("player","roster","squad","lineup","প্লেয়ার","দল"))return "🏆 <b>Current Squad:</b>\n• TEC.BLADE — Captain/Rusher\n• TEC.KAAFI — Rifler\n• TEC.KUTTUSH — Support\n• TEC.NEJAD — Rusher\n• TEC.RAHAT — Sniper\n👉 <a href='players.html'>Roster দেখো</a>";
if(has("today","আজ","daily","update","match","ম্যাচ","unofficial","tournament","টুর্নামেন্ট")){const top=D.daily.slice(0,3).map(d=>`• <b>${d.date}</b> — ${d.title}\n  ${d.result} (${d.channel})`).join("\n");return "🔥 <b>Latest Tournament Updates:</b>\n"+top+"\n👉 <a href='matches.html'>সব Update দেখো</a>";}
if(has("ffbpl","pro league","official","অফিসিয়াল"))return "🏆 <b>FFBPL:</b>\n• 2026 Season 1 — CHAMPION (RedHawks)\n• Season 5 lineup: Blade, Kuttush, Xtrov, Rewake";
if(has("ffws","world series","achievement","trophy","অর্জন","champion","জিত"))return "🏆 <b>বড় Achievement:</b>\n• FFWS Bangladesh 2025 — CHAMPION\n• FFWS Global Finals 2025 Jakarta — 16th\n• FFBPL 2026 Season 1 — CHAMPION\n• FFWS BD Spring 2026 — Runners-up (168 pts)\n• Esports World Cup 2026 Paris — 18th\n• XTE Invitational League 2026 — CHAMPION, Blade MVP\n👉 <a href='achievements.html'>Full Journey দেখো</a>";
if(has("logo","লোগো","slogan"))return "🦅 Red Hawks-এর লাল hawk আর Titan-এর tiger emblem — black/red/gold theme।\nSlogan: <b>“We Believe in Domination”</b> 🔥";
if(has("facebook group","fb group","group link","গ্রুপ","facebook","ফেসবুক"))return "👥 <b>Official Facebook:</b>\n👉 <a href='https://www.facebook.com/RedHawksOfficials' target='_blank' rel='noopener'>RedHawks Page</a>\n👉 <a href='https://www.facebook.com/groups/redhawks.fam/' target='_blank' rel='noopener'>Fan Group</a>";
if(has("youtube","channel","subscribe","চ্যানেল","follow"))return "📺 <b>Official Channels:</b>\n• RedHawks YouTube @RedHawksOfficials\n• Blade @Blade_On_Top\nসব link player profile-এ 👉 <a href='players.html'>Roster</a>";
if(has("hi","hello","হাই","হ্যালো","assalamu","আসসালামু","salam"))return "ওয়ালাইকুম আসসালাম! 🔥 TEC x RHK fan-কে স্বাগতম। Team, player বা tournament নিয়ে কি জানতে চাও?";
if(has("thank","ধন্যবাদ","valo","ভালো","best","সেরা"))return "ধন্যবাদ! 🔥 We Believe in Domination। আর কিছু জানতে চাইলে প্রশ্ন করো!";
if(has("founded","history","ইতিহাস","কবে","since","red hawks","redhawks"))return "📜 Red Hawks বাংলাদেশের legendary Free Fire team। FFWS Bangladesh 2025 Champion হয়ে Global Finals Jakarta খেলেছে। 27 April 2026-এ roster Titan Esports Club-এ যোগ দিয়ে TEC x RHK হয়।";
return "হুম, এটা আমার জানা তথ্যের বাইরে 🤔 আমি TEC x RHK team, player আর tournament নিয়ে সাহায্য করতে পারি।\nTry করো: “আজকের match update”, “Captain কে?”, “Blade কে?”";}
/* ---- smart route: Gemini via Apps Script proxy (no key in client) ---- */
const PROXY_URL="https://script.google.com/macros/s/AKfycbzMQ882GMpSOR7CbgEPPplAbYvP3JmBB4bc9Ol64pS34EqQLQoUEYT8w6oVyzjphTQFHQ/exec";
const chatHistory=[];
function compactPlayer(p){return `${p.name} (${p.real}) — ${p.role}, ${p.type}. ${p.bio} Facts: ${p.facts.map(f=>f[0]+": "+f[1]).join("; ")}. Achievements: ${p.achievements.map(a=>a[0]+" "+a[1]).join("; ")}. Social: ${p.social.map(s=>s[0]+" "+s[1]).join(", ")||"none listed"}. Profile page: player.html?id=${p.id}`}
function knowledgeFor(qRaw){
const q=qRaw.toLowerCase();
const squad=D.players.filter(p=>p.type==="current").map(p=>`${p.name} (${p.real}, ${p.role})`).join(", ");
const latest=D.daily.slice(0,3).map(d=>`${d.date}: ${d.title} — ${d.result} (${d.channel}, ${d.type})`).join(" | ");
let k=`TEAM: TEC x RHK (Titan Esports Club x Red Hawks), Free Fire esports team, slogan "We Believe in Domination", black/red/gold hawk-tiger theme. Red Hawks roster joined Titan Esports Club 27 Apr 2026. FFWS Bangladesh 2025 Champion, Global Finals Jakarta 16th, FFBPL 2026 S1 Champion, FFWS BD Spring 2026 Runners-up 168pts, Esports World Cup Paris 2026 18th, XTE Invitational Champion Oct 2026 Blade MVP. Website pages: Home, Players, Matches, News, Achievements, Gallery, Fan Zone, Compare, Quiz. Last update: ${D.lastUpdated}.
ORGANIZATION: Titan Esports Club, Chinese org founded March 2021 by Titan Sports Media Group. Profile: player.html?id=owner
CURRENT SQUAD: ${squad}.
LATEST RESULTS: ${latest}
CHANNELS: Facebook RedHawksOfficials, group redhawks.fam, Instagram @redhawksofficials and @titan.esports.club, YouTube @RedHawksOfficials, Blade @Blade_On_Top.`;
const named=D.players.find(p=>q.includes(p.id)||q.includes(p.name.toLowerCase().replace("top1-","").replace("top1.",""))||(p.id==="shovo"&&q.includes("shuvo"))||(p.id==="sajidx"&&q.includes("sajid")));
if(named)k+=`\nPLAYER DETAIL: ${compactPlayer(named)}`;
if(q.includes("titan")||q.includes("owner")||q.includes("মালিক"))k+=`\nOWNER DETAIL: ${D.owner.bio} Facts: ${D.owner.facts.map(f=>f[0]+": "+f[1]).join("; ")}. Social: ${D.owner.social.map(s=>s[0]+" "+s[1]).join(", ")}.`;
if(/match|result|tournament|unofficial|official|fluxion|vanguard|ffbpl|আজ|ম্যাচ|টুর্নামেন্ট|ফলাফল/.test(q))
k+=`\nRECENT MATCHES: `+D.daily.slice(0,8).map(d=>`${d.date} ${d.title} [${d.type}, ${d.channel}] = ${d.result}${d.stream?" stream:"+d.stream:""}${d.resultLink?" result:"+d.resultLink:""}`).join(" | ");
if(/history|achievement|trophy|glory|award|ইতিহাস|অর্জন|champion/.test(q))
k+=`\nTIMELINE: `+D.timeline.map(t=>t[0]+" "+t[1]).join(" | ");
return k.slice(0,2400)}
function systemPromptFor(qRaw){return `You are TEC AGENT, the official smart assistant of TEC x RHK (TEC x RHK) Free Fire esports team website. Motto: We Believe in Domination.
Reply in the user's exact language and script: if they write Roman Bangla (Latin letters like 'Owner ke?'), reply fully in Roman Bangla using Latin letters only, no Bangla script. If they write Bangla script, reply in Bangla script. If English, reply in English. Warm, smart, fan-friendly. Always write and pronounce the team name as "TEC x RHK" (spoken: TEC x RHK) — never "TECXRHK", never "BD Top ek". Keep answers concise (2-5 sentences or short list) unless detail asked.
For TEC x RHK team/player/owner/tournament facts use ONLY the knowledge below — never invent results, dates, points, names or links. If a team fact is not in knowledge, say honestly you do not have that verified info yet and point to Matches/Players page or official Facebook group.
You may also answer general questions (Free Fire tips, study, tech, general knowledge, fun chat) helpfully like a smart assistant. Never claim to be Diamond Agent, never mix in Three Idiots Hometown or any school website content; if asked about those, politely say you are TEC x RHK's agent only.
When useful, mention the relevant page as plain text. NAVIGATION ACTIONS: if the user clearly wants to GO somewhere or DO a site action (open a page/profile, play quiz, download wallpaper, join Facebook group, watch YouTube, change theme/language), end your reply with exactly one action tag on its own line: [[ACTION:home]] [[ACTION:players]] [[ACTION:matches]] [[ACTION:achievements]] [[ACTION:gallery]] [[ACTION:fanzone]] [[ACTION:compare]] [[ACTION:quiz]] [[ACTION:wallpaper]] [[ACTION:profile:PLAYERID]] (PLAYERID one of owner,blade,kaafi,kuttush,nejad,rahat,flicker,rewake,xtrove) [[ACTION:fbgroup]] [[ACTION:youtube]] [[ACTION:theme:light]] [[ACTION:theme:dark]] [[ACTION:lang:en]] [[ACTION:lang:bn]]. Only when they ask to go/do, never for pure information questions.
KNOWLEDGE (live from website data):
${knowledgeFor(qRaw)}`}
function escHtml(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function formatReply(s){return escHtml(s).replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>")
.replace(/(https:\/\/[^\s<]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>')}
async function askGemini(text){
const ctx=chatHistory.slice(-4).map(h=>h.role+": "+h.text).join("\n");
const question=((ctx?"Previous conversation:\n"+ctx+"\n\n":"")+"User: "+text).slice(0,1200);
const ctrl=("AbortController" in window)?new AbortController():null;
const timer=ctrl?setTimeout(()=>ctrl.abort(),20000):null;
try{
const r=await fetch(PROXY_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},
body:JSON.stringify({question,systemPrompt:systemPromptFor(text)}),signal:ctrl?ctrl.signal:undefined});
const data=await r.json();
const reply=data&&data.reply?String(data.reply).trim():"";
if(!reply)throw new Error("empty reply");
return reply;
}finally{if(timer)clearTimeout(timer)}}

/* ---- voice input/output + navigation actions ---- */
const siteLang=()=>localStorage.getItem("bt1_lang")==="en"?"en":"bn";
let voiceOn=localStorage.getItem("bt1_voice")!=="off";
const voiceBtn=panel.querySelector("#daVoice");
function paintVoice(){voiceBtn.textContent=voiceOn?"🔊":"🔇";voiceBtn.setAttribute("aria-pressed",voiceOn)}
paintVoice();
voiceBtn.onclick=()=>{voiceOn=!voiceOn;localStorage.setItem("bt1_voice",voiceOn?"on":"off");paintVoice();if(!voiceOn&&window.speechSynthesis)speechSynthesis.cancel();else speak(siteLang()==="en"?"TEC x RHK voice replies on":"TEC x RHK voice reply চালু হলো")};
function spokenText(html){
 return String(html).replace(/<[^>]+>/g," ").replace(/https?:\/\/\S+/g,"")
 .replace(/Bangladesh\s+Top\s*1/gi,"TEC x RHK")
 .replace(/BD\s*TOP\s*1/gi,"TEC x RHK")
 .replace(/TOP\s*1\s*AGENT/gi,"TEC Agent")
 .replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu,"").replace(/\s+/g," ").trim().slice(0,420)}
function browserSpeak(text){
 if(!("speechSynthesis" in window))return;
 try{speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(text);
 const bn=/[\u0980-\u09FF]/.test(text);
 u.lang=bn?"bn-BD":"en-US";u.rate=.95;u.pitch=.75;
 const vs=speechSynthesis.getVoices();
 const male=/(male|man|david|daniel|george|ravi|hemant|pradeep|deep)/i;
 const v=vs.filter(x=>x.lang&&x.lang.toLowerCase().startsWith(bn?"bn":"en")).sort((a,b)=>(male.test(b.name)?1:0)-(male.test(a.name)?1:0))[0]
       ||vs.find(x=>male.test(x.name));
 if(v)u.voice=v;
 speechSynthesis.speak(u)}catch(_){}}
function speak(html){
 if(!voiceOn)return;
 const text=spokenText(html);if(!text)return;
 browserSpeak(text)}
if("speechSynthesis" in window)speechSynthesis.getVoices();
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const micBtn=panel.querySelector("#daMic");let recog=null,listening=false;
if(!SR){micBtn.disabled=true;micBtn.title="Voice input এই browser-এ নেই — Chrome ব্যবহার করো";micBtn.style.opacity=.45}
micBtn.onclick=()=>{
 if(!SR){addMsg("🎤 দুঃখিত, এই browser-এ voice input নেই। Chrome (Android) ব্যবহার করলে Bangla/English দুটোতেই কথা বলে প্রশ্ন করা যাবে।");return}
 if(listening&&recog){recog.stop();return}
 recog=new SR();recog.lang=siteLang()==="en"?"en-US":"bn-BD";recog.interimResults=true;recog.maxAlternatives=1;
 const inp=panel.querySelector("#daInput");let finalText="";
 recog.onstart=()=>{listening=true;micBtn.classList.add("listening");micBtn.textContent="🔴";inp.placeholder=siteLang()==="en"?"Listening… speak now":"শুনছি… এখন বলো"};
 recog.onresult=e=>{let interim="";for(const r of e.results){if(r.isFinal)finalText+=r[0].transcript;else interim+=r[0].transcript}inp.value=(finalText+interim).trim()};
 recog.onerror=e=>{if(e.error!=="aborted")addMsg(e.error==="not-allowed"?"🎤 Mic permission দাও, তাহলেই কথা শুনতে পারবো।":"🎤 শুনতে পাইনি, আবার try করো।")};
 recog.onend=()=>{listening=false;micBtn.classList.remove("listening");micBtn.textContent="🎤";inp.placeholder="লিখো বা 🎤 চেপে কথা বলো…";
  const v=inp.value.trim();if(v){inp.value="";ask(v)}};
 try{recog.start()}catch(_){}};
const ACTION_PAGES={home:["index.html","Home"],players:["players.html","Players"],matches:["matches.html","Matches"],achievements:["achievements.html","Achievements"],gallery:["gallery.html","Gallery"],fanzone:["fanzone.html","Fan Zone"],compare:["compare.html","Player Compare"],quiz:["quiz.html","Fan Quiz"],wallpaper:["gallery.html","Gallery — wallpaper download"]};
function runAction(act){
 const en=siteLang()==="en";
 if(act.startsWith("profile:")){const id=act.slice(8);const m=id==="owner"?{name:"TITAN ESPORTS CLUB"}:P(id);if(!m)return false;
  const msg=en?`Opening ${m.name} profile…`:`ঠিক আছে! ${m.name}-এর profile খুলছি…`;addMsg(msg);speak(msg);
  setTimeout(()=>location.href="player.html?id="+id,900);return true}
 if(act==="fbgroup"||act==="youtube"){const url=act==="fbgroup"?"https://www.facebook.com/groups/redhawks.fam/":"https://www.youtube.com/@RedHawksOfficials";
  const label=act==="fbgroup"?"Official Facebook Group":"Titan Esports Club YouTube";
  const msg=en?`Tap to open ${label} (external site):`:`${label}-এ যেতে নিচের button-এ tap করো (external site):`;
  addMsg(`${msg}<br><a class="da-action-btn" href="${url}" target="_blank" rel="noopener">👉 ${label} খোলো</a>`);speak(msg);return true}
 if(act.startsWith("theme:")){const t=act.slice(6);const cur=localStorage.getItem("bt1_theme")==="light"?"light":"dark";
  const msg=cur===t?(en?`Already in ${t} mode.`:`আগে থেকেই ${t==="light"?"light":"dark"} mode-এ আছো।`):(en?`Switching to ${t} mode…`:`${t==="light"?"Light":"Dark"} mode করছি…`);
  addMsg(msg);speak(msg);if(cur!==t)setTimeout(()=>{localStorage.setItem("bt1_theme",t);location.reload()},900);return true}
 if(act.startsWith("lang:")){const l=act.slice(5);const cur=siteLang();
  const msg=cur===l?(l==="en"?"Already in English.":"আগে থেকেই বাংলায় আছো।"):(l==="en"?"Switching to English…":"বাংলা করে দিচ্ছি…");
  addMsg(msg);speak(msg);if(cur!==l)setTimeout(()=>{localStorage.setItem("bt1_lang",l);location.reload()},900);return true}
 const pg=ACTION_PAGES[act];if(!pg)return false;
 const msg=en?`Taking you to ${pg[1]}…`:`ঠিক আছে! ${pg[1]} page-এ নিয়ে যাচ্ছি…`;addMsg(msg);speak(msg);
 setTimeout(()=>location.href=pg[0],900);return true}
function detectAction(text){
 const q=" "+text.toLowerCase()+" ";
 const verb=/(nao|niye|niya|khulo|khule|open|go to|take me|dekhao|dekha|jabo|jete|chol|khelbo|khelte|download|korbo|koro|kor|change|switch|নাও|নিয়ে|খোলো|খুল|দেখাও|যাবো|যেতে|চলো|খেলবো|করো|কর|দাও)/.test(q);
 if(!verb)return null;
 if(/(light mode|light theme|লাইট)/.test(q))return "theme:light";
 if(/(dark mode|dark theme|ডার্ক)/.test(q))return "theme:dark";
 if(/(english|ইংরেজি|ingreji)/.test(q)&&/(koro|kor|change|switch|করো|কর)/.test(q))return "lang:en";
 if(/(bangla|বাংলা)/.test(q)&&/(koro|kor|change|switch|করো|কর)/.test(q))return "lang:bn";
 if(/(facebook group|fb group|ফেসবুক গ্রুপ|গ্রুপে|group e|group-এ)/.test(q))return "fbgroup";
 if(/(youtube|ইউটিউব)/.test(q))return "youtube";
 if(/(wallpaper|ওয়ালপেপার)/.test(q))return "wallpaper";
 if(/(quiz|কুইজ)/.test(q))return "quiz";
 if(/(compare|কমপেয়ার|তুলনা)/.test(q))return "compare";
 const named=[["owner",/(titan|owner|মালিক|club)/],["blade",/(blade|ব্লেড)/],["kaafi",/(kaafi|কাফি)/],["kuttush",/(kuttush|কুট্টুশ)/],["nejad",/(nejad|নেজাদ)/],["rahat",/(rahat|রাহাত)/],["flicker",/(flicker)/],["rewake",/(rewake)/],["xtrove",/(xtrov)/]].find(([,r])=>r.test(q));
 if(named&&/(profile|প্রোফাইল|page|পেজ)/.test(q))return "profile:"+named[0];
 if(/(matches|match page|ম্যাচ|result page|ফলাফল)/.test(q))return "matches";
 if(/(players|roster|squad|প্লেয়ার|দল)/.test(q))return "players";
 if(/(achievements|trophy|অর্জন)/.test(q))return "achievements";
 if(/(gallery|গ্যালারি|ছবি)/.test(q))return "gallery";
 if(/(fan zone|fanzone|ফ্যান)/.test(q))return "fanzone";
 if(/(home|হোম|homepage)/.test(q))return "home";
 if(named)return "profile:"+named[0];
 return null}
async function ask(text){addMsg(text.replace(/</g,"&lt;"),true);
const localAct=detectAction(text);
if(localAct&&runAction(localAct)){chatHistory.push({role:"User",text},{role:"TEC AGENT",text:"[action "+localAct+"]"});return}
const ty=addMsg('<span class="typing"><i></i><i></i><i></i></span>');
let replyHtml,gemAct=null;
try{let reply=await askGemini(text);
const m=reply.match(/\[\[ACTION:([a-z]+(?::[a-z]+)?)\]\]/i);
if(m){gemAct=m[1].toLowerCase();reply=reply.replace(m[0],"").trim()}
replyHtml=formatReply(reply);
chatHistory.push({role:"User",text},{role:"TEC AGENT",text:reply.slice(0,400)});
}catch(e){ /* fallback: instant local knowledge base */
replyHtml=answer(text);
chatHistory.push({role:"User",text},{role:"TEC AGENT",text:replyHtml.replace(/<[^>]+>/g,"").slice(0,400)});}
ty.innerHTML=replyHtml;msgs.scrollTop=msgs.scrollHeight;speak(replyHtml);
if(gemAct)setTimeout(()=>runAction(gemAct),700)}
panel.querySelector("#daForm").onsubmit=e=>{e.preventDefault();const inp=panel.querySelector("#daInput");const v=inp.value.trim();if(!v)return;inp.value="";ask(v)};
panel.querySelectorAll(".da-chips button").forEach(c=>c.onclick=()=>ask(c.textContent));
})();

/* ===== v3 shared helpers ===== */
(function(){
const A=window.BT1_ASSETS||{},D=window.BT1_DATA||{};
const ICONS={
youtube:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1.5" y="4.5" width="21" height="15" rx="4" fill="#FF0000"/><path d="M10 8.8v6.4L15.6 12z" fill="#fff"/></svg>',
tiktok:'<svg viewBox="0 0 24 24" aria-hidden="true" class="brand-ico tiktok-ico"><rect width="24" height="24" rx="6" fill="#000"/><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" fill="#25F4EE" transform="translate(-.55,.45) scale(.92) translate(1,1)"/><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" fill="#FE2C55" transform="translate(.55,-.35) scale(.92) translate(1,1)"/><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" fill="#fff" transform="scale(.92) translate(1,1)"/></svg>',
facebook:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#1877F2"/><path d="M15.8 21v-6.2h2.1l.3-2.4h-2.4V10.8c0-.7.2-1.2 1.2-1.2h1.3V7.4c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.2-3.2 3.3v1.8H11v2.4h2.2V21z" fill="#fff"/></svg>',
globe:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="#00e676" stroke-width="2"/><path d="M2.5 12h19M12 2.5c2.7 2.6 4 5.8 4 9.5s-1.3 6.9-4 9.5c-2.7-2.6-4-5.8-4-9.5s1.3-6.9 4-9.5z" fill="none" stroke="#00e676" stroke-width="2"/></svg>'};
function iconFor(label){const l=String(label).toLowerCase();
if(l.includes("tiktok"))return ICONS.tiktok;
if(l.includes("facebook"))return ICONS.facebook;
if(l.includes("liquipedia")||l.includes("wiki")||l.includes("website"))return ICONS.globe;
return ICONS.youtube}
function socialBtns(list){return (list||[]).map(s=>`<a href="${s[1]}" target="_blank" rel="noopener">${iconFor(s[0])}<span>${s[0]}</span></a>`).join("")}
function memberImg(m,cls){ /* hero frame for raad */
 if(m.id==="owner")return `<div class="hero-frame"><img src="${A.raad}" alt="${m.name} bundle character on a golden royal throne with crown — TOP 1 king pose"></div>`;
 return `<img ${cls?`class="${cls}"`:""} src="${A[m.id]}" alt="${m.name} photo">`}
function playerCard(p){const isOwner=p.id==="owner";
return `<a class="player tilt" href="player.html?id=${p.id}" aria-label="${p.name} full profile">
${memberImg(p)}
<div class="info"><span class="role ${isOwner?"owner":p.type==="former"?"former":""}">${p.role}</span>
<h3>${p.name}</h3><p>${p.real}${p.tag?" • "+p.tag:""}</p><span class="view">View Profile →</span></div></a>`}
function esc(x){return String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function matchCard(m){const pts=m.points?Math.min(100,Math.round(m.points/1.1)):0;
const badges=[m.placement?`<span class="place-badge">${esc(m.placement)}</span>`:"",m.points?`<span class="pts-badge">${m.points} pts</span>`:"",m.booyahs?`<span class="boo-badge">🔥 ${m.booyahs} Booyah${m.booyahs>1?"s":""}</span>`:"",m.elims?`<span class="pts-badge">${m.elims} elims</span>`:""].join("");
return `<article class="match ${m.type==="Official"?"official":"unofficial"}" data-type="${esc(m.type)}">
<time datetime="${esc(m.iso||"")}">${esc(m.date)}${m.time?`<small>${esc(m.time)} BD</small>`:""}</time>
<div class="match-main"><div class="match-tags"><span class="chan">${esc(m.channel)}</span><span class="role ${m.type==="Official"?"owner":""}">${m.type==="Official"?"🏆 Official":"⚔️ Unofficial"}</span></div>
<h3>${esc(m.title)}</h3><p>${esc((window.BT1&&BT1.lang==='en'&&m.noteEn)?m.noteEn:m.note)}</p>${badges?`<div class="result-badges">${badges}</div>`:""}
${m.points?`<div class="pts-bar" role="img" aria-label="${m.points} points"><i style="width:${pts}%"></i></div>`:""}</div>
<div class="match-side"><div class="res">${esc(m.result)}</div>
${(m.stream||m.link)?`<a class="watch watch-stream" href="${esc(m.stream||m.link)}" target="_blank" rel="noopener" aria-label="Watch stream: ${esc(m.title)}">${ICONS.youtube}<span>🔴 Watch Stream</span></a>`:""}${m.resultLink?`<a class="watch watch-result" href="${esc(m.resultLink)}" target="_blank" rel="noopener" aria-label="Watch result: ${esc(m.title)}">${ICONS.facebook||""}<span>🏆 Watch Result</span></a>`:""}${!(m.stream||m.link)&&!m.resultLink?`<span class="no-link">Standings verified</span>`:""}
<button type="button" class="share-btn" data-share="${esc(m.title+" — "+m.result+" | TEC x RHK")}">Share ↗</button></div>
</article>`}
function scheduledCard(m){return `<article class="sched-card">
<div class="sched-time"><b>${esc(m.time)}</b><span>${esc(m.cadence)}</span></div>
<div class="match-main"><div class="match-tags"><span class="chan">${esc(m.channel)}</span><span class="role ${m.type==="Official"?"owner":""}">${esc(m.type)}</span><span class="expected-badge">${esc(m.status)}</span></div>
<h3>${esc(m.title)}</h3><p>${esc(m.note)}</p><p class="sched-next">⏭️ ${esc(m.next)}</p></div>
<div class="match-side">${m.link?`<a class="watch" href="${esc(m.link)}" target="_blank" rel="noopener">${ICONS.youtube}<span>Channel / Watch</span></a>`:""}</div></article>`}
document.addEventListener("click",async e=>{const b=e.target.closest("[data-share]");if(!b)return;
const data={title:"TEC x RHK",text:b.dataset.share,url:location.href};
try{if(navigator.share)await navigator.share(data);else{await navigator.clipboard.writeText(data.text+" "+data.url);window.bt1Toast&&bt1Toast("✅ Result link copy হয়ে গেছে!")}}catch(_){}});
function bindTilt(scope){if(matchMedia("(hover:none)").matches)return;
(scope||document).querySelectorAll(".tilt").forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect();
const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
c.style.transform=`perspective(800px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-6px)`};
c.onmouseleave=()=>c.style.transform=""})}
window.BT1={iconFor,socialBtns,playerCard,matchCard,scheduledCard,bindTilt,memberImg,ICONS,esc};
/* footer socials */
const fs=document.getElementById("footerSocial");
if(fs&&D.owner)fs.innerHTML=socialBtns(D.owner.social.concat([["Facebook Group","https://www.facebook.com/groups/redhawks.fam/"]]));
})();

/* ===== v5 features: live banner, theme, language, reminder, wallpaper ===== */
(function(){
const A=window.BT1_ASSETS||{},D=window.BT1_DATA||{};
const lang=localStorage.getItem("bt1_lang")==="en"?"en":"bn";
const theme=localStorage.getItem("bt1_theme")==="light"?"light":"dark";
document.documentElement.dataset.theme=theme;
document.documentElement.lang=lang==="en"?"en":"bn";
const T={
bn:{live:"LIVE চলছে",watch:"Watch Stream",compare:"Compare",quiz:"Quiz",themeLight:"☀️ Light",themeDark:"🌙 Dark",langBtn:"EN",reminder:"Match Reminder",wallpaper:"📱 Wallpaper"},
en:{live:"LIVE NOW",watch:"Watch Stream",compare:"Compare",quiz:"Quiz",themeLight:"☀️ Light",themeDark:"🌙 Dark",langBtn:"বাংলা",reminder:"Match Reminder",wallpaper:"📱 Wallpaper"}}[lang];
/* English bios (verified facts, translated) */
const BIO_EN={
owner:"Titan Esports Club is a Chinese esports organization founded in March 2021. On 27 April 2026 it acquired the Red Hawks roster, forming TEC x RHK.",
blade:"Captain and rusher of TEC x RHK. Led RedHawks to the FFWS Bangladesh 2025 title and Global Finals Jakarta; XTE Invitational League 2026 MVP.",
kaafi:"Rifler of TEC x RHK, part of the FFWS Global Finals 2025 roster.",
kuttush:"Support player of TEC x RHK, FFWS Bangladesh 2025 champion.",
nejad:"Rusher of TEC x RHK, FFWS Bangladesh 2025 champion.",
rahat:"Sniper of the 2026 TEC roster, Esports World Cup Paris player.",
flicker:"Sniper of the FFWS Global Finals 2025 roster.",
rewake:"TEC x RHK player in the FFBPL Season 5 lineup.",
xtrove:"TEC x RHK player in the FFBPL Season 5 lineup."};
/* EN dictionary: exact/partial text replacements (BN -> EN) */
const DICT=[
["Owner ","Owner "],["-র team — Bangladesh-এর গর্ব। FFWS Grand Finalist, FFBPL Season 5 table topper, আর প্রতিদিন unofficial tournament-এ লড়াই। এটাই TECXRHK-এর অফিসিয়াল হোম।","'s team — the pride of Bangladesh. FFWS Grand Finalist, FFBPL Season 5 table topper, fighting in unofficial tournaments every day. This is the official home of TECXRHK."],
["🔥 Daily Match Update","🔥 Daily Match Update"],["Meet The Squad →","Meet The Squad →"],
["👑 TEAM OWNER","👑 TEAM OWNER"],["Meet The Owner","Meet The Owner"],
["👑 Team Owner • Former TOP.1RAAD","👑 Team Owner • Former TOP.1RAAD"],
["YouTube Subscribers","YouTube Subscribers"],["View Profile →","View Profile →"],
["OUR STORY","OUR STORY"],["About The Team","About The Team"],["Read more ↓","Read more ↓"],["Read less ↑","Read less ↑"],
["TEC x RHK, সবার কাছে TECXRHK — বাংলাদেশের Free Fire esports-এর একটা নাম, যার গল্পটা শুধু trophy দিয়ে মাপা যায় না। সবুজ মাঠ আর লাল সূর্যের রঙ বুকে নিয়ে এই দলটা প্রতিটা match-এ নামে একটাই বিশ্বাস নিয়ে: “We Believe in Domination।” দেশের সবচেয়ে বড় মঞ্চ FFWS Bangladesh 2025-এর Grand Final-এ 5th place পাওয়ার পর থেকে TECXRHK প্রমাণ করেছে, তারা শুধু অংশ নিতে আসে না — তারা শীর্ষের জন্যই লড়ে।","TEC x RHK, known to everyone as TECXRHK, is a name in Bangladesh Free Fire esports whose story cannot be measured by trophies alone. Carrying the green field and red sun in their hearts, this team enters every match with one belief: “We Believe in Domination.” Since finishing 5th at the FFWS Bangladesh 2025 Grand Final, the country's biggest stage, TECXRHK has proven they do not come just to participate — they fight for the top."],
["TECXRHK-এর গল্প আসলে একটা বিশ্বাসের গল্প — বাংলাদেশের ছেলেরা পারবে, শীর্ষে উঠবেই। প্রতিটা Booyah, প্রতিটা clutch, প্রতিটা হারের পর আবার ঘুরে দাঁড়ানো — সব মিলিয়েই এই দল। আর এই গল্পের পরের পৃষ্ঠাটা লেখা হচ্ছে প্রতিদিন, প্রতিটা match-এ।","The story of TECXRHK is really a story of belief — the boys of Bangladesh can do it, they will rise to the top. Every Booyah, every clutch, every comeback after a loss — together they make this team. And the next page of this story is being written every day, in every match."],
["🔴 LATEST RESULTS","🔴 LATEST RESULTS"],["Latest Matches","Latest Matches"],["⚔️ Unofficial Results","⚔️ Unofficial Results"],["🏆 Official","🏆 Official"],
["THE SQUAD","THE SQUAD"],["Roster Preview","Roster Preview"],["Current starting five — পুরো roster, substitute আর former legends Players page-এ।","The current starting five — full roster, substitute and former legends on the Players page."],["Full Roster →","Full Roster →"],
["EXPLORE TECXRHK","EXPLORE TECXRHK"],["More To Explore","More To Explore"],["সবকিছু এখন আলাদা page-এ সাজানো — যেটা দেখতে চাও, সেখানে যাও।","Everything is arranged on separate pages — go wherever you want."],
["Owner Titan Esports Club আর পুরো squad-এর profile, facts ও socials।","Owner Titan Esports Club and the full squad — profiles, facts and socials."],["View Players →","View Players →"],
["Daily Matches","Daily Matches"],["প্রতিদিনের unofficial tournament আর official match-এর সব result।","All daily unofficial tournament and official match results."],["View Matches →","View Matches →"],["আরো match দেখো ↓","See more matches ↓"],
["Achievements","Achievements"],["FFWS Grand Final থেকে FFBPL table topper — verified trophy road।","From FFWS Grand Final to FFBPL table topper — the verified trophy road."],["View Journey →","View Journey →"],
["Gallery","Gallery"],["Owner ও squad-এর আসল ছবি, বড় করে দেখার lightbox সহ।","Real photos of the owner and squad, with a lightbox to view large."],["View Gallery →","View Gallery →"],
["Official Facebook Group","Official Facebook Group"],["TECXRHK-এর official fan group — match update, result আর আড্ডা।","TECXRHK's official fan group — match updates, results and adda."],["Join Group →","Join Group →"],
["Fan Zone","Fan Zone"],["TEC AGENT-এর সাথে chat, official channels আর fan message।","Chat with TEC AGENT, official channels and fan messages."],["Join Fan Zone →","Join Fan Zone →"],
["Players & Roster","Players & Roster"],["Owner Titan Esports Club, current starting five, substitute আর former legends — কার্ডে ক্লিক করলেই আলাদা page-এ full profile, সব তথ্যসহ।","Owner Titan Esports Club, the current starting five, substitute and former legends — click a card for the full profile on its own page."],
["Owner","Owner"],["All Players","All Players"],["Current Squad","Current Squad"],["Substitute / Former","Substitute / Former"],
["Matches & Results","Matches & Results"],["All ","All "],["⚔️ Unofficial Results ","⚔️ Unofficial Results "],["🏆 Official Results ","🏆 Official Results "],
["Tournament, channel বা result খুঁজো…","Search tournament, channel or result…"],["Channel","Channel"],["সব channel","All channels"],["Share page ↗","Share page ↗"],
["কিছু পাওয়া যায়নি","Nothing found"],["Search বা channel filter বদলে আবার try করো।","Change the search or channel filter and try again."],["Reset filters","Reset filters"],
["📌 সততা note: যেখানে placement/points verified না, সেখানে “Played / Finalist” লেখা আছে — অনুমান করে result বানানো হয় না। আজকের match জানতে ","📌 Honesty note: where placement/points are not verified, it says “Played / Finalist” — results are never made up. To know today's match, ask "],
["-কে জিজ্ঞেস করো।","."],
["টি match"," matches"],["টি "," "],[" দেখানো হচ্ছে"," shown"],["টি champion / #1 finish"," champion / #1 finishes"],["মোট verified ","total verified "],["🔴 Today — আজকের update","🔴 Today — today's update"],["Yesterday — গতকাল","Yesterday"],["Earlier","Earlier"],
["Standings verified","Standings verified"],["Share ↗","Share ↗"],["🔴 Watch Stream","🔴 Watch Stream"],["🏆 Watch Result","🏆 Watch Result"],["⚔️ Unofficial","⚔️ Unofficial"],["🏆 Official","🏆 Official"],
["Achievements & Journey","Achievements & Journey"],["Verified tournament journey — কোনো বানানো title নয়, শুধু প্রমাণিত result।","The verified tournament journey — no made-up titles, only proven results."],
["TEAM TIMELINE","TEAM TIMELINE"],["Journey Timeline","Journey Timeline"],["TOURNAMENT RECORD","TOURNAMENT RECORD"],["Tournaments Table","Tournaments Table"],
["সাম্প্রতিক verified tournament entry — date, channel, type আর result এক নজরে।","Recent verified tournament entries — date, channel, type and result at a glance."],
["Date","Date"],["Tournament","Tournament"],["Type","Type"],["Result","Result"],["🔥 Daily Match Details দেখো","🔥 See Daily Match Details"],
["MEDIA","MEDIA"],["Owner ও squad-এর আসল ছবি — ক্লিক করলে বড় করে দেখা যাবে।","Real photos of the owner and squad — click to view large."],
["💚 FAN ZONE","💚 FAN ZONE"],["Fan Zone & TEC AGENT","Fan Zone & TEC AGENT"],
["Team নিয়ে যেকোনো প্রশ্ন TEC AGENT-কে করো, official channel-এ follow করো, আর fan message পাঠাও।","Ask TEC AGENT anything about the team, follow the official channels, and send a fan message."],
["TECXRHK-এর official AI assistant। Daily match update, player info, Titan Esports Club, tournament result — বাংলায় প্রশ্ন করলেই উত্তর!","TECXRHK's official AI assistant. Daily match updates, player info, Titan Esports Club, tournament results — ask in Bangla or English!"],
["👑 Chat শুরু করো","👑 Start Chat"],["Official Channels","Official Channels"],["Send Fan Message","Send Fan Message"],
["তোমার নাম","Your name"],["Your name","Your name"],["Message","Message"],["TECXRHK-এর জন্য শুভকামনা লেখো…","Write your wishes for TECXRHK…"],["Save Message 💌","Save Message 💌"],
["Facebook Group • TECXRHK fans","Facebook Group • TECXRHK fans"],["subscribers","subscribers"],["followers","followers"],
["← Back to Players","← Back to Players"],["PROFILE INFO","PROFILE INFO"],["Profile Info","Profile Info"],["ABOUT","ABOUT"],["TROPHY ROAD","TROPHY ROAD"],["FOLLOW","FOLLOW"],["Socials","Socials"],["THE FAMILY","THE FAMILY"],["Other Members","Other Members"],["🔥 Daily Match Update দেখো","🔥 See Daily Match Update"],
["👑 Owner","👑 Owner"],["Substitute","Substitute"],["Former Player","Former Player"],["Official social link শীঘ্রই আসছে","Official social links coming soon"],
["Face reveal হয়নি — bundle character-ই তার পরিচয়","Face never revealed — the bundle character is his identity"],
["না — bundle character-ই তার পরিচয়","No — the bundle character is his identity"],
["Home","Home"],["Players","Players"],["Matches","Matches"],
["We Believe in Domination • Titan Esports Club x Red Hawks • Free Fire Esports • Bangladesh 🇧🇩","We Believe in Domination • Titan Esports Club x Red Hawks • Free Fire Esports • Bangladesh 🇧🇩"],
["Results verified from Liquipedia, official team site & tournament records.","Results verified from Liquipedia, official team site & tournament records."],
["আজকের match update","Today's match update"],["Owner কে?","Who is the owner?"],["Player list","Player list"],["Latest result","Latest result"],["FFBPL S5 result","FFBPL S5 result"],
["যেকোনো প্রশ্ন করো — TECXRHK বা অন্য কিছু…","Ask anything — TECXRHK or beyond…"],
["আসসালামু আলাইকুম! 👑 আমি ","Assalamu Alaikum! 👑 I am "],
[", TEC x RHK-এর official assistant।\nTeam, player, Titan Esports Club, daily tournament update সহ যেকোনো প্রশ্নের উত্তর দিতে পারি — আমি এখন Gemini-powered smart agent! 🧠",", the official assistant of TEC x RHK.\nI can answer anything — team, players, Titan Esports Club, daily tournament updates — I am now a Gemini-powered smart agent! 🧠"],
["👑 Titan Esports Club x Red Hawks — 2.08M+ Subscribers","👑 Titan Esports Club x Red Hawks — 2.08M+ Subscribers"],
["📺 প্রতিদিন Unofficial Tournament — সন্ধ্যা ৭টা–রাত ১০টা","📺 Unofficial Tournaments Daily — 7 PM to 10 PM"],
["🇧🇩 FFWS BD 2025 Grand Final — 5th Place","🇧🇩 FFWS BD 2025 Grand Final — 5th Place"],
["💚 We Believe in Domination","💚 We Believe in Domination"],
["Team Created","Team Created"],
["Game 1 (Bermuda) BOOYAH 🔥 12 finalist-এর মধ্যে 4th।","Game 1 (Bermuda) BOOYAH 🔥 4th among 12 finalists."],
["দুই player পাশাপাশি — role, facts, achievements compare করো।","Two players side by side — compare role, facts and achievements."],
["১০টা verified প্রশ্ন — দেখি তুমি কত বড় TECXRHK fan!","10 verified questions — let's see how big a TECXRHK fan you are!"],
["TITAN ESPORTS CLUB নামে entry, 6 maps।","Entered as TITAN ESPORTS CLUB, 6 maps."],
["8 maps, Titan/X2/A1-দের সাথে final।","8 maps, final with Titan/X2/A1."],
["A1 Esports-এর ঠিক পেছনে, মাত্র 1 point difference!","Right behind A1 Esports, only 1 point difference!"],
["Team Infinity-র ঠিক পেছনে।","Right behind Team Infinity."],
["40,000 BDT pool — Champion Rush-এ TECXRHK champion!","40,000 BDT pool — TECXRHK champion in Champion Rush!"],
["12 finalist-এর একজন TECXRHK।","TECXRHK is one of the 12 finalists."],
["TEC x RHK-এর যাত্রা শুরু (official team site অনুযায়ী) — Titan Esports Club শুরু থেকেই team owner।","The journey of TEC x RHK begins (according to the official team site) — Titan Esports Club has been team owner from the very beginning."],
["Dhaka-তে Grand Final-এ 95 points নিয়ে 5th। Global Finals থেকে মাত্র প্রায় 4 points দূরে।","5th with 95 points at the Grand Final in Dhaka. Only about 4 points away from the Global Finals."],
["Free Fire MAX Asia Invitational-এ participation.","Participation in the Free Fire MAX Asia Invitational."],
["Fall-এ 11th, 64 points, BDT 60,000 prize।","11th in Fall, 64 points, BDT 60,000 prize."],
["প্রতিটা ছবি থেকে 1080×1920 phone wallpaper-ও download করা যাবে 📱","You can also download a 1080×1920 phone wallpaper from every photo 📱"],
["Match Reminder চালু করো","Turn On Match Reminder"],
["🌆 সন্ধ্যা ৭টা (7 PM)","🌆 7 PM slot"],["🌙 রাত ১০টা (10 PM)","🌙 10 PM slot"],
["🧠 Fan Quiz খেলো","🧠 Play Fan Quiz"],["⏰ Reminder চালু করো","⏰ Turn Reminder On"],
["TOP.1RAAD হিসেবে খেলেছেন, team 5th place।","Played as TOP.1RAAD, team finished 5th."],
["টানা দুইবার Content Legend।","Content Legend two times in a row."],
["Average views/stream অনুযায়ী শীর্ষে।","Top by average views per stream."],
["(দ্রুত বাড়ছে)","(growing fast)"],["The Goat-এর হয়ে।","With The Goat."],
["Asia level-এ 4th place।","4th place at Asia level."],
["TECXRHK-এর হয়ে R1–R2 1st।","1st in R1–R2 with TECXRHK."],
["একই রাতে ৩টা trophy: Best Esports Content Creator, Best Esports Co-Streamer ও Best Gameplay Content।","3 trophies in one night: Best Esports Content Creator, Best Esports Co-Streamer and Best Gameplay Content."],
["Best Esports Content Creator, Best Esports Co-Streamer ও Best Gameplay Content — একই রাতে ৩টা trophy Titan Esports Club-র।","Best Esports Content Creator, Best Esports Co-Streamer and Best Gameplay Content — 3 trophies in one night for Titan Esports Club."],
["আজ রাত 7:00 PM","Tonight 7:00 PM"],
["আজ রাত ৭টায় Quarter Final 🔥 50,000 BDT prize pool, 12 teams — TECXRHK সবার উপরে!","Quarter Final tonight at 7:00 PM. 50,000 BDT prize pool, 12 teams including TEC x RHK."],
["হিসেবে","as"],["অনুযায়ী","according to"],["খেলেছেন","played"],["জন্য","for"],["সাথে","with"],["থেকে","from"],["হয়ে","with"],["করে","doing"],["আছে","is"],["নিয়ে","with"],["মধ্যে","among"],["ঠিক","right"],["পেছনে","behind"],["শুধু","only"],["আর","and"],["ও","and"],["এ","in"],["এর","of"],["টা",""],["টি",""],["গুলো",""],["দের",""],["কে",""],["তে",""],["য়",""],["।","."]
,["বাংলাদেশের","Bangladesh's"],["অংশগ্রহণ।","participation."],["অংশগ্রহণ","participation"]
];
function translateNode(root){
 if(lang!=="en"||!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{
   const p=n.parentElement;if(!p||["SCRIPT","STYLE","TEXTAREA"].includes(p.tagName))return NodeFilter.FILTER_REJECT;
   return n.nodeValue.trim()?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(n=>{let v=n.nodeValue;DICT.forEach(([a,b])=>{if(a!==b&&v.includes(a))v=v.split(a).join(b)});if(v!==n.nodeValue)n.nodeValue=v});
 root.querySelectorAll&&root.querySelectorAll("[placeholder]").forEach(el=>{let v=el.placeholder;DICT.forEach(([a,b])=>{if(v.includes(a))v=v.split(a).join(b)});el.placeholder=v});
}
/* nav controls + extra links */
function injectNav(){
 const links=document.getElementById("links");if(!links||links.dataset.v5)return;links.dataset.v5=1;
 const path=location.pathname.split("/").pop()||"index.html";
 [["compare.html",T.compare],["quiz.html",T.quiz]].forEach(([href,label])=>{
   const a=document.createElement("a");a.href=href;a.textContent=label;
   if(path===href){a.className="active";a.setAttribute("aria-current","page")}links.appendChild(a)});
 const ctr=document.createElement("span");ctr.className="nav-ctr";
 const tb=document.createElement("button");tb.type="button";tb.className="nav-btn nav-btn-icon";tb.textContent=theme==="light"?"🌙":"☀️";tb.title=theme==="light"?T.themeDark:T.themeLight;
 tb.setAttribute("aria-label","Toggle dark/light theme");
 tb.onclick=()=>{localStorage.setItem("bt1_theme",theme==="light"?"dark":"light");location.reload()};
 const lb=document.createElement("button");lb.type="button";lb.className="nav-btn";lb.textContent=T.langBtn;
 lb.setAttribute("aria-label","Switch language English/Bangla");
 lb.onclick=()=>{localStorage.setItem("bt1_lang",lang==="en"?"bn":"en");location.reload()};
 ctr.append(tb,lb);
 const burger=document.getElementById("burger");
 if(burger&&burger.parentNode)burger.parentNode.insertBefore(ctr,burger);else links.appendChild(ctr);
 const fl=document.querySelector(".footer-links");
 if(fl&&!fl.dataset.v5){fl.dataset.v5=1;[["compare.html",T.compare],["quiz.html",T.quiz]].forEach(([h,l])=>{const a=document.createElement("a");a.href=h;a.textContent=l;fl.appendChild(a)})}
}
/* LIVE banner (homepage) */
function liveEntry(){
 /* Auto-expiry: banner removes itself after endsAt, or 6h after startedAtISO, or if daily entry is not today (Dhaka). */
 const now=Date.now();
 const fresh=x=>{
   if(x.endsAt&&now>Date.parse(x.endsAt))return false;
   if(x.startedAtISO&&now-Date.parse(x.startedAtISO)>6*3600*1000)return false;
   return true;
 };
 if(D.live&&(D.live.title||D.live.link)&&fresh(D.live))return D.live;
 const today=new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Dhaka"});
 const m=(D.daily||[]).find(x=>(x.live===true||String(x.status||x.result||"").toUpperCase()==="LIVE")&&(!x.iso||x.iso===today)&&fresh(x));
 return m?{title:m.title,channel:m.channel,link:m.stream||m.link,startedAt:m.time||""}:null;
}
function injectLive(){
 const path=location.pathname.split("/").pop()||"index.html";
 if(path!=="index.html"&&path!=="")return;
 const live=liveEntry();if(!live)return;
 const main=document.querySelector("main");if(!main||document.getElementById("liveBanner"))return;
 const b=document.createElement("div");b.id="liveBanner";b.className="live-banner";b.setAttribute("role","alert");
 b.innerHTML=`<span class="live-dot" aria-hidden="true"></span><b>🔴 ${T.live}:</b><span class="live-title">${live.title||"TECXRHK Match"}${live.channel?" • "+live.channel:""}${live.startedAt?" • "+live.startedAt:""}</span>${live.link?`<a class="btn live-btn" href="${live.link}" target="_blank" rel="noopener">🔴 ${T.watch} →</a>`:""}`;
 main.prepend(b);
}
/* reminder engine */
function reminderState(){try{return JSON.parse(localStorage.getItem("bt1_reminder")||"{}")}catch(_){return{}}}
function saveReminder(s){localStorage.setItem("bt1_reminder",JSON.stringify(s))}
function notify(title,body,url){
 if(!("Notification" in window)||Notification.permission!=="granted")return false;
 try{const n=new Notification(title,{body,icon:A.logo||undefined});n.onclick=()=>{window.focus();if(url)location.href=url};return true}catch(_){return false}
}
function reminderTick(){
 const s=reminderState();if(!s.enabled)return;
 const now=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Dhaka"}));
 const today=now.toISOString().slice(0,10),mins=now.getHours()*60+now.getMinutes();
 (s.slots||[19,22]).forEach(h=>{
   const key=today+"-"+h;
   if(mins>=h*60&&mins<h*60+15&&s.lastSlot!==key){
     s.lastSlot=key;saveReminder(s);
     notify("🔴 TECXRHK Match Time!",lang==="en"?`Usual ${h===19?"7 PM":"10 PM"} tournament slot — check today's match update.`:`সাধারণত ${h===19?"সন্ধ্যা ৭টা":"রাত ১০টা"}র tournament slot — আজকের match update দেখো।`,"matches.html");
   }});
 const live=liveEntry();
 if(live&&s.lastLive!==live.title){s.lastLive=live.title;saveReminder(s);
   notify("🔴 TECXRHK LIVE!",(live.title||"")+(live.channel?" • "+live.channel:""),live.link||"matches.html");}
}
setInterval(reminderTick,30000);
/* wallpaper generator 1080x1920 */
async function downloadWallpaper(id,label){
 const src=A[id];if(!src)return;
 const img=new Image();img.src=src;await img.decode().catch(()=>new Promise(r=>{img.onload=r;img.onerror=r}));
 const logo=new Image();logo.src=A.logo||"";await logo.decode().catch(()=>{});
 const c=document.createElement("canvas");c.width=1080;c.height=1920;const x=c.getContext("2d");
 const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,"#04120b");g.addColorStop(.55,"#071c11");g.addColorStop(1,"#0a2416");
 x.fillStyle=g;x.fillRect(0,0,1080,1920);
 const rg=x.createRadialGradient(540,760,80,540,760,760);rg.addColorStop(0,"rgba(0,230,118,.35)");rg.addColorStop(1,"rgba(0,0,0,0)");
 x.fillStyle=rg;x.fillRect(0,0,1080,1920);
 x.strokeStyle="rgba(255,193,7,.5)";x.lineWidth=6;x.strokeRect(36,36,1008,1848);
 /* cover-fit image in central frame */
 const fx=90,fy=300,fw=900,fh=1050;
 x.save();x.beginPath();x.roundRect(fx,fy,fw,fh,48);x.clip();
 const scale=Math.max(fw/img.width,fh/img.height),dw=img.width*scale,dh=img.height*scale;
 x.drawImage(img,fx+(fw-dw)/2,fy+(fh-dh)/2,dw,dh);x.restore();
 x.strokeStyle="#00e676";x.lineWidth=8;x.beginPath();x.roundRect(fx,fy,fw,fh,48);x.stroke();
 if(logo.width){x.save();x.beginPath();x.arc(540,190,86,0,7);x.clip();x.drawImage(logo,454,104,172,172);x.restore();
 x.strokeStyle="#ffc107";x.lineWidth=6;x.beginPath();x.arc(540,190,86,0,7);x.stroke()}
 x.textAlign="center";x.fillStyle="#ffc107";x.font="800 44px Orbitron, Arial";
 x.fillText("TEC X RHK",540,1455);
 x.fillStyle="#ffffff";x.font="900 72px Orbitron, Arial";
 const name=(label||id).toUpperCase();let fs=72;x.font=`900 ${fs}px Orbitron, Arial`;
 while(x.measureText(name).width>940&&fs>30){fs-=4;x.font=`900 ${fs}px Orbitron, Arial`}
 x.fillText(name,540,1560);
 x.fillStyle="#00e676";x.font="700 42px 'Hind Siliguri', Arial";
 x.fillText("We Believe in Domination 🇧🇩",540,1660);
 x.fillStyle="rgba(255,255,255,.75)";x.font="600 34px Arial";
 x.fillText("FREE FIRE ESPORTS • BANGLADESH",540,1760);
 const a=document.createElement("a");a.download="tecxrhk-"+id+"-wallpaper-1080x1920.jpg";
 a.href=c.toDataURL("image/jpeg",.92);a.click();
 window.bt1Toast&&bt1Toast(lang==="en"?"📱 Wallpaper downloaded (1080×1920)":"📱 Wallpaper download হয়েছে (1080×1920)");
}
window.BT1=window.BT1||{};
Object.assign(window.BT1,{lang,theme,T,bio:p=>(lang==="en"&&BIO_EN[p.id])?BIO_EN[p.id]:p.bio,
 liveEntry,downloadWallpaper,reminderState,saveReminder,notify,translateNode});
function init(){injectNav();injectLive();translateNode(document.body);
 let t;const obs=new MutationObserver(ms=>{clearTimeout(t);t=setTimeout(()=>{translateNode(document.body)},120)});
 obs.observe(document.body,{childList:true,subtree:true});
 setTimeout(()=>obs.disconnect(),8000);
 reminderTick();}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
