// Aula: Perícia de arquivo. Edite o HTML dentro das crases.
AVANCADO.textos.forarquivo = String.raw`
<p class="meta"><span><b>Objetivo:</b> examinar um arquivo suspeito com segurança e descobrir o que ele esconde.</span><span><b>Pré-requisito:</b> <a href="#avancado-labterminal">o terminal</a>.</span><span><b>Tempo:</b> cerca de 35 min.</span></p>

<p>Mudamos de lado: até aqui você atacou; agora investiga. Chegou um arquivo suspeito, uma foto, um anexo, e a pergunta é: o que ele realmente é, e o que carrega por dentro? É o trabalho do perito, e começa pela calma.</p>

<div class="aviso"><p><b>Nunca abra nem execute o suspeito para "ver o que é".</b> Trabalhe sobre uma cópia, numa máquina isolada (o seu laboratório). Examinar é ler, não rodar. Executar um arquivo desconhecido é como o atacante quer que você faça.</p></div>

<h2>O que ele é de verdade</h2>
<p>A extensão mente. Um arquivo chamado <code>foto.jpg</code> pode ser outra coisa. O <code>file</code> olha o conteúdo, não o nome:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>file</b> evidencia.jpg</pre>
<pre class="saida">evidencia.jpg: JPEG image data, JFIF standard 1.01, ... 1x1, components 1</pre>

<h2>O que ele conta sobre si: metadados</h2>
<p>Arquivos guardam metadados, dados sobre os dados. Em fotos, isso costuma incluir o aparelho, a data e até onde a foto foi tirada. O <code>exiftool</code> lê tudo:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>exiftool</b> evidencia.jpg</pre>
<pre class="saida">Artist          : <mark>Ana Souza</mark>
Copyright       : Confidencial
Comment         : rascunho interno
GPS Position    : <mark>22 deg 54' 24" S, 43 deg 10' 22" W</mark></pre>
<p>Autor, uma marca de "confidencial" e a <b>localização exata</b>. Para um perito, é ouro. Para você, que publica fotos, é o alerta: a sua câmera pode estar gravando onde você esteve em cada imagem.</p>

<h2>O que ele esconde: dados embutidos</h2>
<p>Um arquivo pode carregar outro colado dentro. O <code>binwalk</code> varre em busca de assinaturas conhecidas:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>binwalk</b> evidencia.jpg</pre>
<pre class="saida">DECIMAL   HEXADECIMAL   DESCRIPTION
0         0x0           JPEG image data, JFIF standard 1.01
442       0x1BA         <mark>Zip archive data</mark>, ... name: segredo.txt
622       0x26E         End of Zip archive</pre>
<p>Havia um ZIP escondido depois do fim da imagem. Extraindo:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>unzip</b> evidencia.jpg</pre>
<pre class="saida">  extracting: segredo.txt
<span class="p">kali@kali:~$</span> cat segredo.txt
senha do cofre: Trov0ada-2027</pre>
<p>Essa técnica, esconder um arquivo dentro de outro, chama-se <b>esteganografia</b>. É usada para contrabandear dados para fora sem levantar suspeita, e o <code>binwalk</code> é o que a revela.</p>

<h2>Antes de tudo: o hash</h2>
<p>O perito primeiro calcula o hash do arquivo (<code>sha256sum</code>), por dois motivos: provar que a cópia não foi alterada (cadeia de custódia) e consultar a reputação. Um hash conhecido de malware é identificado na hora em bases públicas, sem precisar enviar o arquivo, o que importa quando ele é sigiloso.</p>

<h2>O outro lado</h2>
<ul>
<li><b>Para quem investiga:</b> esta é a base da perícia. Tipo real, metadados, dados ocultos e hash contam a história do arquivo.</li>
<li><b>Para quem se protege:</b> limpe metadados antes de publicar fotos (eles vazam local e rotina); e desconfie de anexo cujo tipo não bate com a extensão.</li>
</ul>

<details class="resp"><summary>Exercício: por que o perito calcula o hash do arquivo antes de começar a examiná-lo?</summary><div class="corpo">
<p>Por causa da <b>cadeia de custódia</b>. O hash é a impressão digital do arquivo: se um único byte mudar, o hash muda. Calculando-o logo no início, e trabalhando sempre sobre cópias, o perito pode provar, depois, que a evidência que ele analisou é exatamente a que foi coletada, sem alteração. Isso é o que dá valor legal ao achado: sem essa prova, a defesa pode alegar que o arquivo foi adulterado. O hash também permite consultar a reputação em bases de malware sem expor o conteúdo. Investigar sem registrar o hash de partida é começar pelo pé errado.</p>
</div></details>

<p class="fim">Fonte: <a href="https://exiftool.org/" rel="noopener noreferrer">ExifTool</a> · <a href="https://github.com/ReFirmLabs/binwalk" rel="noopener noreferrer">binwalk</a>. Próxima aula: <a href="#avancado-formemoria">Processos e memória: achar o intruso</a>.</p>
`;
