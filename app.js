{
const $=i=>document.getElementById(i);
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'),plain=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const novo=()=>({t:0,p:[],a:{},d:false});
const st={};let C=CASOS[0],s=novo(),tipo='Todas',aba=CONSULTA[0].id;
const key=id=>'caderno-c'+CASOS.find(c=>c.id===id).chave;
const limpo=d=>d&&Array.isArray(d.p)&&d.a?{t:Math.min(5,Math.max(0,d.t|0)),p:d.p,a:d.a,d:!!d.d}:novo();
const guarda=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},le=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const save=()=>{st[C.id]=s;guarda(key(C.id),s)};
// a política de segurança (CSP) bloqueia style="" no HTML, então a largura das barras é aplicada por aqui
const barras=()=>document.querySelectorAll('[data-w]').forEach(x=>x.style.width=x.dataset.w+'%');
const pts=(c,x)=>c.perguntas.filter((q,i)=>x.a[i]===q.c).length;

/* trilha */
const AULAS=TRILHA.flatMap(m=>m.aulas.map((x,i)=>({m,i,x,id:m.id+'-'+(i+1)})));
let feitas={},escolha={},atual=AULAS[0];
const saveT=()=>guarda('caderno-trilha',feitas);
const nf=m=>m.aulas.filter((_,i)=>feitas[m.id+'-'+(i+1)]).length;
function aula(id){atual=AULAS.find(a=>a.id===id||a.m.id===id)||AULAS.find(a=>!feitas[a.id])||AULAS[0];const {m,x}=atual,n=AULAS.indexOf(atual),tot=AULAS.filter(a=>feitas[a.id]).length,e=escolha[atual.id];
$('fprog').textContent=`${tot} de ${AULAS.length} aulas concluídas neste navegador.`;
$('fmenu').innerHTML=TRILHA.map(k=>`<a href="#fundamentos-${k.id}" ${k===m?'aria-current="true"':''}>${k.nome}<span>${nf(k)}/${k.aulas.length}</span></a>${k===m?k.aulas.map((y,i)=>`<a class="sub" href="#fundamentos-${k.id}-${i+1}" ${i===atual.i?'aria-current="step"':''}>${y[0]}<span>${feitas[k.id+'-'+(i+1)]?'Feita':''}</span></a>`).join(''):''}`).join('');
const p=AULAS[n-1],s2=AULAS[n+1];
$('faula').innerHTML=`<p class="small">${m.nome}, aula ${atual.i+1} de ${m.aulas.length}</p><h2>${x[0]}</h2><div>${x[1]}</div><div class="check"><h3>${x[2]}</h3><div class="ops">${x[3].map((o,i)=>`<button type="button" data-o="${i}" class="${e===undefined?'':i===x[4]&&e===x[4]?'ok':i===e?'no':''}">${o}</button>`).join('')}</div><p role="status">${e===undefined?'':e===x[4]?'<b>Certo.</b> '+x[5]:'Ainda não. Releia a aula e tente outra opção.'}</p></div><div class="row pe">${p?`<a class="btn" href="#fundamentos-${p.id}">Aula anterior</a>`:'<span></span>'}${s2?`<a class="btn main" href="#fundamentos-${s2.id}">Próxima aula</a>`:'<a class="btn main" href="#simulacoes">Ir para as simulações</a>'}</div>`}
$('faula').onclick=e=>{const b=e.target.closest('[data-o]');if(!b)return;const i=+b.dataset.o;escolha[atual.id]=i;if(i===atual.x[4]){feitas[atual.id]=1;saveT()}aula(atual.id);$('faula').querySelector(`[data-o="${i}"]`).focus({preventScroll:true})};

