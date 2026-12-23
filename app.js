{
const $=i=>document.getElementById(i);
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'),plain=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const novo=()=>({t:0,p:[],a:{},d:false});
const st={};let C=CASOS[0],s=novo(),tipo='Todas',aba=CONSULTA[0].id;
const key=id=>'caderno-c'+CASOS.find(c=>c.id===id).chave;
const limpo=d=>d&&Array.isArray(d.p)&&d.a?{t:Math.min(5,Math.max(0,d.t|0)),p:d.p,a:d.a,d:!!d.d}:novo();
const guarda=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},le=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const save=()=>{st[C.id]=s;guarda(key(C.id),s)};
// a política de segurança (CSP) bloqueia style="" no HTML, então o avanço dos anéis é aplicado por aqui
const aneis=()=>document.querySelectorAll('[data-w]').forEach(x=>x.style.setProperty('--w',x.dataset.w+'%'));
$('v-estudar').innerHTML='<div class="cam"></div>';$('v-estudar').append($('aquece').content);$('v-proteger').innerHTML='<div class="cam"></div>';
const pts=(c,x)=>c.perguntas.filter((q,i)=>x.a[i]===q.c).length;

/* textos longos: ficam em conteudo/, em Markdown simples, para serem editados sem mexer em código.
   Aceita: ## e ### título, listas com - ou 1., > citação, | tabela |, ``` bloco de comando ```, **negrito**, *itálico*, `código` e [texto](endereço). */
