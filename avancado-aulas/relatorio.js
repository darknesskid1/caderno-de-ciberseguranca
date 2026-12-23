// Aula: O relatorio. Edite o HTML dentro das crases.
AVANCADO.textos.relatorio = String.raw`
<p class="meta"><span><b>Objetivo:</b> transformar tudo o que você fez em um relatório que o cliente entende e usa.</span><span><b>Pré-requisito:</b> as partes anteriores do laboratório.</span><span><b>Tempo:</b> cerca de 35 min.</span></p>

<p>Esta é a aula que separa o hobby da profissão. Ninguém paga por um acesso: paga pelo <b>relatório</b> que explica o risco e como fechá-lo. Um teste brilhante sem relatório não vale nada; um relatório claro de um teste simples já ajuda a empresa. O relatório é o produto.</p>

<h2>Dois leitores, dois textos</h2>
<p>Todo bom relatório fala com duas pessoas ao mesmo tempo:</p>
<ul>
<li><b>A direção</b>, que decide onde gastar. Para ela, o <b>resumo executivo</b>: em uma página, sem jargão, qual o risco para o negócio e o que fazer primeiro.</li>
<li><b>A equipe técnica</b>, que vai corrigir. Para ela, as <b>descobertas detalhadas</b>: cada falha com prova e com o conserto.</li>
</ul>

<h2>A estrutura</h2>
<ul>
<li><b>Resumo executivo:</b> o retrato geral e as prioridades, em linguagem de negócio.</li>
<li><b>Escopo e método:</b> o que foi testado, quando, e o que ficou de fora. Define os limites, e protege você.</li>
<li><b>Descobertas:</b> o corpo do relatório, uma por falha.</li>
<li><b>Conclusão e próximos passos.</b></li>
</ul>

<h2>A anatomia de uma descoberta</h2>
<p>Cada falha vira um bloco com as mesmas partes. Veja uma, montada a partir da <a href="#avancado-expmsf">Parte 7</a>:</p>
<figure class="arq">
<figcaption>Descoberta 03 — Acesso total via Samba desatualizado</figcaption>
<dl class="params">
<dt>Severidade</dt><dd><span class="r">Crítica</span>.</dd>
<dt>Descrição</dt><dd>O servidor 192.168.56.20 roda uma versão do Samba com a falha pública CVE-2007-2447, que permite executar comandos sem autenticação.</dd>
<dt>Impacto</dt><dd>Obteve-se acesso como root (controle total da máquina), que alcança os dados e as outras máquinas do mesmo segmento.</dd>
<dt>Prova</dt><dd>Sessão aberta e comando <code>id</code> retornando <code>uid=0(root)</code>. (captura em anexo)</dd>
<dt>Como corrigir</dt><dd>Atualizar o Samba; rodar o serviço com usuário de menor privilégio; segmentar a rede.</dd>
</dl>
</figure>

<h2>A severidade</h2>
<p>Cada falha recebe um grau, para a empresa saber o que atacar primeiro: <b>crítica, alta, média, baixa</b>. O padrão da área para pontuar é o <b>CVSS</b>, que combina o quanto a falha é fácil de explorar com o estrago que causa. Acesso root sem senha é crítica; um detalhe de configuração sem impacto direto é baixa. Ordenar por severidade é o que torna o relatório acionável.</p>

<h2>De onde sai o "como corrigir"</h2>
<p>Aqui tudo se fecha. A seção "O outro lado", que encerrou cada aula desta trilha, <b>é</b> a seção de correção do relatório. Você aprendeu o ataque e a defesa juntos justamente para poder escrever as duas. Um relatório que só diz "está vulnerável", sem dizer como consertar, é metade de um relatório.</p>

<h2>Como escrever</h2>
<ul>
<li><b>Fato, não vaidade.</b> "Obteve-se acesso root", não "detonei o servidor". O tom é sóbrio.</li>
<li><b>Reproduzível.</b> Quem lê tem de conseguir repetir e confirmar. Passos e provas, não "confie em mim".</li>
<li><b>Acionável.</b> Toda descoberta termina em algo que a equipe pode fazer.</li>
<li><b>Sem despejo de jargão.</b> O resumo explica a um leigo; o detalhe é técnico, mas limpo.</li>
</ul>

<h2>O fecho da trilha</h2>
<p>É aqui que o laboratório inteiro ganha sentido. Você montou um ambiente seguro, aprendeu a reconhecer, explorar e periciar, sempre com o lado da defesa ao lado, sempre com autorização. O relatório é onde isso vira valor para quem contrata: não o estrago que você poderia causar, mas o estrago que você ajuda a evitar. É essa a diferença entre quem quebra e quem protege.</p>

<details class="resp"><summary>Exercício: por que o escopo (o que foi e o que não foi testado) é uma das seções mais importantes, inclusive para a sua proteção?</summary><div class="corpo">
<p>Porque o escopo é o contrato tornado visível. Ele registra, em preto no branco, o que você estava autorizado a testar, quando, e o que deliberadamente não tocou. Para o cliente, isso evita ler o relatório como se cobrisse o que nunca foi olhado ("vocês disseram que estava seguro"). Para você, é a prova de que agiu dentro do combinado: se algo quebrou fora do escopo, o registro mostra que não foi o seu teste; e deixa claro que uma área sem achados pode ser uma área que não entrou no teste, não uma área segura. Em uma atividade que mexe com sistemas dos outros, delimitar o que você fez, por escrito, é tão importante quanto o que você achou.</p>
</div></details>

<p class="fim">Fontes: <a href="https://owasp.org/www-project-web-security-testing-guide/" rel="noopener noreferrer">OWASP Testing Guide</a> · <a href="https://www.first.org/cvss/" rel="noopener noreferrer">CVSS (FIRST)</a>. Esta foi a última aula da Parte 9. A seguir, o <a href="#avancado-ferramentas">mapa das ferramentas</a>.</p>
`;