/* captura da página inicial */
const bytes=t=>[...new TextEncoder().encode(t)];
function hex(t){if(!t)return 'Sem dados. O pacote só tem cabeçalho.';const b=bytes(t),n=innerWidth<600?8:16,l=[];for(let i=0;i<b.length;i+=n){const p=b.slice(i,i+n);l.push(i.toString(16).padStart(4,'0')+'  '+p.map(x=>x.toString(16).padStart(2,'0')).join(' ').padEnd(n*3)+' '+p.map(x=>x>31&&x<127?String.fromCharCode(x):'.').join(''))}return l.join('\n')}
let pac=3;
function captura(mexeu){$('pacotes').innerHTML=PACOTES.map((p,i)=>`<button type="button" class="r-${p.c}" data-i="${i}" aria-pressed="${i===pac}"><span>${i+1}</span><span>${p.h}</span><span>${p.o}</span><span>${p.d}</span><span>${p.p}</span><span>${esc(p.i)}</span></button>`).join('');
const p=PACOTES[pac];$('prede').textContent=p.rede;$('phex').textContent=hex(p.b);$('ptela').textContent=p.tela;$('pver').textContent=mexeu?p.v:'Em qual pacote a senha saiu?';$('pver').className=mexeu&&p.certo?'achou':''}
$('pacotes').onclick=e=>{const b=e.target.closest('button');if(!b)return;pac=+b.dataset.i;captura(true);$('pacotes').children[pac].focus({preventScroll:true})};
$('pacotes').onkeydown=e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key];if(d){e.preventDefault();pac=(pac+d+PACOTES.length)%PACOTES.length;captura(true);$('pacotes').children[pac].focus()}};
captura();
$('cores').innerHTML=CORES.map(c=>`<div class="r-${c[0]}"><b>${c[1]}</b><span>${c[2]}</span></div>`).join('');

/* pergunta de hoje: muda à meia-noite do lugar onde a pessoa está */
const agora=new Date(),dia=Math.floor(Date.UTC(agora.getFullYear(),agora.getMonth(),agora.getDate())/864e5),HOJE=AULAS[dia*7%AULAS.length];let resp;
function hoje(){const x=HOJE.x;$('hoje').innerHTML=`<h3>${x[2]}</h3><div class="ops">${x[3].map((o,i)=>`<button type="button" data-o="${i}" class="${resp===undefined?'':i===x[4]&&resp===x[4]?'ok':i===resp?'no':''}">${o}</button>`).join('')}</div><p role="status">${resp===undefined?'':resp===x[4]?'<b>Certo.</b> '+x[5]:'Ainda não. Tente outra opção.'}</p><p><a href="#fundamentos-${HOJE.id}">Abrir a aula: ${x[0]}</a></p>`}
$('hoje').onclick=e=>{const b=e.target.closest('[data-o]');if(b){resp=+b.dataset.o;hoje();$('hoje').querySelector(`[data-o="${resp}"]`).focus({preventScroll:true})}};hoje();

/* comece aqui: emergências */
let sos=EMERGENCIAS[0][0];
$('hsos').innerHTML=EMERGENCIAS.map(e=>`<a class="btn" href="#comece-sos-${e[0]}">${e[1]}</a>`).join('');
function socorro(id){const e=EMERGENCIAS.find(x=>x[0]===id)||EMERGENCIAS[0];sos=e[0];
$('csos').innerHTML=EMERGENCIAS.map(x=>`<a href="#comece-sos-${x[0]}" class="btn" ${x===e?'aria-current="true"':''}>${x[1]}</a>`).join('');
$('sospasso').innerHTML=`<h3>${e[2]}</h3><ol>${e[3].map(p=>`<li><span>${p}</span></li>`).join('')}</ol><p class="obs">${e[4]}</p><p class="small">Fonte: <a href="${e[5][1]}" rel="noopener noreferrer">${e[5][0]}</a></p>`}

