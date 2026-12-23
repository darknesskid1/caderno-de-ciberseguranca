// Aula: Mapa das ferramentas. Edite o HTML dentro das crases.
AVANCADO.textos.ferramentas = String.raw`
<p class="meta"><span><b>O que é:</b> uma tabela de consulta rápida com as ferramentas da trilha, o que cada uma faz e onde você a aprendeu.</span><span><b>Como usar:</b> volte aqui quando esquecer qual ferramenta serve para quê.</span></p>

<p>Esta é a página de referência do laboratório. Cada ferramenta tem o seu lugar no fluxo de um teste: primeiro reconhecer, depois explorar, por fim periciar e relatar. Use a tabela para se situar, e clique na aula para rever o passo a passo real.</p>

<div class="aviso"><p><b>A regra não muda.</b> Toda ferramenta abaixo só se usa no seu laboratório ou em sistema com autorização por escrito. A ferramenta é neutra; o que a torna legal ou crime é a permissão. Vale o art. 154-A do Código Penal.</p></div>

<h2>Reconhecimento</h2>
<table>
<tr><th>Ferramenta</th><th>Para quê</th><th>Aula</th></tr>
<tr><td><code>whois</code>, <code>dig</code></td><td>Descobrir domínios, DNS e serviços sem tocar no alvo.</td><td><a href="#avancado-recondns">DNS e domínios</a></td></tr>
<tr><td><code>nmap</code></td><td>Mapear hosts, portas abertas e versões dos serviços.</td><td><a href="#avancado-reconnmap">nmap</a> · <a href="#avancado-reconservicos">serviços</a></td></tr>
</table>

<h2>Aplicações web</h2>
<table>
<tr><th>Ferramenta</th><th>Para quê</th><th>Aula</th></tr>
<tr><td><code>whatweb</code>, <code>nikto</code></td><td>Identificar a tecnologia do site e falhas conhecidas.</td><td><a href="#avancado-webmapa">Mapear um site</a></td></tr>
<tr><td><code>gobuster</code>, <code>ffuf</code></td><td>Achar páginas e pastas que não estão nos links.</td><td><a href="#avancado-webmapa">Mapear um site</a></td></tr>
<tr><td><code>sqlmap</code></td><td>Confirmar e explorar injeção de SQL, com responsabilidade.</td><td><a href="#avancado-websqlmap">sqlmap</a></td></tr>
</table>

<h2>Senhas</h2>
<table>
<tr><th>Ferramenta</th><th>Para quê</th><th>Aula</th></tr>
<tr><td><code>hashcat</code>, <code>john</code></td><td>Quebrar hashes de senha offline, por dicionário.</td><td><a href="#avancado-senhahash">Hashes</a></td></tr>
<tr><td><code>hydra</code></td><td>Testar senha contra um serviço de rede (online).</td><td><a href="#avancado-senhaservico">hydra</a></td></tr>
</table>

<h2>Rede e tráfego</h2>
<table>
<tr><th>Ferramenta</th><th>Para quê</th><th>Aula</th></tr>
<tr><td><code>tcpdump</code>, <code>tshark</code>, Wireshark</td><td>Capturar e ler os pacotes que passam na rede.</td><td><a href="#avancado-redecaptura">Captura de pacotes</a></td></tr>
<tr><td><code>arpspoof</code>, <code>ettercap</code></td><td>Pôr-se no meio da conversa (ARP spoofing) no laboratório.</td><td><a href="#avancado-redemitm">Homem no meio</a></td></tr>
</table>

<h2>Redes sem fio</h2>
<table>
<tr><th>Ferramenta</th><th>Para quê</th><th>Aula</th></tr>
<tr><td><code>airmon-ng</code>, <code>airodump-ng</code></td><td>Pôr a placa em modo monitor e varrer as redes.</td><td><a href="#avancado-wifimonitor">Modo monitor</a></td></tr>
<tr><td><code>aireplay-ng</code>, <code>aircrack-ng</code></td><td>Capturar o handshake WPA2 e testá-lo contra uma lista.</td><td><a href="#avancado-wifihandshake">Handshake WPA2</a></td></tr>
</table>

<h2>Exploração</h2>
<table>
<tr><th>Ferramenta</th><th>Para quê</th><th>Aula</th></tr>
<tr><td><code>searchsploit</code></td><td>Encontrar exploits públicos para uma versão de serviço.</td><td><a href="#avancado-expbusca">Encontrar o exploit</a></td></tr>
<tr><td>Metasploit (<code>msfconsole</code>)</td><td>Levar uma falha conhecida até o acesso, no alvo autorizado.</td><td><a href="#avancado-expmsf">Metasploit</a></td></tr>
</table>

<h2>Forense e engenharia reversa</h2>
<table>
<tr><th>Ferramenta</th><th>Para quê</th><th>Aula</th></tr>
<tr><td><code>file</code>, <code>exiftool</code>, <code>binwalk</code></td><td>Descobrir o que um arquivo é, conta e esconde.</td><td><a href="#avancado-forarquivo">Perícia de arquivo</a></td></tr>
<tr><td><code>ps</code>, <code>ss</code>, <code>/proc</code>, Volatility</td><td>Achar o processo intruso na máquina viva ou num despejo.</td><td><a href="#avancado-formemoria">Processos e memória</a></td></tr>
<tr><td><code>strings</code>, <code>radare2</code>, <code>objdump</code></td><td>Entender um programa sem o código-fonte.</td><td><a href="#avancado-revbin">Engenharia reversa</a></td></tr>
</table>

<h2>O que levar daqui</h2>
<p>Repare no padrão: nenhuma ferramenta, sozinha, "invade" nada. Cada uma faz um pedaço de um trabalho que só tem valor quando é autorizado, metódico e termina em um <a href="#avancado-relatorio">relatório</a> que ajuda alguém a se proteger. Decorar comandos é o começo; o que faz o profissional é saber por que, quando e com que permissão usá-los, e sempre conhecer o outro lado, o da defesa. Foi assim que cada aula desta trilha foi montada.</p>

<p class="fim">Este é o fim da trilha avançada por enquanto. Ela vai crescer. Bons estudos, e use o que aprendeu para proteger.</p>
`;
