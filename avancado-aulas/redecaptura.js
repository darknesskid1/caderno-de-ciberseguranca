// Aula: Captura de pacotes. Edite o HTML dentro das crases.
AVANCADO.textos.redecaptura = String.raw`
<p class="meta"><span><b>Objetivo:</b> capturar o tráfego da rede e ver, com os próprios olhos, por que protocolo sem criptografia é perigoso.</span><span><b>Pré-requisito:</b> <a href="#avancado-reconservicos">serviços e versões</a>.</span><span><b>Tempo:</b> cerca de 35 min.</span></p>

<p>Até aqui você falou <b>com</b> as máquinas do laboratório. Agora vai <b>escutar</b> a conversa: capturar os pacotes que passam pela rede e lê-los. É a base da análise de tráfego, usada tanto para atacar quanto, muito mais, para defender e investigar.</p>

<div class="aviso"><p><b>Capture só a sua própria rede ou uma rede de laboratório.</b> Grampear o tráfego de uma rede que não é sua expõe conversas e senhas de outras pessoas, e é crime. Vale o art. 154-A do Código Penal. Aqui, a rede é toda sua.</p></div>

<h2>O problema da rede comutada</h2>
<p>Numa rede moderna, com <b>switch</b>, você normalmente só vê o tráfego que é seu ou que é para todos (broadcast). O switch entrega cada pacote só à porta certa. Então, para capturar, ou você está em uma das pontas da conversa, ou precisa enganar a rede, assunto da <a href="#avancado-redemitm">próxima aula</a>. Nesta, capturamos o nosso próprio tráfego, que é o bastante para entender tudo.</p>

<h2>tcpdump e tshark</h2>
<p>O <code>tcpdump</code> captura no terminal; o <code>tshark</code> é a versão em linha de comando do Wireshark, o analisador gráfico mais usado. Para gravar só o controle do FTP (porta 21) em um arquivo:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>sudo</b> tcpdump -i eth0 -w captura.pcap "tcp port 21"</pre>
<dl class="params">
<dt>-i eth0</dt><dd>A interface de rede onde escutar.</dd>
<dt>-w captura.pcap</dt><dd>Gravar os pacotes neste arquivo, para abrir depois no Wireshark.</dd>
<dt>"tcp port 21"</dt><dd>Um filtro: só o que for da porta 21. Sem ele, captura tudo.</dd>
</dl>

<h2>A senha na mão: FTP em texto puro</h2>
<p>Enquanto a captura rodava, fizemos um login FTP no Metasploitable. Lendo o arquivo com o <code>tshark</code>, a conversa aparece inteira, em texto claro:</p>
<pre class="saida">    220 (vsFTPd 2.3.4)
USER <mark>msfadmin</mark>
    331 Please specify the password.
PASS <mark>msfadmin</mark>
    230 Login successful.
PWD
    257 "/home/msfadmin"</pre>
<p>Usuário e senha, legíveis. Não houve truque: o FTP, por projeto, manda tudo sem criptografia. Quem estiver na rota, lê. O mesmo vale para HTTP, Telnet e outros protocolos antigos. Guarde a imagem: a sua senha viajando como texto, visível para qualquer um que escute.</p>

<h2>O que muda com criptografia</h2>
<p>Repita o exercício contra um serviço cifrado (HTTPS, SSH, FTPS) e a captura vira ruído: você vê que <b>houve</b> conexão, com quem e quando, mas não o conteúdo. É exatamente o que a criptografia garante: o metadado fica à vista, o segredo não. Por isso o cadeado do navegador não é enfeite.</p>

<h2>O outro lado</h2>
<p>Do lado de quem defende, esta aula é um alerta e uma ferramenta:</p>
<ul>
<li><b>Aposente o texto puro.</b> HTTPS no lugar de HTTP, SSH no lugar de Telnet, FTPS ou SFTP no lugar de FTP. Não é opção, é o mínimo.</li>
<li><b>Segmente a rede.</b> Quanto menos máquinas num mesmo trecho, menos uma captura alcança.</li>
<li><b>Use a mesma arma para o bem.</b> A captura de pacotes é como se investiga uma invasão e se acha o que de fato trafegou. Saber ler um <code>.pcap</code> é das habilidades mais úteis da defesa.</li>
</ul>

<details class="resp"><summary>Exercício: numa rede com switch, por que você não vê automaticamente o tráfego das outras máquinas?</summary><div class="corpo">
<p>Porque o switch aprende em qual porta está cada endereço e entrega cada quadro só àquela porta, em vez de repetir para todas (como fazia o antigo <i>hub</i>). Então, por padrão, você só enxerga o seu próprio tráfego e os broadcasts. Para ver o de outros é preciso ou uma porta de espelhamento no switch (configurada pelo administrador, para monitoração legítima) ou um ataque que engane a rede, como o envenenamento de ARP da próxima aula. É por isso que capturar o tráfego alheio não é algo que "acontece sozinho": exige um passo deliberado, e é esse passo que cruza a linha.</p>
</div></details>

<p class="fim">Fonte: <a href="https://www.wireshark.org/docs/" rel="noopener noreferrer">Documentação do Wireshark</a>. Próxima aula: <a href="#avancado-redemitm">Homem no meio: envenenamento de ARP</a>.</p>
`;