/* comece aqui: golpe ou verdade */
let mi=0,votos=le('caderno-mensagens')||{};
function treino(){const m=MENSAGENS[mi],v=votos[mi],sin=m.partes.filter(Array.isArray),ac=MENSAGENS.filter((x,i)=>votos[i]===(x.golpe?1:0)).length,resta=MENSAGENS.some((x,i)=>votos[i]===undefined);let k=0;
$('treino').innerHTML=`<div class="msg"><p class="ctx"><b>Situação.</b> ${m.ctx}</p><div class="fone"><p><b>${m.canal}</b><span>${m.de}</span></p><blockquote>${m.partes.map(p=>Array.isArray(p)?(v===undefined?p[0]:`<mark>${p[0]}<sup>${++k}</sup></mark>`):p).join('')}</blockquote></div></div>
<div class="jul">${v===undefined?`<h3>O que você acha?</h3><div class="row"><button type="button" data-v="1">É golpe</button><button type="button" data-v="0">É legítima</button></div>`:`<h3 id="mres" tabindex="-1">${v===(m.golpe?1:0)?'Você acertou':'Não desta vez'}: ${m.golpe?'é golpe':'é legítima'}.</h3>${sin.length?`<ol>${sin.map(x=>`<li>${x[1]}</li>`).join('')}</ol>`:''}<p>${m.fim}</p><div class="row">${mi<MENSAGENS.length-1?'<button type="button" class="main" data-p="1">Próxima mensagem</button>':`<b>${ac} de ${MENSAGENS.length} acertos.</b>`}${!resta||mi===MENSAGENS.length-1?'<button type="button" data-z="1">Refazer</button>':''}</div>`}
<div class="pontos" role="group" aria-label="Mensagens">${MENSAGENS.map((x,i)=>`<button type="button" data-m="${i}" aria-label="Mensagem ${i+1}${votos[i]===undefined?'':votos[i]===(x.golpe?1:0)?', acertou':', errou'}" ${i===mi?'aria-current="true"':''} class="${votos[i]===undefined?'':votos[i]===(x.golpe?1:0)?'ok':'no'}">${i+1}</button>`).join('')}</div></div>`}
$('treino').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.v){votos[mi]=+d.v;guarda('caderno-mensagens',votos);treino();$('mres').focus({preventScroll:true});return}if(d.p)mi++;if(d.m)mi=+d.m;if(d.z){votos={};mi=0;guarda('caderno-mensagens',votos)}treino();$('treino').querySelector(d.m?`[data-m="${mi}"]`:'button').focus({preventScroll:true})};

/* comece aqui: temas */
let tm=TEMAS[0];
function tema(id){tm=TEMAS.find(t=>t.id===id)||tm;const n=TEMAS.indexOf(tm),px=TEMAS[(n+1)%TEMAS.length];
$('tmenu').innerHTML=TEMAS.map(t=>`<a href="#comece-${t.id}" ${t===tm?'aria-current="true"':''}>${t.nome}</a>`).join('');
$('tema').innerHTML=`<h3>${tm.nome}</h3><p class="cena">${tm.cena}</p><p>${tm.porque}</p><div class="two"><div><h4>Como perceber</h4><ul>${tm.sinais.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h4>O que fazer</h4><ul>${tm.fazer.map(x=>`<li>${x}</li>`).join('')}</ul></div></div><p class="frase">${tm.frase}</p><div class="row"><button type="button" class="main" id="envia">Enviar para alguém</button><a class="btn" href="#comece-${px.id}">Próximo: ${px.nome}</a><span id="enviou" role="status"></span></div>`}
$('tema').onclick=async e=>{if(e.target.id!=='envia')return;const url=location.href.split('#')[0]+'#comece-'+tm.id,text=`${tm.nome}\n\n${tm.fazer.map(x=>'• '+x).join('\n')}\n\n${tm.frase}`;
try{if(navigator.share)await navigator.share({title:tm.nome,text,url});else{await navigator.clipboard.writeText(text+'\n'+url);$('enviou').textContent='Texto e link copiados. Cole na conversa.'}}catch(x){if(x.name!=='AbortError')$('enviou').textContent='Não foi possível copiar. Use o endereço da página.'}};

