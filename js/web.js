'use strict';
const $=i=>document.getElementById(i),D=6.19,nf=x=>x.toFixed(1).replace('.',','),mm=s=>Math.floor(s/60)+':'+String(Math.round(s%60)).padStart(2,'0');
const calc=()=>{
  const p=+$('ritmo').value,v=+$('vueltas').value,t=Math.round(p*D/60),d=60-t;
  $('ro').textContent=mm(p)+' /km';$('vo').textContent=v;$('km').textContent=nf(v*D)+' km';
  $('b').style.width=t/60*100+'%';$('tc').textContent=t+' min';$('td').textContent=d+' min';
  const h=v*D;
  $('nota').textContent=d<=5?'Vas muy justo: sin margen para comer ni para un imprevisto.':h>=42.2?'Con '+v+' vueltas ya superas la distancia de un maratón.':h>=21.1?'Con '+v+' vueltas pasas de la media maratón.':'Buen objetivo para una primera vez.';
};
if($('ritmo')){$('ritmo').addEventListener('input',calc);$('vueltas').addEventListener('input',calc);calc()}
const E=[9.1,7.9,8.1,8.6,9.1,10.5,13,17.2,18.1,16.7,15.8,13.9,13.4,12.8,12,11.6,10,9.6,8.9,9,9.6,11.6,12.7,11.9,11.2,8.9,7.5,6.8,6.2,5.5,5.1,4.9,4.8,5,6.2,7.7,6.2,5.2,5.1,6,6.4,7.8,10.6,10,7.6,5.9,5,4.9,5.2,6,7.5,8.5,7.8,7.2,5.7,5.1,5.2,6.8,9.4,9.1,7.6,8.1,9.1];
const svg=$('perfil'),draw=()=>{
  const w=svg.clientWidth;if(!w)return;const H=240,b=204,x=i=>i/(E.length-1)*w,y=e=>b-e/20*160,L=E.map((e,i)=>x(i).toFixed(1)+' '+y(e).toFixed(1)).join('L');
  svg.setAttribute('viewBox','0 0 '+w+' '+H);
  svg.innerHTML='<path d="M0 '+b+'L'+L+'L'+w+' '+b+'Z" fill="#ffd9a0"/><path d="M'+L+'" fill="none" stroke="#fff" stroke-width="3"/>'+[0,1,2,3,4,5,6].map(k=>'<text x="'+k/D*w+'" y="'+(b+24)+'" text-anchor="'+(k?'middle':'start')+'">'+(k?k:'km 0')+'</text>').join('')+'<text x="'+(x(8)+12)+'" y="'+(y(18.1)-12)+'">18 m</text>';
};
// --- Datos por rellenar cuando estén decididos ---
const TELEFONO='';   // WhatsApp de la organización con prefijo y sin espacios, p. ej. 34XXXXXXXXX
const ENLACE_COBRO=''; // enlace https:// de cobro (Stripe, SumUp...). Vacío: pago cerrado
const PRECIO='8 €';     // p. ej. '12 €'
const FORM_GOOGLE='https://docs.google.com/forms/d/e/1FAIpQLSexl_oWJYuqKNPlf1QIieqW-0khJP-AxifxwXvhlEe3BD_A8g/viewform'; // enlace para compartir del formulario de Google. Si se rellena, sustituye al de la web
const menu=$('menu'),mb=$('mb'),cerrar=()=>{menu.classList.remove('open');mb.setAttribute('aria-expanded','false')};
mb.addEventListener('click',()=>mb.setAttribute('aria-expanded',menu.classList.toggle('open')));
addEventListener('keydown',e=>{if(e.key==='Escape')cerrar()});
menu.addEventListener('click',e=>{if(e.target.closest('a'))cerrar()});
if($('alta')){
if(FORM_GOOGLE.startsWith('https://')){$('alta').hidden=true;$('gform').href=FORM_GOOGLE;$('gform').hidden=false;$('intro').textContent='Rellena el formulario. Es gratis; la plaza llega cuando te la confirmen.'}
$('alta').addEventListener('submit',e=>{e.preventDefault();
  const t=['Preinscripción: El Altet Backyard Ultra','Nombre: '+$('nombre').value.trim(),'Me invita: '+$('parte').value.trim(),'Vueltas: '+$('meta').value,'Lo más largo que he corrido: '+$('largo').value,'Soy mayor de edad y he leído las reglas.'].join('\n');
  $('texto').value=t;$('wa').href='https://wa.me/'+TELEFONO+'?text='+encodeURIComponent(t);$('aviso').textContent='';$('listo').hidden=false;$('listo').focus();$('listo').scrollIntoView({block:'center'})});
$('alta').addEventListener('input',()=>{$('listo').hidden=true});
$('copiar').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('texto').value);$('aviso').textContent='Copiado. Pégalo en WhatsApp y envíalo.'}catch{$('texto').select();$('aviso').textContent='No se ha podido copiar. Mantén pulsado el texto y elige Copiar.'}});
if(ENLACE_COBRO.startsWith('https://')){$('irp').href=ENLACE_COBRO;$('irp').hidden=false;$('estado').textContent=(PRECIO?'Precio: '+PRECIO+'. ':'')+'Paga solo si ya te han confirmado la plaza.'}
}
if(svg)new ResizeObserver(draw).observe(svg);
// Vídeo de la portada: arranca solo. Si el móvil lo impide (bajo consumo), lo hace al primer toque
const vid=$('fondo');
if(vid){
  const bt=$('pausa');let parado=false;
  const pon=()=>{if(!parado&&vid.paused)vid.play().catch(()=>{})};
  vid.muted=true;vid.autoplay=true;
  vid.src=matchMedia('(max-width:760px)').matches?vid.dataset.movil:vid.dataset.ancho;
  vid.addEventListener('playing',()=>{vid.classList.add('on');bt.textContent='Pausar vídeo'});
  vid.addEventListener('pause',()=>{bt.textContent='Reproducir vídeo'});
  vid.addEventListener('canplay',pon);
  bt.addEventListener('click',()=>{parado=!vid.paused;parado?vid.pause():pon()});
  for(const t of ['touchend','click','keydown'])document.addEventListener(t,e=>{if(!bt.contains(e.target))pon()});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)pon()});
  addEventListener('pageshow',pon);
  bt.textContent='Reproducir vídeo';bt.hidden=false;pon();
}
