// Aula: metodo, autorizacao e lei. Edite o HTML dentro das crases.
AVANCADO.textos.labmetodo = String.raw`
<p class="meta"><span><b>Objetivo:</b> saber o que separa um teste legítimo de um crime, e com que método trabalhar.</span><span><b>Pré-requisito:</b> as aulas anteriores desta parte.</span><span><b>Tempo:</b> cerca de 25 min.</span></p>

<p>As ferramentas das próximas partes são as mesmas que um atacante usa. O que muda tudo é uma coisa só: <b>permissão</b>. Esta aula é a mais importante da trilha, porque é a que mantém você do lado certo da lei.</p>

<h2>A linha que você nunca cruza</h2>
<p>Só existem dois lugares onde você pode rodar estes comandos:</p>
<ul>
<li><b>O seu próprio laboratório</b>, isolado, com as máquinas que você mesmo criou. Aqui você é dono de tudo. É onde esta trilha trabalha.</li>
<li><b>Um sistema de terceiro para o qual você tem autorização por escrito</b>, com escopo e datas definidos. É o caso de um teste contratado (<i>pentest</i>).</li>
</ul>
<p>Qualquer outra coisa (o site de uma empresa "só para ver", a rede do vizinho, o sistema da faculdade sem pedir) está fora da linha, por mais que a intenção seja boa. Não existe "teste inofensivo" em sistema alheio.</p>

<h2>A lei brasileira</h2>
<p>No Brasil, invadir dispositivo informático de outra pessoa sem autorização é crime, previsto no <b>artigo 154-A do Código Penal</b>, incluído pela Lei 12.737/2012 (a "Lei Carolina Dieckmann") e com a redação atual dada pela <b>Lei 14.155/2021</b>.</p>
<p>O caput descreve a conduta como invadir dispositivo informático de uso alheio, com o fim de obter, adulterar ou destruir dados <b>sem autorização</b> do usuário, ou instalar vulnerabilidades para obter vantagem ilícita. A pena:</p>
<figure class="arq"><figcaption>art. 154-A do Código Penal, redação da Lei 14.155/2021</figcaption><pre class="saida">Caput ...... reclusão, de 1 a 4 anos, e multa
§ 3º ....... reclusão, de 2 a 5 anos, e multa
             (quando a invasão obtém comunicações
             privadas, segredos ou controle do aparelho)
Aumentos ... pena maior se houver prejuízo econômico,
             se os dados forem divulgados ou vendidos,
             ou contra certas autoridades</pre></figure>
<p>Repare: a lei não exige que você cause dano. Só <b>invadir sem autorização</b> já é o crime. Rodar um <code>nmap</code> ou um <code>sqlmap</code> contra um sistema que não é seu, e sem permissão escrita, pode se enquadrar aí. Confira sempre o texto vigente, que pode mudar, na fonte oficial: <a href="https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14155.htm" rel="noopener noreferrer">Lei 14.155/2021</a> e <a href="https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12737.htm" rel="noopener noreferrer">Lei 12.737/2012</a>, no Planalto.</p>

<h2>A autorização por escrito</h2>
<p>Quando o trabalho é num sistema de terceiro, a permissão verbal não vale. O documento de autorização (escopo) precisa, no mínimo, dizer:</p>
<dl class="params">
<dt>O quê</dt><dd>Os sistemas e endereços IP exatos que você pode testar, e os que estão fora.</dd>
<dt>Quando</dt><dd>As datas e horários em que o teste pode acontecer.</dd>
<dt>Até onde</dt><dd>O que é permitido (varrer, explorar) e o que é proibido (apagar dados, derrubar o serviço, tocar em dados de clientes).</dd>
<dt>Quem</dt><dd>Quem autoriza, com poder para isso, e um contato para emergências durante o teste.</dd>
</dl>
<p>Sem esse papel assinado, não se começa. Ele é o que, diante da lei, transforma a mesma ação de crime em serviço.</p>

<h2>As fases de um trabalho</h2>
<p>Um teste sério segue uma ordem, e é essa ordem que organiza o resto desta trilha:</p>
<ol>
<li><b>Reconhecimento</b> (Parte 2): descobrir o que existe, começando pelo que não toca no alvo.</li>
<li><b>Varredura</b> (Parte 2): mapear máquinas, portas e serviços.</li>
<li><b>Aplicações web</b> (Parte 3): o alvo mais comum hoje.</li>
<li><b>Exploração</b> (Parte 7): transformar uma falha conhecida em acesso.</li>
<li><b>Pós-exploração</b> (Parte 7): o que se consegue depois, e o rastro que fica.</li>
<li><b>Relatório</b> (Parte 9): o produto final, que serve para <b>consertar</b>.</li>
</ol>
<p>Repare que a exploração é só uma fase, no meio. A maior parte do trabalho é entender e documentar, não "invadir".</p>

<h2>Onde praticar além do seu laboratório</h2>
<p>Se quiser alvos novos sem montar nada, existem plataformas em que a autorização já vem embutida, porque as máquinas são delas e feitas para isso:</p>
<ul>
<li><a href="https://portswigger.net/web-security" rel="noopener noreferrer">PortSwigger Web Security Academy</a>: falhas web, gratuito e excelente.</li>
<li><a href="https://www.hackthebox.com/" rel="noopener noreferrer">Hack The Box</a> e <a href="https://tryhackme.com/" rel="noopener noreferrer">TryHackMe</a>: máquinas para invadir, com trilhas guiadas.</li>
<li><a href="https://picoctf.org/" rel="noopener noreferrer">picoCTF</a>: desafios de captura de bandeira, bom para quem começa.</li>
</ul>
<p>Mesmo nelas, vale a regra: você só ataca o que a plataforma aponta como seu alvo.</p>

<div class="aviso"><p><b>Vale para toda esta área do site.</b> Cada comando daqui em diante pressupõe o seu laboratório isolado ou um sistema com autorização por escrito. Não há exceção.</p></div>

<details class="resp"><summary>Exercício: um amigo pede para você "testar se o site dele é seguro". Basta esse pedido?</summary><div class="corpo">
<p>Não basta um pedido verbal, e muitas vezes nem o amigo pode autorizar. O site costuma rodar em servidor de uma hospedagem, cujos termos proíbem testes sem aviso, e pode compartilhar a máquina com outros clientes que você atingiria. O certo: autorização por escrito de quem tem poder sobre o sistema (às vezes a hospedagem, não só o dono do site), com escopo e datas. Sem isso, o art. 154-A se aplica mesmo com boa intenção. A alternativa segura é ele subir uma cópia do site no laboratório de vocês.</p>
</div></details>

<p class="fim">Para aprofundar em método, veja o <a href="https://owasp.org/www-project-web-security-testing-guide/" rel="noopener noreferrer">OWASP Testing Guide</a>. Esta foi a última aula da Parte 1. A Parte 2, Reconhecimento, está em preparação.</p>
`;