/* comece aqui: tarefas e palavras */
let casa=le('caderno-casa')||{};
function tarefas(){const n=CASA.filter(c=>casa[c[0]]).length,min=CASA.filter(c=>!casa[c[0]]).reduce((a,c)=>a+c[3],0);$('casap').textContent=n===CASA.length?'Tudo feito. Repita a lista na casa de quem você cuida.':`${n} de ${CASA.length} tarefas feitas. Faltam cerca de ${min} minutos.`}
$('casa').innerHTML=CASA.map(c=>`<li><label><input type="checkbox" id="k-${c[0]}" ${casa[c[0]]?'checked':''}><span><b>${c[1]}</b>${c[2]}</span><i>${c[3]} min</i></label></li>`).join('');
$('casa').onchange=e=>{const k=e.target.id.slice(2);if(e.target.checked)casa[k]=1;else delete casa[k];guarda('caderno-casa',casa);tarefas()};tarefas();
$('palavras').innerHTML=PALAVRAS.map(p=>`<div><dt>${p[0]}</dt><dd>${p[1]} <span>${p[2]}</span></dd></div>`).join('');

/* ataques com IA: a ligação */
let cen=CENARIOS[0],cena='inicio',anotas=[],retorno='',fimhora='',feitos=le('caderno-ia')||{},mom=0;
function cenario(id){const n=CENARIOS.find(c=>c.id===id);if(n&&n!==cen){cen=n;cena='inicio';anotas=[];retorno='';mom=0;ligacao();telas()}}
const prox=()=>{const c=CENARIOS[(CENARIOS.indexOf(cen)+1)%CENARIOS.length];return `<a class="btn" href="#ia-${c.id}">Próximo: ${c.nome}</a>`};
function ligacao(){const f=cen.finais[cena],n=cen.cenas[cena];
$('escolhas').innerHTML=CENARIOS.map(c=>`<a href="#ia-${c.id}" ${c===cen?'aria-current="true"':''}><span>${c.tema}</span><b>${c.nome}</b><i>${feitos[c.id]===undefined?'':feitos[c.id]?'Confirmou':'Pagou'}</i></a>`).join('');$('cenintro').textContent=cen.intro;
$('ligacao').innerHTML=f?`<div class="msg"><p class="relogio">${fimhora}</p><h3 id="lfim" tabindex="-1">${f[0]}</h3><p>${f[1]}</p>${cena==='pagou'?'<a class="btn main" href="#comece-sos-pix">O que fazer depois do Pix</a>':`<p class="frase">${cen.frase}</p>`}</div>
<div class="jul"><h3>O que você tentou</h3>${anotas.length?`<ul class="provou">${anotas.map(a=>`<li class="${a[1]?'sim':''}"><b>${a[0]}</b><i>${a[1]?'Confirma':'Não confirma'}</i><span>${a[2]}</span></li>`).join('')}</ul>`:'<p>Nenhuma confirmação antes de pagar.</p>'}<p>${cen.nota}</p><div class="row"><a class="btn main" href="#ia-telas">Ver as três telas</a><button type="button" data-z="1">Recomeçar</button>${prox()}</div></div>`
:`<div class="msg"><p class="relogio">${n.h}</p><div class="fone"><p><b>${n.c}</b><span>${n.de}</span></p>${retorno?`<p class="volta">${retorno}</p>`:''}<blockquote>${n.f}</blockquote></div></div>
<div class="jul"><h3 id="lque" tabindex="-1">O que você faz?</h3><div class="ops">${n.o.map((o,i)=>`<button type="button" data-o="${i}">${o[0]}</button>`).join('')}</div></div>`}
$('ligacao').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.z){cena='inicio';anotas=[];retorno=''}else{const o=cen.cenas[cena].o[+b.dataset.o];if(o[3])anotas.push(o[3]);fimhora=cen.cenas[cena].h;retorno=o[1];cena=o[2];if(cen.finais[cena]){feitos[cen.id]=cena==='certo'?1:0;guarda('caderno-ia',feitos)}}
ligacao();$(cen.finais[cena]?'lfim':'lque').focus({preventScroll:true});if($('ligacao').getBoundingClientRect().top<0)$('ligacao').scrollIntoView({block:'start'})};
ligacao();

