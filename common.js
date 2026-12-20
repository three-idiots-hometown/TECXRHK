
const D=window.TEC_DATA,A=window.TEC_ASSETS;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$$('[data-asset]').forEach(i=>{if(A[i.dataset.asset])i.src=A[i.dataset.asset]});
const page=document.body.dataset.page;
$$('.rail nav a,.bottomnav a').forEach(a=>{if(a.dataset.p===page)a.classList.add('on')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{rootMargin:'30% 0px'});
$$('.reveal').forEach(el=>io.observe(el));
if(D.live&&D.live.title){const b=$('#livebar');if(b){b.classList.add('show');b.innerHTML=`<div class="wrap">🔴 LIVE NOW — ${D.live.title} &nbsp;<a href="${D.live.link}" target="_blank" rel="noopener" style="text-decoration:underline">Watch Stream ↗</a></div>`}}
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function roster(el,list){if(!el)return;el.innerHTML=list.map((p,i)=>`<a class="row reveal in" href="player.html?id=${p.id}"><span class="idx">${String(i+1).padStart(2,'0')}</span><img src="${A[p.id]||A.logo}" alt="${esc(p.name)}"><span><h3>${esc(p.name)}</h3><span class="real">${esc(p.real)} — ${esc(p.tag||'')}</span></span><span class="role">${esc(p.role)}<br><span class="arrow">→</span></span></a>`).join('')}
roster($('#rosterHome'),D.players.filter(p=>p.type==='current'));
roster($('#rosterAll'),D.players);
function fixtures(el,list){if(!el)return;el.innerHTML=list.map(m=>`<article><div class="date"><small>${esc(m.type||'')}</small>${esc(m.date)}</div><div><h3>${esc(m.title)}</h3><p>${esc(m.note)}</p><p><b>${esc(m.channel||'')}</b></p></div><div class="result ${/CHAMPION/.test(m.result)?'win':''}">${esc(m.result)}</div></article>`).join('')||'<p>কোনো match নেই।</p>'}
fixtures($('#fixturesHome'),D.daily.slice(0,4));
fixtures($('#fixturesAll'),D.daily);
function newsList(el,list){if(!el)return;el.innerHTML=list.map(n=>`<article><div class="date"><small>${esc(n.cat)}</small>${esc(n.date)}</div><div><h3>${esc(n.title)}</h3><p>${esc(n.body)}</p><p><b>Source:</b> ${esc(n.source)}</p></div><a class="result" href="${n.link}" target="_blank" rel="noopener">SOURCE ↗</a></article>`).join('')||'<p>News নেই।</p>'}
newsList($('#newsHome'),D.news.slice(0,3));
if($('#newsAll')){const render=c=>newsList($('#newsAll'),c==='all'?D.news:D.news.filter(n=>n.cat===c));render('all');
 $$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');render(b.dataset.c)})}
if($('#timeline'))$('#timeline').innerHTML=D.timeline.map(t=>`<article><div class="yr">${esc(t[0])}</div><h3>${esc(t[1])}</h3><p>${esc(t[2])}</p></article>`).join('');
if($('#gallery'))$('#gallery').innerHTML=D.players.map(p=>`<figure><img src="${A[p.id]||A.logo}" alt="${esc(p.name)}"><figcaption>${esc(p.name)} <span>${esc(p.role)}</span></figcaption></figure>`).join('')+`<figure><img src="${A.hero}" alt="TEC x RHK team"><figcaption>TEC x RHK <span>TEAM</span></figcaption></figure><figure><img src="${A.logo}" alt="TEC logo"><figcaption>TITAN ESPORTS <span>CREST</span></figcaption></figure>`;
if(page==='player'){const id=new URLSearchParams(location.search).get('id')||'blade';
 const p=id==='owner'?D.owner:D.players.find(x=>x.id===id)||D.players[0];
 document.title=p.name+' — TECXRHK';
 $('#profile').innerHTML=`<div class="ph"><img src="${A[p.id]||A.hero}" alt="${esc(p.name)}"><div class="stamp">${esc(p.role)}</div></div>
 <div class="info"><div class="issue"><span>PLAYER FILE</span><span>TECXRHK</span></div><h1>${esc(p.name)}</h1>
 <p class="bn" style="font-size:18px;margin-top:16px">${esc(p.bio)}</p>
 <div class="facts">${p.facts.map(f=>`<div><b>${esc(f[0])}</b><span>${esc(f[1])}</span></div>`).join('')}</div>
 <h3 style="font-size:30px">Honours</h3><div class="facts">${p.achievements.map(a=>`<div><b>${esc(a[0])}</b><span><strong>${esc(a[1])}</strong> ${esc(a[2])}</span></div>`).join('')}</div>
 <div class="chips">${(p.social||[]).map(s=>`<a href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])} ↗</a>`).join('')}<a href="players.html">← Full Squad</a></div></div>`}
