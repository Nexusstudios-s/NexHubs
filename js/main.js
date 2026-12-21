(function(){
var n=17,wall=document.getElementById('wall');
for(var r=0;r<3;r++){
var row=document.createElement('div');row.className='row';
for(var k=0;k<2;k++)for(var i=0;i<n;i++){
var d=document.createElement('div');d.className='cv c'+(((i*5+r*4)%n)+1);row.appendChild(d);
}
wall.appendChild(row);
}
var mv=document.getElementById('mv');
mv.addEventListener('click',function(){
var p=wall.classList.toggle('pause');
mv.setAttribute('aria-pressed',p);
mv.textContent=p?'Reanudar movimiento':'Pausar movimiento';
});
var base='https://github.com/Nexusstudios-s/NexHub/releases/download/v2.3.0/';
var ua=(navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||navigator.userAgent||'';
var b=document.getElementById('main-dl'),m=document.getElementById('meta');
if(/win/i.test(ua)){
b.href=base+'NexHub-Setup-x86_64.exe';b.textContent='Descargar para Windows';
document.getElementById('p-win').classList.add('me');m.textContent='Versión 2.3.0 · Instalador para Windows';
}else if(/linux|x11/i.test(ua)){
b.href=base+'NexHub-x86_64.AppImage';b.textContent='Descargar para Linux';
document.getElementById('p-lin').classList.add('me');m.textContent='Versión 2.3.0 · AppImage para Linux';
}
var nv=document.querySelector('nav.top');
function sc(){nv.classList.toggle('sc',window.scrollY>40);}
sc();window.addEventListener('scroll',sc,{passive:true});
document.querySelectorAll('.card,.pn,.gem').forEach(function(el){
el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px');});
});
document.addEventListener('dragstart',function(e){if(e.target.tagName==='IMG')e.preventDefault();});
document.addEventListener('contextmenu',function(e){if(e.target.tagName==='IMG')e.preventDefault();});
})();