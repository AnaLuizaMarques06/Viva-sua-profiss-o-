const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const S={get:(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch{return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};
const me=()=>S.get('vsp_sessao',null);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function sha(t){if(!(window.crypto&&crypto.subtle))return btoa(unescape(encodeURIComponent(t)));const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const emailOk=e=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
function erro(f,campo,msg){const el=$(`[data-erro="${campo}"]`,f);if(el)el.textContent=msg||'';return !msg}
/* menu: login/logout */
(()=>{const a=$('#auth');if(!a)return;const u=me(),p=a.dataset.p;
 if(u){a.innerHTML=`<a href="${p}designers.html">@${esc(u.nome)}</a> <a href="#" id="sair" style="margin-left:6px">Sair</a>`;$('#sair').onclick=e=>{e.preventDefault();localStorage.removeItem('vsp_sessao');location.href=p+'login.html'}}
 else a.innerHTML=`<a href="${p}login.html">Login</a>`})();
/* login / cadastro */
(()=>{const box=$('#login');if(!box)return;const fl=$('#f-login'),fc=$('#f-cad');
 $$('[data-aba]').forEach(b=>b.onclick=()=>{fl.hidden=b.dataset.aba!=='login';fc.hidden=b.dataset.aba!=='cad'});
 fc.onsubmit=async e=>{e.preventDefault();const n=fc.nome.value.trim(),m=fc.email.value.trim().toLowerCase(),s=fc.senha.value;let ok=true;
  ok&=erro(fc,'nome',n.length<2?'Informe seu nome ou nome artístico.':'');ok&=erro(fc,'email',emailOk(m)?'':'E-mail inválido.');ok&=erro(fc,'senha',s.length<6?'Mínimo de 6 caracteres.':'');
  const us=S.get('vsp_usuarios',{});if(ok&&us[m])ok=erro(fc,'email','Este e-mail já tem conta.');if(!ok)return;
  us[m]={nome:n.replace(/\s+/g,'_').toLowerCase(),h:await sha(s)};S.set('vsp_usuarios',us);S.set('vsp_sessao',{email:m,nome:us[m].nome});location.href='designers.html'};
 fl.onsubmit=async e=>{e.preventDefault();const m=fl.email.value.trim().toLowerCase(),us=S.get('vsp_usuarios',{}),u=us[m];
  if(!u||u.h!==await sha(fl.senha.value))return erro(fl,'senha','E-mail ou senha incorretos.');S.set('vsp_sessao',{email:m,nome:u.nome});location.href='designers.html'}})();
/* feed de designers */
(()=>{const el=$('#feed');if(!el)return;const B=el.dataset.base,u=me();let filtro='';
 const seeds=[
 {id:'s1',autor:'equipe_viva',img:B+'p1.jpg',alt:'Ilustração de personagem de cabelo azul em estilo graffiti',legenda:'Concept art estilo graffiti. Feedback sobre a paleta neon é bem-vindo!',tags:['concept-art'],likes:24,c:[['kiria','O contraste do rosa com o azul ficou incrível.']]},
 {id:'s2',autor:'nana',img:B+'p2.jpg',alt:'Mago em pixel art com cajado azul',legenda:'Sprite do mago em pixel art, 32x32 ampliado. Qual animação de idle vocês fariam?',tags:['pixel-art','personagem'],likes:18,c:[['lucas','Faria um brilho pulsando no cajado.']]},
 {id:'s3',autor:'kiria',img:B+'p3.jpg',alt:'Personagem feminina de cabelo rosa segurando uma arma',legenda:'Estudo de silhueta e iluminação para personagem jogável.',tags:['concept-art','personagem'],likes:31,c:[]},
 {id:'s4',autor:'lucas',img:B+'p4.jpg',alt:'Personagem de cabelo branco com cristais rosa',legenda:'Referência de UI/HUD e estilo visual: o que combina com um jogo de fantasia sombria?',tags:['ui-ux','referencia'],likes:12,c:[['nana','Fontes condensadas funcionam bem no HUD.']]},
 {id:'s5',autor:'equipe_viva',img:B+'p5.jpg',alt:'Arte de atirador em estilo low poly roxo e vermelho',legenda:'Level design: cenário vertical com linhas de visão guiando o jogador.',tags:['level-design'],likes:20,c:[]}];
 const posts=()=>[...S.get('vsp_posts',[]),...seeds],likes=()=>S.get('vsp_likes',{}),com=()=>S.get('vsp_com',{});
 const tagsAll=()=>[...new Set(posts().flatMap(p=>p.tags))];
 function draw(){const L=likes(),C=com();
  $('#filtros').innerHTML=`<button class="tag ${filtro?'':'on'}" data-t="">todos</button>`+tagsAll().map(t=>`<button class="tag ${filtro===t?'on':''}" data-t="${esc(t)}">#${esc(t)}</button>`).join('');
  $$('#filtros .tag').forEach(b=>b.onclick=()=>{filtro=b.dataset.t;draw()});
  el.innerHTML=posts().filter(p=>!filtro||p.tags.includes(filtro)).map(p=>{const l=L[p.id]||[],eu=u&&l.includes(u.email),cs=[...(p.c||[]),...(C[p.id]||[])];
   return `<article class="post" data-id="${p.id}"><header><span class="av">${esc(p.autor[0].toUpperCase())}</span><div><b>@${esc(p.autor)}</b><small>${p.mine?'publicado por você':'designer'}</small></div>${p.mine?'<button class="x" title="Excluir" aria-label="Excluir publicação" data-del>🗑</button>':''}</header>
   <img class="foto" src="${p.img}" alt="${esc(p.alt||p.legenda)}" loading="lazy">
   <div class="acoes"><button data-like class="${eu?'on':''}" aria-label="Curtir">${eu?'♥':'♡'}</button></div>
   <div class="corpo"><p><b>${(p.likes||0)+l.length} curtidas</b></p><p><b>@${esc(p.autor)}</b> ${esc(p.legenda)}</p><p>${p.tags.map(t=>`<span class="tag">#${esc(t)}</span>`).join(' ')}</p>
   ${cs.map(c=>`<p class="coment"><b>@${esc(c[0])}</b> ${esc(c[1])}</p>`).join('')}
   <form data-com><input name="t" maxlength="200" placeholder="Dê um feedback construtivo…" aria-label="Comentário" required><button class="btn" style="padding:8px 16px">Enviar</button></form></div></article>`}).join('')||'<p>Nenhuma publicação com essa tag.</p>';
  $$('.post',el).forEach(a=>{const id=a.dataset.id;
   $('[data-like]',a).onclick=()=>{if(!u)return location.href='login.html';const L=likes();L[id]=L[id]||[];const i=L[id].indexOf(u.email);i<0?L[id].push(u.email):L[id].splice(i,1);S.set('vsp_likes',L);draw()};
   $('[data-com]',a).onsubmit=e=>{e.preventDefault();if(!u)return location.href='login.html';const C=com();(C[id]=C[id]||[]).push([u.nome,e.target.t.value.trim()]);S.set('vsp_com',C);draw()};
   const d=$('[data-del]',a);if(d)d.onclick=()=>{if(confirm('Excluir esta publicação?')){S.set('vsp_posts',S.get('vsp_posts',[]).filter(p=>p.id!==id));draw()}}})}
 const nv=$('#novo');
 if(!u)nv.innerHTML='<div class="aviso">Você precisa estar logado para publicar, curtir e comentar. <a href="login.html">Entrar ou criar conta</a></div>';
 else nv.onsubmit=e=>{e.preventDefault();const f=nv.arte.files[0];if(!f||!f.type.startsWith('image/'))return erro(nv,'arte','Escolha uma imagem (JPG, PNG ou WebP).');erro(nv,'arte','');
  const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);
   const p={id:'u'+Date.now(),autor:u.nome,mine:1,img:c.toDataURL('image/jpeg',.78),alt:nv.legenda.value.trim(),legenda:nv.legenda.value.trim(),likes:0,c:[],tags:nv.tags.value.toLowerCase().split(/[,\s#]+/).filter(Boolean).slice(0,4)};
   const ps=S.get('vsp_posts',[]);ps.unshift(p);if(!S.set('vsp_posts',ps))return erro(nv,'arte','Sem espaço no navegador. Exclua publicações antigas.');nv.reset();draw()};im.src=r.result};r.readAsDataURL(f)};
 draw()})();
/* formulário de lead (e-book) */
(()=>{const f=$('#f-lead');if(!f)return;f.onsubmit=e=>{e.preventDefault();let ok=true;
 ok&=erro(f,'nome',f.nome.value.trim().length<2?'Informe seu nome.':'');ok&=erro(f,'email',emailOk(f.email.value.trim())?'':'Informe um e-mail válido.');
 ok&=erro(f,'interesse',f.interesse.value?'':'Escolha uma opção.');ok&=erro(f,'ok',f.ok.checked?'':'É necessário aceitar para continuar.');if(!ok)return;
 const l=S.get('vsp_leads',[]);l.push({n:f.nome.value.trim(),e:f.email.value.trim(),i:f.interesse.value,d:f.duvida.value.trim(),t:new Date().toISOString()});S.set('vsp_leads',l);
 f.hidden=true;$('#sucesso').hidden=false;$('#sucesso b').textContent=f.nome.value.trim().split(' ')[0]}})();
