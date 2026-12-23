// Aula: nmap: hosts e portas. Edite o HTML dentro das crases.
AVANCADO.textos.reconnmap = String.raw`
<p class="meta"><span><b>Objetivo:</b> achar as máquinas vivas de uma rede e as portas abertas de cada uma.</span><span><b>Pré-requisito:</b> <a href="fundamentos/redes-1/">Redes: portas</a> e <a href="#avancado-labalvos">os alvos do laboratório</a>.</span><span><b>Tempo:</b> cerca de 35 min.</span></p>

<p>O <code>nmap</code> é a ferramenta que abre quase todo trabalho. Ele responde a duas perguntas: <b>quais máquinas existem</b> nesta rede e <b>quais portas estão abertas</b> em cada uma. Toda saída desta aula é real, do nosso laboratório isolado, contra o Metasploitable em <code>192.168.56.20</code>.</p>

<div class="aviso"><p><b>Varredura é intrusiva.</b> Rode <code>nmap</code> só na sua rede de laboratório ou em um alvo com autorização por escrito. Uma varredura aparece nos registros do alvo e pode disparar alarmes. Em sistema alheio sem permissão, enquadra-se no art. 154-A (aula de <a href="#avancado-labmetodo">método e lei</a>).</p></div>

<h2>Passo 1: quem está vivo</h2>
<p>Antes de varrer portas, descubra quais endereços respondem. O <code>-sn</code> faz só a descoberta de hosts, sem tocar em portas:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>nmap</b> -sn 192.168.56.0/24</pre>
<pre class="saida">Nmap scan report for 192.168.56.11
Host is up (0.000025s latency).
Nmap scan report for 192.168.56.20
Host is up (0.000016s latency).
Nmap scan report for 192.168.56.30
Host is up (0.000028s latency).
Nmap scan report for 192.168.56.31
Host is up (0.000010s latency).
Nmap scan report for 192.168.56.254
Host is up (0.000024s latency).</pre>
<p>Cinco máquinas vivas na faixa. O <code>/24</code> diz ao nmap para testar de <code>.1</code> a <code>.254</code>. Agora você sabe onde mirar.</p>

<h2>Passo 2: as portas de uma máquina</h2>
<p>Sem opções de porta, o nmap testa as <b>1000 portas mais comuns</b>. Contra o alvo:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>nmap</b> 192.168.56.20</pre>
<pre class="saida">Nmap scan report for 192.168.56.20
Host is up (0.0000070s latency).
Not shown: 979 closed tcp ports (reset)
PORT     STATE SERVICE
21/tcp   <mark>open</mark>  ftp
22/tcp   <mark>open</mark>  ssh
23/tcp   <mark>open</mark>  telnet
25/tcp   <mark>open</mark>  smtp
80/tcp   <mark>open</mark>  http
139/tcp  <mark>open</mark>  netbios-ssn
445/tcp  <mark>open</mark>  microsoft-ds
3306/tcp <mark>open</mark>  mysql
5432/tcp <mark>open</mark>  postgresql
6667/tcp <mark>open</mark>  irc
...

Nmap done: 1 IP address (1 host up) scanned in 0.19 seconds</pre>
<p>Cada linha é uma porta aberta e um palpite do serviço, feito só pelo número da porta (a 80 costuma ser http). Confirmar qual serviço é de verdade fica para a <a href="#avancado-reconservicos">próxima aula</a>.</p>

<h2>Os três estados de uma porta</h2>
<dl class="params">
<dt>open</dt><dd>Há um serviço aceitando conexão. É o que interessa.</dd>
<dt>closed</dt><dd>A máquina respondeu, mas nada está ouvindo ali. A porta existe, só está vazia.</dd>
<dt>filtered</dt><dd>Um firewall engoliu o pacote: o nmap não sabe dizer. Nem aberta, nem fechada.</dd>
</dl>
<p>Entender "filtered" é meio caminho: muitas vezes a porta está aberta por trás de um firewall que só a esconde.</p>

<h2>As opções que você mais usa</h2>
<dl class="params">
<dt>-p-</dt><dd>Testa todas as 65535 portas, não só as 1000 comuns. Mais lento, mas acha serviços escondidos em portas altas.</dd>
<dt>-p 80,443,8080</dt><dd>Só as portas que você listar.</dd>
<dt>-F</dt><dd>Rápido: só as 100 portas mais comuns.</dd>
<dt>-T4</dt><dd>Velocidade. <code>-T4</code> é um bom padrão em rede local; <code>-T1</code> é lento e discreto.</dd>
<dt>-oN saida.txt</dt><dd>Salva o resultado em arquivo. Em um trabalho real, salve sempre.</dd>
</dl>
<p>Um ataque de porta completo, salvando tudo, costuma ser: <code>nmap -p- -T4 -oN alvo.txt 192.168.56.20</code>.</p>

<h2>Dois jeitos de bater na porta</h2>
<p>O <code>-sS</code> (SYN, o padrão quando você é root) manda só o início de uma conexão e não a completa: rápido e mais discreto. O <code>-sT</code> (connect) completa a conexão inteira; é o que o nmap usa sem privilégio de root, e fica mais visível nos registros do alvo. O resultado das portas é o mesmo; muda o quanto você aparece.</p>

<h2>O outro lado: como isso aparece para a defesa</h2>
<p>Uma varredura é barulhenta. Do lado de quem defende, ela surge como <b>muitas conexões, de uma mesma origem, para muitas portas, em segundos</b>, um padrão que sistemas de detecção (IDS) reconhecem na hora. A defesa:</p>
<ul>
<li>Fechar toda porta que não precisa estar aberta. A melhor porta é a que não existe.</li>
<li>Pôr um firewall que deixe "filtered" o que não é público.</li>
<li>Alertar sobre varreduras e registrar a origem.</li>
</ul>
<p>Repare que o alvo tinha dez serviços expostos. Numa máquina bem cuidada, essa lista teria uma ou duas linhas.</p>

<details class="resp"><summary>Exercício: o nmap sem opções diz "open" em 10 portas, mas o alvo roda um serviço numa porta 50000. Por quê não apareceu?</summary><div class="corpo">
<p>Porque, sem <code>-p</code>, o nmap testa só as 1000 portas mais comuns, e a 50000 não está entre elas. Para encontrá-la, é preciso <code>nmap -p- 192.168.56.20</code>, que varre todas as 65535. Serviços escondidos em portas altas são exatamente o que uma varredura completa revela e uma rápida deixa passar.</p>
</div></details>

<p class="fim">Fontes: <a href="https://nmap.org/book/man.html" rel="noopener noreferrer">Manual do nmap</a> · <a href="https://nmap.org/book/" rel="noopener noreferrer">Nmap Network Scanning</a> (livro oficial). Próxima aula: <a href="#avancado-reconservicos">nmap a fundo: versões e scripts</a>.</p>
`;
