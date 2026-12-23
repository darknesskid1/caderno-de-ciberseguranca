// Aula: DNS no reconhecimento. Edite o HTML dentro das crases.
AVANCADO.textos.recondns = String.raw`
<p class="meta"><span><b>Objetivo:</b> consultar o DNS de um alvo e descobrir servidores, e-mail e subdomínios.</span><span><b>Pré-requisito:</b> <a href="fundamentos/redes-2/">Redes: nomes e DNS</a> ajuda.</span><span><b>Tempo:</b> cerca de 30 min.</span></p>

<p>O DNS é a agenda pública de um domínio. Consultá-lo é reconhecimento de baixo risco e alto retorno: sem tocar nos servidores do alvo, você descobre onde ficam o site, o e-mail e, com sorte, serviços que ninguém quis divulgar. A ferramenta é o <code>dig</code>.</p>
<p>As aulas abaixo usam um DNS montado no próprio laboratório, para o domínio fictício <code>empresa.lab</code>. Num trabalho real, você consultaria os servidores de nome do alvo, dentro do escopo autorizado.</p>

<h2>Os tipos de registro</h2>
<dl class="params">
<dt>A</dt><dd>Nome para endereço IPv4. O que responde "onde fica www.empresa.lab".</dd>
<dt>AAAA</dt><dd>O mesmo, para IPv6.</dd>
<dt>MX</dt><dd>Para onde vai o e-mail do domínio.</dd>
<dt>NS</dt><dd>Quais servidores de nome mandam no domínio.</dd>
<dt>TXT</dt><dd>Texto livre. Guarda SPF, DKIM e, às vezes, dados que entregam serviços usados.</dd>
<dt>CNAME</dt><dd>Um apelido que aponta para outro nome.</dd>
</dl>

<h2>dig: a consulta básica</h2>
<p>A forma é <code>dig &#64;servidor nome tipo</code>. Veja uma consulta real, pelo endereço de <code>www.empresa.lab</code>, só com a parte que interessa:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>dig</b> &#64;192.168.56.5 www.empresa.lab A</pre>
<pre class="saida">;; ANSWER SECTION:
www.empresa.lab.	0	IN	A	<mark>192.168.56.30</mark>

;; Query time: 0 msec
;; SERVER: 192.168.56.5#53(192.168.56.5) (UDP)</pre>
<p>A seção <b>ANSWER</b> é a resposta: o nome, o tempo de vida do registro (TTL), a classe (IN, internet), o tipo (A) e o valor. O rodapé diz qual servidor respondeu. Para ver só o valor, use <code>+short</code>:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>dig</b> &#64;192.168.56.5 empresa.lab MX <b>+short</b></pre>
<pre class="saida">10 mail.empresa.lab.</pre>
<p>O <code>10</code> é a prioridade do servidor de e-mail. E o TXT costuma revelar a política de e-mail (SPF):</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>dig</b> &#64;192.168.56.5 empresa.lab TXT +short</pre>
<pre class="saida">"v=spf1 mx -all"</pre>

<h2>Descobrir subdomínios por tentativa</h2>
<p>O DNS não entrega "a lista de todos os nomes". Mas você pode testar uma lista de nomes comuns e ver quais existem. É o que ferramentas como <code>dnsrecon</code>, <code>dnsenum</code> e <code>fierce</code> automatizam. Na mão, um laço simples já mostra a ideia:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>for</b> n <b>in</b> www loja intra vpn mail ftp teste; <b>do</b> dig &#64;192.168.56.5 $n.empresa.lab +short; <b>done</b></pre>
<pre class="saida">192.168.56.30     <i># www</i>
192.168.56.31     <i># loja</i>
192.168.56.20     <i># intra</i>
203.0.113.9       <i># vpn (fora da rede interna: um serviço na nuvem)</i>
192.168.56.20     <i># mail</i></pre>
<p>Repare no <code>vpn</code>, que aponta para um IP de fora: um serviço que o reconhecimento só revelou por causa do nome. Com <code>dnsrecon</code>, o mesmo sai pronto: <code>dnsrecon -d empresa.lab -D lista.txt -t brt</code>.</p>

<h2>Transferência de zona: o erro clássico</h2>
<p>Um servidor de nome mal configurado entrega a <b>zona inteira</b> a quem pedir, de uma vez. É a transferência de zona (AXFR). Quando funciona, é o melhor achado de reconhecimento possível; quase sempre, vem recusada, como deve ser:</p>
<pre class="cmd"><span class="p">kali@kali:~$</span> <b>dig</b> &#64;ns.empresa.lab empresa.lab <b>AXFR</b></pre>
<pre class="saida">; Transfer failed.</pre>
<p>Se em vez de "Transfer failed" aparecer a lista completa de registros, você encontrou uma falha de configuração para anotar no relatório.</p>

<h2>whois: quem registrou</h2>
<p>O <code>whois empresa.com.br</code> mostra os dados de registro do domínio: responsável, datas e servidores de nome. Para domínios <code>.br</code>, a fonte é o registro.br. É informação pública de registro, útil para confirmar que o domínio é mesmo do alvo do escopo.</p>

<h2>O outro lado</h2>
<p>Quem defende: limitar a transferência de zona aos servidores secundários autorizados, não publicar no DNS mais do que o necessário, e lembrar que todo nome com HTTPS já está exposto nos logs de certificado (aula anterior). O DNS é público por natureza; a defesa é não colocar nele pistas desnecessárias.</p>

<details class="resp"><summary>Exercício: o MX de um domínio aponta para um servidor de um grande provedor de e-mail. O que isso te diz?</summary><div class="corpo">
<p>Que a empresa provavelmente usa o e-mail hospedado nesse provedor (por exemplo, Google Workspace ou Microsoft 365), em vez de um servidor próprio. Isso muda o alvo: atacar o e-mail seria atacar o provedor (fora de escopo e inútil), e o esforço legítimo se desloca para phishing autorizado e para a configuração de SPF, DKIM e DMARC do domínio, que o TXT revela. Reconhecimento bem feito evita que você gaste tempo no alvo errado.</p>
</div></details>

<p class="fim">Fontes: <a href="https://www.rfc-editor.org/rfc/rfc1035.html" rel="noopener noreferrer">RFC 1035 (DNS)</a> · <a href="https://www.kali.org/tools/dnsrecon/" rel="noopener noreferrer">dnsrecon no Kali</a>. Próxima aula: <a href="#avancado-reconnmap">nmap: achar máquinas e portas</a>.</p>
`;
