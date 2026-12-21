// Muro de portadas
for(let r=0;r<3;r++){const d=document.createElement('div');d.className='row';for(let i=0;i<34;i++){const g=new Image();g.alt='';g.src=`assets/covers/c${(i%17+r*5)%17+1}.webp`;d.append(g)}$('#wall').append(d)}
// Carrusel
const t=$('.track'),n=t.children.length;let i=0,hover=false,x0=0;
const show=k=>{i=(k+n)%n;t.style.transform=`translateX(-${i*100}%)`;$$('.dots button').forEach((d,j)=>d.classList.toggle('on',j===i))};
for(let k=0;k<n;k++){const d=document.createElement('button');d.ariaLabel='Imagen '+(k+1);d.onclick=()=>show(k);$('.dots').append(d)}
$('.prev').onclick=()=>show(i-1);$('.next').onclick=()=>show(i+1);
const c=$('.car');c.onmouseenter=()=>hover=true;c.onmouseleave=()=>hover=false;
c.ontouchstart=e=>x0=e.touches[0].clientX;c.ontouchend=e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)show(i+(d<0?1:-1))};
show(0);if(!still)setInterval(()=>hover||show(i+1),5000);
// Aparición al bajar
const o=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting&&e.target.classList.add('in')));$$('.rv').forEach(e=>o.observe(e));
// Modo consola
const cs=$$('#flow img');let a=2;
const flow=()=>{cs.forEach((c,k)=>{let d=(k-a+cs.length)%cs.length;if(d>3)d-=cs.length;c.style.transform=`translate(-50%,-50%) translateX(${d*112}%) scale(${d?.82-Math.abs(d)*.06:1.08})`;c.style.opacity=Math.abs(d)>2?0:1;c.style.zIndex=9-Math.abs(d);c.classList.toggle('on',!d)});$('#now').textContent=cs[a].alt};
cs.forEach((c,k)=>c.onclick=()=>{a=k;flow()});flow();if(!still)setInterval(()=>{a=(a+1)%cs.length;flow()},2800);
// Brillo del vidrio
$$('.box,.stores article').forEach(e=>e.onpointermove=v=>{const r=e.getBoundingClientRect();e.style.setProperty('--x',v.clientX-r.left+'px');e.style.setProperty('--y',v.clientY-r.top+'px')});
// Versión, peso y descargas reales desde GitHub
(async()=>{try{const R='https://github.com/Nexusstudios-s/NexHub/releases',r=await fetch('https://api.github.com/repos/Nexusstudios-s/NexHub/releases?per_page=100');if(!r.ok)return;const l=(await r.json()).filter(x=>!x.draft);if(!l.length)return;
const v=l.find(x=>!x.prerelease)||l[0],win=!/linux/i.test(navigator.userAgent),a=v.assets.find(x=>x.name.endsWith(win?'Setup-x86_64.exe':'.AppImage')),n=l.reduce((s,x)=>s+x.assets.reduce((t,y)=>t+y.download_count,0),0);
const el=$('#rel');el.textContent='';const add=(t,u)=>{if(el.childNodes.length)el.append(' · ');const e=document.createElement(u?'a':'span');e.textContent=t;if(u)e.href=u;el.append(e)};
add(v.tag_name);if(a)add((win?'Instalador ':'AppImage ')+Math.round(a.size/1048576)+' MB');add(l.length+(l.length===1?' versión':' versiones'),R);add(new Intl.NumberFormat('es',{notation:'compact'}).format(n)+' descargas');add('Todas las descargas',R)}catch(e){}})();
