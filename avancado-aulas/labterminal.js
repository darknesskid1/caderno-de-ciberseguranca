// Aula: o terminal. Edite o HTML dentro das crases.
AVANCADO.textos.labterminal = String.raw`
<p class="meta"><span><b>Objetivo:</b> andar pelo sistema, ler permissões, encadear comandos e entender o que é o root.</span><span><b>Pré-requisito:</b> <a href="#avancado-labkali">Kali instalado</a>. Ajuda ter visto <a href="fundamentos/linux-1/">Fundamentos de Linux</a>.</span><span><b>Tempo:</b> cerca de 35 min.</span></p>

<p>Quase toda ferramenta de segurança é um programa de terminal. Quem tem medo da linha de comando trava no primeiro passo. A boa notícia: você usa dez comandos em 90% do tempo. Esta aula te dá esses dez, com o que cada um mostra de verdade.</p>

<h2>Onde eu estou e o que tem aqui</h2>
<p>Três comandos respondem a isto o tempo todo: <code>pwd</code> (qual pasta é esta), <code>ls</code> (o que há nela) e <code>cd</code> (mudar de pasta).</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>ls</b> -l</pre>
<pre class="saida">total 8
drwxr-xr-x 2 root root 4096 Dec 23 20:59 alvos
-rw-r--r-- 1 root root   10 Dec 23 20:59 notas.txt</pre>
<p>O <code>-l</code> pede a lista detalhada. Cada linha diz muita coisa. Lendo a primeira:</p>
<dl class="params">
<dt>d</dt><dd>O primeiro caractere: <code>d</code> é pasta (<i>directory</i>), <code>-</code> é arquivo comum.</dd>
<dt>rwxr-xr-x</dt><dd>As permissões, que vêm a seguir.</dd>
<dt>root root</dt><dd>O dono e o grupo do arquivo.</dd>
<dt>4096</dt><dd>O tamanho em bytes.</dd>
<dt>alvos</dt><dd>O nome.</dd>
</dl>

<h2>Ler permissões</h2>
<p>As nove letras depois do tipo são três grupos de três: o que o <b>dono</b> pode fazer, o que o <b>grupo</b> pode, o que <b>os outros</b> podem. Em cada grupo: <code>r</code> ler, <code>w</code> escrever, <code>x</code> executar. Um traço no lugar da letra significa "não pode".</p>
<p>Então <code>-rw-r--r--</code> quer dizer: arquivo comum; o dono lê e escreve; grupo e outros só leem. Para tornar um arquivo executável, acrescente o <code>x</code> com <code>chmod</code>. Veja o antes e o depois:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>ls</b> -l rodar.sh</pre>
<pre class="saida">-rw-r--r-- 1 root root 21 Dec 23 20:59 rodar.sh</pre>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>chmod</b> +x rodar.sh
<span class="p">kali@kali:~$</span> <b>ls</b> -l rodar.sh</pre>
<pre class="saida">-rwx<mark>r-x</mark>r-x 1 root root 21 Dec 23 20:59 rodar.sh</pre>
<p>Apareceu o <code>x</code>. Agora o arquivo pode ser executado. Isso importa muito em segurança: um arquivo sem <code>x</code> não roda, e uma pasta onde você pode escrever pode ser o lugar onde um atacante deixa um programa.</p>

<h2>Quem é o root</h2>
<p>O <b>root</b> é o administrador total do sistema: pode ler e mudar qualquer arquivo. O comando <code>id</code> mostra quem você é e a que grupos pertence:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>id</b></pre>
<pre class="saida">uid=1000(kali) gid=1000(kali) groups=1000(kali),27(sudo),...</pre>
<p>O usuário comum tem <code>uid</code> acima de 1000. O root tem <code>uid=0</code>. Você não trabalha como root o tempo todo, por segurança: usa <code>sudo</code> na frente de um comando quando ele precisa de poder de administrador, como fizemos com <code>sudo apt update</code>. Boa parte dos ataques tem um objetivo único resumido em uma frase: <b>sair de um uid comum e chegar ao uid 0</b>. É o "escalonamento de privilégio".</p>

<h2>Encadear comandos: o cano</h2>
<p>Aqui mora o poder do terminal. A barra vertical <code>|</code>, o "cano" (<i>pipe</i>), pega a saída de um comando e entrega como entrada do próximo. Você monta ferramentas combinando peças simples.</p>
<p>Quantas linhas tem o arquivo de contas do sistema?</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>cat</b> /etc/passwd <b>|</b> <b>wc -l</b></pre>
<pre class="saida">18</pre>
<p>Só as contas que usam o shell bash:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>grep</b> bash /etc/passwd</pre>
<pre class="saida">root:x:0:0:root:/root:/bin/bash</pre>
<p>Só o primeiro campo de cada conta, o nome de usuário, cortando no caractere <code>:</code> :</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>cut</b> -d: -f1 /etc/passwd <b>|</b> <b>head</b> -4</pre>
<pre class="saida">root
daemon
bin
sys</pre>
<p>Cada peça faz uma coisa: <code>cat</code> mostra, <code>grep</code> filtra por texto, <code>wc -l</code> conta linhas, <code>cut</code> recorta colunas, <code>head</code> mostra o começo. Ligadas pelo cano, viram uma consulta. Guardar a saída em um arquivo é com <code>&gt;</code>: <code>nmap ... &gt; resultado.txt</code>.</p>

<h2>Quando travar</h2>
<dl class="params">
<dt>man nmap</dt><dd>Abre o manual de um comando. Saia com <code>q</code>. É a resposta mais confiável para "o que esta opção faz".</dd>
<dt>nmap --help</dt><dd>Resumo rápido das opções, sem sair do terminal.</dd>
<dt>Ctrl + C</dt><dd>Interrompe um comando preso. Decore este.</dd>
<dt>clear</dt><dd>Limpa a tela.</dd>
<dt>seta para cima</dt><dd>Traz o comando anterior. <code>history</code> lista todos.</dd>
</dl>

<details class="resp"><summary>Exercício: escreva um cano que conte quantas contas do sistema usam o shell bash.</summary><div class="corpo">
<p>Uma resposta: <code>grep bash /etc/passwd | wc -l</code>. O <code>grep</code> deixa passar só as linhas com "bash"; o <code>wc -l</code> conta quantas são. Também vale <code>grep -c bash /etc/passwd</code>, que já conta sozinho.</p>
</div></details>

<p class="fim">Para treinar sem pressa, a aula <a href="fundamentos/linux-1/">Linux dos fundamentos</a> cobre permissões e registros com exercícios. Próxima aula: <a href="#avancado-labalvos">alvos feitos para estudar</a>.</p>
`;