if(page==='compare'){const sel=(id)=>{const s=$(id);s.innerHTML=D.players.map(p=>`<option value="${p.id}">${p.name}</option>`).join('')};sel('#a');sel('#b');$('#b').selectedIndex=1;
 const show=()=>{const x=D.players.find(p=>p.id===$('#a').value),y=D.players.find(p=>p.id===$('#b').value);
 $('#cmp').innerHTML=[x,y].map(p=>`<div class="panel"><img src="${A[p.id]}" style="width:100%;height:300px;object-fit:cover;object-position:top;border:3px solid var(--ink)"><h3 style="font-size:36px;margin-top:16px">${p.name}</h3><p><b>${p.real}</b><br>${p.role}</p><div class="facts">${p.achievements.map(a=>`<div><b>${a[0]}</b><span>${a[1]}</span></div>`).join('')}</div></div>`).join('')};
 $('#a').onchange=show;$('#b').onchange=show;show()}
if(page==='quiz'){const Q=[
["TEC x RHK-এর আগের নাম কি ছিল?",["Red Hawks","A1 Esports","Jawbreakers","RBZxJB"],0],
["Team-এর slogan কোনটা?",["Never Give Up","We Believe in Domination","Play Hard","Top or Nothing"],1],
["Squad-এর captain কে?",["Kuttush","Rahat","Blade","Kaafi"],2],
["Red Hawks roster কবে Titan Esports Club-এ যোগ দেয়?",["27 April 2026","12 Feb 2023","1 Jan 2025","19 Nov 2026"],0],
["FFWS Bangladesh 2025-এ RedHawks-এর result?",["#5","Champion","#11","Runners-up"],1],
["FFWS Global Finals 2025 কোথায় হয়েছিল?",["Paris","Dhaka","Jakarta","Bangkok"],2],
["FFWS BD Spring 2026-এ TEC কত points পায়?",["130","149","168","79"],2],
["Esports World Cup 2026 কোথায় হয়েছিল?",["Paris","Jakarta","Seoul","Dubai"],0],
["XTE Invitational League 2026-এ MVP কে?",["Nejad","Blade","Rahat","Flicker"],1],
["Titan Esports Club কোন দেশের organization?",["Bangladesh","China","India","Thailand"],1]];
let i=0,score=0;const box=$('#quizBox');
const draw=()=>{if(i>=Q.length){box.innerHTML=`<h3 style="font-size:42px">Score: ${score}/${Q.length}</h3><p class="bn">${score>=8?'তুমি আসল Hawk fan! 🦅':score>=5?'ভালো! আরেকটু জানলেই perfect।':'আবার try করো, Hawk হার মানে না।'}</p><br><button class="btn" onclick="location.reload()">Play Again</button>`;return}
 box.innerHTML=`<div class="issue"><span>QUESTION ${i+1}/${Q.length}</span><span>SCORE ${score}</span></div><h3 class="bn" style="font-size:clamp(24px,3.4vw,38px);text-transform:none;font-family:'Hind Siliguri'">${Q[i][0]}</h3><div class="opts">${Q[i][1].map((o,j)=>`<button data-j="${j}">${o}</button>`).join('')}</div>`;
 box.querySelectorAll('button').forEach(b=>b.onclick=()=>{const j=+b.dataset.j;b.classList.add(j===Q[i][2]?'good':'bad');if(j===Q[i][2])score++;setTimeout(()=>{i++;draw()},750)})};draw()}
if(page==='fanzone'){const f=$('#fanForm');if(f)f.onsubmit=e=>{e.preventDefault();const n=$('#fanName').value.trim(),m=$('#fanMsg').value.trim();if(!n||!m)return;
 const wall=$('#wall');const d=document.createElement('details');d.open=true;d.innerHTML=`<summary>🦅 ${esc(n)}</summary><p>${esc(m)}</p>`;wall.prepend(d);f.reset();$('#fanOk').textContent='✅ Message wall-এ উঠেছে (এই device-এ)।'}}
