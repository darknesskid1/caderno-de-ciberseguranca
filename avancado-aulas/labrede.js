// Aula: a rede isolada. Edite o HTML dentro das crases.
AVANCADO.textos.labrede = String.raw`
<p class="meta"><span><b>Objetivo:</b> ligar as máquinas do laboratório entre si, sem acesso à internet nem à sua rede de casa.</span><span><b>Pré-requisito:</b> <a href="#avancado-labkali">Instalar o Kali</a>.</span><span><b>Tempo:</b> cerca de 25 min.</span></p>

<p>Esta é a aula que separa estudar de causar dano. Uma varredura ou um teste que escapa para a sua rede de casa pode derrubar o seu roteador, e se escapar para a internet pode atingir máquinas de outras pessoas, o que é crime. A regra é simples: <b>o laboratório não fala com o mundo</b>. As máquinas só enxergam umas às outras.</p>

<h2>As três redes do VirtualBox</h2>
<p>Cada máquina virtual tem uma placa de rede, e você escolhe a que tipo ela se liga. Entender a diferença é o ponto desta aula:</p>
<table>
<thead><tr><th>Tipo</th><th>Alcança a internet?</th><th>Enxerga as outras VMs?</th><th>Para quê</th></tr></thead>
<tbody>
<tr><td><b>NAT</b></td><td>Sim</td><td>Não</td><td>Padrão de fábrica. Serve só para a VM baixar atualizações.</td></tr>
<tr><td><b>Rede interna</b> <i>(Internal Network)</i></td><td>Não</td><td>Sim</td><td>O laboratório. Nem a internet, nem o seu computador, alcançam as VMs.</td></tr>
<tr><td><b>Placa exclusiva de hospedeiro</b> <i>(Host-only)</i></td><td>Não</td><td>Sim</td><td>Como a interna, mas o seu computador também enxerga as VMs. Útil, menos isolado.</td></tr>
</tbody>
</table>
<p>Para o laboratório, use <b>Rede interna</b>. É o isolamento mais forte: as VMs conversam entre si e com mais ninguém.</p>

<h2>Montar a rede isolada</h2>
<p>Com a máquina <b>desligada</b>, abra <b>Configurações → Rede</b> e, em cada VM (o Kali e cada alvo), ajuste a Placa 1:</p>
<ul>
<li><b>Conectado a:</b> Rede interna.</li>
<li><b>Nome:</b> o mesmo texto em todas, por exemplo <code>lab</code>. Só máquinas com o mesmo nome de rede interna se enxergam.</li>
</ul>
<p>A rede interna não tem quem distribua endereços. Então defina um endereço fixo em cada máquina. No Kali, para dar o endereço <code>192.168.56.10</code> à placa <code>eth0</code>:</p>
<pre class="cmd"><span class="p">$</span> <b>sudo ip addr add</b> 192.168.56.10/24 <b>dev</b> eth0
<span class="p">$</span> <b>sudo ip link set</b> eth0 up</pre>
<p>Dê a cada alvo um endereço na mesma faixa (por exemplo <code>192.168.56.20</code>, <code>192.168.56.30</code>). A faixa <code>192.168.56.0/24</code> é a usada por padrão pelo VirtualBox; qualquer faixa privada serve, desde que seja a mesma em todas.</p>
<div class="nota"><p>O comando <code>ip addr add</code> vale até reiniciar. Para o endereço ficar fixo entre reinícios, configure-o em <code>/etc/network/interfaces</code> ou na ferramenta de rede do sistema. No laboratório, refazer o comando a cada sessão é aceitável.</p></div>

<h2>Conferir que está mesmo isolada</h2>
<p>Esta é a parte que você não pode pular. Confira o seu endereço, confirme que você <b>alcança</b> um alvo e que <b>não</b> alcança a internet. Veja uma sessão real do nosso laboratório:</p>
<pre class="cmd"><span class="p">$</span> <b>ip -4 addr show</b> eth0</pre>
<pre class="saida">inet 192.168.56.40/24 brd 192.168.56.255 scope global eth0</pre>
<pre class="cmd"><span class="p">$</span> <b>ping</b> -c 3 192.168.56.20 <i># um alvo do laboratório</i></pre>
<pre class="saida">3 packets transmitted, 3 received, 0% packet loss, time 2028ms
rtt min/avg/max/mdev = 0.086/0.288/0.668/0.268 ms</pre>
<pre class="cmd"><span class="p">$</span> <b>ping</b> -c 2 1.1.1.1 <i># a internet, que NÃO deve responder</i></pre>
<pre class="saida">ping: connect: <span class="r">Network is unreachable</span></pre>
<p>Essas três respostas, nessa ordem, são o que você quer ver: endereço na faixa do laboratório, alvo respondendo, internet inalcançável. Se a internet responder, a sua placa ainda está em NAT: volte e troque para Rede interna antes de testar qualquer coisa.</p>

<div class="aviso"><p><b>E quando o Kali precisar da internet</b> para instalar uma ferramenta? Desligue a VM, troque a placa para NAT só para isso, instale, depois volte para Rede interna e tire um novo instantâneo. Nunca rode um teste com a internet ligada.</p></div>

<details class="resp"><summary>Exercício: por que a Rede interna é mais segura que a Host-only para guardar um alvo muito vulnerável?</summary><div class="corpo">
<p>Na Host-only, o seu próprio computador (o hospedeiro) enxerga as VMs e participa da rede do laboratório. Se um alvo tiver uma falha grave e algo malicioso rodar nele, o hospedeiro está ao alcance. Na Rede interna, nem o hospedeiro participa: as VMs só falam entre si. Menos pontes, menos risco. A Host-only é útil quando você precisa, por exemplo, abrir no navegador do seu computador uma página servida por um alvo, aceitando esse risco a mais.</p>
</div></details>

<p class="fim">Fonte oficial: <a href="https://www.virtualbox.org/manual/ch06.html" rel="noopener noreferrer">VirtualBox: redes virtuais</a>. Próxima aula: <a href="#avancado-labterminal">o terminal sem medo</a>.</p>
`;
