// Aula: alvos de estudo. Edite o HTML dentro das crases.
AVANCADO.textos.labalvos = String.raw`
<p class="meta"><span><b>Objetivo:</b> colocar no laboratório três máquinas feitas para serem atacadas, legalmente.</span><span><b>Pré-requisito:</b> <a href="#avancado-labrede">A rede isolada</a>.</span><span><b>Tempo:</b> cerca de 30 min.</span></p>

<p>Você não pode testar ferramentas em um site qualquer: é crime. A solução que a área inteira usa é o <b>alvo proposital</b>: um sistema publicado para ser atacado, cheio de falhas de brinquedo, que você roda dentro do seu laboratório. Aqui estão os três mais usados. Baixe-os, ligue-os na sua rede interna e tenha sempre com que praticar.</p>

<div class="aviso"><p><b>Estes sistemas são inseguros de propósito.</b> Eles só podem viver na sua rede interna isolada (aula anterior). Nunca os exponha à internet nem à sua rede de casa: qualquer um os invade em minutos. O próprio Metasploitable avisa, no login: <i>"Never expose this VM to an untrusted network"</i>.</p></div>

<h2>Metasploitable 2: um Linux cheio de buracos</h2>
<p>Uma máquina Linux antiga, da Rapid7, com dezenas de serviços vulneráveis. É o alvo clássico para praticar varredura e exploração de serviços de rede.</p>
<ul>
<li>Baixe em <a href="https://sourceforge.net/projects/metasploitable/" rel="noopener noreferrer">sourceforge.net/projects/metasploitable</a>. Vem como uma máquina pronta: descompacte e, no VirtualBox, use <b>Novo</b> apontando o disco para o arquivo <code>.vmdk</code>, ou importe.</li>
<li>Login: <code>msfadmin</code> / <code>msfadmin</code>.</li>
<li>Coloque a placa em Rede interna <code>lab</code> e um endereço fixo, por exemplo <code>192.168.56.20</code>.</li>
</ul>
<p>Quando você varrer essa máquina, na Parte 2, vai encontrar uma lista enorme de portas abertas. É assim que ela se parece por dentro, com cada porta esperando conexão:</p>
<figure class="arq"><figcaption>serviços ouvindo no Metasploitable 2 (saída real, resumida)</figcaption><pre class="saida">21/tcp    aberta   ftp         vsftpd 2.3.4
22/tcp    aberta   ssh         OpenSSH
23/tcp    aberta   telnet
25/tcp    aberta   smtp
80/tcp    aberta   http        Apache
139/tcp   aberta   netbios-ssn
445/tcp   aberta   smb         Samba
3306/tcp  aberta   mysql
5432/tcp  aberta   postgresql
6667/tcp  aberta   irc         UnrealIRCd</pre></figure>
<p>Cada um desses serviços tem uma falha conhecida para estudar. O <code>vsftpd 2.3.4</code>, por exemplo, é famoso por ter tido uma porta dos fundos. Isso é assunto da Parte 7.</p>

<h2>DVWA: aplicação web para treinar na mão</h2>
<p>A <i>Damn Vulnerable Web Application</i> é um site em PHP, feito para praticar falhas da web (injeção de SQL, XSS e outras) com um botão que ajusta a dificuldade de baixo a alto. Ideal para <b>entender</b> cada falha, não só explorá-la.</p>
<ul>
<li>Código e instruções: <a href="https://github.com/digininja/DVWA" rel="noopener noreferrer">github.com/digininja/DVWA</a>.</li>
<li>Jeito mais rápido, se você tiver o Docker: <code>docker run -d -p 80:80 vulnerables/web-dvwa</code>. Senão, siga o passo a passo do repositório.</li>
<li>Login: <code>admin</code> / <code>password</code>. Na primeira vez, clique em <i>Create / Reset Database</i>.</li>
</ul>

<h2>Juice Shop: um alvo moderno</h2>
<p>O <i>OWASP Juice Shop</i> é uma loja virtual moderna, em JavaScript, recheada com as falhas do <b>OWASP Top 10</b> (as dez categorias de falha web mais comuns). Tem desafios embutidos e placar, o que a torna ótima para estudar sozinho.</p>
<ul>
<li>Projeto: <a href="https://owasp.org/www-project-juice-shop/" rel="noopener noreferrer">owasp.org/www-project-juice-shop</a>.</li>
<li>Com Docker: <code>docker run -d -p 3000:3000 bkimminich/juice-shop</code>, depois abra <code>http://&lt;ip-do-alvo&gt;:3000</code>.</li>
</ul>

<h2>Confirmar do Kali</h2>
<p>Com os alvos ligados na rede interna, confirme do Kali que você os alcança, como na aula da rede. Um <code>ping</code> que responde e uma página que abre já bastam para começar a Parte 2:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>ping</b> -c 2 192.168.56.20
<span class="p">kali@kali:~$</span> <b>curl</b> -I http://192.168.56.30/ <i># cabeçalho da página do DVWA</i></pre>

<details class="resp"><summary>Exercício: por que um alvo proposital nunca pode ficar em NAT?</summary><div class="corpo">
<p>Em NAT, a VM alcança a internet e, dependendo da configuração, pode ficar acessível a partir dela. Como o alvo é inseguro de propósito, exposto assim ele seria invadido por qualquer varredura automática da internet em questão de minutos, e a sua máquina viraria um ponto de ataque contra terceiros, o que é ilegal. Alvo proposital só na Rede interna, isolada.</p>
</div></details>

<p class="fim">Fontes: <a href="https://docs.rapid7.com/metasploit/metasploitable-2/" rel="noopener noreferrer">Rapid7: Metasploitable 2</a> · <a href="https://github.com/digininja/DVWA" rel="noopener noreferrer">DVWA</a> · <a href="https://owasp.org/www-project-juice-shop/" rel="noopener noreferrer">OWASP Juice Shop</a>. Próxima aula: <a href="#avancado-labmetodo">autorização, as fases e a lei</a>.</p>
`;
