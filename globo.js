// Globo do visitante. Desenha a Terra com dia e noite reais e aponta o local informado por apontar().
// O disco e o jato ao fundo são um recorte da logo (imagens/arte.webp); aqui entram a Terra, a parte da frente do disco e o feixe.
const GLOBO=(()=>{
const rad=Math.PI/180,quieto=matchMedia('(prefers-reduced-motion:reduce)');
const cv=document.getElementById('globocv'),rot=document.getElementById('rotulo'),cx=cv.getContext('2d');
const v=(la,lo)=>{const c=Math.cos(la*rad);return[c*Math.sin(lo*rad),Math.sin(la*rad),c*Math.cos(lo*rad)]};
// cada traço é um pedaço curto de terra: ponto inicial e final na esfera
const tracos=[];for(const [la,xs] of TERRA)for(let i=0;i<xs.length;i+=2){const p=Math.min(20,3/Math.max(.15,Math.cos(la*rad)));for(let a=xs[i];a<xs[i+1];a+=p)tracos.push([v(la,a),v(la,Math.min(xs[i+1],a+p*.94))])}
const malha=[];for(let la=-60;la<=60;la+=30)for(let lo=-180;lo<180;lo+=6)malha.push([v(la,lo),v(la,lo+6)]);for(let lo=-180;lo<180;lo+=30)for(let la=-84;la<84;la+=6)malha.push([v(la,lo),v(la+6,lo)]);
const po=[];for(let i=0;i<230;i++){const r=1.12+Math.pow(Math.random(),1.5)*.75;po.push([r,Math.random()*6.283,.5+Math.random()*1.3,.05+Math.random()*.16,Math.random()])}
let R=0,W=0,H=0,ax=0,ay=0,lon0=-50,lat0=-15,alvo=null,t0=0,giro=null,arraste=0,solto=0,visivel=true,rodando=false;
const ROL=16*rad,cr=Math.cos(ROL),sr=Math.sin(ROL);
function medir(){const b=cv.getBoundingClientRect();if(!b.width)return;const d=Math.min(2,devicePixelRatio||1);W=b.width;H=b.height;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);R=W*.27;ax=W/2;ay=H/2}
// gira a esfera para o ponto (lon0,lat0) ficar de frente e inclina o eixo
function olhar(){const a=lon0*rad,b=lat0*rad,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);return p=>{const x=p[0]*ca-p[2]*sa,z=p[0]*sa+p[2]*ca,y=p[1]*cb-z*sb,k=p[1]*sb+z*cb;return[x*cr-y*sr,-(x*sr+y*cr),k]}}
function sol(){const d=new Date(),n=(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())-Date.UTC(d.getUTCFullYear(),0,0))/864e5;return v(-23.44*Math.cos(6.2832/365*(n+10)),-(d.getUTCHours()+d.getUTCMinutes()/60-12)*15)}
// lon/lat de frente que deixam o alvo à direita e um pouco acima do centro
const mira=a=>[a[1]-Math.asin(Math.min(.8,.42/Math.max(.2,Math.cos(a[0]*rad))))/rad,Math.max(-48,Math.min(48,a[0]+1))];
function disco(frente,t){cx.lineCap='round';for(const [r,f,l,c,s] of po){const a=f+t*.00022*Math.pow(r,-1.5)*2,m=((a%6.283)+6.283)%6.283,na=m<Math.PI;if(na!==frente)continue;
const o=(frente?.62:.4)*(.35+.65*s)*(1-(r-1.12)/.95)*Math.min(1,Math.sin(m%Math.PI)*3);if(o<=.02)continue;cx.beginPath();cx.ellipse(ax,ay,R*r*1.12,R*r*.36,.17,m,m+c);cx.strokeStyle=s>.72?`rgba(255,214,150,${o})`:s>.35?`rgba(255,140,48,${o})`:`rgba(190,58,16,${o})`;cx.lineWidth=l*R/150;cx.stroke()}}
function feixe(p,t){const forca=giro?0:Math.min(1,(t-t0)/700);if(forca<=0||p[2]<0)return;const x=ax+p[0]*R,y=ay+p[1]*R,fx=ax+R*1.08,fy=ay-R*1.12,qx=ax+R*(p[0]*.55+.62),qy=ay+R*(p[1]*.4-.62);
const g=cx.createLinearGradient(x,y,fx,fy);g.addColorStop(0,`rgba(214,232,255,${forca})`);g.addColorStop(.45,`rgba(70,130,255,${.8*forca})`);g.addColorStop(1,'rgba(40,90,255,0)');cx.strokeStyle=g;cx.globalCompositeOperation='lighter';
for(let i=0;i<4;i++){const k=(i-1.5)*R*.05,o=quieto.matches?0:Math.sin(t*.004+i*2)*R*.014;cx.lineWidth=[1.2,3.4,2.6,1][i]*R/150;cx.beginPath();cx.moveTo(x,y);cx.quadraticCurveTo(qx+k+o,qy+k*.7,fx+k*3,fy+k*2);cx.stroke()}
cx.globalCompositeOperation='source-over';const u=quieto.matches?.4:(t%1900)/1900;cx.strokeStyle=`rgba(150,195,255,${(1-u)*forca})`;cx.lineWidth=1.6;cx.beginPath();cx.arc(x,y,4+u*R*.16,0,7);cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.arc(x,y,3.6,0,7);cx.fill()}
function linhas(l,f,ver){cx.beginPath();for(const [a,b] of l){if(ver&&!ver(a))continue;const p=f(a);if(p[2]<.02)continue;const q=f(b);cx.moveTo(ax+p[0]*R,ay+p[1]*R);cx.lineTo(ax+q[0]*R,ay+q[1]*R)}cx.stroke()}
function desenhar(t){if(!W)medir();if(!W)return;cx.clearRect(0,0,W,H);const f=olhar(),s=sol(),luz=a=>a[0]*s[0]+a[1]*s[1]+a[2]*s[2];
cx.globalCompositeOperation='lighter';disco(false,t);cx.globalCompositeOperation='source-over';
let g=cx.createRadialGradient(ax,ay,R*.96,ax,ay,R*1.14);g.addColorStop(0,'rgba(90,150,255,.42)');g.addColorStop(1,'rgba(60,110,255,0)');cx.fillStyle=g;cx.beginPath();cx.arc(ax,ay,R*1.14,0,7);cx.fill();
const c=f(s);g=cx.createRadialGradient(ax+c[0]*R*.5,ay+c[1]*R*.5,R*.1,ax,ay,R);g.addColorStop(0,c[2]>-.2?'#17253f':'#0b1020');g.addColorStop(1,'#05060d');cx.fillStyle=g;cx.beginPath();cx.arc(ax,ay,R,0,7);cx.fill();
cx.lineWidth=.6;cx.strokeStyle='rgba(120,160,255,.13)';linhas(malha,f);
cx.lineCap='butt';cx.lineWidth=Math.max(1,R*.0165);cx.strokeStyle='#33497d';linhas(tracos,f,a=>luz(a)<=-.08);cx.strokeStyle='#a5714a';linhas(tracos,f,a=>{const l=luz(a);return l>-.08&&l<.16});cx.strokeStyle='#ffc981';linhas(tracos,f,a=>luz(a)>=.16);
cx.globalCompositeOperation='lighter';disco(true,t);cx.globalCompositeOperation='source-over';if(alvo)feixe(f(v(alvo[0],alvo[1])),t)}
const suave=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
function quadro(t){if(!rodando)return;requestAnimationFrame(quadro);if(t-(quadro.u||0)<30)return;quadro.u=t;
if(giro){const x=Math.min(1,(t-giro.i)/giro.d),k=suave(x);lon0=giro.a+(giro.b-giro.a)*k;lat0=giro.c+(giro.e-giro.c)*k;if(x===1){giro=null;t0=t;rot.classList.toggle('some',!alvo)}}
else if(!alvo&&!arraste)lon0+=.35;
else if(alvo&&!arraste&&t-Math.max(t0,solto)>9000)girar(1,5200);
desenhar(t)}
function girar(voltas,d){const m=alvo?mira(alvo):[lon0,lat0];let b=m[0];const base=lon0;while(b>base-180)b-=360;while(b<base-180)b+=360;b-=360*(voltas-(b<base-90?1:0));giro={i:performance.now(),d,a:lon0,b,c:lat0,e:m[1]};rot.classList.add('some')}
function ligar(){const q=visivel&&!document.hidden&&!quieto.matches;if(q&&!rodando){rodando=true;requestAnimationFrame(quadro)}else if(!q)rodando=false;if(quieto.matches)desenhar(1e4)}
function apontar(la,lo,texto){alvo=la===null?null:[la,lo];rot.textContent=texto||'';if(quieto.matches){if(alvo)[lon0,lat0]=mira(alvo);t0=0;rot.classList.toggle('some',!alvo);desenhar(1e4)}else if(alvo)girar(2,3600)}
new IntersectionObserver(e=>{visivel=e[0].isIntersecting;ligar()}).observe(cv);document.addEventListener('visibilitychange',ligar);quieto.addEventListener('change',ligar);
new ResizeObserver(()=>{medir();desenhar(performance.now())}).observe(cv);
cv.onpointerdown=e=>{arraste=1;giro=null;rot.classList.add('some');cv.setPointerCapture(e.pointerId);cv.u=[e.clientX,e.clientY]};
cv.onpointermove=e=>{if(!arraste)return;lon0-=(e.clientX-cv.u[0])*.4;lat0=Math.max(-60,Math.min(60,lat0+(e.clientY-cv.u[1])*.3));cv.u=[e.clientX,e.clientY];if(quieto.matches)desenhar(1e4)};
cv.onpointerup=cv.onpointercancel=()=>{arraste=0;solto=performance.now()-5000};
return{apontar}})();