/* ataques com IA: três telas */
function telas(){$('telasnome').textContent=cen.nome;$('codigos').textContent=cen.attck;$('momentos').innerHTML=cen.telas.map((t,i)=>`<button type="button" class="r-${t[0]}" data-i="${i}" aria-pressed="${i===mom}"><span>${t[1]}</span><span>${t[2]}</span><span>${t[3]}</span></button>`).join('');
const t=cen.telas[mom];$('tres').innerHTML=`<div class="tv"><h3>O que ${cen.quem} vê</h3><p>${t[4]}</p></div><div class="ta"><h3>O que o atacante faz</h3><p>${t[5]}</p><p class="quebra"><b>Onde quebra</b>${t[6]}</p></div><div class="td"><h3>O que a defesa faz</h3><p>${t[7]}</p></div>`}
$('momentos').onclick=e=>{const b=e.target.closest('button');if(!b)return;mom=+b.dataset.i;telas();$('momentos').children[mom].focus({preventScroll:true})};
$('momentos').onkeydown=e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key];if(d){e.preventDefault();mom=(mom+d+cen.telas.length)%cen.telas.length;telas();$('momentos').children[mom].focus()}};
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
function listas(){const h=CASOS.map(c=>{const x=st[c.id],e=x.d?`Concluída, ${pts(c,x)} de ${c.perguntas.length}`:(x.p.length||Object.keys(x.a).length)?'Em andamento':`Nível ${c.nivel.toLowerCase()}, ${c.tempo}`;return `<a href="#simulacao-${c.id}"><pre aria-hidden="true">${esc(c.trecho)}</pre><div><h3>${c.nome}</h3><p>${c.chamada}</p></div><p class="small">${c.tema}<br>${e}</p></a>`}).join('');$('hsim').innerHTML=$('lsim').innerHTML=h;
let k=0;$('htrilha').innerHTML=TRILHA.map(m=>`<div class="mod"><a href="#fundamentos-${m.id}"><h3>${m.nome}</h3><p>${m.desc}</p></a><div class="bits">${m.aulas.map((a,i)=>{const f=feitas[m.id+'-'+(i+1)];return `<a href="#fundamentos-${m.id}-${i+1}" class="${f?'feita':''}" title="${a[0]}" aria-label="Aula ${++k}: ${a[0]}${f?', feita':''}">${k}</a>`}).join('')}</div></div>`).join('');
const n=AULAS.find(a=>!feitas[a.id]);if(Object.keys(feitas).length&&n){$('cta').textContent='Continuar a trilha';$('cta').href='#fundamentos-'+n.id}}
$('hcon').innerHTML=CONSULTA.map(c=>`<a class="btn" href="#consulta-${c.id}">${c.nome}</a>`).join('');

