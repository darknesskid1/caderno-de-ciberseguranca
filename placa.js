// A placa: trilhas de circuito desenhadas por código, sempre em ângulos de 45 graus e sem cruzar, como em uma placa real.
// PLACA.desenhar() devolve trilhas para qualquer tamanho; o início, os cabeçalhos e o crachá usam a mesma função.
const PLACA=(()=>{
const NS='http://www.w3.org/2000/svg',DIR=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];
const sorteio=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const semente=t=>{let h=7;for(const c of String(t))h=Math.imul(h,31)+c.charCodeAt(0)|0;return h};
// desloca uma linha quebrada para o lado, para formar o feixe de trilhas paralelas
function paralela(p,d){const n=[];for(let i=0;i<p.length-1;i++){const x=p[i+1][0]-p[i][0],y=p[i+1][1]-p[i][1],l=Math.hypot(x,y)||1;n.push([-y/l*d,x/l*d])}
return p.map((q,i)=>{const a=n[i-1]||n[i],b=n[i]||a,k=1+(a[0]*b[0]+a[1]*b[1])/(d*d||1);return d?[q[0]+(a[0]+b[0])/k,q[1]+(a[1]+b[1])/k]:q})}
const cam=p=>'M'+p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L');
/* w,h: tamanho. o.cheio(x,y): áreas proibidas. o.feixes: quantos feixes tentar. o.passo: distância entre trilhas. */
function desenhar(w,h,o={}){const r=sorteio(semente(o.semente||1)),g=o.passo||10,c=6,cols=Math.ceil(w/c)+1,uso=new Set(),out=[];
const livre=(x,y,meu)=>{if(o.cheio&&o.cheio(x,y))return false;const a=Math.round(x/c),b=Math.round(y/c);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const k=(b+j)*cols+a+i;if(uso.has(k)&&!meu.has(k))return false}return true};
for(let t=0;t<(o.tentativas||260)&&out.length<(o.feixes||9);t++){const n=2+Math.floor(r()*r()*8),lado=r();let x,y,d;
if(lado<.5){x=w+8;y=r()*h;d=4}else if(lado<.75){x=r()*w;y=-8;d=2}else{x=r()*w;y=h+8;d=6}
const base=[[x,y]];const seg=3+Math.floor(r()*3);for(let i=0;i<seg;i++){const l=(34+r()*(o.longo||Math.min(190,w*.2)))*(i%2?.6:1);x+=DIR[d][0]*l;y+=DIR[d][1]*l;base.push([x,y]);d=(d+(r()<.5?1:7))%8}
const l=[];for(let i=0;i<n;i++){const p=paralela(base,(i-(n-1)/2)*g);const a=p[p.length-2],b=p[p.length-1],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,e=(i%2)*g*1.3;b[0]+=(b[0]-a[0])/L*e;b[1]+=(b[1]-a[1])/L*e;l.push(p)}
const meu=new Set(),pts=[];let ok=true;for(const p of l){for(let i=0;i<p.length-1&&ok;i++){const q=p[i],s=p[i+1],L=Math.hypot(s[0]-q[0],s[1]-q[1]);for(let k=0;k<=L;k+=c*.8){const px=q[0]+(s[0]-q[0])*k/L,py=q[1]+(s[1]-q[1])*k/L;if(!livre(px,py,meu)){ok=false;break}pts.push(Math.round(py/c)*cols+Math.round(px/c))}}if(!ok)break}
if(!ok)continue;pts.forEach(k=>uso.add(k));out.push(l.map(p=>({d:cam(p),fim:p[p.length-1]})))}
return out}
const el=(n,a,pai)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(pai)pai.append(e);return e};
function pintar(svg,feixes,vivo){feixes.forEach((f,i)=>{const g=el('g',{class:'feixe'},svg);f.forEach((t,j)=>{el('path',{d:t.d,pathLength:1,class:'cobre'},g).style.setProperty('--at',(i*.09+j*.03)+'s');if(vivo&&j===i%f.length)el('path',{d:t.d,pathLength:1,class:'pulso'},g).style.setProperty('--at',(1.6+i*1.1)+'s');el('circle',{cx:t.fim[0],cy:t.fim[1],r:3.4,class:'via'},g)})})}

/* cabeçalho de cada página: uma placa própria, sorteada pelo nome da página */
function topo(sec,nome){let s=sec.querySelector('svg.trilhas');const b=sec.getBoundingClientRect(),w=Math.round(b.width),h=Math.round(b.height);if(!w)return;if(s&&s.dataset.k===nome+w+'x'+h)return;if(s)s.remove();
s=el('svg',{class:'trilhas',viewBox:`0 0 ${w} ${h}`,'aria-hidden':'true'});s.dataset.k=nome+w+'x'+h;let ini=w>700?Math.min(w*.72,Math.max(w*.58,820)):w*.55;if(w>700)sec.querySelectorAll('h1,p,a').forEach(x=>{const g=document.createRange();g.selectNodeContents(x);ini=Math.max(ini,g.getBoundingClientRect().right-b.left+28)});pintar(s,desenhar(w,h,{semente:nome,longo:120,tentativas:700,feixes:nome==='socorro'?3:12,cheio:(x)=>x<ini}),nome!=='socorro');sec.prepend(s)}

