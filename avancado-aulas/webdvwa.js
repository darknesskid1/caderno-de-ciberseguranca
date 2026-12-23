// Aula: injecao de SQL na mao. Edite o HTML dentro das crases.
AVANCADO.textos.webdvwa = String.raw`
<p class="meta"><span><b>Objetivo:</b> entender, passo a passo, por que a injeção de SQL funciona e o que ela expõe.</span><span><b>Pré-requisito:</b> <a href="#avancado-webmapa">Mapear uma aplicação</a>. Ajuda ter visto bancos de dados.</span><span><b>Tempo:</b> cerca de 40 min.</span></p>

<p>A injeção de SQL é a falha web mais clássica, e ainda hoje uma das mais graves. Esta aula mostra de dentro por que ela acontece, usando o DVWA no modo de segurança "baixo". O objetivo não é "pegar senhas": é <b>entender</b> a falha tão bem que você saiba consertá-la.</p>

<div class="aviso"><p><b>Só no laboratório.</b> Fazer isto em um site de terceiro, mesmo "só para testar", é o crime do art. 154-A. O DVWA existe para isto; um site real, não.</p></div>

<h2>O que o site faz por baixo</h2>
<p>A página de consulta recebe um número de usuário e monta, por baixo, uma pergunta ao banco de dados, em linguagem SQL. Simplificando, algo como:</p>
<pre class="saida">SELECT nome, sobrenome FROM users WHERE id = '<i>o que você digitou</i>';</pre>
<p>O problema: o site <b>cola o seu texto</b> dentro da pergunta, sem separar "comando" de "dado". Se você digitar só um número, tudo bem. Mas e se o seu texto contiver aspas e mais SQL?</p>

<h2>Passo 1: a consulta normal</h2>
<p>Pedindo o usuário de id <code>1</code>, o site responde o esperado:</p>
<pre class="cmd"><span class="p">GET</span> /vulnerabilities/sqli/?id=1&amp;Submit=Submit</pre>
<pre class="saida">First name: admin
Surname: admin</pre>

<h2>Passo 2: quebrar a consulta</h2>
<p>Agora, em vez de um número, enviamos <code>1' OR '1'='1</code>. A aspa fecha o campo do id, e o <code>OR '1'='1</code> acrescenta uma condição que é <b>sempre verdadeira</b>. A pergunta deixa de ser "quem tem id 1" e vira "quem tem id 1 ou qualquer um":</p>
<pre class="cmd"><span class="p">GET</span> /vulnerabilities/sqli/?id=1' OR '1'='1&amp;Submit=Submit</pre>
<pre class="saida">First name: admin
First name: <mark>Gordon</mark>
First name: <mark>Hack</mark>
First name: <mark>Pablo</mark>
First name: <mark>Bob</mark></pre>
<p>O site devolveu <b>todos</b> os usuários. Você não "adivinhou" nada: fez o banco responder uma pergunta diferente da que o programador quis. É isso a injeção.</p>

<h2>Passo 3: puxar o que não era para aparecer</h2>
<p>Com <code>UNION</code>, o SQL permite juntar o resultado de outra consulta. Trocando as duas colunas que a página mostra pelo usuário e pela senha da tabela <code>users</code>:</p>
<pre class="cmd"><span class="p">GET</span> /vulnerabilities/sqli/?id=1' UNION SELECT user,password FROM users#</pre>
<pre class="saida">First name: admin   Surname: 5f4dcc3b5aa765d61d8327deb882cf99
First name: gordonb Surname: e99a18c428cb38d5f260853678922e03
First name: pablo   Surname: 0d107d09f5bbe40cade3de5c71e9e9b7</pre>
<p>Aquele <code>Surname</code> agora traz o <b>hash</b> da senha de cada conta. Esses são hashes MD5 de senhas fracas (o primeiro é a senha "password"). Transformar o hash de volta na senha é assunto da <a href="#avancado-senhahash">Parte 4</a>.</p>

<h2>Por que aconteceu, e como se conserta</h2>
<p>A causa é uma só: o programa <b>colou</b> a entrada do usuário dentro do comando SQL. A correção também é uma só, e definitiva: usar <b>consultas parametrizadas</b> (prepared statements), em que o comando e os dados viajam separados, e o banco nunca interpreta o dado como comando.</p>
<pre class="saida"><i>errado  :</i> "...WHERE id = '" + entrada + "'"
<i>certo   :</i> "...WHERE id = ?"   e a entrada entregue à parte</pre>
<p>No DVWA, suba o nível de segurança para "high" e tente de novo: o mesmo ataque falha, porque o código passou a tratar a entrada como dado. Comparar os dois códigos (o botão "View Source" do DVWA) é a melhor aula desta falha.</p>

<h2>O outro lado</h2>
<ul>
<li>Sempre consultas parametrizadas, nunca texto colado. Vale para todo banco e toda linguagem.</li>
<li>Dar ao usuário do banco o <b>mínimo</b> de permissão: a aplicação não precisa poder ler a tabela de senhas inteira.</li>
<li>Guardar senhas com hash forte e salgado (bcrypt, argon2), nunca MD5. Assim, mesmo vazando, elas resistem.</li>
</ul>

<details class="resp"><summary>Exercício: por que subir o DVWA para o nível "high" faz o mesmo ataque falhar?</summary><div class="corpo">
<p>Porque, no nível alto, o código do DVWA passa a usar consulta parametrizada (ou valida e escapa a entrada), em vez de colar o texto no comando. A sua aspa deixa de "fechar" o campo e vira um dado comum: o banco procura literalmente um id igual a <code>1' OR '1'='1</code>, não encontra, e não devolve nada. A falha não estava no banco nem no SQL; estava na forma como o programa montou a pergunta. Corrigida a montagem, a injeção acaba.</p>
</div></details>

<p class="fim">Fontes: <a href="https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html" rel="noopener noreferrer">OWASP: prevenção de SQL Injection</a>. Próxima aula: <a href="#avancado-websqlmap">sqlmap com autorização</a>.</p>
`;
