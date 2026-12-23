// Aula: instalar o Kali. Edite o HTML dentro das crases.
AVANCADO.textos.labkali = String.raw`
<p class="meta"><span><b>Objetivo:</b> instalar o Kali em uma máquina virtual, conferindo que o download é autêntico.</span><span><b>Pré-requisito:</b> <a href="#avancado-labvm">Máquina virtual</a>.</span><span><b>Tempo:</b> cerca de 30 min.</span></p>

<p>O Kali Linux é uma distribuição mantida pela Offensive Security com centenas de ferramentas de segurança já instaladas. É o sistema que você vai usar como <b>atacante</b> no laboratório. Esta aula faz duas coisas que muita gente pula e não deveria: baixar da fonte certa e <b>provar</b> que o arquivo não foi trocado no caminho.</p>

<h2>Baixar pela fonte certa</h2>
<p>Existe um único lugar para baixar o Kali:</p>
<p><a href="https://www.kali.org/get-kali/" rel="noopener noreferrer">kali.org/get-kali</a></p>
<p>Ali há dois caminhos. Para começar rápido, escolha o pronto; para aprender a instalar do zero, escolha o instalador.</p>
<dl class="params">
<dt>Máquina pré-pronta</dt><dd>Em <i>Virtual Machines</i>. Uma máquina já instalada, no formato do VirtualBox ou do VMware. Você baixa, descompacta e importa. É o caminho recomendado para a primeira vez.</dd>
<dt>Instalador (ISO)</dt><dd>Em <i>Installer Images</i>. Um disco de instalação que você usa para instalar o Kali passo a passo em uma máquina virtual criada por você. Ensina mais, demora mais.</dd>
</dl>

<h2>Por que conferir o download</h2>
<p>Um arquivo de 2 ou 3 GB passa por vários servidores até o seu computador. Se alguém trocar o arquivo por um adulterado, você instalaria uma porta dos fundos sem perceber, e logo na máquina que usa para segurança. Por isso o Kali publica, ao lado de cada arquivo, um <b>hash SHA-256</b>: uma impressão digital. Se um único byte do arquivo mudar, o hash muda por inteiro.</p>
<p>Depois de baixar, gere o hash do seu arquivo e compare com o número publicado na página do Kali. No Linux ou no macOS:</p>
<pre class="cmd"><span class="p">$</span> <b>sha256sum</b> kali-linux-2026.4-installer-amd64.iso</pre>
<pre class="saida">2bf559841ed45b554aa682617f2e01175ece41e752ca0abae92a0f4403758a4d  kali-linux-2026.4-installer-amd64.iso</pre>
<p>Esse número tem de ser <b>igual, caractere por caractere,</b> ao que aparece na página de download. No Windows, o comando equivalente no PowerShell é <code>Get-FileHash arquivo.iso</code>.</p>
<p>Se você baixou o arquivo <code>SHA256SUMS</code> que o Kali oferece, dá para conferir tudo de uma vez. O <code>-c</code> lê o arquivo de hashes e testa cada um:</p>
<pre class="cmd"><span class="p">$</span> <b>sha256sum</b> -c SHA256SUMS</pre>
<pre class="saida">kali-linux-2026.4-installer-amd64.iso: <mark>OK</mark></pre>
<p>Se o arquivo tiver sido trocado ou corrompido, a resposta é outra, e você <b>não</b> instala:</p>
<pre class="saida">kali-linux-2026.4-installer-amd64.iso: <span class="r">FAILED</span>
sha256sum: WARNING: 1 computed checksum did NOT match</pre>
<div class="aviso"><p><b>Um passo a mais, recomendado.</b> O hash prova que o arquivo chegou inteiro, mas não prova <i>quem</i> o publicou. Para isso existe a assinatura <b>GPG</b> do próprio arquivo <code>SHA256SUMS</code>. Conferir a assinatura contra a chave oficial do Kali garante que a lista de hashes veio da equipe do Kali, e não de quem trocou a página. O passo a passo está na documentação do Kali, em <a href="https://www.kali.org/docs/introduction/download-official-kali-linux-images/" rel="noopener noreferrer">Download Official Kali Linux Images</a>.</p></div>

<h2>Criar a máquina</h2>
<p><b>Se você escolheu a máquina pré-pronta:</b> descompacte o arquivo (as imagens do VirtualBox vêm em <code>.7z</code>). Abra o VirtualBox e use <b>Arquivo → Importar Appliance</b>, ou dê dois cliques no arquivo <code>.vbox</code> de dentro da pasta. A máquina aparece na lista, pronta para ligar.</p>
<p><b>Se você escolheu o instalador:</b> no VirtualBox, clique em <b>Novo</b>, dê um nome, escolha <i>Linux</i> e <i>Debian (64-bit)</i>, reserve pelo menos 2 GB de memória e 25 GB de disco, e aponte o disco de instalação para o arquivo ISO que você baixou. Ligue a máquina e siga o instalador.</p>

<h2>Primeiro login</h2>
<p>Na máquina pré-pronta, o usuário e a senha de fábrica são os mesmos:</p>
<pre class="saida">usuário: kali
senha:   kali</pre>
<div class="aviso"><p><b>Troque essa senha antes de qualquer outra coisa.</b> Todo mundo conhece <code>kali/kali</code>. Depois de entrar, rode <code>passwd</code> e defina uma senha sua.</p></div>

<h2>Atualizar</h2>
<p>Uma distribuição de segurança muda todo dia. Antes de usar, atualize a lista de pacotes e o sistema. O Kali usa o usuário comum <code>kali</code> com <code>sudo</code> para tarefas de administrador:</p>
<pre class="cmd"><span class="p">$</span> <b>sudo apt update</b> <i># baixa a lista de pacotes novos</i>
<span class="p">$</span> <b>sudo apt full-upgrade</b> -y <i># instala as atualizações</i></pre>
<p>A versão atual, no momento desta aula, é a <b>2026.4</b>. Você confere a sua com:</p>
<pre class="cmd"><span class="p">$</span> <b>cat</b> /etc/os-release</pre>
<pre class="saida">PRETTY_NAME="Kali GNU/Linux Rolling"
VERSION="2026.4"
VERSION_CODENAME=kali-rolling
ID=kali</pre>

<h2>Guarde o ponto de partida</h2>
<p>Com o sistema atualizado e a senha trocada, desligue a máquina e tire um instantâneo chamado <code>kali-limpo</code>, como na aula anterior. É a este ponto que você vai voltar sempre que quiser recomeçar.</p>

<details class="resp"><summary>Exercício: o hash do seu arquivo bate, mas a assinatura GPG não. Instala ou não?</summary><div class="corpo">
<p>Não. Um hash que bate só prova que o seu arquivo é idêntico ao que o arquivo <code>SHA256SUMS</code> descreve. Se a assinatura GPG desse arquivo de hashes não confere com a chave oficial do Kali, a própria lista de hashes pode ter sido trocada por um atacante, junto com o arquivo. Hash sem assinatura confiável prova integridade, não origem. Baixe de novo e confira a assinatura.</p>
</div></details>

<p class="fim">Fontes oficiais: <a href="https://www.kali.org/get-kali/" rel="noopener noreferrer">Baixar o Kali</a> · <a href="https://www.kali.org/docs/introduction/download-official-kali-linux-images/" rel="noopener noreferrer">Conferir a imagem</a> · <a href="https://www.kali.org/docs/virtualization/import-premade-virtualbox/" rel="noopener noreferrer">Importar a VM pré-pronta</a>. Próxima aula: <a href="#avancado-labrede">a rede isolada do laboratório</a>.</p>
`;
