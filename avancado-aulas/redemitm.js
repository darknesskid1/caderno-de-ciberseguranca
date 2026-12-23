// Aula: Homem no meio (ARP). Edite o HTML dentro das crases.
AVANCADO.textos.redemitm = String.raw`
<p class="meta"><span><b>Objetivo:</b> entender o ataque de homem no meio por envenenamento de ARP, e por que a criptografia o torna quase inofensivo.</span><span><b>Pré-requisito:</b> <a href="#avancado-redecaptura">Captura de pacotes</a>.</span><span><b>Tempo:</b> cerca de 35 min.</span></p>

<p>Na aula anterior você só via o seu próprio tráfego. O ataque de <b>homem no meio</b> (MITM) resolve isso para o atacante: ele se coloca no meio da conversa de duas máquinas, e o tráfego delas passa a correr por ele. A forma clássica, numa rede local, é o <b>envenenamento de ARP</b>.</p>

<div class="aviso"><p><b>Este é dos ataques mais intrusivos que há.</b> Ele mexe com o tráfego de outras máquinas e pode derrubar a rede inteira. Só no seu laboratório isolado, nunca em rede de trabalho, escola, café ou de terceiros. É crime claro, art. 154-A do Código Penal. Toda a demonstração abaixo foi feita na rede fechada do laboratório.</p></div>

<h2>Por que o ARP é enganável</h2>
<p>Para falar com o IP 192.168.56.11, a máquina precisa do endereço físico (MAC) correspondente. Ela pergunta à rede: "quem tem o .11?", e confia na primeira resposta. O protocolo ARP <b>não tem autenticação nenhuma</b>: qualquer um pode responder "sou eu", e a vítima acredita. É essa confiança cega que o ataque explora.</p>

<h2>O ataque, passo a passo</h2>
<p>No laboratório, a máquina atacante (.5) diz à vítima (.20) que o endereço .11 está no MAC dela, a atacante. Primeiro, a tabela da vítima, correta:</p>
<pre class="saida">vitima$ arp -n
192.168.56.11   ether   <mark>e6:36:91:53:37:3a</mark>   C   eth0    <i># MAC verdadeiro do .11</i></pre>
<p>A atacante dispara o envenenamento. O <code>arpspoof</code> repete, sem parar, uma resposta ARP forjada:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>sudo</b> arpspoof -i eth0 -t 192.168.56.20 192.168.56.11</pre>
<pre class="saida">f2:9a:90:e6:93:e4 ea:d5:3c:52:73:a2 arp reply <mark>192.168.56.11 is-at f2:9a:90:e6:93:e4</mark>
f2:9a:90:e6:93:e4 ea:d5:3c:52:73:a2 arp reply 192.168.56.11 is-at f2:9a:90:e6:93:e4</pre>
<p>Segundos depois, a tabela da vítima está corrompida: o .11 agora aponta para o MAC da atacante.</p>
<pre class="saida">vitima$ arp -n
192.168.56.11   ether   <mark>f2:9a:90:e6:93:e4</mark>   C   eth0    <i># agora é o MAC da ATACANTE</i></pre>
<p>A partir daqui, tudo que a vítima manda para o .11 vai, na verdade, para a atacante. Com o encaminhamento de IP ligado, a atacante repassa adiante e a conversa segue parecendo normal, só que inteira pelas mãos dela. Quando o ataque para, o <code>arpspoof</code> restaura os endereços e a tabela volta ao certo.</p>

<h2>O limite que muda tudo: a criptografia</h2>
<p>Estar no meio da conversa <b>não</b> é o mesmo que entendê-la. Se o tráfego é HTTP ou FTP, a atacante lê tudo, como na aula anterior. Mas se é HTTPS ou SSH, ela vê os pacotes passarem e não consegue decifrá-los: a criptografia protege o conteúdo ponta a ponta. Tentar quebrar isso dispara avisos de certificado no navegador da vítima, e sites sérios usam HSTS, que impede a vítima de ignorar o aviso. Por isso o MITM, hoje, é muito menos poderoso do que já foi: contra tráfego cifrado, ele vira pouco mais que um registro de "com quem a vítima falou".</p>

<h2>O outro lado</h2>
<p>Como a rede se defende do envenenamento de ARP:</p>
<ul>
<li><b>Inspeção dinâmica de ARP (DAI)</b> nos switches gerenciáveis: descarta respostas ARP que não batem com o que o switch sabe. É a defesa direta.</li>
<li><b>Entradas ARP estáticas</b> para máquinas críticas (gateway, servidores): fixas, não aceitam "correção" forjada.</li>
<li><b>arpwatch</b> e afins: avisam quando um IP troca de MAC, o sinal clássico do ataque.</li>
<li><b>Criptografia em tudo:</b> mesmo que o atacante entre no meio, sem a chave ele não lê nada. É a rede de segurança que não depende do switch.</li>
</ul>

<details class="resp"><summary>Exercício: a atacante conseguiu se pôr no meio de uma conversa HTTPS. Por que, ainda assim, quase não ganha nada?</summary><div class="corpo">
<p>Porque o HTTPS cifra o conteúdo entre a vítima e o servidor de verdade, com uma chave que a atacante não tem. Ela vê os pacotes cifrados passarem, mas não os lê. Para ler, teria de se passar pelo servidor e apresentar um certificado, e aí o navegador da vítima mostra um alerta grande de "certificado inválido"; com HSTS, a vítima nem consegue prosseguir. Então o que sobra para a atacante é o metadado: que a vítima acessou tal site, quando, quanto trafegou, nunca o conteúdo. É a diferença entre saber que duas pessoas trocaram uma carta lacrada e poder abri-la. Esse é o motivo de a defesa "cifre tudo" valer mais que qualquer configuração de switch.</p>
</div></details>

<p class="fim">Fontes: <a href="https://datatracker.ietf.org/doc/html/rfc826" rel="noopener noreferrer">RFC 826 (ARP)</a> · <a href="https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-x/configuration_guide/sec/b_17x_sec_9300_cg/configuring_dynamic_arp_inspection.html" rel="noopener noreferrer">Cisco: Dynamic ARP Inspection</a>. Esta foi a última aula da Parte 5.</p>
`;