/* conector do início: seis contatos, cada um ligado ao globo por uma trilha */
let dados=[],aberto=-1;
function hero(){const H=document.getElementById('globo'),s=document.getElementById('placa'),b=H.getBoundingClientRect(),w=Math.round(b.width),h=Math.round(b.height);if(!w||!s||!dados.length||s.dataset.k===w+'x'+h)return;const novo=!s.dataset.k;s.dataset.k=w+'x'+h;s.classList.toggle('parada',!novo);
s.setAttribute('viewBox',`0 0 ${w} ${h}`);s.replaceChildren();
const c=document.getElementById('globocv').getBoundingClientRect(),R=c.width*.27,cx=c.left-b.left+c.width/2,cy=c.top-b.top+c.height/2,ded=[...document.querySelectorAll('#conector button')].map(x=>{const q=x.getBoundingClientRect();return[q.left-b.left+q.width/2,q.top-b.top]}),y1=ded[0][1]+3,cel=w<641;if(cel)ded.length=3;const n=ded.length;
const passo=cel?7:8,esq=ded.filter(d=>d[0]<cx).length,faixa=Math.max(esq,n-esq)*passo+16;
pintar(s,desenhar(w,h,{semente:'inicio',longo:110,feixes:w<700?6:26,tentativas:1600,cheio:(x,y)=>Math.hypot(x-cx,y-cy)<R*1.32||y>y1-faixa-14||(w>640?x<w*.47:y>cy+R*1.1)||(Math.abs(x-cx)<R*.6&&y>cy)}),true);
// coroa de contatos em volta do globo
for(let i=0;i<72;i++){const a=i/72*Math.PI*2,k=i%6?1.13:1.17;el('line',{x1:cx+Math.cos(a)*R*1.075,y1:cy+Math.sin(a)*R*1.075,x2:cx+Math.cos(a)*R*k,y2:cy+Math.sin(a)*R*k,class:'pino'},s)}
ded.forEach((d,i)=>{const a=(i-(n-1)/2)*(R*.9/n),x0=cx+a,ys=cy+Math.sqrt(R*R*1.37-a*a),L=cel?y1-n*passo-6+i*passo:y1-faixa+(i<esq?i:n-1-i)*passo+4,k=Math.min(8,Math.abs(d[0]-x0)/2),q=Math.sign(d[0]-x0);
const bx=w-6-(n-1-i)*passo,ya=cy+R*1.2+(n-1-i)*passo;const p=cel?[[x0,ys],[x0,ya],[x0+4,ya+4],[bx-6,ya+4],[bx,ya+10],[bx,L-6],[bx-6,L],[d[0]+6,L],[d[0],L+6],[d[0],y1]]:[[x0,ys],[x0,Math.max(ys,L-k)],[x0+q*k,Math.max(ys,L-k)+k],[d[0]-q*k,Math.max(ys,L-k)+k],[d[0],Math.max(ys,L-k)+2*k],[d[0],y1]];
const g=el('g',{class:'rede'+(i===aberto?' acesa':''),'data-i':i},s);el('path',{d:cam(p),pathLength:1,class:'cobre'},g).style.setProperty('--at',(.5+i*.12)+'s');el('path',{d:cam(p),pathLength:1,class:'pulso'},g).style.setProperty('--at',(1.4+i*.55)+'s')})}
function acende(i){document.querySelectorAll('#placa .rede').forEach(x=>x.classList.toggle('acesa',+x.dataset.i===i))}
function conector(l){dados=l;const c=document.getElementById('conector'),nota=document.getElementById('nota'),padrao=nota.innerHTML;
c.innerHTML=l.map((x,i)=>`<button type="button" data-i="${i}" aria-pressed="false" aria-controls="nota"><b>${x[0]}</b><span></span></button>`).join('');
[...c.children].forEach((b,i)=>{b.lastChild.textContent=l[i][1];b.onpointerenter=()=>acende(i);b.onpointerleave=()=>acende(aberto);
b.onclick=()=>{aberto=aberto===i?-1:i;[...c.children].forEach((y,j)=>y.setAttribute('aria-pressed',j===aberto));acende(aberto);if(aberto<0)nota.innerHTML=padrao;else{nota.innerHTML='<b></b> ';nota.firstChild.textContent=dados[i][3]+'.';nota.append(dados[i][2])}}});hero()}
const valor=(i,t)=>{dados[i][1]=t;const b=document.querySelectorAll('#conector button')[i];if(b)b.lastChild.textContent=t};
new ResizeObserver(()=>hero()).observe(document.getElementById('globo'));
let esp;addEventListener('resize',()=>{clearTimeout(esp);esp=setTimeout(()=>document.querySelectorAll('.view:not([hidden]) .topov').forEach(x=>topo(x,document.body.dataset.v)),200)});
// a largura do título muda quando a letra termina de carregar
document.fonts.ready.then(()=>document.querySelectorAll('.view:not([hidden]) .topov').forEach(x=>{x.querySelector('svg.trilhas')?.remove();topo(x,document.body.dataset.v)}));
return{desenhar,topo,conector,valor}})();
