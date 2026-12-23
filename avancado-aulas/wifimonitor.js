// Aula: Wi-Fi: modo monitor. Edite o HTML dentro das crases.
AVANCADO.textos.wifimonitor = String.raw`
<p class="meta"><span><b>Objetivo:</b> entender por que o Wi-Fi é diferente da rede com fio, e como se observa o ar à volta.</span><span><b>Pré-requisito:</b> <a href="#avancado-redecaptura">Captura de pacotes</a>.</span><span><b>Tempo:</b> cerca de 30 min.</span></p>

<p>A rede com fio tem um cabo; o Wi-Fi tem o ar. Essa diferença muda tudo: no ar, <b>todo mundo ao alcance recebe todos os sinais</b>. É isso que torna o Wi-Fi ao mesmo tempo tão prático e tão exposto.</p>

<div class="nota"><p><b>Esta é a única parte que o laboratório em contêiner não reproduz:</b> Wi-Fi precisa de rádio de verdade, um adaptador que aceite o "modo monitor". Os comandos abaixo são os padrão da suíte <code>aircrack-ng</code>, e você os roda em uma placa real, <b>sempre na sua própria rede</b>. A aula seguinte, de quebra de senha, traz uma execução real.</p></div>

<div class="aviso"><p><b>Só a sua rede.</b> Capturar o Wi-Fi do vizinho, do café ou da empresa, mesmo "só ouvindo", invade a comunicação de outras pessoas e é crime (art. 154-A do Código Penal). Teste no seu próprio roteador.</p></div>

<h2>Por que o modo monitor existe</h2>
<p>Sua placa Wi-Fi recebe, o tempo todo, sinais de várias redes à volta, mas descarta o que não é para ela, e só entende a rede em que está conectada. O <b>modo monitor</b> desliga esse filtro: a placa passa a entregar <b>todos</b> os quadros que ouve, de qualquer rede ao alcance, sem se conectar a nenhuma. É o equivalente, no ar, de pôr o ouvido na parede.</p>

<h2>Ligar o modo monitor</h2>
<p>O <code>airmon-ng</code> coloca a placa em modo monitor. Antes, convém encerrar processos que disputam a placa:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>sudo</b> airmon-ng check kill
<span class="p">kali@kali:~$</span> <b>sudo</b> airmon-ng start wlan0</pre>
<p>A placa vira, por exemplo, <code>wlan0mon</code>. A partir daí ela escuta o ar.</p>

<h2>Varrer as redes à volta</h2>
<p>O <code>airodump-ng</code> mostra, ao vivo, as redes e os aparelhos ligados a elas:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>sudo</b> airodump-ng wlan0mon</pre>
<pre class="saida"> BSSID              PWR  CH  ENC   CIPHER  AUTH  ESSID
 00:0D:93:EB:B0:8C  -42   6  WPA2  CCMP    PSK   <mark>MinhaRede</mark>
 11:22:33:44:55:66  -71  11  WPA3  CCMP    SAE   RedeVizinha</pre>
<dl class="params">
<dt>BSSID</dt><dd>O endereço físico do roteador.</dd>
<dt>PWR</dt><dd>A força do sinal. Mais perto de zero, mais perto de você.</dd>
<dt>CH</dt><dd>O canal. Para capturar uma rede, você trava o airodump nesse canal.</dd>
<dt>ENC / AUTH</dt><dd>O tipo de proteção. <code>WPA2 PSK</code> é o comum; <code>WPA3 SAE</code> é o novo e mais forte.</dd>
</dl>

<h2>O outro lado</h2>
<ul>
<li><b>Esconder o nome da rede não protege.</b> O SSID "oculto" aparece assim que um aparelho se conecta; é só inconveniência, não segurança.</li>
<li><b>O que protege é a criptografia da rede:</b> WPA2 com senha forte e, de preferência, WPA3. É o assunto da próxima aula.</li>
<li><b>Ouvir o ar é invisível.</b> A captura é passiva, não deixa rastro na rede. Por isso a defesa não é "detectar quem escuta", e sim fazer com que escutar não sirva de nada: criptografia forte.</li>
</ul>

<details class="resp"><summary>Exercício: por que o SSID oculto não serve como segurança?</summary><div class="corpo">
<p>Porque o nome só fica escondido nos anúncios do roteador. No instante em que um aparelho (o seu celular, por exemplo) se conecta, ele precisa dizer o nome da rede no ar, e quem escuta com o airodump o captura na hora. Ou seja, basta esperar uma conexão, ou forçar uma, para revelar o nome. Esconder o SSID só atrapalha você, que tem de digitá-lo à mão, sem atrapalhar quem observa. Segurança de Wi-Fi vem da senha forte e do protocolo (WPA2/WPA3), nunca de esconder o nome.</p>
</div></details>

<p class="fim">Fonte: <a href="https://www.aircrack-ng.org/documentation.html" rel="noopener noreferrer">Documentação do aircrack-ng</a>. Próxima aula: <a href="#avancado-wifihandshake">Capturar e quebrar o handshake WPA2</a>.</p>
`;
