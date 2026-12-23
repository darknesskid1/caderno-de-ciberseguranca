// Aula: Engenharia reversa. Edite o HTML dentro das crases.
AVANCADO.textos.revbin = String.raw`
<p class="meta"><span><b>Objetivo:</b> entender o que um programa faz sem ter o código-fonte, e por que segredo dentro do programa não é segredo.</span><span><b>Pré-requisito:</b> <a href="#avancado-labterminal">o terminal</a>.</span><span><b>Tempo:</b> cerca de 35 min.</span></p>

<p><b>Engenharia reversa</b> é entender um programa pronto, de dentro para fora, sem o código que o gerou. É como se estuda um malware para saber o que ele faz, e como se descobre que um programa esconde mal os seus segredos. Vamos ao caso mais simples e revelador.</p>

<div class="aviso"><p><b>Reverta só o que você pode.</b> O seu próprio código, software livre, um desafio de CTF, ou um malware em ambiente isolado. Driblar a proteção de um programa comercial para pirateá-lo é outra conversa, e ilegal. Aqui, o binário é um que nós mesmos compilamos.</p></div>

<h2>O alvo</h2>
<p>Um programa pequeno pede uma chave e só segue se ela estiver certa. Não temos o código-fonte, só o executável <code>chave</code>. Rodando, com um palpite:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>./chave</b></pre>
<pre class="saida">Digite a chave: teste123
Chave incorreta.</pre>

<h2>O erro ingênuo: strings</h2>
<p>Antes de qualquer coisa, o <code>strings</code> extrai todo texto legível de dentro do binário. É o primeiro comando de toda reversa, e muitas vezes o único necessário:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>strings</b> chave</pre>
<pre class="saida">Digite a chave:
<mark>zion-2027</mark>
Acesso liberado.
Chave incorreta.</pre>
<p>A chave estava escrita, em texto puro, dentro do programa. Nenhuma engenharia foi preciso: ela veio junto.</p>

<h2>Confirmando no código de máquina</h2>
<p>Para ver <b>como</b> a comparação acontece, o <code>radare2</code> desmonta o programa. No miolo da função principal:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>r2</b> -q -c "aaa; pdf @ main" chave</pre>
<pre class="saida">lea  rdx, str.zion_2027       ; "zion-2027"
call sym.imp.<mark>strcmp</mark>          ; compara a sua entrada com a chave
lea  rax, str.Acesso_liberado ; "Acesso liberado."
lea  rax, str.Chave_incorreta ; "Chave incorreta."</pre>
<p>Lá está: o programa chama <code>strcmp</code> para comparar o que você digitou com <code>zion-2027</code>, e escolhe a mensagem conforme o resultado. Usando a chave achada:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> echo "zion-2027" | <b>./chave</b></pre>
<pre class="saida">Digite a chave: <mark>Acesso liberado.</mark></pre>

<h2>A lição para quem programa</h2>
<p>Tudo que vai dentro de um programa que roda na máquina do usuário pode ser lido por ele. Senha, chave de API, lógica de licença: se está no binário, está exposto. Ofuscar (embaralhar o código) só atrasa quem reverte, não impede. A regra é dura e simples: <b>o segredo mora no servidor, nunca no cliente</b>. A verificação que importa se faz do lado que você controla.</p>

<h2>O outro lado</h2>
<p>A mesma técnica é o pão do analista de malware: pegar um executável malicioso e, com <code>strings</code>, <code>radare2</code> e observação do comportamento, descobrir o que ele faz, com que servidor fala e como reconhecê-lo. Reverter para o bem é entender a ameaça para poder barrá-la.</p>

<details class="resp"><summary>Exercício: o programador, sabendo que "strings" revela a chave, resolve ofuscá-la (embaralhá-la) no binário. Isso resolve?</summary><div class="corpo">
<p>Não de verdade, só adia. Se o programa precisa, em algum momento, comparar a chave digitada com a verdadeira, a chave verdadeira tem de existir na memória naquele instante, mesmo que embaralhada no disco. Quem reverte acompanha a execução (com um depurador como o <code>gdb</code>) e lê a chave bem na hora em que o programa a desembaralha para usar. A ofuscação aumenta o trabalho, e às vezes isso basta contra o curioso, mas contra alguém dedicado ela cai. A única proteção real é não ter o segredo no cliente: a verificação decisiva acontece no servidor, onde o usuário não alcança o código.</p>
</div></details>

<p class="fim">Fonte: <a href="https://book.rada.re/" rel="noopener noreferrer">Livro do radare2</a>. Esta foi a última aula da Parte 8.</p>
`;
