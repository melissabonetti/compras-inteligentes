/* Página de posts do grupo (posts.html). Gerada automaticamente. */
var FIXOS=[{"titulo": "Mensagem fixada do grupo", "texto": "📌 *BEM-VINDO(A) AO COMPRAS INTELIGENTES* 🛍️\n\nAqui você recebe todo dia achadinhos da Shopee com desconto de verdade, conferidos antes de postar.\n\n🛒 *Todas as ofertas num só lugar:*\nhttps://comprasinteligentes.pages.dev\n\n🙏 *Chame quem gosta de economizar:*\nhttps://chat.whatsapp.com/K9jphIBHSoBC5JrLnY1UF2\n\nℹ️ Os preços podem mudar a qualquer momento na Shopee. Ao comprar pelos nossos links, podemos receber uma comissão, sem custo extra para você."}, {"titulo": "Descrição do grupo", "texto": "🛍️ Compras Inteligentes: achadinhos e promoções da Shopee com desconto de verdade, todos os dias.\n\n🛒 Veja todas as ofertas: https://comprasinteligentes.pages.dev\n\n📌 Regras: só administradores postam. Sem spam e sem correntes.\n\nℹ️ Participamos do programa de afiliados da Shopee: ao comprar pelos nossos links, podemos receber uma comissão, sem custo extra para você."}, {"titulo": "Convite para compartilhar", "texto": "📣 *AVISO IMPORTANTE* 📣\n\nOi, gente! 💛 Todo dia mandamos aqui ofertas conferidas: Natal, beleza, casa, cozinha, moda e muito mais.\n\n🙏 *Peço um favor:* compartilhe o link do grupo com amigas, mãe, irmã e colegas do trabalho. Quanto mais gente, mais promoção a gente consegue garimpar pra todo mundo!\n\n👉 Entre e compartilhe: https://chat.whatsapp.com/K9jphIBHSoBC5JrLnY1UF2\n\nObrigada por estar aqui! 🛍️✨"}, {"titulo": "WhatsApp Business: mensagem de saudação", "texto": "Oi! 👋 Que bom te ver por aqui.\n\n🛒 Todas as nossas ofertas da Shopee estão aqui, atualizadas: https://comprasinteligentes.pages.dev\n\n📲 Quer receber as promoções do dia? Entre no grupo VIP: https://chat.whatsapp.com/K9jphIBHSoBC5JrLnY1UF2"}, {"titulo": "WhatsApp Business: mensagem de ausência", "texto": "Oi! No momento não consigo responder, mas já já te retorno. 😊\n\nEnquanto isso, veja as ofertas do dia: https://comprasinteligentes.pages.dev"}];
var DATA=(function(){
var SITE='https://comprasinteligentes.pages.dev',GRUPO='https://chat.whatsapp.com/K9jphIBHSoBC5JrLnY1UF2',POR_DIA=25,INI=9;
function brl(v){return 'R$ '+v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
function short(n){n=n.replace(/\s*\(.*?\)/g,'').replace(/\s+–.*/,'');var o='';n.split(/\s+/).some(function(x){if((o+' '+x).trim().length>34)return true;o=(o+' '+x).trim()});return o.toUpperCase()}
function shop(d){var m=d.match(/[Ll]oja oficial ([^.]+?)\./);if(m)return 'loja oficial '+m[1];m=d.match(/Loja ([^.]+?)\.(?:\s|$)/);return m?'loja '+m[1]:''}
function stats(d){var s=[],r=d.match(/nota (\d,\d)/),m=d.match(/Mais de ([\d.]+ mil) vendid/i),q=d.match(/(\d+) vendidos por mês/);if(r)s.push('Nota '+r[1]);if(m)s.push('+'+m[1]+' vendidos');else if(q)s.push(q[1]+' vendidos/mês');else if(/Quase mil/.test(d))s.push('quase mil vendidos');return s.join(' · ')}
function msg(p){var pf=p.priceFrom!==false,off=p.oldPrice>p.price,L=[short(p.name)+' '+(pf?'A PARTIR DE':'POR')+' '+brl(p.price)+' 🚨','','🛍️ '+p.name,''];
 if(off)L.push('de '+brl(p.oldPrice),(pf?'a partir de':'por')+' '+brl(p.price)+' 🔥','💸 Você economiza '+brl(p.oldPrice-p.price));else L.push((pf?'a partir de':'por')+' '+brl(p.price)+' 🔥');
 if(p.priceNote)L.push('ℹ️ '+p.priceNote);var sh=shop(p.description||'');L.push('','✅ Vendido na Shopee'+(sh?' pela '+sh:''));var st=stats(p.description||'');if(st)L.push('⭐ '+st);
 L.push('','🛒 Compre aqui 👉 '+SITE+'/produto.html?id='+p.id,'🔗 Link direto da loja: '+p.link,'','📲 Grupo com vagas: '+GRUPO);return L.join('\n')}
var act=(window.PRODUCTS||[]).filter(function(p){return p.active!==false}),ord=[];
/* produtos mais novos primeiro: cada leva (data) entra inteira antes da anterior, misturando categorias */
var datas=[];act.forEach(function(p){var d=p.date||'';if(datas.indexOf(d)<0)datas.push(d)});datas.sort().reverse();
datas.forEach(function(dt){var by={},cats=[];
 act.filter(function(p){return (p.date||'')===dt}).sort(function(a,b){return (b.oldPrice-b.price)/b.oldPrice-(a.oldPrice-a.price)/a.oldPrice}).forEach(function(p){if(!by[p.category]){by[p.category]=[];cats.push(p.category)}by[p.category].push(p)});
 cats.sort(function(a,b){return by[b].length-by[a].length});var left=true;while(left){left=false;cats.forEach(function(c){if(by[c].length){ord.push(by[c].shift());left=true}})}});
var dias=[];ord.forEach(function(p,i){var d=Math.floor(i/POR_DIA),k=i%POR_DIA,mi=INI*60+k*30;(dias[d]=dias[d]||[]).push({hora:('0'+Math.floor(mi/60)).slice(-2)+':'+(mi%60?'30':'00'),nome:p.name,cat:p.category,texto:msg(p),img:p.image})});
return {dias:dias,fixos:FIXOS};
})();
var KEY='ci-posts-v3',done={};try{done=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(done))}catch(e){}}
var tabs=DATA.dias.map(function(_,i){return{id:'d'+i,label:'Dia '+(i+1)}}).concat([{id:'fixos',label:'Fixos do grupo'}]);
var cur='d0';
function esc(s){return s.replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function toast(m){var t=document.getElementById('toast');t.textContent=m;t.classList.add('show');clearTimeout(window._t);window._t=setTimeout(function(){t.classList.remove('show')},1800)}
function copy(txt){function fb(){var a=document.createElement('textarea');a.value=txt;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();var ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();toast(ok?'Copiado!':'Selecione o texto e copie manualmente')}
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(txt).then(function(){toast('Copiado!')},fb)}else fb()}
function card(key,hora,nome,txt,img){var d=done[key];return '<div class="card'+(d?' done':'')+'" data-k="'+key+'"><div class="top"><span class="hora">'+esc(hora)+'</span><span class="nome">'+esc(nome)+'</span>'+(key.indexOf('f')===0?'':'<label class="chk"><input type="checkbox" data-done="'+key+'"'+(d?' checked':'')+'> enviado</label>')+'</div>'+(img?'<img class="ph" loading="lazy" src="'+img+'" alt="">':'')+'<pre>'+esc(txt)+'</pre><div class="acts">'+(img?'<button class="btn wa full" data-share="'+key+'">Enviar com foto</button><button class="btn ghost" data-cimg="'+key+'">Copiar foto</button><button class="btn copy" data-copy="'+key+'">Copiar texto</button><a class="btn ghost full" data-dl="'+key+'" href="#">Baixar foto</a>':'<button class="btn copy" data-copy="'+key+'">Copiar</button><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(txt)+'">Enviar no WhatsApp</a>')+'</div></div>'}
var IMG={},BASE='https://down-br.img.susercontent.com/file/';
function getBlob(k){return fetch(IMG[k],{mode:'cors'}).then(function(r){if(!r.ok)throw 0;return r.blob()})}
function toPng(b){return createImageBitmap(b).then(function(bm){var c=document.createElement('canvas');c.width=bm.width;c.height=bm.height;c.getContext('2d').drawImage(bm,0,0);return new Promise(function(res){c.toBlob(res,'image/png')})})}
function share(k){getBlob(k).then(function(b){var f=new File([b],'oferta.jpg',{type:b.type||'image/jpeg'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){return navigator.share({files:[f],text:TXT[k]}).catch(function(){})}
  copy(TXT[k]);toast('Seu navegador não envia foto direto. Texto copiado: use Copiar foto.')}).catch(function(){toast('Não consegui baixar a foto agora')})}
function copyImg(k){if(!window.ClipboardItem||!navigator.clipboard){toast('Use Baixar foto neste navegador');return}
 getBlob(k).then(toPng).then(function(p){return navigator.clipboard.write([new ClipboardItem({'image/png':p})])}).then(function(){toast('Foto copiada! Cole no WhatsApp')}).catch(function(){toast('Não deu para copiar. Use Baixar foto')})}
function dl(k){getBlob(k).then(function(b){var u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='oferta-'+k+'.jpg';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000)}).catch(function(){toast('Não consegui baixar a foto agora')})}
var TXT={};
function render(){document.getElementById('tabs').innerHTML=tabs.map(function(t){return '<button class="tab'+(t.id===cur?' on':'')+'" data-tab="'+t.id+'">'+t.label+'</button>'}).join('');
 var h='';
 if(cur==='fixos'){h+='<div class="tip">Fixe a primeira mensagem no grupo e cole a descrição nas configurações do grupo. As duas últimas vão no WhatsApp Business (Ferramentas comerciais → Mensagem de saudação / Mensagem de ausência).</div>';
  DATA.fixos.forEach(function(f,i){var k='f'+i;TXT[k]=f.texto;h+=card(k,'📌',f.titulo,f.texto)})}
 else{var i=+cur.slice(1),posts=DATA.dias[i];var n=posts.filter(function(_,j){return done['d'+i+'-'+j]}).length;
  h+='<p class="prog">'+n+' de '+posts.length+' enviados neste dia</p>';
  posts.forEach(function(p,j){var k='d'+i+'-'+j;TXT[k]=p.texto;IMG[k]=p.img;h+=card(k,p.hora,p.nome,p.texto,p.img)})}
 document.getElementById('main').innerHTML=h}
document.addEventListener('click',function(e){var t=e.target.closest('[data-tab]');if(t){cur=t.dataset.tab;render();window.scrollTo(0,0);return}
 var c=e.target.closest('[data-copy]');if(c){copy(TXT[c.dataset.copy]);return}var s=e.target.closest('[data-share]');if(s){share(s.dataset.share);return}var ci=e.target.closest('[data-cimg]');if(ci){copyImg(ci.dataset.cimg);return}var d=e.target.closest('[data-dl]');if(d){e.preventDefault();dl(d.dataset.dl)}});
document.addEventListener('change',function(e){var k=e.target.dataset.done;if(k){if(e.target.checked)done[k]=1;else delete done[k];save();render()}});
render();
