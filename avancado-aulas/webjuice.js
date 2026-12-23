// Aula: Juice Shop e OWASP Top 10. Edite o HTML dentro das crases.
AVANCADO.textos.webjuice = String.raw`
<p class="meta"><span><b>Objetivo:</b> ver as falhas do OWASP Top 10 em uma aplicação moderna, e treinar sozinho.</span><span><b>Pré-requisito:</b> <a href="#avancado-webdvwa">Injeção de SQL na mão</a>.</span><span><b>Tempo:</b> cerca de 30 min.</span></p>

<p>O DVWA é ótimo para entender uma falha por vez. O <b>OWASP Juice Shop</b> é o passo seguinte: uma loja virtual moderna, em JavaScript, com dezenas de desafios e um placar que marca o seu progresso. É o melhor lugar para treinar sozinho de graça.</p>

<h2>O OWASP Top 10</h2>
<p>O <a href="https://owasp.org/Top10/" rel="noopener noreferrer">OWASP Top 10</a> é a lista das dez categorias de falha web mais críticas, revisada pela comunidade. Vale conhecê-la de cor, porque organiza todo o resto:</p>
<ul>
<li><b>Controle de acesso quebrado:</b> acessar o que não é seu (a falha nº 1 hoje).</li>
<li><b>Falhas de criptografia:</b> dados sensíveis mal protegidos.</li>
<li><b>Injeção:</b> SQL e parentes, como você viu no DVWA.</li>
<li>E mais: configuração insegura, componentes desatualizados, autenticação falha, entre outros.</li>
</ul>

<h2>A mesma injeção, num alvo moderno</h2>
<p>O Juice Shop também cai em injeção de SQL, só que no login. Enviando, no campo de e-mail, <code>' OR 1=1--</code>, a consulta de autenticação passa a ser sempre verdadeira e entra na <b>primeira conta</b> da tabela, que é a do administrador:</p>
<pre class="cmd"><span class="p">POST</span> /rest/user/login
{"email": "' OR 1=1--", "password": "x"}</pre>
<pre class="saida">{ "authentication": {
    "token": "eyJhbGciOiJSUzI1Ni␣...",   <i># um token de sessão válido</i>
    "email": "<mark>admin@juice-sh.op</mark>",
    "role": "admin" } }</pre>
<p>O servidor devolveu um token de administrador: entramos sem saber a senha. É a mesma falha do DVWA (entrada colada na consulta), num aplicativo com cara moderna. A lição: tecnologia nova não conserta erro antigo; só a consulta parametrizada conserta.</p>

<h2>Como treinar</h2>
<ul>
<li>Abra o Juice Shop no navegador e procure o <b>placar de desafios</b> (ele próprio é o primeiro desafio a achar).</li>
<li>Cada desafio é uma falha para explorar, com dificuldade crescente.</li>
<li>Use as <b>ferramentas do navegador</b> (a aba Rede e o Console, tecla F12): metade do Juice Shop se resolve observando as chamadas que a página faz.</li>
<li>Há um guia oficial gratuito, o <i>Pwning OWASP Juice Shop</i>, com dicas quando você travar.</li>
</ul>

<h2>O outro lado</h2>
<p>As defesas se repetem, porque as falhas se repetem:</p>
<ul>
<li>Consultas parametrizadas e validação de entrada contra injeção.</li>
<li>Checar a permissão <b>no servidor</b> a cada pedido, nunca confiar no que o navegador manda (contra controle de acesso quebrado).</li>
<li>Manter bibliotecas atualizadas: muita falha vem de um componente velho.</li>
</ul>
<p>Estudar o Juice Shop ensina os dois lados: você vê a falha funcionando e, no guia, por que ela existe e como fechá-la.</p>

<details class="resp"><summary>Exercício: por que <code>' OR 1=1--</code> entra justamente como administrador, e não como outro usuário?</summary><div class="corpo">
<p>Porque a consulta de login, ao virar "sempre verdadeira", devolve <b>todas</b> as contas, e o código pega a primeira da lista para iniciar a sessão. Em quase todo banco, a primeira conta criada é a do administrador (id 1). Então o atacante não escolheu virar admin: ele apenas abriu a porta, e a primeira pessoa atrás dela era o administrador. O <code>--</code> no fim transforma o resto da consulta em comentário, descartando a checagem de senha.</p>
</div></details>

<p class="fim">Fontes: <a href="https://owasp.org/Top10/" rel="noopener noreferrer">OWASP Top 10</a> · <a href="https://owasp.org/www-project-juice-shop/" rel="noopener noreferrer">OWASP Juice Shop</a>. Esta foi a última aula da Parte 3. A Parte 4, Senhas, vem a seguir.</p>
`;
