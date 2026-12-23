// Aula: Wi-Fi: handshake WPA2. Edite o HTML dentro das crases.
AVANCADO.textos.wifihandshake = String.raw`
<p class="meta"><span><b>Objetivo:</b> entender como a senha de um Wi-Fi WPA2 pode ser quebrada, e por que uma senha longa torna isso impossível.</span><span><b>Pré-requisito:</b> <a href="#avancado-wifimonitor">modo monitor</a> e <a href="#avancado-senhahash">hashes</a>.</span><span><b>Tempo:</b> cerca de 35 min.</span></p>

<p>No WPA2, a senha não trafega no ar. Então como ela cai? Através do <b>handshake</b>: o aperto de mão de quatro passos que o aparelho e o roteador fazem toda vez que se conectam. Ele não contém a senha, mas uma prova derivada dela, o bastante para testar palpites <b>offline</b>.</p>

<div class="aviso"><p><b>Só a sua rede.</b> E atenção: o passo de forçar a reconexão (deauth) desconecta aparelhos de verdade, inclusive de quem está ao lado. Fora do seu laboratório, isso é ataque. Art. 154-A do Código Penal.</p></div>

<h2>Os três passos</h2>
<p><b>1. Capturar.</b> Com a placa em modo monitor, o <code>airodump-ng</code> trava no canal da sua rede e grava, esperando um handshake:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>sudo</b> airodump-ng -c 6 --bssid 00:0D:93:EB:B0:8C -w captura wlan0mon</pre>
<p><b>2. Apressar (opcional).</b> Em vez de esperar alguém conectar, o <code>aireplay-ng</code> desconecta um aparelho já ligado; ao voltar, ele refaz o handshake, que você captura:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>sudo</b> aireplay-ng --deauth 3 -a 00:0D:93:EB:B0:8C wlan0mon</pre>
<p>Quando o airodump mostra <code>WPA handshake</code> no alto da tela, você tem o que precisa e pode parar.</p>
<p><b>3. Quebrar offline.</b> Agora é igual à aula de hashes: testar uma wordlist contra a prova capturada. Nada mais vai para o ar; é tudo no seu computador.</p>

<h2>Uma execução real</h2>
<p>Para mostrar o passo 3 de verdade, rodamos o <code>aircrack-ng</code> contra um arquivo de captura <b>público, de teste, do próprio projeto aircrack-ng</b> (rede de exemplo "test", senha conhecida). A quebra é real:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>aircrack-ng</b> -w lista.txt captura.cap</pre>
<pre class="saida">                 Aircrack-ng 1.7

      [00:00:00] 3/5 keys tested

                 <mark>KEY FOUND! [ biscotte ]</mark>

      Master Key     : CD D7 9A 5A CF B0 70 C7 E9 D1 02 3B 87 02 85 D6
                       39 E4 30 B3 2F 31 AA 37 AC 82 5A 55 B5 55 24 EE
      Transient Key  : 33 55 0B FC 4F 24 84 F4 9A 38 B3 D0 89 83 D2 49</pre>
<p>Achou a senha: <code>biscotte</code>. Mas repare na condição: ela estava na wordlist. É o mesmo da aula de hashes, e a mesma lição vem a seguir.</p>

<h2>Por que a senha longa vence</h2>
<p>A quebra do WPA2 é por tentativa: você só acha a senha se ela estiver na sua lista, ou se for curta o bastante para a força bruta alcançar. Contra uma senha de rede como <code>biscotte</code>, cai em instantes. Contra uma frase longa e aleatória, de quatro ou cinco palavras, nenhuma wordlist contém e a força bruta leva mais que uma vida. O handshake continua capturável; o que muda é que ele não serve de nada. <b>A sua defesa de Wi-Fi é, antes de tudo, o comprimento da senha.</b></p>

<h2>O outro lado</h2>
<ul>
<li><b>Senha longa</b> no roteador: uma frase de quatro palavras, não <code>biscotte</code>. É o que mais protege.</li>
<li><b>WPA3</b> onde houver: o seu método (SAE) foi feito para impedir a quebra offline do handshake. É a correção de fundo.</li>
<li><b>Proteção de quadros (802.11w / PMF)</b>: barra o deauth, tirando do atacante o atalho para forçar o handshake.</li>
<li><b>Em empresa, WPA2/WPA3-Enterprise</b>: cada pessoa com a sua credencial, sem senha única compartilhada.</li>
</ul>

<details class="resp"><summary>Exercício: trocar a senha do Wi-Fi toda semana adianta contra esse ataque?</summary><div class="corpo">
<p>Pouco, e atrapalha mais que ajuda. O ataque captura o handshake e quebra offline em minutos ou horas, quando a senha é fraca; trocar uma senha fraca por outra fraca toda semana não muda o resultado. E a troca frequente empurra as pessoas para senhas simples e previsíveis, justamente as que caem. O que de fato resolve é uma mudança só: uma senha longa e aleatória, que você quase nunca precisa trocar, porque nenhuma wordlist a contém e a força bruta não a alcança. Comprimento vence frequência, aqui como nas senhas de conta.</p>
</div></details>

<p class="fim">Fonte: <a href="https://www.aircrack-ng.org/doku.php?id=cracking_wpa" rel="noopener noreferrer">aircrack-ng: cracking WPA/WPA2</a>. Esta foi a última aula da Parte 6.</p>
`;
