// Aula: nmap: versoes e scripts. Edite o HTML dentro das crases.
AVANCADO.textos.reconservicos = String.raw`
<p class="meta"><span><b>Objetivo:</b> descobrir qual serviço e qual versão exata roda em cada porta, e rodar scripts de inspeção.</span><span><b>Pré-requisito:</b> <a href="#avancado-reconnmap">nmap: hosts e portas</a>.</span><span><b>Tempo:</b> cerca de 35 min.</span></p>

<p>Saber que a porta 80 está aberta é pouco. Saber que ali roda um <b>Apache 2.2.8</b> muda tudo: a versão exata liga a uma lista de falhas conhecidas. Esta aula mostra como o nmap passa de "porta aberta" para "serviço, versão e primeiras pistas". Toda saída é real, do laboratório.</p>

<h2>-sV: a versão de cada serviço</h2>
<p>O <code>-sV</code> conversa com cada porta e lê o que o serviço responde (o "banner"):</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>nmap</b> -sV -p21,22,23,80,139,445,3306,6667 192.168.56.20</pre>
<pre class="saida">PORT     STATE SERVICE     VERSION
21/tcp   open  ftp         <mark>vsftpd 2.3.4</mark>
22/tcp   open  ssh         OpenSSH 4.7p1 Debian 8ubuntu1 (protocol 2.0)
23/tcp   open  telnet      Linux telnetd
80/tcp   open  http        Apache httpd 2.2.8 ((Ubuntu) DAV/2)
139/tcp  open  netbios-ssn Samba smbd 3.X - 4.X (workgroup: WORKGROUP)
445/tcp  open  netbios-ssn Samba smbd 3.X - 4.X (workgroup: WORKGROUP)
3306/tcp open  mysql       MySQL 5.0.51a-3ubuntu5
6667/tcp open  irc         UnrealIRCd</pre>
<p>Agora cada porta tem nome e sobrenome. O <code>vsftpd 2.3.4</code> é um exemplo célebre: essa versão teve uma porta dos fundos. Ligar "versão exata" a "falha conhecida" é o pulo do reconhecimento para a exploração (Parte 7).</p>

<div class="aviso"><p><b>Versão não é vulnerabilidade provada.</b> O banner pode mentir, ou a falha pode já estar corrigida por baixo. O <code>-sV</code> levanta a <b>suspeita</b>; confirmar exige conferir o serviço de verdade, e, num trabalho sério, nunca explorar sem ter certeza do escopo.</p></div>

<h2>-sC: os scripts padrão (NSE)</h2>
<p>O nmap traz uma biblioteca de scripts, o NSE, que faz inspeções prontas. O <code>-sC</code> roda o conjunto <b>padrão</b>, seguro, de inspeção. Veja o que ele extraiu das portas web e de compartilhamento:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>nmap</b> -sV -sC -p80,445 192.168.56.20</pre>
<pre class="saida">80/tcp  open  http        Apache httpd 2.2.8 ((Ubuntu) DAV/2)
|_http-title: Metasploitable2 - Linux
445/tcp open  netbios-ssn Samba smbd 3.0.20-Debian

Host script results:
| smb-os-discovery:
|   OS: Unix (Samba 3.0.20-Debian)
|   Computer name: metasploitable
| smb-security-mode:
|   account_used: guest
|   authentication_level: user
|_  <mark>message_signing: disabled (dangerous, but default)</mark></pre>
<p>Sem mais nenhum comando, o nmap já te deu o nome da máquina, o sistema e uma observação de segurança: a assinatura de mensagens SMB está desligada ("dangerous"). Isso é um achado para o relatório.</p>

<h2>Escolher scripts por categoria</h2>
<p>Com <code>--script</code> você escolhe o que rodar. As categorias mais úteis:</p>
<dl class="params">
<dt>default</dt><dd>O mesmo que <code>-sC</code>: seguro, bom para começar.</dd>
<dt>safe</dt><dd>Scripts que não mexem no alvo.</dd>
<dt>vuln</dt><dd>Testam falhas conhecidas. Ex.: <code>nmap --script vuln 192.168.56.20</code>.</dd>
</dl>
<div class="aviso"><p><b>Cuidado com <code>vuln</code> e com scripts de intrusão.</b> Eles de fato cutucam a falha e podem derrubar um serviço frágil. Em laboratório, à vontade; em alvo autorizado, só se o escopo permitir ação intrusiva.</p></div>

<h2>Sistema e varredura completa</h2>
<p>O <code>-O</code> tenta adivinhar o sistema operacional (precisa de root). O <code>-A</code> liga tudo de uma vez: versão, scripts padrão, sistema e rota. É a varredura "completa", e a mais barulhenta: <code>nmap -A 192.168.56.20</code>.</p>

<h2>Para a web, uma ferramenta dedicada</h2>
<p>Em um alvo web, o <code>whatweb</code> identifica a aplicação melhor que o nmap. Contra o DVWA do laboratório:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>whatweb</b> http://192.168.56.30/</pre>
<pre class="saida">http://192.168.56.30/ [302 Found] Apache[2.4.25], HTTPServer[Debian Linux],
RedirectLocation[login.php], Cookies[PHPSESSID, security]
http://192.168.56.30/login.php [200 OK] <mark>DVWA</mark>, Apache[2.4.25],
Title[Login :: Damn Vulnerable Web Application (DVWA) v1.10]</pre>
<p>Em uma linha: é um DVWA 1.10, sobre Apache 2.4.25 em Debian, com login em <code>login.php</code>. É o ponto de partida da Parte 3.</p>

<h2>O outro lado</h2>
<p>Quem defende sabe que o banner entrega a versão. As respostas: manter os serviços atualizados (a versão exposta deixa de importar se não tem falha aberta), reduzir o que o banner revela quando possível, e monitorar as inspeções de NSE, que aparecem nos registros como acessos incomuns. Esconder a versão ajuda pouco; corrigir a falha, muito.</p>

<details class="resp"><summary>Exercício: o <code>-sV</code> mostra "Apache httpd 2.2.8". Qual é o próximo passo responsável?</summary><div class="corpo">
<p>Anotar a versão e, fora do alvo, pesquisar falhas conhecidas dessa versão (por CVE), para entender o risco. O que <b>não</b> se faz é partir para explorar sem confirmar o escopo e sem necessidade: reconhecimento levanta hipóteses; a exploração (Parte 7) só vem em laboratório ou com autorização expressa que cubra ação intrusiva. Em uma auditoria, muitas vezes basta relatar "versão desatualizada com falhas conhecidas" para a empresa corrigir, sem precisar explorar.</p>
</div></details>

<p class="fim">Fontes: <a href="https://nmap.org/book/nse.html" rel="noopener noreferrer">Nmap Scripting Engine (NSE)</a> · <a href="https://www.kali.org/tools/whatweb/" rel="noopener noreferrer">whatweb no Kali</a>. Esta foi a última aula da Parte 2. A Parte 3, Aplicações web, vem a seguir.</p>
`;
