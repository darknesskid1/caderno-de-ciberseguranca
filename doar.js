// Página de doação. Só existe quando a chave e o nome de quem recebe estão em config.js.
// O código Pix é montado aqui, no navegador, no padrão de QR Code estático do Banco Central. Nada é enviado a servidor.
const DOAR=(()=>{
const P=CONFIG.pix;if(!P.chave||!P.nome)return null;
const $=id=>document.getElementById(id),limpo=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9 .-]/g,'').trim();
const campo=(id,v)=>id+String(v.length).padStart(2,'0')+v;
function crc(t){let c=0xFFFF;for(const x of t){c^=x.charCodeAt(0)<<8;for(let i=0;i<8;i++)c=c&0x8000?c<<1^0x1021:c<<1;c&=0xFFFF}return c.toString(16).toUpperCase().padStart(4,'0')}
function codigo(centavos){const t=campo('00','01')+campo('26',campo('00','br.gov.bcb.pix')+campo('01',P.chave))+campo('52','0000')+campo('53','986')+(centavos?campo('54',(centavos/100).toFixed(2)):'')+campo('58','BR')+campo('59',limpo(P.nome).slice(0,25).trim())+campo('60',(limpo(P.cidade)||'BRASIL').slice(0,15).trim())+campo('62',campo('05','***'))+'6304';return t+crc(t)}

const v=document.createElement('div');v.className='view';v.id='v-doar';v.hidden=true;
v.innerHTML=`<section class="topov"><div class="in"><h1>Este caderno continua se você ajudar</h1><p>Ele é independente, não mostra anúncio e não vende os seus dados. Quem sustenta a continuidade é quem usa. Se alguma página daqui evitou um golpe na sua família, ajude a próxima pessoa a encontrar a mesma ajuda.</p></div></section>
<section class="band papel"><div class="in pagar"><div>
<h2>Doe por Pix</h2><p>Escolha um valor ou deixe em aberto e digite no aplicativo do banco.</p>
<div class="valores" role="group" aria-label="Valor da doação">${[5,10,25,50].map(x=>`<button type="button" data-v="${x}" aria-pressed="false">R$ ${x}</button>`).join('')}<button type="button" data-v="0" aria-pressed="true">Em aberto</button></div>
<label class="outro" for="doutro">Outro valor em reais</label><input id="doutro" inputmode="decimal" autocomplete="off" placeholder="15,00" aria-describedby="derro"><p id="derro" role="status"></p>
<div class="row"><button type="button" class="main" id="dcopia">Copiar código Pix</button><span id="dok" role="status"></span></div>
<details><summary>Ver o código e a chave</summary><p><b>Pix copia e cola</b><code id="dcod"></code></p><p><b>Chave</b><code id="dchave"></code></p></details></div>
<figure><div id="dqr"></div><figcaption>Abra o aplicativo do banco, escolha pagar com Pix e aponte a câmera. Está no próprio celular? Use o botão Copiar código Pix.</figcaption></figure></div></section>
<section class="band avisopro"><div class="in estreito"><h2>Quem doar agora continua com acesso ao Pro</h2><p>As aulas Pro estão em preparação. Quando saírem, ficarão abertas a todos por um tempo, e depois o acesso será restrito. Quem doar antes disso continuará com acesso total: guarde o comprovante do Pix.</p></div></section>
<section class="band"><div class="in dois"><div><h2>Confira antes de confirmar</h2><p>Este site ensina a desconfiar. Desconfie dele também: um golpista pode copiar a página e trocar a chave.</p>
<ol class="confere"><li>Veja se o endereço no navegador é <b>darknesskid1.github.io</b>.</li><li>Depois de ler o código, compare o nome na tela do banco com o nome mostrado nesta página.</li><li>Apareceu outro nome? Cancele. Não termine o Pix para resolver depois.</li></ol>
<p>Não pedimos doação por ligação nem por mensagem particular. Se alguém pedir em nome do caderno, é golpe.</p></div>
<div class="banco"><p>A tela do seu banco deve mostrar</p><dl><div><dt>Quem recebe</dt><dd id="dnome"></dd></div><div><dt>Valor</dt><dd id="dvalor"></dd></div></dl></div></div></section>
<section class="band fundo"><div class="in dois"><div><h2>O que a doação mantém</h2><p>A hospedagem do site é gratuita. O que precisa de apoio é o trabalho:</p><ul><li>pesquisar os golpes novos e conferir cada fonte;</li><li>escrever aulas e simulações;</li><li>gravar vídeos de conscientização;</li><li>corrigir o que mudou nos canais oficiais.</li></ul></div>
<div><h2>Caiu em um golpe? Não doe</h2><p>Cuide do seu dinheiro primeiro. A ajuda a quem caiu em um golpe é gratuita e vai continuar assim, com ou sem doação.</p><p><a class="btn main" href="#socorro">Ver o que fazer agora</a></p><h3>Sem dinheiro sobrando?</h3><p>Mandar o site para alguém da família também ajuda.</p><button type="button" id="dlink">Copiar o endereço do site</button> <span id="dlok" role="status"></span></div></div></section>`;
document.querySelector('.view#v-sobre').before(v);