const linha=t=>{const cod=[];return esc(t).replace(/`([^`]+)`/g,(m,x)=>`\u0001${cod.push(x)-1}\u0001`).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(m,x,u)=>/^https:\/\//.test(u)?`<a href="${u.replace(/"/g,'%22')}" target="_blank" rel="noopener noreferrer">${x}</a>`:/^(#|laboratorio\/)[\w./-]*$/.test(u)?`<a href="${u}">${x}</a>`:x).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/(^|[^\w*])\*([^*\s][^*]*)\*(?!\w)/g,'$1<em>$2</em>').replace(/\u0001(\d+)\u0001/g,(m,n)=>`<code>${cod[n]}</code>`)};
function marca(t){const L=t.replace(/\r/g,'').split('\n'),s=[];let i=0;const it=/^(\s*)(-|\d+\.)\s+(.*)$/;
const lista=n=>{const o=/\d/.test(L[i].match(it)[2]),li=[],ini=parseInt(L[i].match(it)[2])||1;while(i<L.length){const m=L[i].match(it);if(!m){if(!L[i].trim()&&(L[i+1]||'').match(it)&&(L[i+1].match(it)[1].length>=n)&&/\d/.test(L[i+1].match(it)[2])===o){i++;continue}break}if(m[1].length<n||(m[1].length===n&&/\d/.test(m[2])!==o))break;if(m[1].length>n){li[li.length-1]+=lista(m[1].length);continue}li.push(linha(m[3]));i++}
return `<${o?`ol${ini>1?` start="${ini}"`:''}`:'ul'}>${li.map(x=>`<li>${x}</li>`).join('')}</${o?'ol':'ul'}>`};
while(i<L.length){const l=L[i];let m;if(!l.trim()){i++;continue}
if(m=l.match(/^(#{2,4})\s+(.*)$/)){const h=m[1].length+1;s.push(`<h${h}>${linha(m[2])}</h${h}>`);i++}
else if(l.startsWith('```')){const b=[];i++;while(i<L.length&&!L[i].startsWith('```'))b.push(L[i++]);i++;s.push(`<pre class="conta" tabindex="0">${esc(b.join('\n'))}</pre>`)}
else if(l[0]==='|'){const f=[];while(i<L.length&&L[i][0]==='|')f.push(L[i++].trim().replace(/^\||\|$/g,'').split('|').map(x=>linha(x.trim())));const temCab=f[1]&&f[1].every(x=>/^:?-+:?$/.test(x));s.push(`<div class="rola" tabindex="0" role="region" aria-label="Tabela, role para o lado se não couber"><table>${temCab?`<thead><tr>${f[0].map(x=>`<th>${x}</th>`).join('')}</tr></thead>`:''}<tbody>${f.slice(temCab?2:0).map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`)}
else if(l[0]==='>'){const b=[];while(i<L.length&&L[i][0]==='>')b.push(L[i++].replace(/^>\s?/,''));s.push(`<blockquote>${linha(b.join(' '))}</blockquote>`)}
else if(it.test(l))s.push(lista(l.match(it)[1].length));
else{const b=[];while(i<L.length&&L[i].trim()&&!/^(#{2,4}\s|```|\||>)/.test(L[i])&&!it.test(L[i]))b.push(L[i++]);if(!b.length)b.push(L[i++]);s.push(`<p>${linha(b.join(' '))}</p>`)}}
return s.join('\n')}
const lidosMd={},longo=id=>`<div class="texto longo" data-md="${id}">${lidosMd[id]||'<p class="small">Carregando o texto…</p>'}</div>`;
const arquivosMd={},pegaMd=f=>arquivosMd[f]||(arquivosMd[f]=fetch(new URL(`conteudo/${f}.md`,document.baseURI),{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.text()}).catch(x=>{delete arquivosMd[f];throw x}));
// "pasta/arquivo#Nome" mostra só o trecho que começa em "## Nome"
function carrega(){document.querySelectorAll('.view:not([hidden]) [data-md]:not([data-ok])').forEach(async e=>{const id=e.dataset.md,[f,s]=id.split('#');try{if(!lidosMd[id]){let t=await pegaMd(f);if(s){t=('\n'+t.replace(/\r/g,'')).split(/\n## /).find(x=>x.startsWith(s+'\n'));if(!t)throw 0;t=t.slice(s.length+1)}lidosMd[id]=marca(t)}e.innerHTML=lidosMd[id]}catch{e.innerHTML='<p>Não foi possível carregar este texto. Verifique a conexão e recarregue a página.</p>'}e.dataset.ok=1})}

/* trilha */
const AULAS=TRILHA.flatMap(m=>m.aulas.map((x,i)=>({m,i,x,id:m.id+'-'+(i+1)})));
let feitas={},escolha={},atual=AULAS[0];
const saveT=()=>guarda('caderno-trilha',feitas);
const nf=m=>m.aulas.filter((_,i)=>feitas[m.id+'-'+(i+1)]).length;
function menuAulas(){const m=atual.m;$('fmenu').innerHTML=m.aulas.map((y,i)=>`<a href="#fundamentos-${m.id}-${i+1}" ${i===atual.i?'aria-current="step"':''}>${i+1}. ${y[0]}${feitas[m.id+'-'+(i+1)]?'<span>Feita</span>':''}</a>`).join('');}
function aula(id){atual=AULAS.find(a=>a.id===id||a.m.id===id)||AULAS.find(a=>!feitas[a.id])||AULAS[0];const {m,x}=atual,n=AULAS.indexOf(atual),tot=AULAS.filter(a=>feitas[a.id]).length,e=escolha[atual.id];
$('fprog').textContent=`${tot} de ${AULAS.length} aulas concluídas neste navegador.`;
if(x[6]){$('faula').innerHTML=fundo(atual,AULAS[n-1],AULAS[n+1]);carrega()}menuAulas();
if(x[6])return;const p=AULAS[n-1],s2=AULAS[n+1];
$('faula').innerHTML=`<p class="small"><a href="#fundamentos">Todas as aulas</a>, módulo ${m.nome}</p><h2>${x[0]}</h2><div>${x[1]}</div><div class="check"><h3>${x[2]}</h3><div class="ops">${x[3].map((o,i)=>`<button type="button" data-o="${i}" class="${e===undefined?'':i===x[4]&&e===x[4]?'ok':i===e?'no':''}">${o}</button>`).join('')}</div><p role="status">${e===undefined?'':e===x[4]?'<b>Certo.</b> '+x[5]:'Ainda não. Releia a aula e tente outra opção.'}</p></div><div class="row pe">${p?`<a class="btn" href="#fundamentos-${p.id}">Aula anterior</a>`:'<span></span>'}${s2?`<a class="btn main" href="#fundamentos-${s2.id}">Próxima aula</a>`:'<a class="btn main" href="#simulacoes">Ir para as simulações</a>'}</div>`}
$('faula').onclick=e=>{if(atual.x[6])return clicaFundo(e);const b=e.target.closest('[data-o]');if(!b)return;const i=+b.dataset.o;escolha[atual.id]=i;if(i===atual.x[4]){feitas[atual.id]=1;saveT()}aula(atual.id);$('faula').querySelector(`[data-o="${i}"]`).focus({preventScroll:true})};

/* captura da página inicial */
const bytes=t=>[...new TextEncoder().encode(t)];
function hex(t){if(!t)return 'Sem dados. O pacote só tem cabeçalho.';const b=bytes(t),n=innerWidth<600?8:16,l=[];for(let i=0;i<b.length;i+=n){const p=b.slice(i,i+n);l.push(i.toString(16).padStart(4,'0')+'  '+p.map(x=>x.toString(16).padStart(2,'0')).join(' ').padEnd(n*3)+' '+p.map(x=>x>31&&x<127?String.fromCharCode(x):'.').join(''))}return l.join('\n')}
let pac=3;
function captura(mexeu){$('pacotes').innerHTML=PACOTES.map((p,i)=>`<button type="button" class="r-${p.c}" data-i="${i}" aria-pressed="${i===pac}"><span>${i+1}</span><span>${p.h}</span><span>${p.o}</span><span>${p.d}</span><span>${p.p}</span><span>${esc(p.i)}</span></button>`).join('');
const p=PACOTES[pac];$('prede').textContent=p.rede;$('phex').textContent=hex(p.b);$('ptela').textContent=p.tela;$('pver').textContent=mexeu?p.v:'Em qual pacote a senha saiu?';$('pver').className=mexeu&&p.certo?'achou':''}
$('pacotes').onclick=e=>{const b=e.target.closest('button');if(!b)return;pac=+b.dataset.i;captura(true);$('pacotes').children[pac].focus({preventScroll:true})};
$('pacotes').onkeydown=e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key];if(d){e.preventDefault();pac=(pac+d+PACOTES.length)%PACOTES.length;captura(true);$('pacotes').children[pac].focus()}};
captura();

// aulas com explicação completa em conteudo/aulas/<id>.md. As demais mostram o texto que está no arquivo do módulo
const COMTEXTO=['seguranca','redes','linux','windows','criptografia','defesa','ia'].flatMap(m=>[1,2,3,4].map(n=>m+'-'+n));
/* aulas aprofundadas: evidência com passos, exercícios com retorno e avaliação */
let pratica=le('caderno-pratica')||{},tenta={},passoEx=0,idEx='',prova={},fechada=false;
const evid=(ev,de,ate)=>{if(ev.hex){const h=ev.hex.match(/../g);return `<div class="evid hexa">${h.map((x,i)=>`${i%16?'':`<i>${String(i).padStart(3,'0')}</i>`}<code class="${i>=de&&i<=ate?'on':''}">${x}</code>`).join('')}</div>`}
return `<pre class="evid" tabindex="0">${ev.cab?`<b>${esc(ev.cab)}</b>\n`:''}${ev.linhas.map((l,i)=>`<span class="${i>=de&&i<=ate?'on':''}">${esc(l)}</span>`).join('\n')}</pre>`};
const limpa=s=>s.trim().toLowerCase().replace(/\s+/g,'');
const exemplo=X=>{const p=X.passos[passoEx];return `${evid(X.ev,p[2],p[3])}<div class="passo"><p class="small" id="pn" tabindex="-1">Passo ${passoEx+1} de ${X.passos.length}</p><h3>${p[0]}</h3><p>${p[1]}</p><div class="row"><button type="button" data-p="-1" ${passoEx?'':'disabled'}>Voltar</button><button type="button" class="main" data-p="1" ${passoEx<X.passos.length-1?'':'disabled'}>Próximo passo</button></div></div>`};
function exerc(q,i){const id=atual.id,ok=(pratica[id]||{})[i],t=(tenta[id]||{})[i];let volta='';
if(q.ops){const k=t===undefined?(ok?q.ops.findIndex(o=>o[2]):-1):t;if(k>=0)volta=`<b>${q.ops[k][2]?'Certo.':'Não é isso.'}</b> ${q.ops[k][1]}`;
return `<div class="exe" data-x="${i}"><h3><i>${i+1}</i>${q.q}</h3>${q.ev?evid(q.ev,-1,-1):''}<div class="ops">${q.ops.map((o,j)=>`<button type="button" data-k="${j}" class="${j!==k?'':o[2]?'ok':'no'}">${o[0]}</button>`).join('')}</div><p class="volta" role="status">${volta}</p></div>`}
if(ok)volta=`<b>Certo.</b> ${q.w}`;else if(t!==undefined)volta=`<b>Não é isso.</b> ${Object.hasOwn(q.dicas,limpa(t))?q.dicas[limpa(t)]:q.padrao}`;
return `<div class="exe" data-x="${i}"><h3><i>${i+1}</i>${q.q}</h3>${q.ev?evid(q.ev,-1,-1):''}<form class="row resp"><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Resposta do exercício ${i+1}" placeholder="${q.ph}" value="${esc(ok?q.certo[0]:t||'')}"><button>Conferir</button></form><p class="volta" role="status">${volta}</p></div>`}
const andamento=a=>{const n=Object.keys(pratica[a.id]||{}).length,t=a.x[6].pr.length;return n===t?'Aula concluída. Todos os exercícios resolvidos.':`${n} de ${t} exercícios resolvidos. A aula conta como feita quando todos estiverem certos.`};
const certaAv=(q,i)=>q.ops?prova[i]===q.c:q.certo.includes(limpa(prova[i]||''));
const provaHTML=D=>`<div class="chamado">${D.cena}${D.arq?`<p><a class="btn" href="${D.arq[0]}" download>${D.arq[1]}</a> ${D.arq[2]}</p>`:''}</div>${[].concat(D.ev).map(e=>(e.tit?`<h3>${e.tit}</h3>`:'')+evid(e,-1,-1)).join('')}<form id="aval">${D.qs.map((q,i)=>{const ok=fechada&&certaAv(q,i);return `<fieldset class="exe" ${fechada?'disabled':''}><legend><i>${i+1}</i>${q.q}</legend>${q.ops?q.ops.map((o,j)=>`<label class="${fechada?j===q.c?'ok':prova[i]===j?'no':'':''}"><input type="radio" name="av${i}" value="${j}" ${prova[i]===j?'checked':''}><span>${o}</span></label>`).join(''):`<input type="text" name="av${i}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Resposta da pergunta ${i+1}" placeholder="${q.ph}" value="${esc(prova[i]||'')}">`}${fechada?`<p class="volta"><b>${ok?'Certo.':'Não foi isso.'+(q.ops?'':' A resposta é '+q.certo[0]+'.')}</b> ${q.w}${ok?'':` <a href="#fundamentos-${atual.m.id}-${q.aula}">Rever a aula ${q.aula}</a>.`}</p>`:''}</fieldset>`}).join('')}
<div class="exe"><h3><i>${D.qs.length+1}</i>Escreva o parecer</h3><p>Em poucas linhas: um fato, uma interpretação, uma lacuna e o próximo passo. O texto não sai desta página nem fica guardado.</p><textarea id="parecer" rows="7" aria-label="Seu parecer" ${fechada?'readonly':''}>${esc(prova.txt||'')}</textarea>${fechada?`<h3>Compare com este modelo</h3>${D.modelo}<p class="small">Não há um único texto certo. Confira se a sua interpretação está separada do fato e se você disse o que não sabe.</p>`:''}</div>
<div class="row">${fechada?'<button type="button" class="main" data-z="1">Refazer</button>':'<button class="main">Entregar a avaliação</button>'}<span id="avaviso" role="status"></span></div></form>`;
function fundo(a,ant,seg){const D=a.x[6],id=a.id;if(idEx!==id){idEx=id;passoEx=0}
const cab=`<p class="small"><a href="#fundamentos">Todos os módulos</a>, ${a.m.nome}, ${D.av?'avaliação':`aula ${a.i+1} de ${a.m.aulas.length-1}`}</p><h2>${a.x[0]}</h2><dl class="ficha"><div><dt>Ao terminar, você consegue</dt><dd>${D.obj}</dd></div><div><dt>Antes de começar</dt><dd>${D.antes}</dd></div><div><dt>Tempo de estudo</dt><dd>Cerca de ${D.tempo}</dd></div></dl>`;
const pe=`<div class="row pe">${ant?`<a class="btn" href="#fundamentos-${ant.id}">Aula anterior</a>`:'<span></span>'}${seg?`<a class="btn" href="#fundamentos-${seg.id}">${seg.x[6]&&seg.x[6].av?'Ir para a avaliação':D.av?'Próximo módulo: '+seg.m.nome:'Próxima aula'}</a>`:''}</div>`;
if(D.av){const n=fechada?D.qs.filter(certaAv).length:0;return `${cab}${fechada?`<div class="resultado" id="avres" tabindex="-1"><b>${n} de ${D.qs.length}</b><p>${n===D.qs.length?'Você acertou tudo. Compare agora o seu parecer com o modelo.':n>=6?'Módulo concluído. Reveja os pontos marcados abaixo.':'Ainda não. O módulo conta como concluído a partir de 6 acertos. Cada erro abaixo aponta a aula que ajuda.'}</p></div>`:''}${provaHTML(D)}<p class="small apoie">Este caderno é gratuito. Se ele ajudou você, <a href="#doar">apoie o projeto</a>.</p>${pe}`}
return `${cab}${COMTEXTO.includes(id)?longo('aulas/'+id):`<div class="texto">${a.x[1]}</div>`}<section class="bloco"><h2>Exemplo resolvido</h2><h3>${D.ex.t}</h3><p>${D.ex.d}</p><div id="exemplo">${exemplo(D.ex)}</div><p class="small">${D.nota}</p></section>
<section class="bloco"><h2>Agora você</h2><p class="small" id="andam">${andamento(a)}</p><div id="exes">${D.pr.map(exerc).join('')}</div></section><section class="bloco"><h2>Para ir à fonte</h2><ul>${D.fontes.map(f=>`<li>${fora(f[1],f[0])}</li>`).join('')}</ul></section>${pe}`}
function resolve(i,v,ok){const id=atual.id,D=atual.x[6];(tenta[id]=tenta[id]||{})[i]=v;if(ok){(pratica[id]=pratica[id]||{})[i]=1;guarda('caderno-pratica',pratica);if(Object.keys(pratica[id]).length===D.pr.length&&!feitas[id]){feitas[id]=1;saveT();menuAulas()}}
$('exes').children[i].outerHTML=exerc(D.pr[i],i);$('andam').textContent=andamento(atual)}
function clicaFundo(e){const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.p){passoEx+=+d.p;const l=$('exemplo').querySelector('pre'),x=l?l.scrollLeft:0;$('exemplo').innerHTML=exemplo(atual.x[6].ex);const nv=$('exemplo').querySelector('pre');if(nv)nv.scrollLeft=x;$('pn').focus({preventScroll:true});return}
if(d.k){const i=+b.closest('.exe').dataset.x,k=+d.k,D=atual.x[6];resolve(i,k,!!D.pr[i].ops[k][2]);$('exes').children[i].querySelector(`[data-k="${k}"]`).focus({preventScroll:true});return}
if(d.z){prova={};fechada=false;aula(atual.id);$('faula').scrollIntoView()}}
$('faula').onsubmit=e=>{e.preventDefault();const D=atual.x[6];if(!D)return;
if(D.av){const falta=D.qs.map((q,i)=>i).filter(i=>prova[i]===undefined||prova[i]==='');if(falta.length){$('avaviso').textContent='Falta responder: '+falta.map(i=>i+1).join(', ')+'.';return}
fechada=true;if(D.qs.filter(certaAv).length>=6){feitas[atual.id]=1;saveT()}aula(atual.id);$('avres').focus({preventScroll:true});$('avres').scrollIntoView({block:'center'});return}
const x=e.target.closest('.exe'),i=+x.dataset.x,v=x.querySelector('input').value;if(!limpa(v))return;resolve(i,v,D.pr[i].certo.includes(limpa(v)));$('exes').children[i].querySelector('input').focus({preventScroll:true})};
$('faula').oninput=e=>{const n=e.target.name||'';if(e.target.id==='parecer')prova.txt=e.target.value;else if(n.startsWith('av'))prova[+n.slice(2)]=e.target.type==='radio'?+e.target.value:e.target.value};

/* pergunta de hoje: muda à meia-noite do lugar onde a pessoa está */
const agora=new Date(),dia=Math.floor(Date.UTC(agora.getFullYear(),agora.getMonth(),agora.getDate())/864e5),DIARIAS=AULAS.filter(a=>a.x[2]),HOJE=DIARIAS[dia*7%DIARIAS.length];let resp;
function hoje(){const x=HOJE.x;$('hoje').innerHTML=`<h3>${x[2]}</h3><div class="ops">${x[3].map((o,i)=>`<button type="button" data-o="${i}" class="${resp===undefined?'':i===x[4]&&resp===x[4]?'ok':i===resp?'no':''}">${o}</button>`).join('')}</div><p role="status">${resp===undefined?'':resp===x[4]?'<b>Certo.</b> '+x[5]:'Ainda não. Tente outra opção.'}</p><p><a href="#fundamentos-${HOJE.id}">Abrir a aula: ${x[0]}</a></p>`}
$('hoje').onclick=e=>{const b=e.target.closest('[data-o]');if(b){resp=+b.dataset.o;hoje();$('hoje').querySelector(`[data-o="${resp}"]`).focus({preventScroll:true})}};hoje();

/* socorro: passos e canais oficiais */
let sos='';
const fora=(u,t)=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`;
$('hsos').innerHTML=[...['pix','celular','documentos','whatsapp','senha','cartao','app'].map(k=>EMERGENCIAS.find(e=>e[0]===k)).map(e=>['socorro-'+e[0],e[1]]),['socorro-delegacia','Registrar boletim de ocorrência']].map(e=>`<a class="btn" href="#${e[0]}">${e[1]}</a>`).join('');
function socorro(id){const e=EMERGENCIAS.find(x=>x[0]===id);sos=e?e[0]:'';
$('csos').innerHTML=EMERGENCIAS.map(x=>`<a href="#socorro-${x[0]}" class="btn" ${x===e?'aria-current="true"':''}>${x[1]}</a>`).join('');$('csos').classList.toggle('grande',!e);
$('sospasso').innerHTML=e?`<div><h2>${e[2]}</h2><ol class="passos">${e[3].map(p=>`<li><span>${p}</span></li>`).join('')}</ol><p class="obs">${e[4]}</p><p class="small">Fonte: ${fora(e[5][1],e[5][0])}</p></div>
<div class="canais"><h3>Links oficiais para este caso</h3><ul>${CANAIS[e[0]].map(c=>`<li>${fora(c[2],`<b>${c[0]}</b><code>${c[1]}</code>`)}<p>${c[3]}</p></li>`).join('')}<li><a href="#socorro-delegacia"><b>Registrar boletim de ocorrência</b><code>escolha o estado</code></a></li></ul><p class="small">Seu banco: use o aplicativo ou o número no verso do cartão. Não procure o telefone em anúncio nem em buscador.</p></div>`:''}
$('uf').innerHTML='<option value="">Escolha</option>'+DELEGACIAS.map(d=>`<option value="${d[0]}">${d[1]}</option>`).join('');
$('uf').onchange=e=>{const d=DELEGACIAS.find(x=>x[0]===e.target.value);if(!d){$('ufres').innerHTML='';return}const u=d[2]||SINESP;
$('ufres').innerHTML=fora(u,`<b>Abrir a delegacia virtual: ${d[1]}</b><code>${new URL(u).hostname}</code>`)+(d[2]?'':'<p>Atendimento pela Delegacia Virtual do Ministério da Justiça. É preciso ter mais de 18 anos e conta gov.br.</p>')};

/* treine o olho: de quem é o link */
let li=0,vl=le('caderno-links')||{};
function lerlink(){const [quem,ps,dono,bom,por]=LINKS[li],v=vl[li],f=v!==undefined,ac=LINKS.filter((x,i)=>vl[i]===x[2]).length;
$('links').innerHTML=`<div class="msg"><p class="ctx"><b>Quem o link diz ser.</b> ${quem}.</p><p class="url"><span>https://</span>${ps.map((p,i)=>`<button type="button" data-i="${i}" ${f?'disabled':''} class="${!f?'':i===dono?'ok':i===v?'no':''}">${p}</button>`).join('')}</p></div>
<div class="jul">${f?`<h3 id="lres" tabindex="-1">${v===dono?'Isso, o dono é':'Não. O dono é'} ${ps[dono]}</h3><p>${por}</p><p class="${bom?'bom':'ruim'}">${bom?'O link é de quem diz ser.':'O link não é de quem diz ser. Não entre.'}</p><div class="row">${li<LINKS.length-1?'<button type="button" class="main" data-p="1">Próximo link</button>':`<b>${ac} de ${LINKS.length} acertos.</b><button type="button" data-z="1">Refazer</button><a class="btn main" href="#treino-mensagens">Ir para as mensagens</a>`}</div>`:'<h3>Toque na parte que mostra o dono</h3><p>Só uma delas diz quem controla o site.</p>'}
<div class="pontos" role="group" aria-label="Links">${LINKS.map((x,i)=>`<button type="button" data-m="${i}" aria-label="Link ${i+1}${vl[i]===undefined?'':vl[i]===x[2]?', acertou':', errou'}" ${i===li?'aria-current="true"':''} class="${vl[i]===undefined?'':vl[i]===x[2]?'ok':'no'}">${i+1}</button>`).join('')}</div></div>`}
$('links').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.i){vl[li]=+d.i;guarda('caderno-links',vl);lerlink();$('lres').focus({preventScroll:true});return}if(d.p)li++;if(d.m)li=+d.m;if(d.z){vl={};li=0;guarda('caderno-links',vl)}lerlink();$('links').querySelector(d.m?`[data-m="${li}"]`:'.url button').focus({preventScroll:true})};

/* treine o olho: golpe ou verdade */
let mi=0,votos=le('caderno-mensagens')||{};
function treino(){const m=MENSAGENS[mi],v=votos[mi],sin=m.partes.filter(Array.isArray),ac=MENSAGENS.filter((x,i)=>votos[i]===(x.golpe?1:0)).length,resta=MENSAGENS.some((x,i)=>votos[i]===undefined);let k=0;
$('julga').innerHTML=`<div class="msg"><p class="ctx"><b>Situação.</b> ${m.ctx}</p><div class="fone"><p><b>${m.canal}</b><span>${m.de}</span></p><blockquote>${m.partes.map(p=>Array.isArray(p)?(v===undefined?p[0]:`<mark>${p[0]}<sup>${++k}</sup></mark>`):p).join('')}</blockquote></div></div>
<div class="jul">${v===undefined?`<h3>O que você acha?</h3><div class="row"><button type="button" data-v="1">É golpe</button><button type="button" data-v="0">É legítima</button></div>`:`<h3 id="mres" tabindex="-1">${v===(m.golpe?1:0)?'Você acertou':'Não desta vez'}: ${m.golpe?'é golpe':'é legítima'}.</h3>${sin.length?`<ol>${sin.map(x=>`<li>${x[1]}</li>`).join('')}</ol>`:''}<p>${m.fim}</p><div class="row">${mi<MENSAGENS.length-1?'<button type="button" class="main" data-p="1">Próxima mensagem</button>':`<b>${ac} de ${MENSAGENS.length} acertos.</b>`}${!resta||mi===MENSAGENS.length-1?'<button type="button" data-z="1">Refazer</button>':''}</div>`}
<div class="pontos" role="group" aria-label="Mensagens">${MENSAGENS.map((x,i)=>`<button type="button" data-m="${i}" aria-label="Mensagem ${i+1}${votos[i]===undefined?'':votos[i]===(x.golpe?1:0)?', acertou':', errou'}" ${i===mi?'aria-current="true"':''} class="${votos[i]===undefined?'':votos[i]===(x.golpe?1:0)?'ok':'no'}">${i+1}</button>`).join('')}</div></div>`}
$('julga').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.v){votos[mi]=+d.v;guarda('caderno-mensagens',votos);treino();$('mres').focus({preventScroll:true});return}if(d.p)mi++;if(d.m)mi=+d.m;if(d.z){votos={};mi=0;guarda('caderno-mensagens',votos)}treino();$('julga').querySelector(d.m?`[data-m="${mi}"]`:'button').focus({preventScroll:true})};

/* golpes explicados */
let tm=TEMAS[0],lidos=le('caderno-golpes')||{};
function tema(id){const a=TEMAS.find(t=>t.id===id);$('gindice').hidden=!!a;$('gtema').hidden=!a;if(a){tm=a;lidos[a.id]=1;guarda('caderno-golpes',lidos)}const n=TEMAS.indexOf(tm),px=TEMAS[(n+1)%TEMAS.length];
$('tmenu').innerHTML=TEMAS.map(t=>`<li class="${lidos[t.id]?'lido':''}"><a href="#golpes-${t.id}"><b>${t.nome}</b><span>${t.frase}</span></a></li>`).join('');
$('tema').innerHTML=`<p class="small"><a href="#golpes">Todos os golpes</a>, ${n+1} de ${TEMAS.length}</p><h2>${tm.nome}</h2><p class="resumo">${tm.cena}</p><div class="two rapido"><div><h3>Como perceber</h3><ul>${tm.sinais.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h3>O que fazer</h3><ul>${tm.fazer.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>${longo('golpes/'+tm.id)}<div class="row"><button type="button" class="main" id="envia">Enviar para alguém</button><a class="btn" href="#golpes-${px.id}">Próximo: ${px.nome}</a><span id="enviou" role="status"></span></div>`;carrega()}
$('tema').onclick=async e=>{if(e.target.id!=='envia')return;const url=new URL(endereco('golpes-'+tm.id),RAIZ).href,text=`${tm.nome}\n\n${tm.fazer.map(x=>'• '+x).join('\n')}\n\n${tm.frase}`;
try{if(navigator.share)await navigator.share({title:tm.nome,text,url});else{await navigator.clipboard.writeText(text+'\n'+url);$('enviou').textContent='Texto e link copiados. Cole na conversa.'}}catch(x){if(x.name!=='AbortError')$('enviou').textContent='Não foi possível copiar. Use o endereço da página.'}};

/* tarefas e palavras */
let casa=le('caderno-casa')||{};
function tarefas(){const n=CASA.filter(c=>casa[c[0]]).length,min=CASA.filter(c=>!casa[c[0]]).reduce((a,c)=>a+c[3],0);$('casap').textContent=n===CASA.length?'Tudo feito. Repita a lista na casa de quem você cuida.':`${n} de ${CASA.length} tarefas feitas. Faltam cerca de ${min} minutos.`}
$('tarefas').innerHTML=CASA.map(c=>`<li><label><input type="checkbox" id="k-${c[0]}" ${casa[c[0]]?'checked':''}><span><b>${c[1]}</b>${c[2]}</span><i>${c[3]} min</i></label><details class="comofaz"><summary>Passo a passo: ${c[1][0].toLowerCase()+c[1].slice(1)}</summary>${longo('proteger/'+c[0])}</details></li>`).join('');
$('tarefas').onchange=e=>{const k=e.target.id.slice(2);if(e.target.checked)casa[k]=1;else delete casa[k];guarda('caderno-casa',casa);tarefas()};tarefas();
$('termos').outerHTML='<h2>Termos por assunto</h2>'+longo('palavras');
$('links').insertAdjacentHTML('beforebegin',longo('proteger/links')+'<h3>Agora pratique</h3>');$('julga').insertAdjacentHTML('beforebegin',longo('proteger/mensagens')+'<h3>Agora pratique</h3>');
$('v-rastro').insertAdjacentHTML('beforeend',`<section class="band fundo"><div class="in"><h2>Como isso funciona, em detalhe</h2>${longo('proteger/rastro')}</div></section>`);

/* ataques com IA: a ligação */
let cen=CENARIOS[0],cena='inicio',anotas=[],retorno='',fimhora='',feitos=le('caderno-ia')||{},mom=0;
function cenario(id){const n=CENARIOS.find(c=>c.id===id);if(n&&n!==cen){cen=n;cena='inicio';anotas=[];retorno='';mom=0;ligacao();telas()}}
const prox=()=>{const c=CENARIOS[(CENARIOS.indexOf(cen)+1)%CENARIOS.length];return `<a class="btn" href="#ia-${c.id}">Próximo: ${c.nome}</a>`};
function ligacao(){const f=cen.finais[cena],n=cen.cenas[cena];
$('escolhas').innerHTML=CENARIOS.map(c=>`<a href="#ia-${c.id}" ${c===cen?'aria-current="true"':''}><span>${c.tema}</span><b>${c.nome}</b><i>${feitos[c.id]===undefined?'':feitos[c.id]?'Confirmou':'Pagou'}</i></a>`).join('');$('cenintro').textContent=cen.intro;
$('ligacao').innerHTML=f?`<div class="msg"><p class="relogio">${fimhora}</p><h3 id="lfim" tabindex="-1">${f[0]}</h3><p>${f[1]}</p>${cena==='pagou'?'<a class="btn main" href="#socorro-pix">O que fazer depois do Pix</a>':`<p class="frase">${cen.frase}</p>`}</div>
<div class="jul"><h3>O que você tentou</h3>${anotas.length?`<ul class="provou">${anotas.map(a=>`<li class="${a[1]?'sim':''}"><b>${a[0]}</b><i>${a[1]?'Confirma':'Não confirma'}</i><span>${a[2]}</span></li>`).join('')}</ul>`:'<p>Nenhuma confirmação antes de pagar.</p>'}<p>${cen.nota}</p><div class="row"><a class="btn main" href="#ia-telas">Ver as três telas</a><button type="button" data-z="1">Recomeçar</button>${prox()}</div></div>`
:`<div class="msg"><p class="relogio">${n.h}</p><div class="fone"><p><b>${n.c}</b><span>${n.de}</span></p>${retorno?`<p class="volta">${retorno}</p>`:''}<blockquote>${n.f}</blockquote></div></div>
<div class="jul"><h3 id="lque" tabindex="-1">O que você faz?</h3><div class="ops">${n.o.map((o,i)=>`<button type="button" data-o="${i}">${o[0]}</button>`).join('')}</div></div>`}
$('ligacao').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.z){cena='inicio';anotas=[];retorno=''}else{const o=cen.cenas[cena].o[+b.dataset.o];if(o[3])anotas.push(o[3]);fimhora=cen.cenas[cena].h;retorno=o[1];cena=o[2];if(cen.finais[cena]){feitos[cen.id]=cena==='certo'?1:0;guarda('caderno-ia',feitos)}}
ligacao();$(cen.finais[cena]?'lfim':'lque').focus({preventScroll:true});if($('ligacao').getBoundingClientRect().top<0)$('ligacao').scrollIntoView({block:'start'})};
ligacao();

/* ataques com IA: três telas */
/* também usadas no fim das simulações */
const tresTelas=(quem,v,at,q,d)=>`<div class="tv"><h3>O que ${quem} vê</h3><p>${v}</p></div><div class="ta"><h3>O que o atacante faz</h3><p>${at}</p><p class="quebra"><b>Onde quebra</b>${q}</p></div><div class="td"><h3>O que a defesa faz</h3><p>${d}</p></div>`;
const escolheMomento=(lista,muda)=>{lista.onclick=e=>{const b=e.target.closest('button');if(b){muda(+b.dataset.i);lista.children[+b.dataset.i].focus({preventScroll:true})}};
lista.onkeydown=e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key],n=lista.children.length;if(d){e.preventDefault();const i=(+document.activeElement.dataset.i+d+n)%n;muda(i);lista.children[i].focus()}}};
function telas(){$('telasnome').textContent=cen.nome;$('codigos').textContent=cen.attck;$('momentos').innerHTML=cen.telas.map((t,i)=>`<button type="button" class="r-${t[0]}" data-i="${i}" aria-pressed="${i===mom}"><span>${t[1]}</span><span>${t[2]}</span><span>${t[3]}</span></button>`).join('');$('tres').innerHTML=tresTelas(cen.quem,...cen.telas[mom].slice(4))}
escolheMomento($('momentos'),i=>{mom=i;telas()});
telas();

/* ataques com IA: folha, casos e estudos */
let qual='familia';
function folha(){const f=COMBINADO[qual];$('qualfolha').innerHTML=[['familia','Família'],['empresa','Empresa']].map(x=>`<button type="button" data-f="${x[0]}" aria-pressed="${x[0]===qual}">${x[1]}</button>`).join('');
$('folha').innerHTML=`<h3>${f[0]}</h3><p class="regra">${f[1]}</p><ol>${f[2].map(x=>`<li><span>${x}</span></li>`).join('')}</ol><table><thead><tr>${f[3].map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${'<tr><td></td><td></td></tr>'.repeat(4)}</tbody></table><p class="pef">Combinado em ____/____/______. Rever a cada seis meses. Caderno de Cibersegurança</p>`}
$('qualfolha').onclick=e=>{const b=e.target.closest('button');if(b){qual=b.dataset.f;folha();$('qualfolha').querySelector(`[data-f="${qual}"]`).focus({preventScroll:true})}};
$('imprime').onclick=()=>print();folha();
const links=l=>l.map(x=>`<a href="${x[1]}" rel="noopener noreferrer">${x[0]}</a>`).join(', ');
$('reais').innerHTML=REAIS.map(r=>`<article><div><p class="quando">${r[0]}</p><p class="tipo">${r[4]}</p></div><div><h3>${r[1]}</h3><p>${r[2]}</p><p><b>O que protegeria:</b> ${r[3]}</p></div><div class="small"><p><b>Ressalva.</b> ${r[5]}</p><p>Fonte: ${links(r[6])}</p></div></article>`).join('');
$('estudos').innerHTML=ESTUDOS.map(x=>`<div><p class="num">${x[0]}</p><p class="diz">${x[1]}</p><p class="small">${x[2]} ${links([x[3]])}</p></div>`).join('');

/* listas */
function listas(){const h=CASOS.map(c=>{const x=st[c.id],e=x.d?`Concluída, ${pts(c,x)} de ${c.perguntas.length}`:(x.p.length||Object.keys(x.a).length)?'Em andamento':`Nível ${c.nivel.toLowerCase()}, ${c.tempo}`;return `<a href="#simulacao-${c.id}"><pre aria-hidden="true">${esc(c.trecho)}</pre><div><h3>${c.nome}</h3><p>${c.chamada}</p></div><p class="small">${c.tema}<br>${e}</p></a>`}).join('');$('lsim').innerHTML=h;
$('htrilha').innerHTML=TRILHA.map(m=>`<section class="mod${m.novo?' novo':''}"><p class="nivel">${m.nivel}</p><h2>${m.nome}</h2><p>${m.desc}</p><p class="pre"><b>Antes:</b> ${m.pre}</p><ol>${m.aulas.map((a,i)=>`<li class="${feitas[m.id+'-'+(i+1)]?'lido':''}"><a href="#fundamentos-${m.id}-${i+1}">${a[0]}</a></li>`).join('')}</ol></section>`).join('');$('fprog').textContent=`${AULAS.filter(a=>feitas[a.id]).length} de ${AULAS.length} aulas concluídas neste navegador.`}

/* caminhos: avanço, menu, páginas de caminho e próximo passo */
const conta=(o,l)=>l.filter(x=>o(x)).length;
const AVANCO={golpes:()=>[conta(t=>lidos[t.id],TEMAS),TEMAS.length,'golpes lidos'],ia:()=>[conta(c=>feitos[c.id]!==undefined,CENARIOS),CENARIOS.length,'casos decididos'],treino:()=>[Object.keys(vl).length+Object.keys(votos).length,LINKS.length+MENSAGENS.length,'respostas'],rastro:()=>[le('caderno-rastro')?1:0,1,'página vista'],casa:()=>[conta(c=>casa[c[0]],CASA),CASA.length,'tarefas feitas'],
fundamentos:()=>[conta(a=>feitas[a.id],AULAS),AULAS.length,'aulas concluídas'],simulacoes:()=>[conta(c=>st[c.id].d,CASOS),CASOS.length,'relatórios fechados'],bandeiras:()=>[BANCADA.total(),BANDEIRAS.length,'encontradas']};
const passo=v=>{for(const c of [...CAMINHOS,OFICINA]){const i=c.passos.findIndex(p=>p[0]===v);if(i>=0)return[c,i]}};
const lista=(c,desc)=>`<ol class="rota">${c.passos.map((p,i)=>{const a=AVANCO[p[0]]&&AVANCO[p[0]]();return `<li><a href="#${p[0]}"><i class="anel" data-w="${a?a[0]/a[1]*100:0}">${i+1}</i><span><b>${p[1]}</b>${desc?p[2]:''}${a&&(desc||a[0])?`<em>${a[0]} de ${a[1]} ${a[2]}</em>`:desc?`<em>${p[0]==='tecnicas'?FICHAS.length+' técnicas':'Livre, sem ordem'}</em>`:''}</span></a></li>`}).join('')}</ol>`;
// primeiro passo ainda incompleto
const segue=c=>c.passos.find(p=>AVANCO[p[0]]&&AVANCO[p[0]]()[0]<AVANCO[p[0]]()[1])||c.passos[0];
const mexeu=c=>c.passos.some(p=>AVANCO[p[0]]&&AVANCO[p[0]]()[0]);
function caminhos(v){
$('nav').innerHTML=`<a href="#inicio" data-c="inicio">Início</a><a href="#socorro" data-c="socorro" class="sos">Sofri golpe ou roubo</a>`+CAMINHOS.map(c=>`<div><a href="#${c.id}" data-c="${c.id}" class="grupo"><b>${c.nome}</b><span>${c.para}</span></a>${c.passos.map((p,i)=>`<a href="#${p[0]}" data-c="${p[0]}"><i>${i+1}</i>${p[1]}</a>`).join('')}</div>`).join('')+'<a href="#avancado" data-c="avancado" class="grupo av"><b>Avançado</b><span>Kali e laboratório</span></a><a href="#oficina" data-c="oficina" class="ofi">Oficina</a><a href="#palavras" data-c="palavras">Palavras difíceis</a><p><a href="#sobre" data-c="sobre">Sobre</a>'+(DOAR?'<a href="#doar" data-c="doar" class="pedido">Doar</a>':'')+'</p>';
$('hcam').innerHTML=CAMINHOS.map(c=>`<section class="porta ${c.id}"><p class="small">${c.para}</p><h3>${c.id==='proteger'?'Quero me proteger':'Quero estudar a área'}</h3>${lista(c)}<a class="btn" href="#${segue(c)[0]}">${mexeu(c)?'Continuar':'Começar'}: ${segue(c)[1]}</a></section>`).join('')+'<section class="porta avancado"><div><p class="small">Para estudantes avançados</p><h3>Quero praticar com ferramentas reais</h3><p>Kali Linux, máquinas virtuais e comandos, no seu próprio laboratório.</p></div><a class="btn" href="#avancado">Abrir o laboratório</a></section>';
for(const c of CAMINHOS)$('v-'+c.id).firstChild.innerHTML=`<section class="topov"><div class="in"><p class="onde-estou">${c.para}</p><h1>${c.h}</h1><p>${c.t}</p></div></section><section class="band"><div class="in">${lista(c,1)}${c.id==='proteger'?'<p>Alguma palavra ficou estranha? <a href="#palavras">Veja o significado</a>.</p>':''}</div></section>`;
const of=OFICINA.passos.map(p=>{const a=AVANCO[p[0]]&&AVANCO[p[0]]();return `<li><a href="#${p[0]}"><b>${p[1]}</b><span>${p[2]}${a&&a[0]?` <em>${a[0]} de ${a[1]} ${a[2]}.</em>`:''}</span></a></li>`});$('ofi').innerHTML=`<ul class="oficios">${of.join('')}</ul>`;$('hofi').innerHTML=`<ul class="oficios">${of.slice(1).join('')}</ul>`;
const p=passo(v),ofic=p&&p[0]===OFICINA,x=$('v-'+v).querySelector('.onde-estou');if(p&&x)x.innerHTML=ofic?'<a href="#oficina">Oficina</a>':`<a href="#${p[0].id}">${p[0].nome}</a>, passo ${p[1]+1} de ${p[0].passos.length}`;
const px=p?p[0].passos[p[1]+1]:null,ir=(h,t,d)=>`<div class="in"><a href="#${h}"><span>${d}</span><b>${t}</b></a></div>`;
$('proximo').innerHTML=px?ir(px[0],px[1],ofic?'Na bancada ao lado':`Próximo passo, ${p[1]+2} de ${p[0].passos.length}`):ofic?ir('oficina','Oficina','Voltar para a'):p?p[0].id==='proteger'?ir('estudar','Estudar a área','Você chegou ao fim deste caminho. Quer ir além?'):ir('simulacoes','Resolver uma simulação','Com a consulta aberta'):v==='socorro'?ir('proteger','Proteger-se','Depois do susto, evite o próximo'):v==='palavras'?ir('golpes','Conheça os golpes','Volte ao caminho'):''}

/* caso */
function tabs(){$('tabs').innerHTML=C.provas.map((p,i)=>`<button type="button" role="tab" id="t${i}" aria-controls="prova" aria-selected="${i===s.t}" tabindex="${i===s.t?0:-1}" data-i="${i}">${p.n}<i>${s.p.includes(i)?'Marcada':''}</i></button>`).join('');
$('prova').setAttribute('aria-labelledby','t'+s.t);
$('prova').innerHTML=C.provas[s.t].h+`<div class="row"><button type="button" id="marca" aria-pressed="${s.p.includes(s.t)}">${s.p.includes(s.t)?'Desmarcar prova':'Marcar como importante'}</button><button type="button" class="main" id="prox">${s.t<5?'Próxima prova':'Ir para o relatório'}</button></div>`}
function quiz(){$('quiz').innerHTML=C.perguntas.map((q,i)=>`<fieldset ${s.d?'disabled':''}><legend>${q.q}</legend>${q.a.map((a,j)=>`<label class="${s.d?(j===q.c?'ok':s.a[i]===j?'no':''):''}"><input type="radio" id="r${i}${j}" name="q${i}" value="${j}" ${s.a[i]===j?'checked':''}><span>${a}</span></label>`).join('')}${s.d?`<p class="why"><b>${s.a[i]===q.c?'Certo.':'Não foi isso.'}</b> ${q.w}</p>`:''}</fieldset>`).join('');$('fechar').hidden=s.d;fim()}
function fim(){const f=$('fim');f.hidden=!s.d;if(!s.d){f.innerHTML='';return}
const n=pts(C,s),fal=C.provas.filter((p,i)=>p.k&&!s.p.includes(i)).map(p=>p.n);
f.innerHTML=`<div class="nota">${n} de 4</div><h3>${['Releia as provas com calma: a resposta está no cruzamento delas.','Você achou um fio. Falta ligar os horários.','Metade do caminho. Compare as provas duas a duas.','Quase fechado. Veja abaixo o ponto que escapou.','Relatório fechado. Você ligou todas as pontas.'][n]}</h3><p>${fal.length?'Provas importantes que você não marcou: '+fal.join(', ')+'.':'Você marcou todas as provas decisivas.'} ${C.ruido}</p><h2>Linha do tempo em três telas</h2><p>Escolha um momento e veja o que cada lado enxergava.</p><div class="captura"><div class="momentos" id="lmom" role="group" aria-label="Momentos do incidente"></div><div class="tres" id="ltres" aria-live="polite"></div></div><div class="two">${C.licoes.map(l=>`<div><h3>${l[0]}</h3><p>${l[1]}</p></div>`).join('')}</div>`;momento(0);escolheMomento($('lmom'),momento)}
function momento(i){$('lmom').innerHTML=C.linha.map((l,k)=>`<button type="button" data-i="${k}" aria-pressed="${k===i}"><span>${l[0]}</span><span>${l[1]}</span><span>${l[2]}</span></button>`).join('');$('ltres').innerHTML=tresTelas(C.quem,...C.linha[i].slice(3))}
function caso(id){C=CASOS.find(c=>c.id===id)||CASOS[0];s=st[C.id];$('cnome').textContent=C.nome;$('cinfo').textContent=`${C.tema}. Nível ${C.nivel.toLowerCase()}, cerca de ${C.tempo}.`;$('cintro').textContent=C.intro;$('aviso').textContent='';tabs();quiz()}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b){s.t=+b.dataset.i;save();tabs();$('t'+s.t).focus({preventScroll:true})}};
$('tabs').onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();s.t=(s.t+d+6)%6;save();tabs();$('t'+s.t).focus()}};
$('prova').onclick=e=>{if(e.target.id==='marca'){s.p=s.p.includes(s.t)?s.p.filter(x=>x!==s.t):[...s.p,s.t];save();tabs();$('marca').focus()}
if(e.target.id==='prox'){if(s.t===5){$('form').scrollIntoView();return}s.t++;save();tabs();$('prova').focus({preventScroll:true});$('tabs').scrollIntoView({block:'nearest'})}};
$('quiz').onchange=e=>{s.a[+e.target.name[1]]=+e.target.value;$('aviso').textContent='';save()};
$('form').onsubmit=e=>{e.preventDefault();const f=4-Object.keys(s.a).length;if(f){$('aviso').textContent=f===1?'Falta 1 resposta.':`Faltam ${f} respostas.`;return}s.d=true;save();quiz();$('fim').focus({preventScroll:true});$('fim').scrollIntoView()};
$('limpar').onclick=()=>{s=novo();save();tabs();quiz();$('aviso').textContent='';scrollTo(0,0)};

/* técnicas */
let cap='';
const TEXTOTEC=['0-reconhecimento','1-rede','2-engenharia','3-senhas','4-web','5-wifi','6-malware'];
function fichas(){const q=plain($('q').value.trim()),r=FICHAS.filter(f=>(cap===''||f[0]===+cap)&&(tipo==='Todas'||f[2]===tipo)&&plain(f.slice(1).join(' ')+CAPS[f[0]]).includes(q));
$('caps').innerHTML=[['','Todas',FICHAS.length],...CAPS.map((c,i)=>[''+i,c,FICHAS.filter(f=>f[0]===i).length])].map(c=>`<a href="#tecnicas${c[0]===''?'':'-'+c[0]}" ${c[0]===cap?'aria-current="true"':''}>${c[1]}<span>${c[2]}</span></a>`).join('');
$('filtros').innerHTML=['Todas','Passivo','Ativo'].map(t=>`<button type="button" aria-pressed="${t===tipo}">${t}</button>`).join('');
$('conta').textContent=r.length?`${r.length} ${r.length===1?'técnica':'técnicas'}`:'Nenhuma técnica encontrada. Tente outra palavra ou capítulo.';
let a=-1;$('fichas').innerHTML=r.map((f,i)=>`${f[0]!==a?(a=f[0],`<h2>${CAPS[a]}</h2>`):''}<details ${i===0?'open':''}><summary><b>${f[1]}</b><span>${f[2]}</span><span>${f[3]}</span></summary><div class="fic"><p><b>O que é</b>${f[4]}</p><p><b>No dia a dia</b>${f[5]}</p>${longo('tecnicas/'+TEXTOTEC[f[0]]+'#'+f[1])}${f[6]?`<div class="cmd"><pre>${esc(f[6])}</pre><p class="small">${f[7]}</p></div>`:''}<p><b>Como detectar</b>${f[8]}</p><p><b>Como se defender</b>${f[9]}</p></div></details>`).join('');carrega()}
$('q').oninput=fichas;$('filtros').onclick=e=>{const b=e.target.closest('button');if(b){tipo=b.textContent;fichas()}};

/* consulta */
function tabela(){const c=CONSULTA.find(x=>x.id===aba)||CONSULTA[0],q=plain($('qc').value.trim()),r=c.lin.filter(l=>plain(l.join(' ')).includes(q));
$('abas').innerHTML=CONSULTA.map(x=>`<a ${x===c?'aria-current="true"':''} href="#consulta-${x.id}">${x.nome}</a>`).join('');$('tnome').textContent=c.nome;
$('tabela').innerHTML=`<thead><tr>${c.col.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody class="${c.col[0]==='Comando'?'m':''}">${r.map(l=>`<tr>${l.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody>`;$('nadac').hidden=r.length>0}
$('qc').oninput=tabela;

/* laboratório avançado: índice em avancado.js e uma aula por arquivo em avancado-aulas/, carregada só quando a pessoa abre */
const AV=AVANCADO.partes.flatMap(p=>p.aulas.filter(a=>a.pronta!==0).map(a=>({p,a})));let vistas=le('caderno-avancado')||{},avr='';
const pede=id=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=new URL(`avancado-aulas/${id}.js`+(new URL(document.querySelector('script[src*="avancado.js"]').src).search),RAIZ);s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.append(s)});
function avancado(r){const n=AV.findIndex(x=>x.a.id===r),x=AV[n];avr=x?r:'';$('avcapa').hidden=!!x;$('avaula').hidden=!x;$('avindice').hidden=!AVANCADO.partes.length;
if(!x){$('avpartes').innerHTML=AVANCADO.partes.map(p=>`<section class="mod"><h2>${p.nome}</h2><p>${p.resumo||''}</p><ol>${p.aulas.map(a=>a.pronta===0?`<li class="falta">${a.nome} <span>em preparação</span></li>`:`<li class="${vistas[a.id]?'lido':''}"><a href="#avancado-${a.id}">${a.nome}</a></li>`).join('')}</ol></section>`).join('');return}
const vai=(k,t)=>AV[k]?`<a class="btn" href="#avancado-${AV[k].a.id}">${t}: ${AV[k].a.nome}</a>`:'<span></span>',cab=`<p class="small"><a href="#avancado">Laboratório avançado</a>, ${x.p.nome}${x.a.tempo?`, cerca de ${x.a.tempo}`:''}</p><h1>${x.a.nome}</h1>`,texto=AVANCADO.textos[r];
if(texto===undefined){$('avtexto').innerHTML=cab+'<p role="status">Abrindo a aula.</p>';pede(r).then(()=>{if(avr===r&&AVANCADO.textos[r]!==undefined)avancado(r)}).catch(()=>{if(avr!==r)return;$('avtexto').innerHTML=cab+'<p role="status">Não foi possível abrir a aula. Confira a sua conexão.</p><button type="button" class="main">Tentar de novo</button>';$('avtexto').querySelector('button').onclick=()=>avancado(r)});return}
$('avtexto').innerHTML=`${cab}<div class="aula-av">${texto}</div><div class="row"><button type="button" id="avfeita" aria-pressed="${!!vistas[r]}">${vistas[r]?'Concluída':'Marcar como concluída'}</button></div><div class="row pe">${vai(n-1,'Anterior')}${vai(n+1,'Próxima')}</div>`;
$('avtexto').querySelectorAll('pre.cmd').forEach(p=>{const d=document.createElement('div'),b=document.createElement('button');d.className='copia';b.type='button';b.textContent='Copiar';p.before(d);d.append(p,b);b.onclick=async()=>{try{await navigator.clipboard.writeText(p.textContent);b.textContent='Copiado'}catch(e){getSelection().selectAllChildren(p);b.textContent='Selecionado'}setTimeout(()=>b.textContent='Copiar',1800)}});
$('avfeita').onclick=()=>{if(vistas[r])delete vistas[r];else vistas[r]=1;guarda('caderno-avancado',vistas);const b=$('avfeita');b.setAttribute('aria-pressed',!!vistas[r]);b.textContent=vistas[r]?'Concluída':'Marcar como concluída'}}

/* busca geral */
const semtag=t=>t.replace(/<[^>]+>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
let indice;
const montar=()=>[...AV.map(x=>['tcp','Avançado',x.a.nome,(x.a.resumo||'')+' '+(x.a.ferramentas||[]).join(' '),'avancado-'+x.a.id]),['tcp','Avançado','Laboratório avançado','kali linux máquina virtual virtualbox ferramentas comandos','avancado'],['http','Página','Sobre o Caderno','quem faz autoria contato privacidade intenção','sobre'],...EMERGENCIAS.map(e=>['http','Emergência',e[1],e[3].join(' ')+e[4],'socorro-'+e[0]]),...TEMAS.map(t=>['http','Golpe',t.nome,[t.cena,...t.sinais,...t.fazer].join(' '),'golpes-'+t.id]),...PALAVRAS.map(p=>['http','Palavra',p[0],p[1]+' '+p[2],'palavras']),...DELEGACIAS.map(d=>['rst','Delegacia',d[1],'boletim de ocorrência delegacia virtual bo','socorro-delegacia-'+d[0].toLowerCase()]),['http','Proteger-se','Seu rastro na internet','ip localização gps vpn fuso privacidade rastreamento','rastro'],...(DOAR?[['http','Página','Apoiadores','patrocínio patrocinador empresa proposta','apoiadores'],['http','Página','Doar','doação pix apoiar ajudar contribuir','doar']]:[]),...OFICINA.passos.map(p=>['icmp','Oficina',p[1],p[2]+' hacker phreaking ctf exif metadados golpe história',p[0]]),['http','Proteger-se','De quem é este link?','ler link url endereço site falso domínio','treino-links'],
...CENARIOS.map(c=>['bad','Voz e vídeo falsos',c.nome,c.tema+' '+c.intro+' '+c.telas.map(x=>x.slice(3).join(' ')).join(' ')+' deepfake inteligência artificial golpe','ia-'+c.id]),['bad','Voz e vídeo falsos','Folha de combinado','palavra secreta família empresa imprimir confirmar pedido','ia-combinado'],...REAIS.map(x=>['bad','Caso real',x[1],x[2]+' deepfake inteligência artificial','ia-reais']),
...AULAS.map(a=>['tcp','Aula',a.x[0],a.x[1],'fundamentos-'+a.id]),...FICHAS.map((f,i)=>['icmp','Técnica',f[1],f.slice(3).join(' '),'tecnicas-f'+i]),...CASOS.map(c=>['rst','Simulação',c.nome,c.tema+' '+c.chamada,'simulacao-'+c.id]),
...CONSULTA.flatMap(c=>c.lin.map(l=>['udp',c.nome,l[0],l.slice(1).join(' '),'consulta-'+c.id+'~'+encodeURIComponent(l[0])]))].map(x=>{const t=plain(semtag(x[2]));return{c:x[0],k:x[1],n:semtag(x[2]),h:x[4],t,d:plain(x[1]+" "+semtag(x[3]))}});
function buscar(){indice=indice||montar();const q=plain($('bq').value.trim());if(!q){$('br').innerHTML='';$('bn').textContent='Procura em emergências, golpes, aulas, técnicas, simulações e tabelas.';return}
const w=q.split(/\s+/),r=indice.filter(x=>w.every(p=>(x.t+' '+x.d).includes(p))).map(x=>[x,x.t===q?0:x.t.startsWith(q)?1:x.t.includes(q)?2:3]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
$('bn').textContent=r.length?`${r.length} ${r.length===1?'resultado':'resultados'}${r.length>30?', mostrando 30':''}`:'Nada encontrado. Tente uma palavra só.';
$('br').innerHTML=r.slice(0,30).map(x=>`<a href="#${x.h}"><span class="r-${x.c}">${x.k}</span>${esc(x.n)}</a>`).join('')}
const abrir=()=>{$('busca').showModal();$('bq').value='';buscar();$('bq').focus()};
document.querySelectorAll('.abrebusca').forEach(b=>b.onclick=abrir);$('bq').oninput=buscar;
$('bq').onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();$('busca').close()}if(e.key==='Enter'){e.preventDefault();$('br').querySelector('a')?.click()}};
$('busca').onclick=e=>{if(e.target===$('busca')||e.target.closest('#br a'))$('busca').close()};
addEventListener('keydown',e=>{if($('busca').open||/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;if((e.key==='/'&&!e.ctrlKey&&!e.metaKey)||(e.key.toLowerCase()==='k'&&(e.ctrlKey||e.metaKey))){e.preventDefault();abrir()}});

/* seu rastro: o que o navegador entrega sozinho e, com um clique, a região do IP */
const paisde=c=>{try{return new Intl.DisplayNames(['pt-BR'],{type:'region'}).of(c)}catch(e){return c}};
const fuso=(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){return ''}})(),zona=OUTRONOME[fuso]||fuso,F=FUSOS[zona],cidade=CIDADES[zona]||zona.split('/').pop().replace(/_/g,' ');
function pelofuso(){$('esquece').hidden=true;$('ip').hidden=false;$('ipnota').hidden=false;
$('ondeh').textContent=F?'Este site já sabe mais ou menos onde você está':'Todo site tenta descobrir onde você está';
$('onde').textContent=!F?'Desta vez o fuso horário do seu navegador não revelou a região. O seu IP ainda revela.':USADO[zona]?`Ninguém perguntou. O relógio do seu navegador usa o fuso de ${cidade}, o mesmo usado ${USADO[zona]}.`:`Ninguém perguntou. O relógio do seu navegador usa o fuso de ${cidade}, ${paisde(F[0])}.`;
if(F)GLOBO.apontar(F[1],F[2],'Fuso de '+cidade);else GLOBO.apontar(null)}
pelofuso();
$('ip').onclick=async()=>{const b=$('ip');b.disabled=true;b.textContent='Consultando';
try{const c=new AbortController(),t=setTimeout(()=>c.abort(),9000),r=await fetch('https://get.geojs.io/v1/ip/geo.json',{signal:c.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'});clearTimeout(t);if(!r.ok)throw 0;const d=await r.json(),la=parseFloat(d.latitude),lo=parseFloat(d.longitude),tx=x=>typeof x==='string'?x.slice(0,80):'';
if(!isFinite(la)||!isFinite(lo)||Math.abs(la)>90||Math.abs(lo)>180)throw 0;
const pais=/^[A-Z]{2}$/.test(d.country_code)?paisde(d.country_code):tx(d.country),lugar=[tx(d.city),d.region!==d.city?tx(d.region):'',pais].filter(Boolean),km=parseInt(d.accuracy);
$('ondeh').textContent=d.city?`Seu IP aponta para ${tx(d.city)}`:`Seu IP aponta para: ${pais}`;
$('onde').textContent=`IP ${tx(d.ip)}, do provedor ${tx(d.organization_name)||'não informado'}. Local estimado: ${lugar.join(', ')}${km>0?`, com margem de ${km} km`:''}. Errou a cidade? É comum em internet móvel e com VPN. Qualquer site que você abre recebe esse mesmo IP.`;
PLACA.valor(5,tx(d.ip));$('esquece').hidden=false;b.hidden=true;$('ipnota').hidden=true;GLOBO.apontar(la,lo,(tx(d.city)||pais)+', pelo IP')}
catch(e){$('onde').textContent='Não foi possível consultar agora. Um bloqueador ou a sua rede pode ter impedido o contato com o GeoJS. O globo continua mostrando a região do fuso.'}
b.disabled=false;b.textContent='Localizar pelo meu IP'};
$('esquece').onclick=()=>{PLACA.valor(5,'já enviado');pelofuso();$('ip').focus()};
{const u=navigator.userAgent,sis=/Android/.test(u)?'Android':/iPhone|iPad/.test(u)?'iPhone ou iPad':/Windows/.test(u)?'Windows':/Mac OS/.test(u)?'macOS':/CrOS/.test(u)?'ChromeOS':/Linux/.test(u)?'Linux':'não identificado',nav=/Edg\//.test(u)?'Edge':/OPR\//.test(u)?'Opera':/SamsungBrowser/.test(u)?'Samsung Internet':/Firefox|FxiOS/.test(u)?'Firefox':/Chrome|CriOS/.test(u)?'Chrome ou derivado':/Safari/.test(u)?'Safari':'não identificado';
const ent=[['Fuso horário',fuso||'não informado','Indica o país e, no Brasil, a região.'],['Idioma',(navigator.languages||[navigator.language]).slice(0,3).join(', '),'Serve para traduzir a página e também para escrever o golpe na sua língua.'],['Sistema e navegador',sis+', '+nav,'Uma página falsa mostra “seu Windows está infectado” só para quem usa Windows.'],['Tela',`${screen.width} por ${screen.height}`,'Junto com os outros dados, ajuda a reconhecer o mesmo aparelho em sites diferentes.']];
PLACA.conector([['Fuso',cidade&&F?cidade:fuso||'oculto',ent[0][2],'Fuso horário'],['Idioma',navigator.language||'oculto',ent[1][2],'Idioma'],['Sistema',sis,ent[2][2],'Sistema'],['Navegador',nav.replace(' ou derivado',''),'Cada navegador tem falhas próprias. Mantenha o seu atualizado.','Navegador'],['Tela',`${screen.width} por ${screen.height}`,ent[3][2],'Tela'],['IP','já enviado','Aponta o provedor e uma cidade aproximada, às vezes a errada. Não mostra o seu endereço de casa.','Endereço IP']]);
$('entregou').innerHTML=ent.map(x=>`<div><dt>${x[0]}</dt><dd><code>${esc(String(x[1]))}</code>${x[2]}</dd></div>`).join('')}

/* navegação */
let ultima='';
// endereços antigos continuam valendo
function antigo(h){if(h==='comece'||h==='comece-')return 'proteger';if(!h.startsWith('comece-'))return h;const r=h.slice(7);return r.startsWith('sos-')?'socorro-'+r.slice(4):{emergencia:'socorro',mensagens:'treino-mensagens',temas:'golpes',casa:'casa',palavras:'palavras'}[r]||'golpes-'+r}
// cada página de ROTAS tem endereço próprio: golpes-pix-engano fica em golpes/pix-engano/. As demais, e os links antigos, usam #
const RAIZ=new URL(document.baseURI);
const endereco=h=>h==='inicio'?RAIZ.pathname:ROTAS[h]?RAIZ.pathname+h.replace('-','/')+'/':RAIZ.pathname+'#'+h;
function doendereco(){const p=location.pathname.slice(RAIZ.pathname.length).replace(/index\.html$/,'').replace(/\/$/,'').replace('/','-');return ROTAS[p]?p:'inicio'}
function ir(h){h=antigo(h)||'inicio';if(h==='conteudo'){$('conteudo').focus();return}const u=endereco(h);if(u!==location.pathname+location.hash)history.pushState(null,'',u);rota(h)}
function rota(h){if(typeof h!=='string'){h=antigo(location.hash.slice(1)||doendereco());if(h==='conteudo'){$('conteudo').focus();return}history.replaceState(null,'',endereco(h))}
const k=h.indexOf('-'),r=k>0?h.slice(k+1):'';let v=k>0?h.slice(0,k):h,alvo='',ficha=-1;if(!$('v-'+v))v='inicio';
if(v==='simulacao')caso(r);
if(v==='fundamentos'){const l=AULAS.some(a=>a.id===r||a.m.id===r);$('findice').hidden=l;$('flicao').hidden=!l;listas();if(l)aula(r)}
if(v==='tecnicas'){const f=/^f(\d+)$/.exec(r);$('q').value='';tipo='Todas';cap=f||!CAPS[r]?'':r;fichas();if(f&&FICHAS[f[1]])ficha=+f[1]}
if(v==='consulta'){const [t,q='']=r.split('~');aba=t||aba;try{$('qc').value=decodeURIComponent(q)}catch(e){$('qc').value=''}tabela()}
if(v==='simulacoes')listas();
if(v==='doar')DOAR.abrir();
if(v==='avancado')avancado(r);
if(v==='socorro'){const d=/^delegacia(?:-(..))?$/.exec(r);if(d){if(d[1]){$('uf').value=d[1].toUpperCase();$('uf').onchange({target:$('uf')})}alvo='s-delegacia';if(!sos)socorro('')}else{socorro(r);if(sos)alvo='sospasso'}}
if(v==='golpes')tema(r);
if(v==='treino'){lerlink();treino();if($('t-'+r))alvo='t-'+r}
if(v==='ia'){if(CENARIOS.some(c=>c.id===r)){cenario(r);alvo='i-caso'}else if($('i-'+r))alvo='i-'+r}
if(v==='rastro')guarda('caderno-rastro',1);
if(v==='inicio')$('vaga1').append($('globo'));if(v==='rastro')$('vaga2').append($('globo'));if(v==='inicio')$('vagad1').append($('desmonta'));if(v==='desmonte')$('vagad2').append($('desmonta'));
document.querySelectorAll('.view').forEach(x=>x.hidden=x.id!=='v-'+v);carrega();const secao=v==='simulacao'?'simulacoes':v,dono=(passo(secao)||[{}])[0].id||secao;document.body.dataset.v=secao;document.body.dataset.p=dono;caminhos(v);BANCADA.abrir(v);document.querySelectorAll(`#v-${v} .topov`).forEach(x=>PLACA.topo(x,secao));
const p=passo(v),nome=v==='inicio'?'':v==='golpes'&&!$('gtema').hidden?tm.nome:v==='fundamentos'&&!$('flicao').hidden?atual.x[0]:p?p[0].passos[p[1]][1]:{socorro:'Sofri um golpe ou um roubo',avancado:'Laboratório avançado',proteger:'Proteger-se',estudar:'Estudar',palavras:'Palavras',simulacao:C.nome,sobre:'Sobre',doar:'Doar',oficina:'Oficina'}[v];document.title=ROTAS[h]||(nome?nome+' | Caderno de Cibersegurança':'Caderno de Cibersegurança');document.querySelector('link[rel=canonical]').href='https://darknesskid1.github.io/caderno-de-ciberseguranca/'+(ROTAS[h]?endereco(h):endereco(ROTAS[v]?v:'inicio')).slice(RAIZ.pathname.length);
document.querySelectorAll('#nav a').forEach(a=>{if(a.dataset.c===secao||a.dataset.c==='oficina'&&dono==='oficina')a.setAttribute('aria-current','page')});document.querySelectorAll('.abas a').forEach(a=>{if(a.dataset.c===dono)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
document.querySelectorAll('aside').forEach(x=>{const a=x.querySelector('[aria-current]');if(a&&x.scrollWidth>x.clientWidth)x.scrollLeft=a.offsetLeft-x.offsetLeft-16});
aneis();
const foco=ficha>=0?$('fichas').querySelectorAll('details')[ficha]:$(alvo);
if(ficha>=0)foco.open=true;
if(foco){const mesma=ultima===v;foco.scrollIntoView({block:'start',behavior:mesma&&!matchMedia('(prefers-reduced-motion:reduce)').matches?'smooth':'auto'});if(mesma&&alvo==='sospasso')$('sospasso').focus({preventScroll:true})}else{scrollTo(0,0);if(ultima==='golpes'&&v==='golpes'&&!$('gtema').hidden)$('tema').focus({preventScroll:true})}ultima=v}
addEventListener('popstate',rota);addEventListener('hashchange',()=>{if(location.hash)rota()});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();ir(a.getAttribute('href').slice(1))});
for(const c of CASOS)st[c.id]=limpo(le(key(c.id)));
{const f=le('caderno-trilha');if(f&&typeof f==='object')for(const a of AULAS)if(f[a.id]&&(!a.x[6]||a.x[6].av||Object.keys(pratica[a.id]||{}).length===a.x[6].pr.length))feitas[a.id]=1}
rota();
}
