
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let lang=localStorage.getItem('tec-lang')||'bn';
let theme=localStorage.getItem('tec-theme')||'dark';
document.documentElement.dataset.theme=theme;
const renderers=[];
function applyLang(){document.documentElement.lang=lang==='bn'?'bn':'en';
 $$('[data-bn]').forEach(e=>e.innerHTML=lang==='bn'?e.dataset.bn:e.dataset.en);
 $('#langBtn').textContent=lang==='bn'?'EN':'বাংলা';
 renderers.forEach(f=>f(lang));}
function applyTheme(){document.documentElement.dataset.theme=theme;$('#themeBtn').textContent=theme==='dark'?'☀️':'🌙';}
document.addEventListener('DOMContentLoaded',()=>{
 const A=window.TEC_ASSETS||{};$$('[data-asset]').forEach(e=>e.src=A[e.dataset.asset]||'');
 $('#langBtn').onclick=()=>{lang=lang==='bn'?'en':'bn';localStorage.setItem('tec-lang',lang);applyLang();};
 $('#themeBtn').onclick=()=>{theme=theme==='dark'?'light':'dark';localStorage.setItem('tec-theme',theme);applyTheme();};
 $('#menuBtn').onclick=()=>$('#drawer').classList.add('open');
 $('#closeDrawer').onclick=()=>$('#drawer').classList.remove('open');
 $('#drawer').addEventListener('click',e=>{if(e.target.id==='drawer')e.target.classList.remove('open')});
 applyTheme();applyLang();
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');
   e.target.querySelectorAll('.bar i').forEach(b=>b.style.width=b.dataset.w+'%');
   e.target.querySelectorAll('[data-count]').forEach(c=>{let n=+c.dataset.count,s=0;let t=setInterval(()=>{s+=Math.ceil(n/30);if(s>=n){s=n;clearInterval(t)}c.textContent=s},40)});}}),{threshold:.12});
 $$('.reveal').forEach(e=>io.observe(e));
});
const L=(bn,en)=>lang==='bn'?bn:en;