let cent=0,qr;
const reais=c=>(c/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const lib=()=>qr=qr||new Promise((ok,erro)=>{const s=document.createElement('script');s.src='qr.js';s.onload=ok;s.onerror=()=>{qr=null;erro()};document.head.append(s)});
function pintar(){const t=codigo(cent);$('dcod').textContent=t;$('dvalor').textContent=cent?reais(cent):'O que você digitar';$('dok').textContent='';
document.querySelectorAll('.valores button').forEach(b=>b.setAttribute('aria-pressed',!$('doutro').value&&b.dataset.v*100===cent));
lib().then(()=>{if(t!==$('dcod').textContent)return;const q=qrcode(0,'M');q.addData(t);q.make();const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x+4} ${y+4}h1v1h-1z`;
$('dqr').innerHTML=`<svg viewBox="0 0 ${n+8} ${n+8}" role="img" aria-label="QR code Pix${cent?' de '+reais(cent):' sem valor definido'}" shape-rendering="crispEdges"><path d="${d}"/></svg>`}).catch(()=>{$('dqr').textContent='O QR code não carregou. Use o botão Copiar código Pix.'})}
$('dnome').textContent=P.nome;$('dchave').textContent=P.chave;
v.querySelector('.valores').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('doutro').value='';$('derro').textContent='';$('dcopia').disabled=$('dqr').hidden=false;cent=b.dataset.v*100;pintar()};
$('doutro').oninput=()=>{const t=$('doutro').value.replace(/R\$|\s/g,''),ok=/^(\d{1,3}(\.\d{3})+|\d+)(,\d{1,2})?$/.test(t)||/^\d+\.\d{1,2}$/.test(t),n=ok?Math.round(parseFloat(/^\d+\.\d{1,2}$/.test(t)?t:t.replace(/\./g,'').replace(',','.'))*100):0;
const vale=!t||n>0&&n<=1e6;cent=vale?n:0;$('derro').textContent=vale?'':n>1e6?'Para valores acima de R$ 10.000, deixe em aberto e digite no banco.':'Digite um valor como 15 ou 15,50.';$('dcopia').disabled=!vale;$('dqr').hidden=!vale;pintar()};
const copiar=async(t,s,no)=>{try{await navigator.clipboard.writeText(t);s.textContent=no}catch(e){s.textContent='Não foi possível copiar. Abra “Ver o código e a chave” e copie de lá.'}};
$('dcopia').onclick=()=>copiar(codigo(cent),$('dok'),'Copiado. Cole no banco e confira o nome.');
$('dlink').onclick=()=>copiar('https://darknesskid1.github.io/caderno-de-ciberseguranca/',$('dlok'),'Endereço copiado.');

// atalhos fora do menu lateral; no socorro nenhum pedido de doação aparece (ver .pedido em style.css)
const at=(cl)=>{const a=document.createElement('a');a.href='#doar';a.className='pedido '+cl;a.textContent='Doar';return a};
document.querySelector('.lado .abrebusca').before(at('doartopo'));document.querySelector('footer a').after(at(''));
return{abrir:pintar}})();
