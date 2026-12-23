// Gera as páginas com endereço próprio, os cartões de compartilhamento, rotas.js, o índice e o sitemap.
// Quem chama é o ./versao.sh. O conteúdo sai do próprio aplicativo, aberto no Chromium: aula ou golpe novo ganha endereço sozinho.
// Regra do endereço: a rota golpes-pix-engano vira golpes/pix-engano/. Não mude um id já publicado.
const fs=require('fs'),path=require('path'),http=require('http'),crypto=require('crypto'),{chromium}=require('playwright');
const R=path.join(__dirname,'..'),SITE='https://darknesskid1.github.io/caderno-de-ciberseguranca/',NOME='Caderno de Cibersegurança';
const ler=f=>fs.readFileSync(path.join(R,f),'utf8'),gravar=(f,t)=>{f=path.join(R,f);fs.mkdirSync(path.dirname(f),{recursive:true});if(!fs.existsSync(f)||fs.readFileSync(f,'utf8')!==t)fs.writeFileSync(f,t)};
const h=t=>crypto.createHash('sha256').update(t).digest('hex').slice(0,10),esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const puro=t=>t.replace(/<\/?(b|i|em|strong|code|span|a)\b[^>]*>/g,'').replace(/<[^>]+>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
const corta=t=>{t=puro(t);if(t.length<=158)return t;const f=t.slice(0,158).match(/^.*[.?!](?=\s)/);return f&&f[0].length>70?f[0]:t.slice(0,154).replace(/\s+\S*$/,'').replace(/[,;:]$/,'')+'...'};
const pasta=r=>r==='inicio'?'':r.replace('-','/')+'/';
// páginas principais: [rota, título para busca, descrição, seção]
const FIXAS=[
['socorro','Sofri um golpe ou um roubo: o que fazer agora','Escolha o que aconteceu e siga os passos na ordem certa, com os canais oficiais do banco, das contas e da delegacia virtual de cada estado.','Emergência'],
['proteger','Como se proteger de golpes na internet','Cinco passos sem termo técnico para proteger o seu dinheiro, as suas contas e a sua família.','Proteger-se'],
['golpes','Golpes mais comuns e como reconhecer','Golpes comuns no Brasil, um por um: a cena, os sinais que denunciam e o que fazer.','Proteger-se'],
['ia','Voz e vídeo falsos: golpes com inteligência artificial','Treine o que fazer quando a voz ou o vídeo parecem de alguém que você conhece. Casos reais, com data e fonte.','Proteger-se'],
['treino','Treine o olho: links e mensagens falsas','Descubra o verdadeiro dono de um link e julgue mensagens reais e falsas, com explicação a cada resposta.','Proteger-se'],
['rastro','O que um site descobre sobre você','Veja o que o seu navegador entrega ao abrir uma página e por que o seu IP revela a sua região.','Proteger-se'],
['casa','Segurança digital em casa: tarefas curtas','Tarefas curtas para fechar as portas mais usadas por golpistas no celular, no banco e nas contas da família.','Proteger-se'],
['estudar','Estudar cibersegurança de graça, do zero','Um caminho em português para estudar cibersegurança investigando: fundamentos, técnicas, simulações e tabelas de consulta.','Estudar'],
['fundamentos','Fundamentos de cibersegurança: aulas gratuitas','Aulas de cibersegurança em português, em ordem, com perguntas e progresso salvo no seu navegador.','Estudar'],
['tecnicas','Técnicas de ataque: como detectar e se defender','Como cada técnica funciona, o que ela deixa de rastro, como detectar e como se defender.','Estudar'],
['simulacoes','Simulações de resposta a incidentes','Investigue incidentes fictícios a partir de registros e feche o relatório.','Estudar'],
['consulta','Portas, eventos do Windows, comandos e leis','Tabelas para consultar durante uma investigação.','Estudar'],
['oficina','Oficina hacker: mexa para entender','Desmonte um golpe, ouça o apito de 2600 Hz, veja o que uma foto revela e procure bandeiras escondidas no site.','Oficina'],
['palavras','Palavras difíceis de segurança, explicadas','Phishing, spoofing, engenharia social e outros termos explicados em português simples.','Proteger-se'],
['avancado','Laboratório avançado: Kali Linux e máquinas virtuais','Para estudantes avançados de cibersegurança: laboratório próprio com Kali Linux, máquinas virtuais e ferramentas reais.','Avançado'],
['sobre','Sobre o Caderno e quem faz','A intenção de democratizar o acesso a conteúdo de qualidade sobre cibersegurança, quem faz o site e o que ele guarda.','O site'],
['apoiadores','Apoiadores e regras de patrocínio','O que o apoio de empresas financia, a regra de independência do conteúdo e como conferir uma proposta de patrocínio.','O site'],
['doar','Doe para o Caderno de Cibersegurança','O Caderno é gratuito para todos, sem anúncio e sem mensalidade. Veja como doar por Pix e como conferir quem recebe.','O site']];

// golpes e casos têm nome de cena no site; aqui vai o nome que as pessoas procuram
const BUSCA={'golpes-numero-novo':'Golpe do novo número no WhatsApp: “mãe, troquei de número”','golpes-falsa-central':'Golpe da falsa central do banco','golpes-boleto-falso':'Golpe do boleto falso: como conferir','golpes-codigo-whatsapp':'Golpe do código de seis números do WhatsApp','golpes-emprego':'Golpe do emprego falso e das tarefas pagas','golpes-loja-falsa':'Loja virtual falsa: como reconhecer','golpes-pix-engano':'Golpe do Pix por engano: como devolver','golpes-taxa-entrega':'Golpe da encomenda parada e da taxa de entrega','golpes-voz-clonada':'Golpe da voz clonada por inteligência artificial','golpes-duas-etapas':'Verificação em duas etapas: por que ativar','golpes-celular-roubado':'Celular roubado: o que deixar pronto antes','golpes-senhas':'Senha repetida: o risco e como resolver','ia-advogado':'Golpe do falso advogado: treine a decisão','ia-doacao':'Golpe da doação com vídeo falso: treine a decisão','ia-chefe':'Golpe do falso chefe em videochamada: treine a decisão'};

(async()=>{
// servidor local só para o Chromium ler os arquivos
const TIPO={html:'text/html',js:'text/javascript',css:'text/css',svg:'image/svg+xml',png:'image/png',jpg:'image/jpeg',woff2:'font/woff2',json:'application/json'};
const srv=http.createServer((q,s)=>{const f=path.join(R,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!f.startsWith(R)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':(TIPO[f.split('.').pop()]||'text/plain')+(/html|js|css|json/.test(f.split('.').pop())?'; charset=utf-8':'')});s.end(fs.readFileSync(f))});
await new Promise(k=>srv.listen(0,'127.0.0.1',k));const U=`http://127.0.0.1:${srv.address().port}/`;
const b=await chromium.launch();
try{
if(!fs.existsSync(path.join(R,'rotas.js')))gravar('rotas.js','const ROTAS={};\n');
const p=await b.newPage({viewport:{width:1366,height:800},locale:'pt-BR',timezoneId:'America/Sao_Paulo',reducedMotion:'reduce'});const erros=[];p.on('pageerror',e=>erros.push(e.message));
await p.goto(U+'index.html');await p.evaluate(()=>document.fonts.ready);
const dados=await p.evaluate(()=>[
...AVANCADO.partes.flatMap(p=>p.aulas.filter(a=>a.pronta!==0).map(a=>['avancado-'+a.id,a.nome,a.resumo||p.resumo||'','Avançado'])),
...EMERGENCIAS.map(e=>['socorro-'+e[0],e[1]+': o que fazer',e[2].replace(/\.?$/,'. ')+'Passos na ordem certa e canais oficiais.','Emergência']),
...TEMAS.map(t=>['golpes-'+t.id,t.nome+': como funciona o golpe',t.cena,'Golpe']),
...CENARIOS.map(c=>['ia-'+c.id,c.nome,c.intro,'Voz e vídeo falsos']),
...TRILHA.flatMap(m=>m.aulas.map((x,i)=>['fundamentos-'+m.id+'-'+(i+1),x[0],x[1],'Aula de '+m.nome])),
...CASOS.map(c=>['simulacao-'+c.id,c.nome+': simulação de incidente',c.chamada,'Simulação']),
...OFICINA.passos.map(x=>[x[0],x[1],x[2],'Oficina']),
...CONSULTA.map(c=>['consulta-'+c.id,c.nome+': tabela de consulta',c.nome+': tabela em português, com busca, para consultar durante uma investigação ou enquanto estuda.','Consulta'])]);
for(const x of dados)if(BUSCA[x[0]])x[1]=BUSCA[x[0]];
const tudo=[...FIXAS,...dados];const rep=tudo.map(x=>x[0]).filter((x,i,a)=>a.indexOf(x)!==i);if(rep.length)throw Error('rota repetida: '+rep);
if(tudo.some(x=>!/^[a-z0-9]+(-[a-z0-9-]+)?$/.test(x[0])||!x[1]))throw Error('rota ou título inválido: '+tudo.find(x=>!/^[a-z0-9]+(-[a-z0-9-]+)?$/.test(x[0])||!x[1]));
const rotas=Object.fromEntries([['inicio',NOME],...tudo.map(x=>[x[0],puro(x[1])+' | '+NOME])]);
gravar('rotas.js','// Gerado por ferramentas/gerar.js. Páginas com endereço próprio e os seus títulos.\nconst ROTAS='+JSON.stringify(rotas,null,0).replace('{','{__proto__:null,').replace(/","/g,'",\n"')+';\n');
// versão dos arquivos, para o navegador nunca juntar página nova com visual ou código antigo em cache
const AULAS_AV=fs.existsSync(path.join(R,'avancado-aulas'))?fs.readdirSync(path.join(R,'avancado-aulas')).filter(f=>f.endsWith('.js')).sort().map(f=>'avancado-aulas/'+f):[];
const v=h(['style.css',...fs.readdirSync(R).filter(f=>f.endsWith('.js')).sort(),...AULAS_AV].map(ler).join('\n')).slice(0,8);
let ix=ler('index.html').replace(/(href="style\.css|src="[a-z]+\.js)(\?v=[0-9a-f]+)?"/g,`$1?v=${v}"`);

await p.goto(U+'index.html');for(const f of AULAS_AV)await p.addScriptTag({url:U+f});
// texto de cada página, limpo, com os links já no endereço definitivo
const texto=r=>p.evaluate(async([r])=>{location.hash=r;await new Promise(k=>setTimeout(k,60));for(let i=0;i<100&&document.querySelector('.view:not([hidden]) [data-md]:not([data-ok])');i++)await new Promise(k=>setTimeout(k,20));
const v=document.querySelector('.view:not([hidden])').cloneNode(true);
v.querySelectorAll('[hidden],svg,canvas,button,input,select,textarea,label,img,script,audio,[role=status],.some'+(r==='bandeiras'?',details':'')).forEach(x=>x.remove());
const links=e=>e.querySelectorAll('a').forEach(a=>{const h=a.getAttribute('href')||'';if(h[0]!=='#')return;let q=h.slice(1);while(q&&!ROTAS[q])q=q.includes('-')?q.slice(0,q.lastIndexOf('-')):'';a.setAttribute('href',q&&q!=='inicio'?q.replace('-','/')+'/':'./')});
const limpa=e=>{links(e);e.querySelectorAll('*').forEach(x=>{for(const a of [...x.attributes])if(!['href','class','rel','target','lang','scope','colspan','open'].includes(a.name))x.removeAttribute(a.name)});for(let i=0;i<4;i++)e.querySelectorAll('div,p,span,ul,ol,li,section,h2,h3,dl,form,figure,fieldset').forEach(x=>{if(!x.textContent.trim())x.remove()});return e.innerHTML.replace(/<!--.*?-->/gs,'').replace(/\s+/g,' ').trim()};
const nav=document.getElementById('nav').cloneNode(true);return{html:limpa(v),nav:limpa(nav),h1:(v.querySelector('h1')||{}).textContent||'',p:[...v.querySelectorAll('p')].map(x=>x.textContent.trim()).find(t=>t.length>50)||''}},[r]);
const estadoArq=path.join(__dirname,'estado.json'),velho=fs.existsSync(estadoArq)?JSON.parse(fs.readFileSync(estadoArq,'utf8')):{},estado={},hoje=new Date().toISOString().slice(0,10);
const ini=ix.indexOf('<main'),fimAbre=ix.indexOf('>',ini)+1,fimMain=ix.indexOf('</main>');
const cartoes=[];let nav;
for(const [r,t0,d0,sec] of tudo){const c=await texto(r),t=puro(t0),d=corta(d0||c.p);nav=nav||c.nav;const m=velho[r]||{},hc=h(c.html+t+d),hi=h('1'+t+sec);estado[r]={c:hc,i:hi,d:m.c===hc?m.d:hoje};
if(m.i!==hi||!fs.existsSync(path.join(R,`imagens/cartoes/${r}.jpg`)))cartoes.push([r,t.replace(/: (o que fazer|como funciona o golpe|tabela de consulta|simulação de incidente)$/,''),sec]);
const url=SITE+pasta(r),pai=r.includes('-')?r.slice(0,r.indexOf('-')).replace('simulacao','simulacoes'):'';
const trilha=[[NOME,SITE],...(pai&&rotas[pai]?[[puro(FIXAS.find(x=>x[0]===pai)[1]),SITE+pasta(pai)]]:[]),[t,url]];
const ld=[{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:trilha.map((x,i)=>({'@type':'ListItem',position:i+1,name:x[0],item:x[1]}))}];
if(r.startsWith('fundamentos-')||r.startsWith('simulacao-'))ld.push({'@context':'https://schema.org','@type':'LearningResource',name:t,description:d,url,inLanguage:'pt-BR',isAccessibleForFree:true,learningResourceType:r.startsWith('f')?'Aula':'Simulação',provider:{'@type':'Organization',name:NOME,url:SITE}});
let g=ix.slice(0,ini).replace(/<!-- Bom sinal.*?-->\n/s,'')+ix.slice(ini,fimAbre)+`\n${c.html}\n<template id="casco">`+ix.slice(fimAbre,fimMain).replace('<div class="view" id="v-inicio">','<div class="view" id="v-inicio" hidden>')+'</template>\n'+ix.slice(fimMain);
const troca=(re,x)=>{if(!re.test(g))throw Error('index.html mudou: '+re);g=g.replace(re,()=>x)};
troca(/<base href="[^"]*">/,`<base href="${'../'.repeat(pasta(r).split('/').length-1)}">`);
troca(/<title>.*?<\/title>/,`<title>${esc(rotas[r])}</title>`);troca(/<meta name="description" content="[^"]*">/,`<meta name="description" content="${esc(d)}">`);
troca(/<link rel="canonical" href="[^"]*">/,`<link rel="canonical" href="${url}">`);troca(/<meta property="og:url" content="[^"]*">/,`<meta property="og:url" content="${url}">`);
troca(/<meta property="og:title" content="[^"]*">/,`<meta property="og:title" content="${esc(t)}">`);troca(/<meta property="og:description" content="[^"]*">/,`<meta property="og:description" content="${esc(d)}">`);
troca(/<meta property="og:image" content="[^"]*">/,`<meta property="og:image" content="${SITE}imagens/cartoes/${r}.jpg">`);troca(/<meta property="og:image:alt" content="[^"]*">/,`<meta property="og:image:alt" content="${esc(t)}">`);
troca(/(<nav [^>]*id="nav">).*?<\/nav>/s,`<nav aria-label="Principal" id="nav">${c.nav}</nav>`);
troca(/<script src="config\.js/,`<script src="casco.js?v=${v}"></script><script src="config.js`);
troca(/<script type="application\/ld\+json">.*?<\/script>/s,`<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script>`);
gravar(pasta(r)+'index.html',g)}
ix=ix.replace(/(<nav [^>]*id="nav">).*?<\/nav>/s,(m,a)=>a+nav+'</nav>');gravar('index.html',ix);

// cartões de compartilhamento: o título da página sobre a placa, com trilhas sorteadas pela rota
if(cartoes.length){const q=await b.newPage({viewport:{width:1200,height:630}});
for(const [r,t,sec] of cartoes){const tr=await p.evaluate(r=>PLACA.desenhar(1200,630,{semente:r,longo:130,feixes:16,tentativas:900,passo:11,cheio:(x,y)=>x<840&&y>110&&y<520||x<620}).map(f=>f.map(l=>[l.d,l.fim])),r);
await q.goto(U+'robots.txt');await q.setContent(`<!DOCTYPE html><html lang="pt-BR"><base href="${U}"><link rel="stylesheet" href="style.css"><style>body{display:block;width:1200px;height:630px;overflow:hidden;position:relative;background:#0c0d0f}svg{position:absolute;inset:0}.t{position:absolute;left:70px;top:64px;width:800px;height:500px;display:flex;flex-direction:column}.s{font:700 30px Archivo;font-stretch:112%;color:${sec==='Emergência'?'#ff6f1f':/Aula|Estudar|Simul|Consulta/.test(sec)?'#45d9ff':'#3dfc86'};margin:0}h1{margin:auto 0;font:400 ${t.length>62?58:t.length>40?66:78}px/1.1 Painel;color:#ecebe3;max-width:none}.n{display:flex;align-items:center;gap:22px;font:400 34px/1.1 Painel;color:#45d9ff;margin:0;max-width:none}.n b{font-weight:400;color:#3dfc86}.n img{height:84px}</style><svg width="1200" height="630">${tr.flat().map(([d,f])=>`<path d="${d}" fill="none" stroke="#1f6e44" stroke-width="3"/><circle cx="${f[0]}" cy="${f[1]}" r="4" fill="#0c0d0f" stroke="#3dfc86" stroke-width="2.6"/>`).join('')}</svg><div class="t"><p class="s">${esc(sec)}</p><h1>${esc(t)}</h1><p class="n"><img src="imagens/marca.svg" alt=""><span>Caderno de <b>Cibersegurança</b></span></p></div>`,{waitUntil:'load'});
await q.evaluate(()=>document.fonts.ready);if(await q.evaluate(()=>document.querySelector('h1').scrollHeight>330))console.log('título longo no cartão:',r);
fs.mkdirSync(path.join(R,'imagens/cartoes'),{recursive:true});await q.screenshot({path:path.join(R,`imagens/cartoes/${r}.jpg`),type:'jpeg',quality:82})}}

// índice para pessoas e buscadores, e sitemap
const grupos=[['Emergência','socorro'],['Golpes','golpes'],['Voz e vídeo falsos','ia'],['Aulas','fundamentos'],['Simulações','simulacao'],['Tabelas','consulta']],usados=new Set(),li=x=>{usados.add(x[0]);return`<li><a href="${pasta(x[0])}">${esc(puro(x[1]))}</a></li>`};
const blocos=grupos.map(([n,k])=>`<section><h2>${n}</h2><ul>${tudo.filter(x=>x[0].startsWith(k+'-')).map(li).join('')}</ul></section>`);blocos.unshift(`<section><h2>Páginas principais</h2><ul>${tudo.filter(x=>!usados.has(x[0])).map(li).join('')}</ul></section>`);
gravar('indice/index.html',`<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><title>Índice | ${NOME}</title><meta name="description" content="Todas as páginas do Caderno de Cibersegurança: emergências, golpes, aulas, simulações e tabelas."><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'self'; form-action 'none'"><base href="../"><link rel="canonical" href="${SITE}indice/"><link rel="icon" href="imagens/favicon-32.png"><link rel="stylesheet" href="style.css?v=${v}"></head>
<body class="solta"><main><section class="topov"><div class="in"><h1>Índice</h1><p>Todas as páginas do site, em um só lugar. <a href="./">Voltar para o início</a></p></div></section><section class="band"><div class="in dois">${blocos.join('')}</div></section></main></body></html>
`);
gravar('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[['',Object.values(estado).map(x=>x.d).sort().pop()],...tudo.map(x=>[pasta(x[0]),estado[x[0]].d])].map(([u,d])=>`<url><loc>${SITE}${u}</loc><lastmod>${d}</lastmod></url>`).join('\n')+'\n</urlset>\n');
for(const r in velho)if(!estado[r]){fs.rmSync(path.join(R,pasta(r)),{recursive:true,force:true});fs.rmSync(path.join(R,`imagens/cartoes/${r}.jpg`),{force:true});console.log('ATENÇÃO, endereço já publicado deixou de existir:',pasta(r))}
gravar('ferramentas/estado.json',JSON.stringify(estado,null,0).replace(/\},/g,'},\n')+'\n');
if(erros.length)throw Error(erros.join('\n'));
console.log(`versão ${v}, ${tudo.length} páginas, ${cartoes.length} cartões novos`)
}finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});
