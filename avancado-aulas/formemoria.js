// Aula: Processos e memoria. Edite o HTML dentro das crases.
AVANCADO.textos.formemoria = String.raw`
<p class="meta"><span><b>Objetivo:</b> em uma máquina sob suspeita, encontrar o processo que não devia estar ali.</span><span><b>Pré-requisito:</b> <a href="#avancado-exppos">depois do acesso</a>.</span><span><b>Tempo:</b> cerca de 30 min.</span></p>

<p>Um ataque, quando bem-sucedido, vira um <b>processo</b> rodando na máquina, muitas vezes com uma conexão de rede aberta. A aula de pós-exploração mostrou isso pelo lado de quem invade. Agora, pelo lado de quem responde: como achar esse intruso no meio de tudo que roda.</p>

<h2>O que está rodando agora</h2>
<p>O <code>ps</code> lista os processos. O investigador procura o que destoa: nome estranho, uso de recurso fora do normal, rodando como root sem motivo:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>ps</b> -eo pid,user,%cpu,%mem,etime,args</pre>
<pre class="saida">    PID USER     %CPU %MEM   ELAPSED COMMAND
  10316 root      4.8  0.1     00:01 <mark>python3 -m http.server 31337</mark></pre>
<p>Um servidor escutando numa porta alta e incomum (31337), como root. Pode ser legítimo, mas pede explicação.</p>

<h2>Quem está na rede</h2>
<p>O <code>ss</code> mostra quem escuta e liga o processo à porta:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>ss</b> -tlnp</pre>
<pre class="saida">State   Local Address:Port   Process
LISTEN  0.0.0.0:<mark>31337</mark>        users:(("python3",pid=<mark>10316</mark>,fd=3))</pre>
<p>Confirma: o processo 10316 está aberto à rede. Porta e processo, amarrados.</p>

<h2>O que o processo realmente é</h2>
<p>O nome na lista pode mentir. O diretório <code>/proc</code> guarda a verdade de cada processo: o comando exato, o binário de origem e a pasta de onde roda:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>cat</b> /proc/10316/cmdline; <b>readlink</b> /proc/10316/exe</pre>
<pre class="saida">python3 -m http.server 31337
/usr/bin/python3.12</pre>
<p>Um binário rodando de <code>/tmp</code>, ou um "processo de sistema" cujo <code>exe</code> aponta para um lugar esquisito, é um sinal clássico de comprometimento. O <code>/proc</code> não deixa o intruso se esconder atrás de um nome bonito.</p>

<h2>Quando a máquina não é confiável: memória offline</h2>
<p>Se você suspeita que o próprio sistema foi adulterado (um <i>rootkit</i> pode mentir no <code>ps</code>), analisa-se a memória <b>por fora</b>: captura-se um despejo da RAM e examina-se com o <b>Volatility</b>, em outra máquina. Plugins como <code>pslist</code> (processos), <code>netscan</code> (conexões) e <code>malfind</code> (código injetado) reconstroem o que a máquina viva poderia estar escondendo. É a perícia de memória propriamente dita.</p>

<h2>O outro lado</h2>
<ul>
<li><b>Conheça o normal.</b> Só se acha o estranho quem sabe o que é comum na máquina. Ter uma linha de base dos processos e portas é o que faz o intruso saltar.</li>
<li><b>Lembre da Parte 7:</b> aquele acesso que abrimos apareceria aqui, como processo novo e conexão nova. A detecção é a segunda chance de pegar o que o exploit passou.</li>
<li><b>EDR</b> faz isso continuamente e alerta sozinho, em vez de depender de alguém rodar <code>ps</code> na hora certa.</li>
</ul>

<details class="resp"><summary>Exercício: por que, numa suspeita séria de invasão, não basta confiar no que o <code>ps</code> da própria máquina mostra?</summary><div class="corpo">
<p>Porque um atacante com acesso de root pode instalar um <i>rootkit</i>, que adultera as próprias ferramentas do sistema. Um <code>ps</code> comprometido pode ser feito para <b>não</b> listar o processo do invasor; o <code>ls</code> pode esconder os arquivos dele. Ou seja, você estaria perguntando ao mentiroso se ele mente. Por isso, numa suspeita grave, a análise séria se faz por fora: captura-se a memória e o disco e examina-se em uma máquina confiável, com ferramentas confiáveis (o Volatility, por exemplo). A regra geral da forense é essa: não confie na palavra do sistema que você está investigando.</p>
</div></details>

<p class="fim">Fonte: <a href="https://volatilityfoundation.org/" rel="noopener noreferrer">Volatility Foundation</a>. Próxima aula: <a href="#avancado-revbin">Engenharia reversa de um binário</a>.</p>
`;
