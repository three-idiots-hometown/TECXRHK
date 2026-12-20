
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
let lang=store.get('tec-lang')||'en';
let theme=store.get('tec-theme')||'dark';
document.documentElement.dataset.theme=theme;
const renderers=[];
function applyLang(){document.documentElement.lang=lang==='bn'?'bn':'en';
 $$('[data-bn]').forEach(e=>{const v=lang==='bn'?e.dataset.bn:e.dataset.en;if(v!=null)e.innerHTML=v;});
 const lb=$('#langBtn');if(lb)lb.textContent=lang==='bn'?'EN':'বাংলা';
 renderers.forEach(f=>{try{f(lang)}catch(e){}});}
function applyTheme(){document.documentElement.dataset.theme=theme;const tb=$('#themeBtn');if(tb)tb.textContent=theme==='dark'?'Light':'Dark';}
function applyAssets(){const A=window.TEC_ASSETS||{};$$('[data-asset]').forEach(e=>{if(A[e.dataset.asset])e.src=A[e.dataset.asset];});}
window.__tecAssets=function(){applyAssets();applyLang();};
function countUp(c){if(c.dataset.done)return;c.dataset.done=1;const n=+c.dataset.count||0;let s=0;
 const t=setInterval(()=>{s+=Math.max(1,Math.ceil(n/30));if(s>=n){s=n;clearInterval(t)}c.textContent=s},40);
 setTimeout(()=>{clearInterval(t);c.textContent=n},2500);}
function revealEl(e){e.classList.add('in');
 e.querySelectorAll('.bar i').forEach(b=>b.style.width=(b.dataset.w||0)+'%');
 e.querySelectorAll('[data-count]').forEach(countUp);
 if(e.hasAttribute&&e.hasAttribute('data-count'))countUp(e);}
let inited=false;
function init(){if(inited)return;inited=true;
 applyAssets();
 const lb=$('#langBtn'),tb=$('#themeBtn'),mb=$('#menuBtn'),dr=$('#drawer'),cd=$('#closeDrawer');
 if(lb)lb.onclick=()=>{lang=lang==='bn'?'en':'bn';store.set('tec-lang',lang);applyLang();};
 if(tb)tb.onclick=()=>{theme=theme==='dark'?'light':'dark';store.set('tec-theme',theme);applyTheme();};
 if(mb&&dr)mb.onclick=()=>dr.classList.add('open');
 if(cd&&dr)cd.onclick=()=>dr.classList.remove('open');
 if(dr)dr.addEventListener('click',e=>{if(e.target.id==='drawer')e.target.classList.remove('open')});
 applyTheme();applyLang();
 if('IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){revealEl(e.target);io.unobserve(e.target);}}),{threshold:0,rootMargin:'0px 0px 12% 0px'});
 $$('.reveal').forEach(e=>io.observe(e));
 }else{$$('.reveal').forEach(revealEl);}
 /* Backstop: nothing may stay hidden or at 0, whatever happens */
 setTimeout(()=>{$$('.reveal').forEach(e=>{const r=e.getBoundingClientRect();if(r.top<innerHeight*1.2)revealEl(e);});
 $$('[data-count]').forEach(c=>{if(!c.dataset.done&&c.getBoundingClientRect().top<innerHeight)c.textContent=c.dataset.count;});},1500);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.addEventListener('load',()=>{init();applyAssets();});
const L=(bn,en)=>lang==='bn'?bn:en;
