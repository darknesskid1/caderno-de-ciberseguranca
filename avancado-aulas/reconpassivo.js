// Aula: reconhecimento passivo. Edite o HTML dentro das crases.
AVANCADO.textos.reconpassivo = String.raw`
<p class="meta"><span><b>Objetivo:</b> reunir informação sobre um alvo sem enviar um único pacote a ele.</span><span><b>Pré-requisito:</b> <a href="#avancado-labmetodo">Autorização e a lei</a>.</span><span><b>Tempo:</b> cerca de 30 min.</span></p>

<p>Todo trabalho começa olhando, não tocando. O <b>reconhecimento passivo</b> é descobrir o máximo sobre um alvo usando só fontes públicas, sem conectar ao sistema dele. É a fase mais segura, porque não deixa rastro no alvo, e muitas vezes a mais reveladora.</p>

<div class="aviso"><p><b>Passivo não é "sem regras".</b> Mesmo coletando só dados públicos, você lida com informação de pessoas reais, protegida pela LGPD, e continua dentro do escopo autorizado. Colete o que o trabalho pede, guarde com cuidado e não exponha ninguém.</p></div>

<h2>O que se procura</h2>
<p>Antes de varrer portas, você quer o mapa de fora:</p>
<ul>
<li><b>Domínios e subdomínios:</b> <code>empresa.com.br</code>, <code>vpn.empresa.com.br</code>, <code>webmail.empresa.com.br</code>. Cada subdomínio é uma porta de entrada possível.</li>
<li><b>Endereços de e-mail e nomes:</b> úteis para entender a organização e, numa auditoria, para testar phishing com autorização.</li>
<li><b>Tecnologias:</b> que servidor, que linguagem, que serviços na nuvem.</li>
<li><b>Vazamentos:</b> senhas expostas em vazamentos antigos, chaves esquecidas no GitHub, documentos com dados internos.</li>
</ul>

<h2>Onde procurar</h2>
<dl class="params">
<dt>whois</dt><dd>Dados de registro de um domínio: quem registrou, quando, e os servidores de nome. Comando: <code>whois empresa.com.br</code>.</dd>
<dt>DNS</dt><dd>Os registros do domínio apontam servidores, e-mail e subdomínios. É a próxima aula, <a href="#avancado-recondns">DNS por dentro</a>.</dd>
<dt>Transparência de certificados</dt><dd>Todo certificado HTTPS emitido fica em registros públicos. O site <a href="https://crt.sh/" rel="noopener noreferrer">crt.sh</a> revela subdomínios que a empresa nunca divulgou, só por terem um certificado.</dd>
<dt>Buscadores com operadores</dt><dd>Os "dorks": <code>site:empresa.com.br</code> lista o que o Google indexou; <code>site:empresa.com.br filetype:pdf</code> acha documentos; <code>intitle:"index of"</code> acha listagens de pasta abertas.</dd>
<dt>Shodan</dt><dd>Um buscador de dispositivos ligados à internet (<a href="https://www.shodan.io/" rel="noopener noreferrer">shodan.io</a>). Mostra serviços expostos sem você tocar neles, porque quem varreu foi o Shodan.</dd>
<dt>theHarvester</dt><dd>Ferramenta do Kali que junta e-mails, subdomínios e nomes de várias fontes de uma vez: <code>theHarvester -d empresa.com.br -b bing</code>.</dd>
<dt>Wayback Machine</dt><dd>O <a href="https://web.archive.org/" rel="noopener noreferrer">archive.org</a> guarda versões antigas de páginas, que às vezes expõem o que foi removido depois.</dd>
</dl>

<h2>Uma regra de ouro: metadado é informação</h2>
<p>Um PDF ou uma foto publicados pela empresa carregam metadados: o autor, o programa, às vezes o caminho de pasta interno e o nome de usuário de quem criou. Na Parte 8 você vai extrair isso com o <code>exiftool</code>. Aqui, basta saber que um documento público pode entregar um nome de usuário válido para a rede.</p>

<h2>O outro lado: o que a sua empresa expõe</h2>
<p>Quem defende faz o mesmo reconhecimento contra a própria organização, para saber o que está à mostra:</p>
<ul>
<li>Procurar os próprios subdomínios no crt.sh e desligar os que não deveriam existir.</li>
<li>Remover metadados de documentos antes de publicar.</li>
<li>Vasculhar o GitHub por chaves e senhas commitadas por engano.</li>
<li>Conferir no <a href="https://haveibeenpwned.com/" rel="noopener noreferrer">Have I Been Pwned</a> se e-mails corporativos apareceram em vazamentos.</li>
</ul>

<details class="resp"><summary>Exercício: por que o crt.sh encontra subdomínios que nem aparecem no site?</summary><div class="corpo">
<p>Porque, para ter HTTPS, cada subdomínio precisa de um certificado, e toda emissão de certificado é registrada em logs públicos de transparência (um mecanismo criado para flagrar certificados falsos). Então um <code>teste.empresa.com.br</code> ou um <code>vpn-antiga.empresa.com.br</code>, mesmo sem nenhum link apontando para ele, aparece no crt.sh no momento em que ganhou um certificado. É reconhecimento sem tocar no alvo: quem varreu os certificados foi o log público.</p>
</div></details>

<p class="fim">Fontes: <a href="https://osintframework.com/" rel="noopener noreferrer">OSINT Framework</a> · <a href="https://crt.sh/" rel="noopener noreferrer">crt.sh</a> · <a href="https://www.shodan.io/" rel="noopener noreferrer">Shodan</a>. Próxima aula: <a href="#avancado-recondns">DNS por dentro</a>.</p>
`;
