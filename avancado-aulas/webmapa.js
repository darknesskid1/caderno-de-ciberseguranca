// Aula: mapear uma aplicacao web. Edite o HTML dentro das crases.
AVANCADO.textos.webmapa = String.raw`
<p class="meta"><span><b>Objetivo:</b> entender uma aplicação web antes de testá-la: servidor, tecnologia, páginas e pastas escondidas.</span><span><b>Pré-requisito:</b> <a href="#avancado-reconservicos">nmap e serviços</a>.</span><span><b>Tempo:</b> cerca de 30 min.</span></p>

<p>A web é hoje o alvo mais comum, e também o mais defendido. Antes de qualquer teste, você mapeia: qual servidor, qual aplicação, quais páginas e quais pastas existem. Toda saída é real, do DVWA do laboratório em <code>192.168.56.30</code>.</p>

<h2>whatweb: o que é esta aplicação</h2>
<p>Já visto na Parte 2, o <code>whatweb</code> identifica a aplicação em uma linha. Contra o alvo, ele revelou um DVWA 1.10 sobre Apache 2.4.25. Esse é o ponto de partida: sabendo a aplicação, você conhece as falhas típicas dela.</p>

<h2>nikto: achados rápidos de configuração</h2>
<p>O <code>nikto</code> é um varredor de servidores web. Ele testa milhares de problemas conhecidos de configuração e deixa uma lista de pistas:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>nikto</b> -host http://192.168.56.30</pre>
<pre class="saida">+ Server: Apache/2.4.25 (Debian)
+ The anti-clickjacking X-Frame-Options header is not present.
+ Cookie PHPSESSID created without the <mark>httponly</mark> flag
+ Cookie security created without the httponly flag
+ Root page / redirects to: login.php
+ /config/: Directory indexing found.
+ /config/: Configuration information may be available remotely.
+ /docs/: Directory indexing found.
+ /login.php: Admin login page/section found.</pre>
<p>Em segundos, achados para o relatório: cabeçalho de proteção ausente, cookies sem a marca <code>httponly</code> (que impede o JavaScript de lê-los), e uma pasta <code>/config/</code> com listagem aberta. Nada disso é "invadir" ainda; é anotar portas destrancadas.</p>

<h2>gobuster: achar páginas e pastas escondidas</h2>
<p>Nem toda página tem link. O <code>gobuster</code> (ou o <code>ffuf</code>, e o <code>dirb</code>) testa uma lista de nomes comuns e mostra o que responde:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>gobuster</b> dir -u http://192.168.56.30 -w /usr/share/wordlists/dirb/common.txt</pre>
<pre class="saida">/config               (Status: 301) [--> http://192.168.56.30/config/]
/docs                 (Status: 301) [--> http://192.168.56.30/docs/]
/external             (Status: 301) [--> http://192.168.56.30/external/]</pre>
<dl class="params">
<dt>dir</dt><dd>Modo de busca de diretórios e arquivos.</dd>
<dt>-u</dt><dd>O endereço do alvo.</dd>
<dt>-w</dt><dd>A lista de nomes a testar. O Kali traz várias em <code>/usr/share/wordlists/</code>.</dd>
<dt>-x php,txt</dt><dd>Testar também com essas extensões (acha <code>admin.php</code>, por exemplo).</dd>
</dl>
<p>Cada <code>301</code> ou <code>200</code> é uma pasta ou página que existe. É o mapa do que você pode estudar a seguir.</p>

<h2>Não esqueça o robots.txt</h2>
<p>O arquivo <code>robots.txt</code> pede aos buscadores que não indexem certas pastas, e, ao fazer isso, <b>lista</b> exatamente as pastas que o dono preferia esconder. Abrir <code>http://alvo/robots.txt</code> é o reconhecimento web mais barato que existe.</p>

<h2>O outro lado</h2>
<p>Quem defende, a partir dos mesmos achados:</p>
<ul>
<li>Enviar os cabeçalhos de segurança (<code>X-Frame-Options</code>, <code>Content-Security-Policy</code>) e marcar os cookies com <code>HttpOnly</code> e <code>Secure</code>.</li>
<li>Desligar a listagem de diretórios no servidor.</li>
<li>Remover arquivos de exemplo, <code>/docs/</code> e páginas de administração expostas.</li>
<li>Lembrar que o <code>robots.txt</code> não esconde nada: o que é secreto não entra nele, fica fora do alcance público.</li>
</ul>

<details class="resp"><summary>Exercício: o gobuster não achou a pasta <code>/painel-interno/</code>, que você sabe existir. Isso prova que ela não existe?</summary><div class="corpo">
<p>Não. O gobuster só encontra o que está na lista de nomes que você usou. Se <code>painel-interno</code> não estava na <code>common.txt</code>, ele passa batido. A solução é usar listas maiores (as do pacote SecLists, por exemplo) ou específicas do idioma e do alvo. Ausência na varredura não é prova de ausência: é só o limite da lista.</p>
</div></details>

<p class="fim">Fontes: <a href="https://owasp.org/www-project-web-security-testing-guide/" rel="noopener noreferrer">OWASP Web Security Testing Guide</a> · <a href="https://www.kali.org/tools/gobuster/" rel="noopener noreferrer">gobuster no Kali</a>. Próxima aula: <a href="#avancado-webdvwa">injeção de SQL na mão</a>.</p>
`;
