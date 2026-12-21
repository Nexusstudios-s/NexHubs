const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Tema: sol en claro, luna en oscuro
try{root.dataset.theme=localStorage.getItem('nx-theme')||'dark'}catch(e){}
const icon=()=>$('#theme').innerHTML='<svg class="ic" viewBox="0 0 24 24">'+(root.dataset.theme==='light'?'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>':'<path d="M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z"/>')+'</svg>';icon();
$('#theme').onclick=()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('nx-theme',root.dataset.theme)}catch(e){}icon()};
// Traductor
const m=document.cookie.match(/googtrans=\/es\/([\w-]+)/);
$('#lb').onclick=()=>$('#lb').setAttribute('aria-expanded',!($('#lm').hidden=!$('#lm').hidden));
$$('#lm button').forEach(b=>b.onclick=()=>{const l=b.dataset.l,c='googtrans='+(l==='es'?';expires=Thu, 01 Jan 1970 00:00:00 GMT':'/es/'+l)+';path=/';document.cookie=c;document.cookie=c+';domain=.'+location.hostname;location.reload()});
if(m){$('#lb span').textContent=m[1].toUpperCase();window.gtInit=()=>new google.translate.TranslateElement({pageLanguage:'es',autoDisplay:false},'gt');const s=document.createElement('script');s.src='https://translate.google.com/translate_a/element.js?cb=gtInit';document.body.append(s)}
// Estrellas reales del repositorio, sin caché; si GitHub limita, usa shields.io
const setStars=v=>$$('[data-stars]').forEach(e=>e.textContent=v);
const getJSON=u=>fetch(u,{cache:'no-store'}).then(r=>r.ok?r.json():Promise.reject());
const stars=()=>getJSON('https://api.github.com/repos/Nexusstudios-s/NexHub').then(d=>d.stargazers_count).catch(()=>getJSON('https://img.shields.io/github/stars/Nexusstudios-s/NexHub.json').then(d=>/^\d/.test(d.value)?d.value:Promise.reject())).then(setStars).catch(()=>{});
stars();addEventListener('focus',stars);
// Estrellas
const cv=$('#snow'),x=cv.getContext('2d');let f=[];
const size=()=>{cv.width=innerWidth;cv.height=innerHeight;f=Array.from({length:Math.min(110,innerWidth/11)},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,r:Math.random()*2+.5}))};
const draw=()=>{x.clearRect(0,0,cv.width,cv.height);x.fillStyle=root.dataset.theme==='light'?'#4d86b0':'#dff3ff';x.shadowColor=x.fillStyle;x.shadowBlur=8;f.forEach(p=>{if(!still){p.y=(p.y+p.r*.2)%cv.height}x.globalAlpha=.7;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()});requestAnimationFrame(draw)};
addEventListener('resize',size);size();draw();

