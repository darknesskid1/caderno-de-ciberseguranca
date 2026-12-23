// Aula: Depois do acesso. Edite o HTML dentro das crases.
AVANCADO.textos.exppos = String.raw`
<p class="meta"><span><b>Objetivo:</b> entender o que se faz, e o que não se faz, depois de obter acesso num teste autorizado.</span><span><b>Pré-requisito:</b> <a href="#avancado-expmsf">Metasploit: do exploit ao acesso</a>.</span><span><b>Tempo:</b> cerca de 30 min.</span></p>

<p>Você tem um acesso root no laboratório. E agora? Esta é a hora em que a diferença entre um profissional e um invasor fica mais clara, porque a técnica é a mesma; o que muda é a disciplina.</p>

<div class="aviso"><p><b>Num teste de verdade, o acesso é um meio, não um troféu.</b> Tudo o que você faz tem de estar no escopo combinado, ser reversível e ir para o relatório. Vasculhar dados reais, instalar coisas que ficam, ou pular para máquinas fora do escopo: nada disso, mesmo com o acesso na mão. Aqui, a máquina é sua.</p></div>

<h2>O que a pós-exploração busca</h2>
<p>Num teste autorizado, depois do acesso o objetivo é <b>provar o impacto</b>, com o mínimo necessário:</p>
<ul>
<li><b>Confirmar quem você virou:</b> <code>id</code>, <code>hostname</code>. Você já viu: root no Metasploitable.</li>
<li><b>Entender o alcance:</b> que outras máquinas e dados este acesso tocaria. Isso mostra ao cliente o tamanho real do risco.</li>
<li><b>Guardar a prova:</b> uma captura de tela, a saída de um comando. O suficiente para o relatório, não um despejo do banco inteiro.</li>
</ul>
<p>Repare no espírito: o bastante para demonstrar, nunca mais que isso. Um bom relatório prova que a porta abre sem precisar levar a casa toda.</p>

<h2>Meterpreter, em uma frase</h2>
<p>O Metasploit oferece um payload mais rico, o <b>Meterpreter</b>, que roda na memória e dá comandos prontos (ver arquivos, processos, rede). É muito usado em testes, por ser prático e deixar pouco rastro em disco. Para esta trilha, basta saber que existe: a mesma regra vale, cada ação dentro do escopo.</p>

<h2>O outro lado (a maior parte desta aula)</h2>
<p>A pós-exploração é onde a defesa mais tem a aprender, porque é onde o atacante real passa mais tempo:</p>
<ul>
<li><b>Menor privilégio, de novo.</b> O acesso veio root porque o serviço era root. Serviços restritos limitam o que a pós-exploração alcança.</li>
<li><b>Segmentação.</b> Se a máquina invadida não enxerga o resto da rede, o acesso morre ali. É a defesa que transforma "uma máquina caiu" em "só uma máquina caiu".</li>
<li><b>Detecção de comportamento.</b> Processos estranhos, conexões de saída inesperadas, uma sessão que surge do nada: é isso que um EDR e um bom monitoramento procuram. O exploit pode passar; a pós-exploração é barulhenta e dá a segunda chance de pegar.</li>
<li><b>Registro e revisão.</b> Logs centralizados, que o atacante na máquina não consegue apagar, são o que permite reconstruir o que houve.</li>
</ul>

<h2>A linha que não se cruza</h2>
<p>O acesso dá poder de fazer muita coisa. O profissional faz pouca, de propósito. Ele para na prova, documenta, e devolve a máquina como a encontrou. Essa contenção não é fraqueza técnica: é o que separa um teste que protege de um crime que destrói. A <a href="#avancado-relatorio">próxima parte</a>, de relatório, é onde esse cuidado vira valor para quem contratou.</p>

<details class="resp"><summary>Exercício: no teste, você consegue acesso root a um servidor com dados de clientes reais. O que faz?</summary><div class="corpo">
<p>Você confirma o acesso (<code>id</code>, <code>hostname</code>), registra a prova de que chegou ali, e <b>para</b>. Não abre os dados dos clientes, não copia o banco, não "dá uma olhada". Provar que o acesso aos dados é possível já é o achado; acessá-los de fato seria expor pessoas reais e, muitas vezes, estourar o escopo e a lei de proteção de dados. Você anota no relatório: "foi obtido acesso root ao servidor X, que dá acesso à base de clientes; recomenda-se corrigir Y". O impacto fica provado, e ninguém foi exposto. Saber parar aí é a marca do profissional.</p>
</div></details>

<p class="fim">Fonte: <a href="https://docs.metasploit.com/docs/using-metasploit/intermediate/meterpreter.html" rel="noopener noreferrer">Metasploit: Meterpreter</a>. Esta foi a última aula da Parte 7.</p>
`;
