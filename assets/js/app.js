(function(){
var E=window.EVENTO,G=window.GUESTS;
var T=new Date(E.data).getTime(),LB=['dias','horas','min','seg'];
var st=document.getElementById('st'),inp=document.getElementById('in'),msg=document.getElementById('msg');
var step=1,busy=false,cur=null,blocks=[],timers=[];
function $(i){return document.getElementById(i)}
function later(f,t){timers.push(setTimeout(f,t))}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function norm(s){return s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'')}
function find(v){var n=norm(v);if(!n)return null;for(var i=0;i<G.length;i++){var g=G[i];if(n===norm(g.nome)||n===norm(g.nome.split(' ')[0])||n===norm(g.id))return g}return null}
function p2(n){return n<10?'0'+n:''+n}
function tick(){
var d=T-Date.now();
document.querySelectorAll('[data-cd]').forEach(function(el){
if(d<=0){el.innerHTML='<div class="sc" style="font-size:36px">O grande dia chegou</div>';return}
var s=Math.floor(d/1000),v=[p2(Math.floor(s/86400)),p2(Math.floor(s%86400/3600)),p2(Math.floor(s%3600/60)),p2(s%60)];
if(!el.querySelector('.cell')){el.innerHTML=LB.map(function(l){return '<div class="cell"><span class="n"></span><span class="l">'+l+'</span></div>'}).join('')}
var ns=el.querySelectorAll('.n');for(var i=0;i<4;i++)ns[i].textContent=v[i];
});
}
function build(g){
var f=g.nome.split(' ')[0],lv=g.nivel,t=g.t||[],P=E.padrao,h='';
var m1=t[0]||(f+', quero você comigo nesse dia.'),m2=t[1]||P.m2,m3=t[2]||P.m3;
h+='<div class="bk rv"><div style="font-size:22px;font-style:italic;line-height:1.5;color:#6E0F35;padding:4px 0 14px">'+esc(m1)+'</div></div>';
h+='<div class="bk rv"><div style="font-size:20px;line-height:1.5;padding:4px 0 14px">'+esc(m2)+'</div></div>';
if(lv>=2)h+='<div class="bk rv"><div style="font-size:20px;font-style:italic;line-height:1.5;color:#6E0F35;padding:4px 0 14px">'+esc(m3)+'</div></div>';
if(lv>=3&&g.fotos){var im='';for(var i=1;i<=g.fotos;i++)im+='<img src="assets/img/fotos/'+g.id+'/'+i+'.jpg" alt="Foto '+i+' de '+esc(f)+' e Jade" loading="lazy">';
h+='<div class="bk rv"><div class="gal">'+im+'</div></div>'}
if(lv>=3)h+='<div class="bk rv"><div style="background:#4A0A1E;color:#F7EFE6;padding:20px 18px;margin:4px 0 20px;text-align:left"><div class="lbl" style="font-size:10px;color:#FFB6C1;margin-bottom:8px">Mensagem especial</div><div style="font-size:19px;line-height:1.5;font-style:italic">'+esc(g.especial||P.especial)+'</div></div></div>';
h+='<div class="bk rv info dh"><div style="margin:4px 0 22px;border-top:.5px solid #C45F78;padding-top:20px"><div class="lbl fl" style="font-size:10px;margin-bottom:14px">Faltam</div><div class="cd light fl" data-cd style="margin-bottom:24px"></div><div style="display:flex;justify-content:center;gap:34px"><div><div class="lbl" style="font-size:10px">Data</div><div style="font-size:24px">'+E.dataTexto+'</div></div><div><div class="lbl" style="font-size:10px">Hora</div><div style="font-size:24px">'+E.horaTexto+'</div></div></div></div></div>';
h+='<div class="bk rv info"><div style="padding:0 0 20px"><div class="lbl" style="font-size:10px;margin-bottom:6px">Onde</div><div style="font-size:26px;line-height:1.2;margin-bottom:14px">'+esc(E.local)+'</div><a class="btn noexp" href="'+E.mapa+'" target="_blank" rel="noopener" style="padding:11px 0"><i class="ti ti-map-pin" style="font-size:15px;vertical-align:-2px;margin-right:4px"></i>Ver no mapa</a></div></div>';
h+='<div class="bk rv info"><div style="background:#F1D3D3;padding:14px 16px;margin-bottom:22px;text-align:left"><div class="lbl" style="font-size:10px;margin-bottom:4px">Observações</div><div style="font-size:18px;line-height:1.4;white-space:pre-line">'+esc(E.observacoes)+'</div></div></div>';
h+='<div class="bk rv info"><div><a class="btn noexp" href="https://wa.me/'+E.whatsapp+'?text='+encodeURIComponent(E.msgWhatsapp)+'" target="_blank" rel="noopener" style="background:#6E0F35;color:#F7EFE6;margin-bottom:6px"><i class="ti ti-brand-whatsapp" style="font-size:16px;vertical-align:-3px;margin-right:6px"></i>Confirmar presença</a><div class="sn noexp" style="font-size:11px;color:#6E0F35;margin-bottom:4px">Abre o WhatsApp com: '+esc(E.msgWhatsapp)+'</div><div class="sn" style="font-size:12px;font-weight:500;letter-spacing:.06em;color:#6E0F35;margin-bottom:14px">'+esc(E.prazo)+'</div><div class="noexp" style="display:flex;gap:8px"><button class="btn" data-ex="png" style="padding:11px 0"><i class="ti ti-download" style="font-size:15px;vertical-align:-2px;margin-right:4px"></i>PNG</button><button class="btn" data-ex="pdf" style="padding:11px 0"><i class="ti ti-download" style="font-size:15px;vertical-align:-2px;margin-right:4px"></i>PDF</button></div></div></div>';
$('bks').innerHTML=h;
$('pn').textContent=g.nome;
$('cvr').style.display=lv>=2?'block':'none';
$('capa').src='assets/img/capa.jpg';
blocks=[].slice.call(document.querySelectorAll('.bk'));
document.querySelectorAll('[data-ex]').forEach(function(b){b.onclick=function(){exportar(b.getAttribute('data-ex'))}});
tick();
}
function paint(){blocks.forEach(function(b,i){b.classList.toggle('on',i<step)});$('nx').style.display=step>=blocks.length?'none':'block'}
function dots(){var c=$('dots');c.innerHTML='';var cols=['#FFB6C1','#F7EFE6','#C45F78'];
for(var i=0;i<16;i++){var d=document.createElement('span');d.className='dot';var s=4+Math.round(Math.random()*4);
d.style.cssText='width:'+s+'px;height:'+s+'px;left:'+(18+Math.random()*64)+'%;top:'+(58+Math.random()*14)+'%;background:'+cols[i%3]+';--x:'+Math.round(Math.random()*60-30)+'px;animation-delay:'+(Math.random()*1.1).toFixed(2)+'s';c.appendChild(d)}}
function success(g){
busy=true;cur=g;build(g);
$('gn').textContent='Olá, '+g.nome.split(' ')[0];
dots();st.classList.add('ok');
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
later(function(){st.classList.add('open')},rm?100:1900);
later(function(){st.classList.add('done');paint();window.scrollTo(0,0)},rm?300:4600);
}
function submit(){
if(busy)return;
if(!inp.value.trim()){msg.textContent='Digite seu nome para continuar.';return}
var g=find(inp.value);
if(!g){msg.textContent='Não encontramos esse nome. Confira como está no convite.';inp.classList.remove('shake');void inp.offsetWidth;inp.classList.add('shake');return}
success(g);
}
function toast(t){var e=$('toast');e.textContent=t;e.classList.add('on');setTimeout(function(){e.classList.remove('on')},3000)}
function loadScript(src){return new Promise(function(ok,no){var s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function exportar(tipo){
toast('Preparando seu convite…');
var libs=[loadScript('assets/js/vendor/html2canvas.min.js')];
if(tipo==='pdf')libs.push(loadScript('assets/js/vendor/jspdf.umd.min.js'));
Promise.all(libs).then(function(){
st.classList.add('exporting');if(tipo==='pdf')st.classList.add('pdf');
return new Promise(function(r){setTimeout(r,150)}).then(function(){return html2canvas($('inv'),{scale:2,useCORS:true,backgroundColor:'#F7EFE6'})});
}).then(function(cv){
st.classList.remove('exporting','pdf');
var nome='convite-jade-'+cur.id;
if(tipo==='png'){var a=document.createElement('a');a.download=nome+'.png';a.href=cv.toDataURL('image/png');a.click()}
else{var w=cv.width/2,h=cv.height/2,pdf=new window.jspdf.jsPDF({unit:'px',format:[w,h],orientation:h>w?'p':'l',hotfixes:['px_scaling']});pdf.addImage(cv.toDataURL('image/jpeg',.92),'JPEG',0,0,w,h);pdf.save(nome+'.pdf')}
toast('Convite baixado.');
}).catch(function(e){st.classList.remove('exporting','pdf');console.error(e);toast(location.protocol==='file:'?'Para baixar, abra o site por um servidor (não direto pelo arquivo).':'Não foi possível baixar agora. Tente de novo.')});
}
function voltar(){
timers.forEach(clearTimeout);timers=[];
busy=false;cur=null;step=1;
st.classList.remove('ok','open','done','exporting','pdf');
inp.value='';msg.textContent='';$('dots').innerHTML='';
try{history.replaceState(null,'',location.pathname)}catch(e){}
window.scrollTo(0,0);inp.focus({preventScroll:true});
}
$('back').onclick=voltar;
$('go').onclick=submit;
inp.onkeydown=function(e){if(e.key==='Enter')submit()};
inp.oninput=function(){msg.textContent='';inp.classList.remove('pulse');void inp.offsetWidth;inp.classList.add('pulse')};
$('nx').onclick=function(){step++;paint()};
tick();setInterval(tick,1000);
var id=new URLSearchParams(location.search).get('id');
if(id){var g=find(id);if(g){inp.value=g.nome.split(' ')[0];later(function(){success(g)},700)}}
})();
