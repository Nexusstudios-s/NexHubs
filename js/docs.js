const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
$('#q').oninput=e=>{const v=norm(e.target.value);$$('.doc').forEach(d=>d.hidden=!norm(d.textContent).includes(v));$$('.grp').forEach(g=>g.hidden=!g.querySelector('.doc:not([hidden])'));$('#none').hidden=!!$('.doc:not([hidden])')};
