// Aula: Hashes: john e hashcat. Edite o HTML dentro das crases.
AVANCADO.textos.senhahash = String.raw`
<p class="meta"><span><b>Objetivo:</b> entender o que é um hash de senha e por que uma senha fraca cai em segundos.</span><span><b>Pré-requisito:</b> <a href="#avancado-webdvwa">Injeção de SQL na mão</a> (de onde saíram os hashes).</span><span><b>Tempo:</b> cerca de 35 min.</span></p>

<p>Na aula de injeção você extraiu, da tabela do DVWA, não as senhas, mas uns códigos embaralhados. Agora você entende o que são e por que, mesmo "embaralhados", os fracos se entregam.</p>

<div class="aviso"><p><b>Os hashes desta aula são do seu próprio laboratório.</b> Quebrar hash de outra pessoa é o mesmo que invadir a conta dela. Só faça isto com dados seus ou com autorização por escrito. Vale o art. 154-A do Código Penal.</p></div>

<h2>O que é um hash</h2>
<p>Um sistema sério <b>nunca</b> guarda a sua senha como texto. Ele guarda o <b>hash</b>: o resultado de uma função que transforma a senha em uma sequência de tamanho fixo, e que só anda em um sentido. De <code>password</code> sai sempre o mesmo hash; do hash, não há conta que devolva <code>password</code>.</p>
<p>Quando você faz login, o sistema aplica a função na senha que você digitou e compara os dois hashes. Se batem, a senha está certa, e ele nunca precisou guardar a senha em si. Era essa a ideia do DVWA ao salvar:</p>
<pre class="saida">5f4dcc3b5aa765d61d8327deb882cf99
e99a18c428cb38d5f260853678922e03
0d107d09f5bbe40cade3de5c71e9e9b7
8d3533d75ae2c3966d7e0d4fcc69216b</pre>

<h2>Por que o fraco cai: o ataque de dicionário</h2>
<p>Como não dá para "desfazer" o hash, o atacante faz o caminho de ida: pega uma lista enorme de senhas comuns, calcula o hash de cada uma e compara. Quando um bate, achou a senha. É o <b>ataque de dicionário</b>, e o <code>hashcat</code> o faz aos milhares por segundo. O <code>-m 0</code> diz que o hash é MD5:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>hashcat</b> -m 0 -a 0 hashes.txt /usr/share/wordlists/rockyou.txt</pre>
<dl class="params">
<dt>-m 0</dt><dd>O tipo de hash. 0 é MD5. Cada tipo tem um número.</dd>
<dt>-a 0</dt><dd>Modo de ataque 0: percorrer uma lista de palavras.</dd>
<dt>hashes.txt</dt><dd>O arquivo com os hashes, um por linha.</dd>
<dt>a wordlist</dt><dd>A lista de senhas a testar. A <code>rockyou</code>, de um vazamento antigo, é a mais usada.</dd>
</dl>

<h2>O resultado</h2>
<p>Este foi o fim de uma execução real contra os quatro hashes, com uma wordlist pequena:</p>
<pre class="saida">Status...........: Exhausted
Hash.Mode........: 0 (MD5)
Speed.#1.........: <mark>74318 H/s</mark>
Recovered........: <mark>3/4 (75.00%)</mark> Digests

5f4dcc3b5aa765d61d8327deb882cf99:<mark>password</mark>
e99a18c428cb38d5f260853678922e03:<mark>abc123</mark>
0d107d09f5bbe40cade3de5c71e9e9b7:<mark>letmein</mark></pre>
<p>Três senhas em menos de um minuto. A quarta, <code>8d3533d7...</code>, <span class="r">não caiu</span>: a palavra dela não estava na lista. Guarde esta cena, porque ela explica tudo. O que protege uma senha não é o hash: é ela <b>não estar na lista</b>.</p>

<h2>Por que o MD5 é péssimo para senhas</h2>
<p>O MD5 foi feito para ser <b>rápido</b>. Para senha, isso é o defeito: rápido para o sistema é rápido para o atacante, que testa milhões por segundo. Dois problemas se somam:</p>
<ul>
<li><b>Sem sal.</b> Duas pessoas com a senha <code>password</code> têm o mesmo hash. O atacante quebra uma e acha todas de uma vez. O <b>sal</b> é um valor aleatório somado a cada senha antes do hash, para que iguais fiquem diferentes.</li>
<li><b>Veloz demais.</b> As funções certas para senha (<code>bcrypt</code>, <code>scrypt</code>, <code>argon2</code>) são <b>lentas de propósito</b> e usam sal. Lentas o bastante para não atrapalhar um login, mas o bastante para tornar o dicionário inviável.</li>
</ul>

<h2>O outro lado</h2>
<p>Se você escreve sistemas, a defesa cabe em uma frase: <b>nunca guarde senha em texto, nunca use MD5 ou SHA1 para senha, use argon2 ou bcrypt com sal</b>. Quase toda biblioteca moderna já traz a função pronta; o erro é reinventar. E se um dia vazar o banco, um hash forte com sal dá tempo de todo mundo trocar a senha antes que alguém a quebre.</p>

<details class="resp"><summary>Exercício: por que a quarta senha resistiu, se o hash dela é tão fraco quanto os outros três?</summary><div class="corpo">
<p>Porque o ataque de dicionário só acha o que está no dicionário. Os três que caíram estavam na wordlist; o quarto, não. O hash não era "mais forte": a senha é que não constava da lista. Isto mostra o limite do método: contra uma senha longa e fora de qualquer lista, o dicionário falha, e sobra só a força bruta, que para senhas longas leva tempo demais. Por isso <b>comprimento e ser incomum</b> protegem mais que trocar letras por números.</p>
</div></details>

<p class="fim">Fonte: <a href="https://hashcat.net/wiki/" rel="noopener noreferrer">Wiki do hashcat</a>. Próxima aula: <a href="#avancado-senhaservico">hydra contra os serviços do laboratório</a>.</p>
`;
