// Aula: Encontrar o exploit certo. Edite o HTML dentro das crases.
AVANCADO.textos.expbusca = String.raw`
<p class="meta"><span><b>Objetivo:</b> partir de uma versão de serviço e descobrir se ela tem uma falha pública conhecida.</span><span><b>Pré-requisito:</b> <a href="#avancado-reconservicos">serviços e versões</a>.</span><span><b>Tempo:</b> cerca de 30 min.</span></p>

<p>No reconhecimento você levantou as <b>versões</b> dos serviços do alvo. Agora vem a ponte para a exploração: uma versão antiga costuma ter falhas já descobertas, publicadas e com código pronto. Encontrá-las é metade do trabalho.</p>

<div class="aviso"><p><b>Encontrar a falha não autoriza explorá-la.</b> Pesquisar um CVE é leitura pública; apontar o exploit para uma máquina sem permissão por escrito é invasão (art. 154-A do Código Penal). Aqui, o alvo é o seu laboratório.</p></div>

<h2>O que é um CVE</h2>
<p>Cada falha de segurança conhecida ganha um identificador <b>CVE</b> (por exemplo, <code>CVE-2011-2523</code>): um número único, com descrição, versões afetadas e correção. É a língua comum da área. Quando o <code>nmap -sV</code> diz "vsftpd 2.3.4", a pergunta seguinte é: "essa versão tem CVE?".</p>

<h2>Duas formas de procurar</h2>
<p>O <code>searchsploit</code> busca na Exploit-DB, uma base offline de exploits, pelo nome do serviço:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>searchsploit</b> vsftpd 2.3.4</pre>
<p>E, dentro do Metasploit, a busca por CVE leva direto ao módulo pronto:</p>
<pre class="cmd"><span class="p">msf6 &gt;</span> <b>search</b> cve:2011-2523</pre>
<pre class="saida">Matching Modules
================
   #  Full Name                             Disclosure Date  Rank        Check
   -  ---------                             ---------------  ----        -----
   0  exploit/unix/ftp/vsftpd_234_backdoor  2011-07-03       <mark>excellent</mark>   Yes</pre>
<dl class="params">
<dt>Disclosure Date</dt><dd>Quando a falha foi tornada pública. Quanto mais antiga, mais tempo o defensor teve de corrigir.</dd>
<dt>Rank</dt><dd>A confiabilidade do exploit. <code>excellent</code> raramente derruba o alvo; ranks baixos podem travá-lo.</dd>
<dt>Check</dt><dd><code>Yes</code>: o módulo sabe testar se o alvo é vulnerável <b>antes</b> de atacar.</dd>
</dl>

<h2>Leia antes de rodar</h2>
<p>Regra de ouro: <b>nunca rode um exploit que você não leu</b>. Código de exploit da internet pode fazer mais do que diz, inclusive contra a sua própria máquina. No Metasploit, <code>info</code> mostra o que o módulo faz, as opções e as referências. Entender vem antes de executar, sempre.</p>

<h2>O outro lado</h2>
<p>Esta aula é, de novo, uma ferramenta dos dois lados. O defensor faz exatamente a mesma busca, só que sobre o <b>próprio</b> parque: "que versões eu rodo, e quais têm CVE?". Isso se chama <b>gestão de vulnerabilidades</b>. Saber que o seu FTP é um vsftpd 2.3.4 e que ele tem o CVE-2011-2523 é o primeiro passo para corrigir antes que alguém explore. A diferença entre o atacante e o defensor, aqui, é só a ordem de chegada.</p>

<details class="resp"><summary>Exercício: por que uma falha com data de divulgação antiga é, muitas vezes, mais perigosa na prática que uma recém-descoberta?</summary><div class="corpo">
<p>Parece contraintuitivo, mas: uma falha antiga já tem exploit pronto, estável e dentro de ferramentas como o Metasploit, ao alcance de qualquer um. Uma falha recém-descoberta muitas vezes ainda não tem código confiável circulando. Além disso, falha antiga em máquina ainda no ar significa que ninguém corrigiu em anos, sinal de abandono, e costuma vir acompanhada de outras. O atacante prefere o alvo velho e esquecido justamente porque o trabalho já está feito. Para o defensor, a lição é dura: a falha "velha" que você não corrigiu é a porta mais fácil que você deixou aberta.</p>
</div></details>

<p class="fim">Fontes: <a href="https://www.exploit-db.com/searchsploit" rel="noopener noreferrer">searchsploit (Exploit-DB)</a> · <a href="https://www.cve.org/" rel="noopener noreferrer">Programa CVE</a>. Próxima aula: <a href="#avancado-expmsf">Metasploit: do exploit ao acesso</a>.</p>
`;
