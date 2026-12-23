// Aula: Máquina virtual. Edite só o HTML dentro das crases. Sem <style> nem <script> (a CSP bloqueia).
AVANCADO.textos.labvm = String.raw`
<p class="meta"><span><b>Objetivo:</b> entender o que é virtualizar e deixar o VirtualBox instalado.</span><span><b>Pré-requisito:</b> nenhum.</span><span><b>Tempo:</b> cerca de 25 min.</span></p>

<p>Para estudar segurança você vai rodar sistemas quebrados de propósito, programas que travam a máquina e comandos que apagam arquivos. Fazer isso no seu computador de verdade seria imprudente. A saída é criar um computador de mentira, que vive dentro do seu e pode ser destruído e refeito em segundos. É a <b>máquina virtual</b>.</p>

<h2>Um computador dentro do computador</h2>
<p>Um programa chamado <b>hipervisor</b> finge, para um sistema operacional, que ele tem um processador, memória, disco e placa de rede só seus. Esse sistema de dentro não percebe a diferença: instala, liga e desliga como em uma máquina física. Os nomes que você vai ler o tempo todo:</p>
<dl class="params">
<dt>Hospedeiro</dt><dd>O seu computador real e o sistema dele (Windows, macOS ou Linux). Em inglês, <i>host</i>.</dd>
<dt>Convidado</dt><dd>O sistema que roda dentro da máquina virtual, por exemplo o Kali. Em inglês, <i>guest</i>.</dd>
<dt>Hipervisor</dt><dd>O programa que cria as máquinas virtuais. VirtualBox, VMware e, no Mac com chip Apple, o UTM.</dd>
<dt>Instantâneo</dt><dd>Uma foto do estado da máquina virtual, para voltar a ela depois. Em inglês, <i>snapshot</i>.</dd>
</dl>

<h2>Por que o estudo começa sempre por aqui</h2>
<p>A máquina virtual não é um detalhe de conforto. Ela é o que torna o estudo <b>seguro</b> e <b>legal</b>:</p>
<ul>
<li><b>Isolamento.</b> O que acontece lá dentro não alcança os seus arquivos, as suas contas nem a sua rede de casa, desde que você configure a rede como ensinamos na aula <a href="#avancado-labrede">A rede isolada do laboratório</a>.</li>
<li><b>Reversível.</b> Com um instantâneo, você volta a máquina ao estado anterior mesmo depois de a ter destruído. Errar deixa de ter custo.</li>
<li><b>Legal.</b> O alvo e o atacante são seus, na sua máquina. Você não toca em sistema de ninguém. É a diferença entre estudar e cometer um crime, assunto da aula <a href="#avancado-labmetodo">Autorização, as fases e a lei</a>.</li>
</ul>

<h2>Instalar o VirtualBox</h2>
<p>Vamos usar o <b>VirtualBox</b>, da Oracle: é gratuito, roda em Windows, macOS (chip Intel) e Linux, e o programa principal tem licença livre (GPL). Baixe sempre pela página oficial, nunca por um link de terceiros:</p>
<p><a href="https://www.virtualbox.org/wiki/Downloads" rel="noopener noreferrer">virtualbox.org/wiki/Downloads</a></p>
<ul>
<li>Escolha o pacote do seu hospedeiro: <i>Windows hosts</i>, <i>macOS / Intel hosts</i> ou <i>Linux distributions</i>.</li>
<li>No Linux, você também pode instalar pelo gerenciador de pacotes da sua distribuição.</li>
<li>Deixe para depois o <b>Extension Pack</b>. Ele tem uma licença (PUEL) que só é gratuita para uso pessoal, educacional ou de avaliação; para nada do que faremos aqui ele é necessário.</li>
</ul>
<div class="aviso"><p><b>Se o seu computador tem chip Apple (M1, M2, M3…),</b> o VirtualBox não roda o Kali de arquitetura comum. Use o <a href="https://mac.getutm.app/" rel="noopener noreferrer">UTM</a> e baixe a imagem do Kali para <i>Apple Silicon (ARM64)</i>. Os comandos das aulas são os mesmos; muda só a forma de criar a máquina.</p></div>

<h2>O que você precisa ter</h2>
<p>Para rodar o Kali com folga e, ao mesmo tempo, um ou dois alvos, mire em:</p>
<table>
<thead><tr><th>Recurso</th><th>Mínimo</th><th>Confortável</th></tr></thead>
<tbody>
<tr><td>Memória (RAM)</td><td>8 GB no hospedeiro</td><td>16 GB</td></tr>
<tr><td>Disco livre</td><td>40 GB</td><td>80 GB ou mais</td></tr>
<tr><td>Processador</td><td>virtualização ligada na BIOS (VT-x ou AMD-V)</td><td>4 núcleos</td></tr>
</tbody>
</table>
<p>Se ao criar a máquina só aparecerem opções de 32 bits, ou o VirtualBox reclamar de <i>VT-x</i>, a virtualização está desligada na BIOS do computador. Procure, nas configurações da BIOS, por <i>Intel Virtualization Technology</i>, <i>VT-x</i> ou <i>SVM</i> e ligue.</p>

<h2>O instantâneo é a sua rede de segurança</h2>
<p>Assim que a máquina estiver instalada e atualizada, antes de mexer em qualquer coisa, tire um instantâneo. No VirtualBox: menu <b>Máquina → Tirar instantâneo</b> (ou, no inglês, <i>Machine → Take Snapshot</i>). Dê um nome como <code>kali-limpo</code>.</p>
<p>A partir dali, se você instalar algo que quebra o sistema, ou quiser começar um exercício do zero, é só restaurar o instantâneo e a máquina volta exata ao ponto salvo. Tire um novo instantâneo a cada etapa importante.</p>

<details class="resp"><summary>Exercício: por que não estudar direto no computador de verdade?</summary><div class="corpo">
<p>Liste pelo menos três motivos antes de ler.</p>
<p>Alguns: 1) uma ferramenta ou um programa de teste pode travar ou danificar o sistema, e no computador de verdade não há como voltar atrás; 2) sem isolamento de rede, um comando de varredura ou um programa malicioso de estudo poderia alcançar a sua rede de casa ou a internet, o que pode ser ilegal; 3) os seus arquivos, senhas salvas e contas ficam expostos a erros; 4) o instantâneo, que torna o erro barato, só existe na máquina virtual.</p>
</div></details>

<p class="fim">Fontes oficiais: <a href="https://www.virtualbox.org/manual/" rel="noopener noreferrer">Manual do VirtualBox</a> · <a href="https://www.kali.org/docs/virtualization/" rel="noopener noreferrer">Kali: virtualização</a>. Próxima aula: <a href="#avancado-labkali">instalar o Kali e conferir o download</a>.</p>
`;