/* caso */
function tabs(){$('tabs').innerHTML=C.provas.map((p,i)=>`<button type="button" role="tab" id="t${i}" aria-controls="prova" aria-selected="${i===s.t}" tabindex="${i===s.t?0:-1}" data-i="${i}">${p.n}<i>${s.p.includes(i)?'Marcada':''}</i></button>`).join('');
$('prova').setAttribute('aria-labelledby','t'+s.t);
$('prova').innerHTML=C.provas[s.t].h+`<div class="row"><button type="button" id="marca" aria-pressed="${s.p.includes(s.t)}">${s.p.includes(s.t)?'Desmarcar prova':'Marcar como importante'}</button><button type="button" class="main" id="prox">${s.t<5?'Próxima prova':'Ir para o relatório'}</button></div>`}
function quiz(){$('quiz').innerHTML=C.perguntas.map((q,i)=>`<fieldset ${s.d?'disabled':''}><legend>${q.q}</legend>${q.a.map((a,j)=>`<label class="${s.d?(j===q.c?'ok':s.a[i]===j?'no':''):''}"><input type="radio" id="r${i}${j}" name="q${i}" value="${j}" ${s.a[i]===j?'checked':''}><span>${a}</span></label>`).join('')}${s.d?`<p class="why"><b>${s.a[i]===q.c?'Certo.':'Não foi isso.'}</b> ${q.w}</p>`:''}</fieldset>`).join('');$('fechar').hidden=s.d;fim()}
function fim(){const f=$('fim');f.hidden=!s.d;if(!s.d){f.innerHTML='';return}
const n=pts(C,s),fal=C.provas.filter((p,i)=>p.k&&!s.p.includes(i)).map(p=>p.n);
f.innerHTML=`<div class="nota">${n} de 4</div><h3>${['Releia as provas com calma: a resposta está no cruzamento delas.','Você achou um fio. Falta ligar os horários.','Metade do caminho. Compare as provas duas a duas.','Quase fechado. Veja abaixo o ponto que escapou.','Relatório fechado. Você ligou todas as pontas.'][n]}</h3><p>${fal.length?'Provas importantes que você não marcou: '+fal.join(', ')+'.':'Você marcou todas as provas decisivas.'} ${C.ruido}</p><h2>Linha do tempo</h2><ol>${C.linha.map(l=>`<li><b>${l[0]}</b><span>${l[1]}</span> <span class="small">${l[2]}</span></li>`).join('')}</ol><div class="two">${C.licoes.map(l=>`<div><h3>${l[0]}</h3><p>${l[1]}</p></div>`).join('')}</div>`}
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
function fichas(){const q=plain($('q').value.trim()),r=FICHAS.filter(f=>(cap===''||f[0]===+cap)&&(tipo==='Todas'||f[2]===tipo)&&plain(f.slice(1).join(' ')+CAPS[f[0]]).includes(q));
$('caps').innerHTML=[['','Todas',FICHAS.length],...CAPS.map((c,i)=>[''+i,c,FICHAS.filter(f=>f[0]===i).length])].map(c=>`<a href="#tecnicas${c[0]===''?'':'-'+c[0]}" ${c[0]===cap?'aria-current="true"':''}>${c[1]}<span>${c[2]}</span></a>`).join('');
$('filtros').innerHTML=['Todas','Passivo','Ativo'].map(t=>`<button type="button" aria-pressed="${t===tipo}">${t}</button>`).join('');
$('conta').textContent=r.length?`${r.length} ${r.length===1?'técnica':'técnicas'}`:'Nenhuma técnica encontrada. Tente outra palavra ou capítulo.';
let a=-1;$('fichas').innerHTML=r.map((f,i)=>`${f[0]!==a?(a=f[0],`<h2>${CAPS[a]}</h2>`):''}<details ${i===0?'open':''}><summary><b>${f[1]}</b><span>${f[2]}</span><span>${f[3]}</span></summary><div class="fic"><p><b>O que é</b>${f[4]}</p><p><b>No dia a dia</b>${f[5]}</p>${f[6]?`<div class="cmd"><pre>${esc(f[6])}</pre><p class="small">${f[7]}</p></div>`:''}<p><b>Como detectar</b>${f[8]}</p><p><b>Como se defender</b>${f[9]}</p></div></details>`).join('')}
$('q').oninput=fichas;$('filtros').onclick=e=>{const b=e.target.closest('button');if(b){tipo=b.textContent;fichas()}};

