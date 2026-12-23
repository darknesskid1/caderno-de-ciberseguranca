// Aula: hydra contra os servicos. Edite o HTML dentro das crases.
AVANCADO.textos.senhaservico = String.raw`
<p class="meta"><span><b>Objetivo:</b> entender o teste de senha contra um serviço de rede, e por que ele quase sempre falha no mundo real.</span><span><b>Pré-requisito:</b> <a href="#avancado-senhahash">Hashes</a> e <a href="#avancado-reconservicos">serviços e versões</a>.</span><span><b>Tempo:</b> cerca de 30 min.</span></p>

<p>A aula anterior quebrou hashes <b>offline</b>: o atacante já tinha o banco e testava à vontade, na própria máquina. Agora o alvo é um serviço <b>online</b>, de pé, que responde a cada tentativa. É um mundo diferente, muito mais lento e barulhento.</p>

<div class="aviso"><p><b>O alvo aqui é o seu Metasploitable, feito para isto.</b> Testar senha em serviço de terceiro, mesmo "só para ver", é tentativa de invasão. Só no seu laboratório ou com autorização por escrito. Art. 154-A do Código Penal.</p></div>

<h2>Offline x online</h2>
<p>Quebrar hash offline é rápido porque não há ninguém do outro lado: milhões de tentativas por segundo. Testar senha em um serviço online é o oposto: cada tentativa é uma conexão de rede que espera resposta. Em vez de milhões por segundo, são poucas dezenas. E cada uma fica registrada no servidor.</p>

<h2>O hydra</h2>
<p>O <code>hydra</code> automatiza essa tentativa contra serviços (FTP, SSH, formulários web e muitos outros). Aqui, contra o FTP do laboratório, com uma lista curta de usuários e de senhas:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>hydra</b> -L usuarios.txt -P senhas.txt -t 4 -f ftp://192.168.56.20</pre>
<dl class="params">
<dt>-L usuarios.txt</dt><dd>Lista de nomes de usuário a tentar. Com <code>-l</code> minúsculo, um só.</dd>
<dt>-P senhas.txt</dt><dd>Lista de senhas. Com <code>-p</code> minúsculo, uma só.</dd>
<dt>-t 4</dt><dd>Quatro tentativas em paralelo. Mais que isso costuma derrubar o serviço ou travar você.</dd>
<dt>-f</dt><dd>Parar assim que achar um par válido.</dd>
</dl>

<h2>O resultado</h2>
<pre class="saida">[DATA] max 4 tasks, overall 4 tasks, 20 login tries (l:4/p:5)
[DATA] attacking ftp://192.168.56.20:21/
[21][ftp] host: 192.168.56.20   login: <mark>msfadmin</mark>   password: <mark>msfadmin</mark>
[STATUS] attack finished (valid pair found)
1 valid password found</pre>
<p>Achou: usuário e senha <code>msfadmin</code>. Mas repare <b>por que</b> achou: o Metasploitable usa uma credencial padrão, óbvia, e não bloqueia tentativas. Os dois são defeitos de propósito. Em um servidor cuidado, este mesmo ataque bateria num muro, e é isso que a aula quer mostrar.</p>

<h2>Por que, no mundo real, isto quase nunca funciona</h2>
<ul>
<li><b>Bloqueio por tentativas.</b> Depois de poucos erros, a conta ou o IP é barrado por minutos. O <code>hydra</code> trava na terceira tentativa.</li>
<li><b>Lentidão.</b> A dezenas por segundo, uma lista grande leva dias. Senha longa é inviável de adivinhar assim.</li>
<li><b>Barulho.</b> Centenas de logins falhos num minuto saltam em qualquer registro. É dos eventos mais fáceis de detectar.</li>
</ul>
<p>Ou seja: senha online só cai quando é padrão, óbvia ou reusada, e o serviço não se defende. O ataque não é esperto; a defesa é que faltou.</p>

<h2>O outro lado</h2>
<p>Do lado de quem administra, cada item acima é uma defesa a ligar:</p>
<ul>
<li><b>Bloqueio</b> após poucas falhas (no SSH, o <code>fail2ban</code> banir o IP).</li>
<li><b>Senhas fortes</b> e troca de toda credencial padrão, logo na instalação.</li>
<li><b>Chave em vez de senha</b> no SSH, e desligar serviços que não se usam.</li>
<li><b>Alerta</b> para picos de login falho: é o seu aviso de que alguém está tentando.</li>
</ul>

<details class="resp"><summary>Exercício: por que o atacante usou só 4 tentativas em paralelo, e não 200, para ir mais rápido?</summary><div class="corpo">
<p>Por dois motivos. Primeiro, muitos serviços não aguentam: com conexões demais, o FTP ou o SSH começa a recusar e os resultados ficam falhos, mais atrapalha que ajuda. Segundo, quanto mais tentativas por segundo, mais evidente o ataque e mais rápido o bloqueio dispara. Ir devagar é contraintuitivo, mas num teste real é o que tem chance de passar sem travar. Isso também mostra o teto do método: contra um alvo bem configurado, nem rápido nem devagar funciona.</p>
</div></details>

<p class="fim">Fonte: <a href="https://github.com/vanhauser-thc/thc-hydra" rel="noopener noreferrer">thc-hydra</a>. Próxima aula: <a href="#avancado-senhadefesa">Do lado de quem defende as senhas</a>.</p>
`;
