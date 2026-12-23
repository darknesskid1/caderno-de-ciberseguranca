// Aula: Defesa das senhas. Edite o HTML dentro das crases.
AVANCADO.textos.senhadefesa = String.raw`
<p class="meta"><span><b>Objetivo:</b> reunir, do lado de quem defende, tudo que as duas aulas anteriores mostraram por dentro.</span><span><b>Pré-requisito:</b> <a href="#avancado-senhahash">Hashes</a> e <a href="#avancado-senhaservico">hydra</a>.</span><span><b>Tempo:</b> cerca de 25 min.</span></p>

<p>Você viu os dois caminhos que uma senha pode cair: <b>offline</b>, quando o banco vaza e o atacante quebra os hashes; e <b>online</b>, quando ele tenta senha direto no serviço. Cada um tem a sua defesa, e elas não se misturam. Esta aula junta tudo, para você sair sabendo o que fazer, seja administrando um sistema, seja protegendo as suas próprias contas.</p>

<h2>Se você guarda as senhas de outras pessoas</h2>
<p>Isto é para quem escreve ou administra sistemas. A defesa contra o ataque offline:</p>
<ul>
<li><b>Nunca em texto puro.</b> Senha salva legível é o pior erro, e ainda comum.</li>
<li><b>Nem MD5, nem SHA1.</b> São rápidos, e rápido ajuda o atacante. Você viu três hashes caírem num minuto.</li>
<li><b>Use argon2 ou bcrypt, com sal.</b> São lentos de propósito e o sal faz senhas iguais virarem hashes diferentes, acabando com a quebra em massa. A biblioteca já faz tudo; não invente a sua.</li>
</ul>

<h2>Se você expõe um serviço na rede</h2>
<p>A defesa contra o ataque online, que o <code>hydra</code> tentou:</p>
<ul>
<li><b>Bloqueio por tentativas.</b> Poucas falhas, e a conta ou o IP para de ser aceito por um tempo. No SSH, o <code>fail2ban</code> faz isso sozinho.</li>
<li><b>Troque toda senha padrão</b> na instalação. Foi o único motivo de o Metasploitable cair.</li>
<li><b>Chave no lugar de senha</b> no SSH, e desligue o que não usa. Serviço que não existe não é atacado.</li>
<li><b>Dois fatores</b> onde der. Mesmo com a senha certa, falta o segundo fator.</li>
<li><b>Vigie os logins falhos.</b> Um pico é o aviso de que alguém está tentando agora.</li>
</ul>

<h2>Se as senhas são as suas</h2>
<p>Vale para todo mundo, não só para quem é da área:</p>
<ul>
<li><b>Comprimento vence complexidade.</b> Uma frase de quatro palavras aleatórias é mais forte, e mais fácil de lembrar, que <code>P@ssw0rd</code>. Você viu que o que escapou foi a senha fora da lista, não a cheia de símbolos.</li>
<li><b>Uma senha por site.</b> Reusar é o que transforma um vazamento em dez contas invadidas.</li>
<li><b>Gerenciador de senhas.</b> Ele cria e guarda uma senha longa e única para cada site. Você decora uma só, a dele.</li>
<li><b>Veja se já vazou.</b> O <a href="https://haveibeenpwned.com/" rel="noopener noreferrer">Have I Been Pwned</a> diz se o seu e-mail apareceu em vazamentos conhecidos. Se sim, troque a senha daquele site.</li>
</ul>

<div class="nota"><p>Repare como as duas aulas de ataque viram, aqui, uma lista de defesa. É assim que este laboratório funciona: você aprende a quebrar para saber o que consertar. Quem só defende sem nunca ter visto o ataque defende no escuro.</p></div>

<details class="resp"><summary>Exercício: um site força "ao menos uma maiúscula, um número e um símbolo", mas aceita senha de 6 caracteres. Isso é seguro?</summary><div class="corpo">
<p>Não. A regra de complexidade engana: <code>Aa1!xy</code> cumpre tudo e continua curta, logo fraca contra força bruta, e ainda empurra as pessoas para padrões previsíveis (<code>Senha1!</code>, <code>Empresa2024!</code>), que entram em qualquer wordlist. O que de fato protege é o <b>comprimento</b>. Uma política melhor exige um mínimo alto (12 ou mais), permite frases longas, e compara a senha com listas de senhas já vazadas, barrando as conhecidas, em vez de contar símbolos. É a diferença entre o que atrapalha o usuário e o que atrapalha o atacante.</p>
</div></details>

<p class="fim">Fontes: <a href="https://pages.nist.gov/800-63-3/sp800-63b.html" rel="noopener noreferrer">NIST 800-63B</a> (diretrizes de senha) · <a href="https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html" rel="noopener noreferrer">OWASP: armazenamento de senha</a>. Esta foi a última aula da Parte 4.</p>
`;