/* consulta */
function tabela(){const c=CONSULTA.find(x=>x.id===aba)||CONSULTA[0],q=plain($('qc').value.trim()),r=c.lin.filter(l=>plain(l.join(' ')).includes(q));
$('abas').innerHTML=CONSULTA.map(x=>`<a ${x===c?'aria-current="true"':''} href="#consulta-${x.id}">${x.nome}</a>`).join('');$('tnome').textContent=c.nome;
$('tabela').innerHTML=`<thead><tr>${c.col.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody class="${c.col[0]==='Comando'?'m':''}">${r.map(l=>`<tr>${l.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody>`;$('nadac').hidden=r.length>0}
$('qc').oninput=tabela;

/* apoio, conforme config.js */
if(CONFIG.pix||CONFIG.linkApoio){$('apoio').hidden=false;$('cpix').hidden=!CONFIG.pix;if(CONFIG.pix)$('apoioinfo').textContent='Chave Pix: '+CONFIG.pix+' ';if(CONFIG.linkApoio){const a=document.createElement('a');a.href=CONFIG.linkApoio;a.textContent='Outras formas de apoiar';$('apoioinfo').append(a)}
$('cpix').onclick=async()=>{try{await navigator.clipboard.writeText(CONFIG.pix);$('cpixok').textContent='Copiada.'}catch(e){$('cpixok').textContent='Selecione a chave acima e copie.'}}}

/* busca geral */
const semtag=t=>t.replace(/<[^>]+>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
let indice;
const montar=()=>[...EMERGENCIAS.map(e=>['http','Emergência',e[1],e[3].join(' ')+e[4],'comece-sos-'+e[0]]),...TEMAS.map(t=>['http','Golpe',t.nome,[t.cena,t.porque,...t.sinais,...t.fazer].join(' '),'comece-'+t.id]),
...CENARIOS.map(c=>['bad','Ataques com IA',c.nome,c.tema+' '+c.intro+' '+c.telas.map(x=>x.slice(3).join(' ')).join(' ')+' deepfake inteligência artificial golpe','ia-'+c.id]),['bad','Ataques com IA','Folha de combinado','palavra secreta família empresa imprimir confirmar pedido','ia-combinado'],...REAIS.map(x=>['bad','Caso real',x[1],x[2]+' deepfake inteligência artificial','ia-reais']),
...AULAS.map(a=>['tcp','Aula',a.x[0],a.x[1],'fundamentos-'+a.id]),...FICHAS.map((f,i)=>['icmp','Técnica',f[1],f.slice(3).join(' '),'tecnicas-f'+i]),...CASOS.map(c=>['rst','Simulação',c.nome,c.tema+' '+c.chamada,'simulacao-'+c.id]),
...CONSULTA.flatMap(c=>c.lin.map(l=>['udp',c.nome,l[0],l.slice(1).join(' '),'consulta-'+c.id+'~'+encodeURIComponent(l[0])]))].map(x=>{const t=plain(semtag(x[2]));return{c:x[0],k:x[1],n:semtag(x[2]),h:x[4],t,d:plain(x[1]+" "+semtag(x[3]))}});
function buscar(){indice=indice||montar();const q=plain($('bq').value.trim());if(!q){$('br').innerHTML='';$('bn').textContent='Procura em emergências, aulas, técnicas, simulações e tabelas.';return}
const w=q.split(/\s+/),r=indice.filter(x=>w.every(p=>(x.t+' '+x.d).includes(p))).map(x=>[x,x.t===q?0:x.t.startsWith(q)?1:x.t.includes(q)?2:3]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
$('bn').textContent=r.length?`${r.length} ${r.length===1?'resultado':'resultados'}${r.length>30?', mostrando 30':''}`:'Nada encontrado. Tente uma palavra só.';
$('br').innerHTML=r.slice(0,30).map(x=>`<a href="#${x.h}"><span class="r-${x.c}">${x.k}</span>${esc(x.n)}</a>`).join('')}
const abrir=()=>{$('busca').showModal();$('bq').value='';buscar();$('bq').focus()};
$('abrebusca').onclick=abrir;$('bq').oninput=buscar;
$('bq').onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();$('busca').close()}if(e.key==='Enter'){e.preventDefault();$('br').querySelector('a')?.click()}};
$('busca').onclick=e=>{if(e.target===$('busca')||e.target.closest('#br a'))$('busca').close()};
addEventListener('keydown',e=>{if($('busca').open||/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;if((e.key==='/'&&!e.ctrlKey&&!e.metaKey)||(e.key.toLowerCase()==='k'&&(e.ctrlKey||e.metaKey))){e.preventDefault();abrir()}});

/* navegação */
let ultima='';
function rota(){const h=location.hash.slice(1)||'inicio';if(h==='conteudo'){$('conteudo').focus();return}const k=h.indexOf('-'),r=k>0?h.slice(k+1):'';let v=k>0?h.slice(0,k):h,alvo='',ficha=-1;if(!$('v-'+v))v='inicio';
if(v==='simulacao')caso(r);if(v==='fundamentos')aula(r);
if(v==='tecnicas'){const f=/^f(\d+)$/.exec(r);$('q').value='';tipo='Todas';cap=f||!CAPS[r]?'':r;fichas();if(f&&FICHAS[f[1]])ficha=+f[1]}
if(v==='consulta'){const [t,q='']=r.split('~');aba=t||aba;try{$('qc').value=decodeURIComponent(q)}catch(e){$('qc').value=''}tabela()}
if(v==='inicio'||v==='simulacoes')listas();
if(v==='comece'){const s2=/^sos-(.+)$/.exec(r);socorro(s2?s2[1]:sos);tema(r);treino();alvo=s2?(innerWidth<860?'sospasso':'c-emergencia'):TEMAS.some(t=>t.id===r)?'c-temas':$('c-'+r)?'c-'+r:''}
if(v==='ia'){if(CENARIOS.some(c=>c.id===r)){cenario(r);alvo='i-caso'}else if($('i-'+r))alvo='i-'+r}
document.querySelectorAll('.view').forEach(x=>x.hidden=x.id!=='v-'+v);document.body.dataset.v=v==='simulacao'?'simulacoes':v;
const nome={inicio:'',comece:'Comece aqui',ia:'Ataques com IA',fundamentos:atual.x[0],tecnicas:'Técnicas',simulacoes:'Simulações',simulacao:C.nome,consulta:'Consulta',sobre:'Sobre'}[v];document.title=v==='comece'&&alvo==='c-temas'&&r!=='temas'?tm.nome+' | Caderno de Cibersegurança':nome?nome+' | Caderno de Cibersegurança':'Caderno de Cibersegurança';
document.querySelectorAll('#nav a').forEach(a=>{const on=a.dataset.c===document.body.dataset.v;if(on){a.setAttribute('aria-current','page');$('nav').scrollLeft=a.offsetLeft-$('nav').offsetLeft-60}else a.removeAttribute('aria-current')});
document.querySelectorAll('aside').forEach(x=>{const a=x.querySelector('[aria-current]');if(a&&x.scrollWidth>x.clientWidth)x.scrollLeft=a.offsetLeft-x.offsetLeft-16});
barras();
const foco=ficha>=0?$('fichas').querySelectorAll('details')[ficha]:$(alvo);
if(ficha>=0)foco.open=true;
if(foco){const mesma=ultima===v&&(v==='comece'||v==='ia');foco.scrollIntoView({block:'start',behavior:mesma&&!matchMedia('(prefers-reduced-motion:reduce)').matches?'smooth':'auto'});if(mesma&&/^sos-/.test(r))$('sospasso').focus({preventScroll:true});if(mesma&&TEMAS.some(t=>t.id===r))$('tema').focus({preventScroll:true})}else scrollTo(0,0);ultima=v}
addEventListener('hashchange',rota);
for(const c of CASOS)st[c.id]=limpo(le(key(c.id)));
{const f=le('caderno-trilha');if(f&&typeof f==='object')for(const a of AULAS)if(f[a.id])feitas[a.id]=1}
rota();
}
