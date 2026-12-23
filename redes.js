// Módulo Redes. Evidências reais, gravadas em 23/12/2026 em uma rede de laboratório isolada, com pessoas, senha e domínios fictícios.
// Os arquivos em laboratorio/ são as mesmas capturas, para abrir no Wireshark. Os números de quadro dos textos são os do arquivo.
// Aula: [título, mecanismo em HTML, pergunta do dia, [opções], índice certo, explicação, profundidade]
// profundidade: obj, antes, tempo, ex (evidência e passos [título, texto, de, até]), pr (exercícios) e fontes.
// Exercício: ops [[texto, retorno, 1 se certa]] ou certo [respostas aceitas] com dicas {resposta errada: retorno}.
TRILHA.splice(1,0,{
"id": "redes",
"nome": "Redes",
"nivel": "Básico",
"pre": "Segurança da informação ajuda, mas não é obrigatório.",
"desc": "Ler uma conexão real do primeiro byte ao parecer.",
"novo": 1,
"aulas": [
[
"Camadas: ler um quadro byte a byte",
"<p>Uma placa de rede não entrega “uma página”. Ela entrega uma sequência de bytes. Quem dá sentido a eles são os <b>cabeçalhos</b>, e cada cabeçalho foi escrito por uma camada, para ser lido pela mesma camada do outro lado.</p>\n<p>No envio, cada camada acrescenta o seu cabeçalho na frente do que recebeu. Isso se chama <b>encapsulamento</b>. Um pedido HTTP de 84 bytes virou, na captura desta aula, um quadro de 150:</p>\n<table><thead><tr><th>Camada</th><th>O que acrescenta</th><th>Bytes</th><th>Quem lê</th></tr></thead><tbody><tr><td>Aplicação (HTTP)</td><td>o pedido em si</td><td>84</td><td>o servidor web</td></tr><tr><td>Transporte (TCP)</td><td>portas, sequência, sinalizadores</td><td>+ 32</td><td>o sistema de cada ponta</td></tr><tr><td>Rede (IP)</td><td>endereços IP, TTL</td><td>+ 20</td><td>cada roteador</td></tr><tr><td>Enlace (Ethernet)</td><td>endereços MAC</td><td>+ 14</td><td>o vizinho na rede local</td></tr></tbody></table>\n<p><b>O que muda no caminho.</b> A cada roteador, o cabeçalho Ethernet é descartado e refeito, porque o MAC só vale até o próximo vizinho. O IP segue até o destino, com o TTL reduzido em 1 a cada roteador. Se houver NAT, o IP e a porta também podem ser trocados.</p>\n<p><b>OSI ou TCP/IP?</b> O OSI tem sete camadas e serve de vocabulário: “camada 3”, “camada 7”. A pilha da internet, descrita na RFC 1122, tem quatro. Sessão e apresentação, do OSI, não aparecem como cabeçalhos separados nesta captura.</p>\n<p><b>Por que isso importa para a defesa.</b> Um controle só decide com base no que ele lê. Um filtro de pacotes simples vê IP e porta. Ele não sabe se dentro da porta 443 há um site ou o tráfego de um programa malicioso.</p>",
"Um firewall bloqueia a porta TCP 23. Em qual camada está essa informação de porta?",
[
"Enlace",
"Rede",
"Transporte"
],
2,
"Portas identificam serviços na camada de transporte.",
{
"obj": "Separar os cabeçalhos de um quadro capturado e dizer, camada por camada, de onde ele vem e para onde vai.",
"antes": "Um byte são dois dígitos hexadecimais. 0x10 em decimal é 16.",
"tempo": "25 min",
"ex": {
"t": "Um pedido HTTP, sem ajuda do Wireshark",
"d": "Este é o quadro 12 do arquivo de captura das aulas. Leia sempre da esquerda para a direita: o tipo de cada cabeçalho diz qual é o próximo.",
"ev": {
"hex": "021a4b000001021a4b00001708004500008893d4400040069fd1c0a80a17cb00710ae5c0005004c2930f94afec688018003fea8f00000101080a7ed0a60ae509d23b474554202f20485454502f312e310d0a486f73743a20706f6e746f2e656d70726573612e6578616d706c650d0a557365722d4167656e743a206375726c2f382e352e300d0a4163636570743a202a2f2a0d0a0d0a"
},
"passos": [
[
"Para quem é, neste trecho da rede",
"Os 6 primeiros bytes são o MAC de destino: <code>02:1a:4b:00:00:01</code>. É o roteador da rede local, e não o servidor. O quadro só precisa chegar ao próximo vizinho.",
0,
5
],
[
"Quem enviou e o que vem depois",
"Mais 6 bytes com o MAC de origem, <code>…:17</code>, e 2 com o tipo. <code>0800</code> significa IPv4. Se fosse <code>0806</code>, seria ARP.",
6,
13
],
[
"Onde termina o cabeçalho IP",
"<code>45</code> são dois campos: versão 4 e tamanho 5. O tamanho é contado em palavras de 4 bytes, então 5 × 4 = 20 bytes. O cabeçalho IP vai da posição 14 até a 33.",
14,
14
],
[
"TTL e protocolo",
"<code>40</code> é 64 em decimal: nenhum roteador reduziu ainda, então a captura foi feita junto de quem enviou. <code>06</code> diz que dentro vem TCP. UDP seria <code>11</code>, que é 17.",
22,
23
],
[
"Os endereços IP",
"<code>c0 a8 0a 17</code> é 192.168.10.23, a origem. <code>cb 00 71 0a</code> é 203.0.113.10, o destino. Compare com o passo 1: o MAC é do roteador, e o IP já é do servidor.",
26,
33
],
[
"As portas",
"<code>e5 c0</code> é 58816, porta temporária do cliente. <code>00 50</code> é 80, a porta do serviço HTTP. Conta: 0x50 = 5 × 16 + 0.",
34,
37
],
[
"Onde termina o cabeçalho TCP",
"O primeiro dígito de <code>80</code> é o tamanho: 8 × 4 = 32 bytes. São 20 fixos mais 12 de opções. <code>18</code> são os sinalizadores PSH e ACK.",
46,
47
],
[
"O conteúdo",
"14 + 20 + 32 = 66. A partir da posição 66, <code>47 45 54</code> é “GET” em ASCII. Tudo dali em diante é o pedido, legível para quem estiver no caminho.",
66,
149
]
]
},
"pr": [
{
"q": "Este é outro quadro do mesmo computador. Qual é a porta de destino, em decimal?",
"certo": [
"443"
],
"dicas": {
"01bb": "Esses são os bytes certos. Falta converter: 0x01bb = 1 × 256 + 187.",
"44654": "Essa é a porta de origem. No TCP, a origem vem primeiro, nos bytes 34 e 35.",
"80": "80 era a porta do exemplo. Olhe os bytes 36 e 37 deste quadro.",
"187": "Você converteu só o segundo byte, bb. Some 0x01 × 256."
},
"padrao": "Refaça o caminho: 14 bytes de Ethernet, 20 de IP. As portas começam na posição 34: dois bytes de origem e dois de destino.",
"w": "Bytes 36 e 37: 01 bb = 256 + 187 = 443, a porta do HTTPS.",
"ph": "número da porta",
"ev": {
"hex": "021a4b000001021a4b00001708004500003c6b4640004006c8abc0a80a17cb00710aae6e01bb770c4e1500000000a002faf051290000020405b40402080a5abb2512000000000103030a"
}
},
{
"q": "Em outro pacote, o cabeçalho IP começa com o byte 46. Quantos bytes tem esse cabeçalho?",
"certo": [
"24",
"24bytes"
],
"dicas": {
"6": "6 é o valor do campo, contado em palavras de 4 bytes. Falta multiplicar.",
"20": "20 é o tamanho quando o campo vale 5, como no exemplo. Aqui ele vale 6.",
"46": "46 são dois campos em um byte: versão 4 e tamanho 6.",
"184": "Só o segundo dígito é o tamanho. O 4 é a versão."
},
"padrao": "Separe os dois dígitos: o primeiro é a versão, o segundo é o tamanho em palavras de 4 bytes.",
"w": "6 × 4 = 24. Os 4 bytes a mais são opções. Quem supõe sempre 20 passa a ler as portas no lugar errado.",
"ph": "bytes"
},
{
"q": "O mesmo pedido do exemplo é capturado na placa do servidor, depois de um roteador sem NAT. O que estará diferente?",
"ops": [
[
"O IP de origem, que passa a ser o do roteador",
"Isso acontece quando há NAT. O enunciado diz que não há. O roteador comum encaminha o pacote mantendo a origem."
],
[
"Os dois MACs e o TTL",
"O roteador refaz o cabeçalho Ethernet e reduz o TTL de 64 para 63. IPs, portas e conteúdo chegam iguais.",
1
],
[
"A porta de destino, que o roteador escolhe",
"O roteador não altera a porta quando só encaminha. Ela pertence à camada de transporte, que é assunto das duas pontas."
],
[
"Nada, porque o pacote é o mesmo",
"O pacote IP é quase o mesmo, mas o quadro que o carrega é outro. E o TTL muda a cada roteador."
]
]
},
{
"q": "O firewall da empresa só libera saída para a porta 443. Um programa malicioso fala com o servidor dele por HTTPS e passa. Por quê?",
"ops": [
[
"O TLS impede que o firewall leia o número da porta",
"A porta fica no cabeçalho TCP, fora da parte cifrada. O firewall a lê normalmente, e foi por ela que liberou."
],
[
"O firewall está com defeito, pois deveria bloquear",
"Ele cumpriu a regra. O erro é esperar que uma regra de porta reconheça a intenção do programa."
],
[
"O programa usou UDP, que não passa por firewall",
"Firewalls também filtram UDP. E o enunciado diz que o tráfego é HTTPS na porta permitida."
],
[
"O filtro decide pela camada de transporte, e o disfarce está na de aplicação",
"Para esse filtro, os dois tráfegos são iguais: TCP, porta 443. Perceber a diferença exige outro dado, como o destino, o nome consultado no DNS ou o comportamento da máquina.",
1
]
]
}
],
"fontes": [
[
"RFC 1122, as camadas da internet",
"https://www.rfc-editor.org/rfc/rfc1122.html"
],
[
"RFC 791, IPv4",
"https://www.rfc-editor.org/rfc/rfc791.html"
],
[
"RFC 9293, TCP",
"https://www.rfc-editor.org/rfc/rfc9293.html"
],
[
"Guia do Wireshark, em inglês",
"https://www.wireshark.org/docs/wsug_html_chunked/"
]
],
"nota": "Captura feita em laboratório próprio, com nomes fictícios. <a href=\"laboratorio/redes-aulas.pcap\" download>Baixe o arquivo</a> e siga no Wireshark."
}
],
[
"Endereços, sub-redes e ARP",
"<p>Antes de enviar qualquer coisa, o computador responde a uma pergunta: <b>o destino está na minha rede?</b> Se estiver, ele entrega direto. Se não, entrega ao roteador. Quem decide é a máscara.</p>\n<p>A máscara diz quantos bits do endereço identificam a rede. Em /26, são 26 bits de rede e 6 de máquina. A conta é um E lógico, bit a bit, entre o endereço e a máscara. Só o último octeto dá trabalho:</p>\n<pre class=\"conta\">192.168.10.23   último octeto  00|010111\nmáscara /26     último octeto  11|000000   (192)\nrede                           00|000000   192.168.10.0\nbroadcast                      00|111111   192.168.10.63\n\n192.168.10.77   último octeto  01|001101   outra rede: 192.168.10.64</pre>\n<p>Os 6 bits que sobram dão 64 endereços. Tirando o da rede e o de broadcast, ficam 62 para máquinas. Um atalho: 256 − 192 = 64, então as redes /26 começam em 0, 64, 128 e 192.</p>\n<p><b>Do IP para o MAC.</b> Decidido o próximo vizinho, falta o MAC dele. O <b>ARP</b> pergunta a todos na rede local: “quem tem este IP?”. O dono responde, e o resultado fica guardado por um tempo na tabela ARP.</p>\n<p><b>O ponto fraco.</b> O ARP não tem como provar que a resposta veio do dono do IP. Muitos sistemas atualizam a tabela até com uma resposta que não pediram. Quem está na mesma rede pode se anunciar como o roteador e receber o tráfego dos outros. É o ARP spoofing.</p>\n<p><b>Como se defende.</b> O switch pode conferir cada resposta ARP com a lista de endereços entregues pelo DHCP (inspeção dinâmica de ARP). Separar redes reduz quem alcança quem. E o TLS protege o conteúdo mesmo se o desvio acontecer.</p>",
"Quantos endereços usáveis há, em geral, em uma rede /26?",
[
"62",
"64",
"126"
],
0,
"Sobram 6 bits: 64 endereços. Descontando rede e broadcast, restam 62.",
{
"obj": "Calcular se um destino é local, prever o MAC que vai no quadro e reconhecer uma tabela ARP que merece investigação.",
"antes": "Aula 1: a diferença entre endereço MAC e endereço IP em um quadro.",
"tempo": "30 min",
"ex": {
"t": "Dois pings, dois caminhos",
"d": "O computador 192.168.10.23/24 faz um ping para um colega de rede e outro para um servidor de fora. Os MACs aparecem só com o final. Quadros 1 a 8 da captura das aulas.",
"ev": {
"linhas": [
" 1   0.0000  :17 > todos                                ARP     Who has 192.168.10.40? Tell 192.168.10.23",
" 2   0.0000  :28 > :17                                  ARP     192.168.10.40 is at 02:1a:4b:00:00:28",
" 3   0.0000  :17 > :28    192.168.10.23 > 192.168.10.40 ICMP    Echo (ping) request",
" 4   0.0003  :28 > :17    192.168.10.40 > 192.168.10.23 ICMP    Echo (ping) reply  ",
" 5   0.3056  :17 > todos                                ARP     Who has 192.168.10.1? Tell 192.168.10.23",
" 6   0.3056  :01 > :17                                  ARP     192.168.10.1 is at 02:1a:4b:00:00:01",
" 7   0.3056  :17 > :01    192.168.10.23 > 203.0.113.10  ICMP    Echo (ping) request",
" 8   0.3058  :01 > :17    203.0.113.10  > 192.168.10.23 ICMP    Echo (ping) reply  "
],
"cab": "Nº   tempo    MAC de > para  IP de > para"
},
"passos": [
[
"Primeiro destino: 192.168.10.40",
"Com /24, a rede vai de 192.168.10.0 a 192.168.10.255. O .40 está dentro. A entrega é direta, então falta o MAC do próprio .40.",
0,
0
],
[
"O dono responde",
"<code>02:1a:4b:00:00:28</code>. Só quem tem o IP deveria responder, mas nada no protocolo obriga isso.",
1,
1
],
[
"O ping vai direto",
"No quadro 3, o MAC de destino é :28 e o IP é .40. Os dois são da mesma máquina.",
2,
3
],
[
"Segundo destino: 203.0.113.10",
"Está fora da /24. O computador não pergunta pelo MAC do servidor. Ele pergunta pelo roteador, 192.168.10.1.",
4,
5
],
[
"MAC de um, IP de outro",
"No quadro 7, o MAC é do roteador (:01) e o IP é do servidor. É o normal para tudo o que sai da rede.",
6,
6
],
[
"A volta também passa pelo roteador",
"A resposta tem o IP do servidor, mas chega com o MAC :01. Por isso, dentro da rede local você nunca vê o MAC de um site.",
7,
7
]
]
},
"pr": [
{
"q": "Um computador tem o endereço 172.16.5.200/26. Qual é o endereço da rede?",
"certo": [
"172.16.5.192",
"172.16.5.192/26"
],
"dicas": {
"172.16.5.0": "Essa seria a rede com /24. Com /26, dois bits do último octeto também são da rede.",
"172.16.5.128": "Essa seria a rede com /25. Falta um bit: 200 em binário começa com 11.",
"172.16.5.200": "Esse é o endereço da máquina. Zere os 6 bits finais.",
"172.16.5.64": "As redes /26 começam em 0, 64, 128 e 192. Em qual faixa está o 200?",
"172.16.5.255": "Esse é o broadcast da faixa. A rede é o primeiro endereço dela."
},
"padrao": "As redes /26 começam em 0, 64, 128 e 192 no último octeto. Veja em qual faixa o 200 cai.",
"w": "200 = 11|001000. Mantendo os dois primeiros bits: 11|000000 = 192. A faixa vai de .192 a .255.",
"ph": "0.0.0.0"
},
{
"q": "Um setor precisa de 25 máquinas na mesma rede. Qual é a menor rede que atende? Responda só com o número depois da barra.",
"certo": [
"27",
"/27"
],
"dicas": {
"28": "Uma /28 tem 4 bits de máquina: 16 endereços, 14 usáveis. Não cabem 25.",
"/28": "Uma /28 tem 4 bits de máquina: 16 endereços, 14 usáveis. Não cabem 25.",
"26": "Atende, com 62 usáveis, mas não é a menor. Teste com um bit a menos.",
"/26": "Atende, com 62 usáveis, mas não é a menor. Teste com um bit a menos.",
"24": "Atende, mas sobram mais de 200 endereços. Quanto maior a rede, mais máquinas se alcançam sem passar por um filtro.",
"25": "25 é o número de máquinas. Uma /25 teria 126 usáveis, bem mais que o necessário."
},
"padrao": "Procure quantos bits de máquina dão pelo menos 25 + 2 endereços. Depois subtraia de 32.",
"w": "5 bits dão 32 endereços, 30 usáveis. 32 − 5 = 27. O roteador também gasta um deles, e ainda cabe.",
"ph": "barra"
},
{
"q": "O computador 10.0.8.14/23 vai enviar um pacote a 10.0.9.200. Por qual MAC ele pergunta?",
"ops": [
[
"Pelo de 10.0.9.200, porque está na mesma rede",
"A /23 junta dois blocos: de 10.0.8.0 a 10.0.9.255. O destino é local, e o roteador não participa.",
1
],
[
"Pelo do roteador, porque o terceiro octeto é diferente",
"O octeto não define a rede, a máscara define. Com /23, o último bit do terceiro octeto pertence à máquina."
],
[
"Por nenhum, porque endereços 10.x não usam ARP",
"Faixa privada não muda o funcionamento. Em Ethernet com IPv4, a entrega local depende do ARP."
],
[
"Pelos dois, e usa o que responder primeiro",
"A decisão vem antes do ARP. O computador já sabe, pela máscara, se o próximo vizinho é o destino ou o roteador."
]
]
},
{
"q": "Em um computador da rede, a tabela ARP está assim. O roteador é 192.168.10.1. Qual é a melhor leitura?",
"ops": [
[
"Está provado que o .40 é um invasor",
"Falta excluir outras causas: um equipamento com dois IPs, por exemplo. E, se for ataque, o .40 pode ser uma máquina comprometida, com o dono sem saber."
],
[
"É normal, porque o MAC se repete dentro da rede",
"Cada interface deve ter o seu. Dois IPs com o mesmo MAC pedem explicação, ainda mais quando um deles é o roteador."
],
[
"Um só equipamento responde pelos dois IPs. Confira o MAC verdadeiro do roteador",
"É um indício forte de desvio, mas ainda não é prova. Compare com o MAC registrado no inventário ou visto no próprio roteador e veja desde quando mudou.",
1
],
[
"A tabela está corrompida. Basta apagá-la",
"Apagar elimina o indício e não resolve: se houver desvio, a próxima resposta falsa refaz a entrada. Registre antes."
]
],
"ev": {
"linhas": [
"$ ip neigh",
"192.168.10.1  dev eth0 lladdr 02:1a:4b:00:00:28 REACHABLE",
"192.168.10.40 dev eth0 lladdr 02:1a:4b:00:00:28 STALE"
]
}
}
],
"fontes": [
[
"RFC 826, ARP",
"https://www.rfc-editor.org/rfc/rfc826.html"
],
[
"RFC 4632, notação com barra (CIDR)",
"https://www.rfc-editor.org/rfc/rfc4632.html"
],
[
"RFC 1918, faixas privadas",
"https://www.rfc-editor.org/rfc/rfc1918.html"
],
[
"MITRE ATT&CK T1557.002, ARP Cache Poisoning",
"https://attack.mitre.org/techniques/T1557/002/"
]
],
"nota": "Captura feita em laboratório próprio, com nomes fictícios. <a href=\"laboratorio/redes-aulas.pcap\" download>Baixe o arquivo</a> e siga no Wireshark."
}
],
[
"TCP, UDP e o estado de uma porta",
"<p>O IP leva pacotes, mas não garante entrega nem ordem. O <b>TCP</b> resolve isso numerando cada byte. Cada lado escolhe um número inicial, e o outro confirma dizendo <b>qual byte espera a seguir</b>.</p>\n<p><b>A abertura.</b> O cliente manda SYN com o seu número inicial, <i>x</i>. O servidor responde SYN-ACK: o número dele, <i>y</i>, e a confirmação <i>x</i> + 1. O cliente confirma <i>y</i> + 1. O SYN não leva dados, mas gasta um número. É daí que vem o “mais um”.</p>\n<p>A resposta ao primeiro SYN revela o estado da porta:</p>\n<table><thead><tr><th>Resposta ao SYN</th><th>Estado</th><th>O que costuma significar</th></tr></thead><tbody><tr><td>SYN-ACK</td><td>aberta</td><td>há um programa escutando</td></tr><tr><td>RST</td><td>fechada</td><td>a máquina respondeu, mas nada escuta ali</td></tr><tr><td>silêncio</td><td>filtrada</td><td>alguém no caminho descartou, ou a máquina não existe</td></tr></tbody></table>\n<p>Sem resposta, o sistema tenta de novo, com espera que cresce. Por isso o usuário descreve os dois defeitos de jeitos diferentes: “deu erro na hora” é porta fechada, e “fica carregando” é porta filtrada.</p>\n<p><b>UDP.</b> Não há abertura nem confirmação. Um serviço UDP que não entende a mensagem pode ficar calado. Porta fechada costuma gerar um aviso ICMP, que muitos firewalls bloqueiam. No UDP, silêncio não permite concluir quase nada.</p>\n<p><b>Para a defesa.</b> Uma conexão normal tem abertura, dados e encerramento. Muitas aberturas para portas diferentes, sem dados, formam o desenho de uma varredura.</p>",
"Qual é a ordem de abertura de uma conexão TCP?",
[
"ACK, SYN, SYN-ACK",
"SYN, SYN-ACK, ACK",
"SYN, ACK, SYN-ACK"
],
1,
"O cliente pede com SYN, o servidor responde com SYN-ACK, e o cliente confirma com ACK.",
{
"obj": "Dizer, pela captura, se uma porta está aberta, fechada ou filtrada, e a quem encaminhar o problema.",
"antes": "Aula 1: onde ficam as portas. Aula 2: por que o pacote sai pelo roteador.",
"tempo": "30 min",
"ex": {
"t": "Três portas do mesmo servidor",
"d": "O computador tenta abrir conexão com as portas 443, 8080 e 3306. Quadros 19 a 33 da captura das aulas. O Wireshark mostra os números de sequência a partir de zero, para facilitar.",
"ev": {
"linhas": [
"19  2.401351  192.168.10.23 > 203.0.113.10  TCP     44654 > 443 [SYN] Seq=0 Len=0",
"20  2.401404  203.0.113.10  > 192.168.10.23 TCP     443 > 44654 [SYN, ACK] Seq=0 Ack=1 Len=0",
"21  2.401420  192.168.10.23 > 203.0.113.10  TCP     44654 > 443 [ACK] Seq=1 Ack=1 Len=0",
"22  2.401483  192.168.10.23 > 203.0.113.10  TCP     44654 > 443 [FIN, ACK] Seq=1 Ack=1 Len=0",
"23  2.401638  203.0.113.10  > 192.168.10.23 TCP     443 > 44654 [FIN, ACK] Seq=1 Ack=2 Len=0",
"24  2.401649  192.168.10.23 > 203.0.113.10  TCP     44654 > 443 [ACK] Seq=2 Ack=2 Len=0",
"25  2.405561  192.168.10.23 > 203.0.113.10  TCP     45446 > 8080 [SYN] Seq=0 Len=0",
"26  2.405592  203.0.113.10  > 192.168.10.23 TCP     8080 > 45446 [RST, ACK] Seq=1 Ack=1 Len=0",
"27  2.411395  192.168.10.23 > 203.0.113.10  TCP     47252 > 3306 [SYN] Seq=0 Len=0",
"28  3.413996  192.168.10.23 > 203.0.113.10  TCP     [TCP Retransmission] 47252 > 3306 [SYN] Seq=0 Len=0",
"29  4.437974  192.168.10.23 > 203.0.113.10  TCP     [TCP Retransmission] 47252 > 3306 [SYN] Seq=0 Len=0",
"30  5.462000  192.168.10.23 > 203.0.113.10  TCP     [TCP Retransmission] 47252 > 3306 [SYN] Seq=0 Len=0",
"31  6.486022  192.168.10.23 > 203.0.113.10  TCP     [TCP Retransmission] 47252 > 3306 [SYN] Seq=0 Len=0",
"32  7.510001  192.168.10.23 > 203.0.113.10  TCP     [TCP Retransmission] 47252 > 3306 [SYN] Seq=0 Len=0",
"33  9.526005  192.168.10.23 > 203.0.113.10  TCP     [TCP Retransmission] 47252 > 3306 [SYN] Seq=0 Len=0"
],
"cab": " Nº tempo (s)  IP de         > para          protocolo e resumo"
},
"passos": [
[
"Porta 443: resposta completa",
"SYN, SYN-ACK, ACK, em menos de um décimo de milissegundo. A confirmação é Ack=1: o servidor recebeu o SYN, que valia 0, e espera o byte 1. Porta <b>aberta</b>.",
0,
2
],
[
"Encerramento normal",
"Cada lado avisa com FIN e recebe confirmação. O FIN também gasta um número. Não houve dados, porque o teste só abria e fechava.",
3,
5
],
[
"Porta 8080: recusa imediata",
"A resposta é RST, em 31 microssegundos. A máquina está ligada, o caminho funciona e nada escuta na 8080. Porta <b>fechada</b>.",
6,
7
],
[
"Porta 3306: silêncio",
"Não há resposta nenhuma. O servidor é o mesmo que acabou de responder, então ele não está fora do ar. Algo no caminho descarta. Porta <b>filtrada</b>.",
8,
8
],
[
"O sistema insiste",
"As novas tentativas saem com cerca de 1 segundo entre elas, e a última depois de 2. O espaço vai dobrando. Os tempos exatos variam: este Linux faz algumas tentativas de 1 em 1 segundo antes de dobrar.",
9,
14
],
[
"A conclusão que cabe",
"8080: falar com quem cuida do serviço. 3306: falar com quem cuida do firewall. Um banco de dados filtrado para as estações costuma ser intencional, então pergunte antes de pedir a liberação.",
6,
14
]
]
},
"pr": [
{
"q": "Um cliente envia SYN com número de sequência 4000. Qual número de confirmação vem no SYN-ACK?",
"certo": [
"4001"
],
"dicas": {
"4000": "4000 é o que chegou. A confirmação diz o que se espera a seguir.",
"1": "O 1 aparece no Wireshark porque ele mostra números relativos. Aqui, o inicial é 4000.",
"4002": "O SYN gasta só um número."
},
"padrao": "A confirmação é o próximo número esperado, e o SYN gasta um.",
"w": "4000 + 1. A confirmação sempre indica o próximo byte esperado.",
"ph": "número"
},
{
"q": "Chamado: “O sistema de relatórios não abre, dá erro na hora”. A captura mostra SYN para a porta 8080 e RST em seguida. Qual é o primeiro passo?",
"ops": [
[
"Pedir a liberação da porta no firewall",
"Um firewall que descarta deixa silêncio. Alguns são configurados para recusar com RST, então a hipótese existe, mas vem depois da mais simples."
],
[
"Trocar o cabo de rede do usuário",
"Houve ida e volta de pacotes. A rede entre os dois funciona."
],
[
"Reiniciar o roteador, porque houve perda de pacotes",
"Não houve perda. Perda apareceria como repetição do SYN, sem resposta."
],
[
"Verificar se o serviço está rodando e em qual porta escuta",
"A resposta imediata mostra que a máquina está ligada e acessível. O mais provável é o serviço parado ou em outra porta. No servidor, use ss -tulpn.",
1
]
]
},
{
"q": "Estes quadros foram vistos na rede local em menos de um milissegundo. O que descreve melhor o que o 192.168.10.40 fez?",
"ops": [
[
"Um navegador abrindo várias páginas ao mesmo tempo",
"O navegador completaria a abertura e trocaria dados. Também não testaria as portas 21, 23 e 445."
],
[
"Uma varredura: testou dez portas e encontrou três abertas",
"São dez portas em sequência, sempre da porta de origem 43269. Quando recebe SYN-ACK (80, 443 e 8443), ele derruba com RST, sem trocar dados. Pode ser um inventário autorizado: confira antes de tratar como ataque.",
1
],
[
"Um ataque que derrubou sete serviços do servidor",
"RST como resposta a SYN só diz que nada escutava ali. Dez pacotes não derrubam sete serviços."
],
[
"O servidor atacando o computador .40",
"Veja quem manda o SYN: sempre o .40. O servidor só responde."
]
],
"ev": {
"linhas": [
"57 93.018545  192.168.10.40 > 203.0.113.10  TCP     43269 > 21 [SYN] Seq=0 Len=0",
"58 93.018597  203.0.113.10  > 192.168.10.40 TCP     21 > 43269 [RST, ACK] Seq=1 Ack=1 Len=0",
"59 93.018601  192.168.10.40 > 203.0.113.10  TCP     43269 > 22 [SYN] Seq=0 Len=0",
"60 93.018605  203.0.113.10  > 192.168.10.40 TCP     22 > 43269 [RST, ACK] Seq=1 Ack=1 Len=0",
"61 93.018606  192.168.10.40 > 203.0.113.10  TCP     43269 > 23 [SYN] Seq=0 Len=0",
"62 93.018608  203.0.113.10  > 192.168.10.40 TCP     23 > 43269 [RST, ACK] Seq=1 Ack=1 Len=0",
"63 93.018609  192.168.10.40 > 203.0.113.10  TCP     43269 > 25 [SYN] Seq=0 Len=0",
"64 93.018612  203.0.113.10  > 192.168.10.40 TCP     25 > 43269 [RST, ACK] Seq=1 Ack=1 Len=0",
"65 93.018613  192.168.10.40 > 203.0.113.10  TCP     43269 > 80 [SYN] Seq=0 Len=0",
"66 93.018628  203.0.113.10  > 192.168.10.40 TCP     80 > 43269 [SYN, ACK] Seq=0 Ack=1 Len=0",
"67 93.018629  192.168.10.40 > 203.0.113.10  TCP     43269 > 80 [RST] Seq=1 Len=0",
"68 93.018633  192.168.10.40 > 203.0.113.10  TCP     43269 > 110 [SYN] Seq=0 Len=0",
"69 93.018635  203.0.113.10  > 192.168.10.40 TCP     110 > 43269 [RST, ACK] Seq=1 Ack=1 Len=0",
"70 93.018636  192.168.10.40 > 203.0.113.10  TCP     43269 > 443 [SYN] Seq=0 Len=0",
"71 93.018640  203.0.113.10  > 192.168.10.40 TCP     443 > 43269 [SYN, ACK] Seq=0 Ack=1 Len=0",
"72 93.018641  192.168.10.40 > 203.0.113.10  TCP     43269 > 443 [RST] Seq=1 Len=0",
"73 93.018642  192.168.10.40 > 203.0.113.10  TCP     43269 > 445 [SYN] Seq=0 Len=0",
"74 93.018645  203.0.113.10  > 192.168.10.40 TCP     445 > 43269 [RST, ACK] Seq=1 Ack=1 Len=0",
"75 93.018646  192.168.10.40 > 203.0.113.10  TCP     43269 > 8080 [SYN] Seq=0 Len=0",
"76 93.018648  203.0.113.10  > 192.168.10.40 TCP     8080 > 43269 [RST, ACK] Seq=1 Ack=1 Len=0",
"77 93.018649  192.168.10.40 > 203.0.113.10  TCP     43269 > 8443 [SYN] Seq=0 Len=0",
"78 93.018653  203.0.113.10  > 192.168.10.40 TCP     8443 > 43269 [SYN, ACK] Seq=0 Ack=1 Len=0",
"79 93.018654  192.168.10.40 > 203.0.113.10  TCP     43269 > 8443 [RST] Seq=1 Len=0"
],
"cab": " Nº tempo (s)  IP de         > para          protocolo e resumo"
}
},
{
"q": "Você testa a porta UDP 161 de um equipamento e não recebe resposta. O que dá para concluir?",
"ops": [
[
"A porta está fechada",
"Porta UDP fechada costuma responder com um aviso ICMP. A falta do aviso não confirma isso."
],
[
"A porta está aberta",
"É possível, porque o serviço pode ignorar mensagens que não entende. Mas um firewall que descarta produz o mesmo silêncio."
],
[
"Pouco: pode estar aberta, filtrada, ou o pacote se perdeu",
"Sem abertura de conexão, o silêncio é ambíguo. O nmap chama esse estado de open|filtered. Para decidir, envie um pedido válido do protocolo ou olhe o próprio equipamento.",
1
],
[
"O equipamento está desligado",
"Pode ser, mas é só uma das hipóteses. Um ping ou um teste em outra porta ajudaria a separar."
]
]
}
],
"fontes": [
[
"RFC 9293, TCP, versão atual",
"https://www.rfc-editor.org/rfc/rfc9293.html"
],
[
"RFC 6298, tempo de retransmissão",
"https://www.rfc-editor.org/rfc/rfc6298.html"
],
[
"RFC 768, UDP",
"https://www.rfc-editor.org/rfc/rfc768.html"
],
[
"Estados de porta no manual do nmap",
"https://nmap.org/book/man-port-scanning-basics.html"
],
[
"MITRE ATT&CK T1046, Network Service Discovery",
"https://attack.mitre.org/techniques/T1046/"
]
],
"nota": "Captura feita em laboratório próprio, com nomes fictícios. <a href=\"laboratorio/redes-aulas.pcap\" download>Baixe o arquivo</a> e siga no Wireshark."
}
],
[
"DNS, TLS e HTTP: o que fica visível",
"<p>Abrir um site envolve pelo menos três conversas. O <b>DNS</b> transforma o nome em endereço. O <b>TLS</b> confirma com quem se fala e combina as chaves. O <b>HTTP</b> leva o pedido e a resposta. Saber qual delas é legível no caminho é a base para avaliar uma exposição.</p>\n<p><b>O que o navegador confere no certificado.</b></p>\n<ul><li><b>Cadeia:</b> foi assinado por uma autoridade em que o sistema confia?</li><li><b>Nome:</b> o nome acessado está na lista de nomes do certificado?</li><li><b>Validade:</b> a data de hoje está dentro do prazo?</li></ul>\n<p>O servidor também precisa provar que tem a chave privada daquele certificado. Se tudo passa, você fala com quem controla aquele nome. Isso não diz se o dono é honesto: um site falso obtém certificado válido para o próprio domínio.</p>\n<p><b>O que continua visível com HTTPS.</b></p>\n<table><thead><tr><th>Quem está no caminho vê</th><th>HTTP</th><th>HTTPS, TLS 1.3</th></tr></thead><tbody><tr><td>IP, porta, horário e volume</td><td>sim</td><td>sim</td></tr><tr><td>Nome do site</td><td>sim</td><td>em geral sim: DNS comum e campo SNI</td></tr><tr><td>Página, senha, cookies</td><td>sim</td><td>não</td></tr><tr><td>Certificado do servidor</td><td>não há</td><td>não, vai cifrado</td></tr></tbody></table>\n<p>O <b>SNI</b> é o nome do site enviado no início do TLS, para o servidor escolher o certificado. Ele vai aberto. O DNS cifrado e o ECH, padronizado na RFC 9849 em 2026, servem para esconder o nome, mas dependem do navegador, do DNS e do site.</p>",
"Uma loja falsa usa HTTPS. O que isso prova?",
[
"Que a loja foi verificada pelo governo",
"Que os produtos são verdadeiros",
"Que a conexão com aquele domínio é cifrada"
],
2,
"O TLS protege o caminho e valida o domínio. A honestidade do site é outra questão.",
{
"obj": "Listar o que um observador da rede aprende em uma conexão e interpretar uma falha de certificado.",
"antes": "Aula 3: a abertura do TCP. Ajuda conhecer a diferença entre chave pública e privada.",
"tempo": "30 min",
"ex": {
"t": "Uma visita por HTTPS, vista de fora",
"d": "O computador abre https://ponto.empresa.example. Quadros 34 a 56 da captura das aulas. Pergunte em cada passo: o que eu saberia se estivesse no caminho?",
"ev": {
"linhas": [
"34 91.777328  192.168.10.23 > 198.51.100.53 DNS     Standard query A ponto.empresa.example",
"35 91.777514  198.51.100.53 > 192.168.10.23 DNS     Standard query response A ponto.empresa.example A 203.0.113.10",
"36 91.802466  192.168.10.23 > 203.0.113.10  TCP     56376 > 443 [SYN] Seq=0 Len=0",
"37 91.802510  203.0.113.10  > 192.168.10.23 TCP     443 > 56376 [SYN, ACK] Seq=0 Ack=1 Len=0",
"38 91.802519  192.168.10.23 > 203.0.113.10  TCP     56376 > 443 [ACK] Seq=1 Ack=1 Len=0",
"39 91.807793  192.168.10.23 > 203.0.113.10  TCP     [parte 1 do Client Hello]",
"40 91.807795  192.168.10.23 > 203.0.113.10  TLSv1   Client Hello (SNI=ponto.empresa.example)",
"41 91.807842  203.0.113.10  > 192.168.10.23 TCP     443 > 56376 [ACK] Seq=1 Ack=1449 Len=0",
"42 91.807844  203.0.113.10  > 192.168.10.23 TCP     443 > 56376 [ACK] Seq=1 Ack=1588 Len=0",
"43 91.808898  203.0.113.10  > 192.168.10.23 TLSv1.3 Server Hello, Application Data (3)",
"44 91.808929  192.168.10.23 > 203.0.113.10  TCP     56376 > 443 [ACK] Seq=1588 Ack=1449 Len=0",
"45 91.808930  203.0.113.10  > 192.168.10.23 TLSv1.3 Application Data",
"46 91.808932  192.168.10.23 > 203.0.113.10  TCP     56376 > 443 [ACK] Seq=1588 Ack=1453 Len=0",
"47 91.811481  192.168.10.23 > 203.0.113.10  TLSv1.3 Application Data",
"48 91.811616  192.168.10.23 > 203.0.113.10  TLSv1.3 Application Data",
"49 91.811674  203.0.113.10  > 192.168.10.23 TLSv1.3 Application Data",
"50 91.811752  203.0.113.10  > 192.168.10.23 TLSv1.3 Application Data",
"51 91.811777  192.168.10.23 > 203.0.113.10  TCP     56376 > 443 [ACK] Seq=1774 Ack=2059 Len=0",
"52 91.812023  203.0.113.10  > 192.168.10.23 TLSv1.3 Application Data",
"53 91.812216  192.168.10.23 > 203.0.113.10  TLSv1.3 Application Data",
"54 91.812301  192.168.10.23 > 203.0.113.10  TCP     56376 > 443 [FIN, ACK] Seq=1798 Ack=2324 Len=0",
"55 91.812340  203.0.113.10  > 192.168.10.23 TCP     443 > 56376 [FIN, ACK] Seq=2324 Ack=1799 Len=0",
"56 91.812346  192.168.10.23 > 203.0.113.10  TCP     56376 > 443 [ACK] Seq=1799 Ack=2325 Len=0"
],
"cab": " Nº tempo (s)  IP de         > para          protocolo e resumo"
},
"passos": [
[
"O nome vai aberto no DNS",
"Pergunta e resposta em texto claro. Um observador já sabe qual site será visitado e em qual endereço.",
0,
1
],
[
"Abertura do TCP",
"Porta 443. Nada sobre o conteúdo ainda.",
2,
4
],
[
"O Client Hello repete o nome",
"O pedido foi dividido em dois quadros. O campo SNI mostra <code>ponto.empresa.example</code>, também aberto. Mesmo com DNS cifrado, o nome apareceria aqui.",
5,
6
],
[
"A resposta já vem quase toda cifrada",
"Depois do Server Hello, o Wireshark só consegue dizer “Application Data”. No TLS 1.3, o certificado vai dentro dessa parte. No TLS 1.2, ele era visível.",
9,
11
],
[
"O pedido e a página",
"Estes quadros levam o pedido HTTP e a resposta. Dá para ver tamanho, horário e sentido. Não dá para ver o endereço da página nem o que foi digitado.",
13,
19
],
[
"Compare com o HTTP",
"Na aula 1, o mesmo pedido sem TLS mostrava “GET / HTTP/1.1” letra por letra, a partir da posição 66 do quadro.",
14,
14
]
]
},
"pr": [
{
"q": "Você testa um servidor interno e recebe esta saída. O que está errado?",
"ops": [
[
"O certificado venceu",
"NotAfter é 23 de março de 2027. O prazo está bom."
],
[
"O certificado é de outro nome",
"A CA é confiável e o prazo está bom, mas o certificado serve a outro.empresa.example. Pode ser erro de configuração ou alguém respondendo no lugar do servidor. Confira antes de seguir.",
1
],
[
"A conexão não está cifrada",
"A linha New mostra TLS 1.3 com AES-256-GCM. Está cifrada, só que com alguém cuja identidade não bate. Cifrar para a pessoa errada não protege."
],
[
"A autoridade certificadora não é confiável",
"O erro seria outro, como “unable to get local issuer certificate”. Aqui, a falha é de nome."
]
],
"ev": {
"linhas": [
"$ openssl s_client -connect 203.0.113.10:8443 -servername ponto.empresa.example \\",
"    -verify_hostname ponto.empresa.example -CAfile ca.crt",
"verify error:num=62:hostname mismatch",
"   v:NotBefore: Dec 23 17:11:27 2026 GMT; NotAfter: Mar 23 17:11:27 2027 GMT",
"subject=CN = outro.empresa.example",
"issuer=CN = CA do laboratorio",
"New, TLSv1.3, Cipher is TLS_AES_256_GCM_SHA384"
]
}
},
{
"q": "Outro servidor, testado em 23/12/2026. Os usuários já veem o aviso no navegador. O que orientar?",
"ops": [
[
"Avisar que podem continuar, porque a cifra funciona",
"A cifra funciona, mas o hábito fica. No dia de um certificado falso, o aviso será parecido, e a equipe vai clicar."
],
[
"Desligar o HTTPS até resolver",
"Isso tira a proteção de todos e deixa as senhas legíveis no caminho."
],
[
"Trocar o nome do servidor",
"O nome está certo: ponto.empresa.example. O problema é a data."
],
[
"Renovar o certificado agora e pedir que ninguém ignore o aviso",
"O prazo acabou em 30 de novembro. Renove e automatize a próxima. Ensinar a clicar em “continuar mesmo assim” acostuma a equipe a aceitar também o aviso de um ataque.",
1
]
],
"ev": {
"linhas": [
"$ openssl s_client -connect 203.0.113.10:9443 -servername ponto.empresa.example \\",
"    -verify_hostname ponto.empresa.example -CAfile ca.crt",
"verify error:num=10:certificate has expired",
"   v:NotBefore: Sep  1 00:00:00 2026 GMT; NotAfter: Nov 30 00:00:00 2026 GMT",
"subject=CN = ponto.empresa.example",
"issuer=CN = CA do laboratorio"
]
}
},
{
"q": "Alguém no mesmo Wi-Fi gravou a conexão do exemplo. O que essa pessoa sabe?",
"ops": [
[
"O nome do site, o IP, o horário e o volume de dados",
"O nome aparece no DNS e no SNI. IP, horário e tamanho aparecem em todos os quadros. O conteúdo não.",
1
],
[
"O endereço completo da página visitada",
"O caminho depois do nome, como /holerite/2026, faz parte do pedido HTTP e vai cifrado."
],
[
"Nada, porque o cadeado estava fechado",
"O cadeado protege o conteúdo. Os metadados ficam, e eles contam bastante: qual site, quando e quanto."
],
[
"A senha, se tiver um computador bem rápido",
"Com TLS 1.3 bem configurado, isso não é viável na prática. O risco real está nas pontas: aparelho infectado ou site falso."
]
]
},
{
"q": "Uma página de login abre em https://, mas o formulário envia os dados para um endereço http://. O que acontece com a senha?",
"ops": [
[
"Sai cifrada, porque a página abriu com cadeado",
"A proteção é por conexão, e não por página. O envio abriu outra, na porta 80."
],
[
"Sai cifrada, porque o campo mostra bolinhas",
"As bolinhas só escondem a senha de quem olha para a tela."
],
[
"Sai legível, porque o envio é outra conexão, sem TLS",
"O cadeado vale para a página que foi carregada. O envio segue o endereço do formulário. Navegadores atuais costumam avisar, mas a correção é no site: enviar por HTTPS e usar HSTS.",
1
],
[
"Não sai, porque o navegador sempre impede",
"Ele pode avisar ou bloquear em alguns casos, mas não conte com isso como a única proteção."
]
]
}
],
"fontes": [
[
"RFC 9846, TLS 1.3, versão de julho de 2026",
"https://www.rfc-editor.org/rfc/rfc9846.html"
],
[
"RFC 9849, Encrypted Client Hello, março de 2026",
"https://www.rfc-editor.org/rfc/rfc9849.html"
],
[
"RFC 9525, conferência do nome no certificado",
"https://www.rfc-editor.org/rfc/rfc9525.html"
],
[
"RFC 1035, DNS",
"https://www.rfc-editor.org/rfc/rfc1035.html"
],
[
"RFC 9110, HTTP",
"https://www.rfc-editor.org/rfc/rfc9110.html"
]
],
"nota": "Captura feita em laboratório próprio, com nomes fictícios. <a href=\"laboratorio/redes-aulas.pcap\" download>Baixe o arquivo</a> e siga no Wireshark."
}
],
[
"Avaliação: o que aconteceu com o .23",
"<p>Uma captura de 44 quadros, oito perguntas e um parecer. Avalia camadas, ARP, TCP, DNS e TLS.</p>",
"",
[],
0,
"",
{
"av": 1,
"obj": "Reconstruir um incidente a partir de uma captura, sem dica, e escrever um parecer que separe fato de suposição.",
"antes": "As quatro aulas do módulo.",
"tempo": "40 min",
"cena": "<p>Paula usa o computador 192.168.10.23. Ela abriu um chamado: “O ponto abriu normalmente. Logo depois, uma página diferente pediu a minha senha de novo. O sistema de relatórios nem abre.” Você recebeu a captura feita no computador dela.</p><p>O que se sabe da rede: o roteador é 192.168.10.1, e o servidor da empresa é 203.0.113.10.</p>",
"ev": {
"linhas": [
" 1   0.0000  :17 > todos                                ARP     Who has 192.168.10.1? Tell 192.168.10.23",
" 2   0.0000  :01 > :17                                  ARP     192.168.10.1 is at 02:1a:4b:00:00:01",
" 3   0.0001  :17 > :01    192.168.10.23 > 198.51.100.53 DNS     Standard query A ponto.empresa.example",
" 4   0.0002  :01 > :17    198.51.100.53 > 192.168.10.23 DNS     Standard query response A ponto.empresa.example A 203.0.113.10",
" 5   0.0088  :17 > :01    192.168.10.23 > 203.0.113.10  TCP     56086 > 443 [SYN] Seq=0 Len=0",
" 6   0.0088  :01 > :17    203.0.113.10  > 192.168.10.23 TCP     443 > 56086 [SYN, ACK] Seq=0 Ack=1 Len=0",
" 7   0.0088  :17 > :01    192.168.10.23 > 203.0.113.10  TCP     56086 > 443 [ACK] Seq=1 Ack=1 Len=0",
" 8   0.0146  :17 > :01    192.168.10.23 > 203.0.113.10  TCP     [parte 1 do Client Hello]",
" 9   0.0146  :17 > :01    192.168.10.23 > 203.0.113.10  TLSv1   Client Hello (SNI=ponto.empresa.example)",
"10   0.0146  :01 > :17    203.0.113.10  > 192.168.10.23 TCP     443 > 56086 [ACK] Seq=1 Ack=1449 Len=0",
"11   0.0146  :01 > :17    203.0.113.10  > 192.168.10.23 TCP     443 > 56086 [ACK] Seq=1 Ack=1588 Len=0",
"12   0.0163  :01 > :17    203.0.113.10  > 192.168.10.23 TLSv1.3 Server Hello, Application Data (3)",
"13   0.0164  :17 > :01    192.168.10.23 > 203.0.113.10  TCP     56086 > 443 [ACK] Seq=1588 Ack=1449 Len=0",
"14   0.0164  :01 > :17    203.0.113.10  > 192.168.10.23 TLSv1.3 Application Data",
"15   0.0164  :17 > :01    192.168.10.23 > 203.0.113.10  TCP     56086 > 443 [ACK] Seq=1588 Ack=1453 Len=0",
"16   0.0180  :17 > :01    192.168.10.23 > 203.0.113.10  TLSv1.3 Application Data",
"17   0.0181  :17 > :01    192.168.10.23 > 203.0.113.10  TLSv1.3 Application Data",
"18   0.0182  :01 > :17    203.0.113.10  > 192.168.10.23 TCP     443 > 56086 [ACK] Seq=1453 Ack=1774 Len=0",
"19   0.0183  :01 > :17    203.0.113.10  > 192.168.10.23 TLSv1.3 Application Data",
"20   0.0184  :01 > :17    203.0.113.10  > 192.168.10.23 TLSv1.3 Application Data",
"21   0.0184  :17 > :01    192.168.10.23 > 203.0.113.10  TCP     56086 > 443 [ACK] Seq=1774 Ack=2059 Len=0",
"22   0.0188  :01 > :17    203.0.113.10  > 192.168.10.23 TLSv1.3 Application Data",
"23   0.0190  :17 > :01    192.168.10.23 > 203.0.113.10  TLSv1.3 Application Data",
"24   0.0190  :17 > :01    192.168.10.23 > 203.0.113.10  TCP     56086 > 443 [FIN, ACK] Seq=1798 Ack=2324 Len=0",
"25   0.0191  :01 > :17    203.0.113.10  > 192.168.10.23 TCP     443 > 56086 [FIN, ACK] Seq=2324 Ack=1799 Len=0",
"26   0.0191  :17 > :01    192.168.10.23 > 203.0.113.10  TCP     56086 > 443 [ACK] Seq=1799 Ack=2325 Len=0",
"27   2.1701  :28 > :17                                  ARP     192.168.10.1 is at 02:1a:4b:00:00:28",
"28   3.4107  :17 > :28    192.168.10.23 > 203.0.113.10  TCP     45348 > 80 [SYN] Seq=0 Len=0",
"29   3.4108  :01 > :17    203.0.113.10  > 192.168.10.23 TCP     80 > 45348 [SYN, ACK] Seq=0 Ack=1 Len=0",
"30   3.4108  :17 > :28    192.168.10.23 > 203.0.113.10  TCP     45348 > 80 [ACK] Seq=1 Ack=1 Len=0",
"31   3.4109  :17 > :28    192.168.10.23 > 203.0.113.10  HTTP    POST /entrar HTTP/1.1",
"32   3.4109  :01 > :17    203.0.113.10  > 192.168.10.23 TCP     80 > 45348 [ACK] Seq=1 Ack=196 Len=0",
"33   3.4110  :01 > :17    203.0.113.10  > 192.168.10.23 HTTP    HTTP/1.1 302 Moved Temporarily",
"34   3.4110  :17 > :28    192.168.10.23 > 203.0.113.10  TCP     45348 > 80 [ACK] Seq=196 Ack=342 Len=0",
"35   3.4111  :17 > :28    192.168.10.23 > 203.0.113.10  TCP     45348 > 80 [FIN, ACK] Seq=196 Ack=342 Len=0",
"36   3.4111  :01 > :17    203.0.113.10  > 192.168.10.23 TCP     80 > 45348 [FIN, ACK] Seq=342 Ack=197 Len=0",
"37   3.4111  :17 > :28    192.168.10.23 > 203.0.113.10  TCP     45348 > 80 [ACK] Seq=197 Ack=343 Len=0",
"38   4.2186  :17 > :28    192.168.10.23 > 203.0.113.10  TCP     44700 > 8080 [SYN] Seq=0 Len=0",
"39   4.2187  :01 > :17    203.0.113.10  > 192.168.10.23 TCP     8080 > 44700 [RST, ACK] Seq=1 Ack=1 Len=0",
"40   4.4762  :28 > :17                                  ARP     Who has 192.168.10.23? Tell 192.168.10.40",
"41   4.4762  :17 > :28                                  ARP     192.168.10.23 is at 02:1a:4b:00:00:17",
"42   4.7257  :17 > :28    192.168.10.23 > 203.0.113.10  TCP     51416 > 3306 [SYN] Seq=0 Len=0",
"43   5.7561  :17 > :28    192.168.10.23 > 203.0.113.10  TCP     [TCP Retransmission] 51416 > 3306 [SYN] Seq=0 Len=0",
"44   6.7801  :17 > :28    192.168.10.23 > 203.0.113.10  TCP     [TCP Retransmission] 51416 > 3306 [SYN] Seq=0 Len=0"
],
"cab": "Nº   tempo    MAC de > para  IP de > para"
},
"arq": [
"laboratorio/redes-avaliacao.pcap",
"Baixar a captura (.pcap)",
"Abra no Wireshark, ou use a lista abaixo."
],
"qs": [
{
"q": "Qual quadro muda o MAC associado ao IP do roteador?",
"aula": 2,
"w": "No quadro 2, o roteador é :01. No 27, chega uma resposta que ninguém pediu dizendo que ele é :28.",
"certo": [
"27"
],
"ph": "número do quadro"
},
{
"q": "Qual é o IP da máquina que passou a receber o que o computador de Paula envia para fora?",
"aula": 2,
"w": "Os quadros a partir do 28 vão para o MAC :28. O quadro 40 entrega o dono: vem de :28 e diz “Tell 192.168.10.40”.",
"certo": [
"192.168.10.40"
],
"ph": "0.0.0.0"
},
{
"q": "Em qual quadro a senha de Paula sai sem cifra?",
"aula": 4,
"w": "POST /entrar por HTTP, na porta 80. No arquivo de captura, você lê usuário e senha no corpo do pedido.",
"certo": [
"31"
],
"ph": "número do quadro"
},
{
"q": "Sobre a visita anterior, quadros 5 a 26, o que alguém no caminho consegue saber?",
"aula": 4,
"w": "O nome está no DNS e no SNI. O conteúdo foi em TLS 1.3.",
"ops": [
"A senha usada naquele momento",
"O nome do site, o IP e o volume trocado",
"O conteúdo da página, mas não a senha",
"Nada, porque foi HTTPS"
],
"c": 1
},
{
"q": "Por que o sistema de relatórios, na porta 8080, não abre?",
"aula": 3,
"w": "Quadro 39: RST imediato. O servidor respondeu recusando. Um firewall que descarta deixaria silêncio, como na 3306.",
"ops": [
"A máquina do servidor está desligada",
"Um firewall descarta os pacotes",
"Nada está escutando nessa porta",
"O DNS não encontrou o nome"
],
"c": 2
},
{
"q": "E o que os quadros 42 a 44 mostram sobre a porta 3306?",
"aula": 3,
"w": "O mesmo SYN repetido, sem resposta. O servidor tinha respondido meio segundo antes, então o descarte acontece no caminho.",
"ops": [
"Está fechada",
"Está aberta, mas lenta",
"O servidor caiu depois do quadro 39",
"Está filtrada"
],
"c": 3
},
{
"q": "O quadro 28 sai para o MAC :28, mas a resposta, no 29, chega do MAC :01. Qual explicação combina com a captura?",
"aula": 1,
"w": "A ida passa pelo .40, e a volta vem pelo roteador verdadeiro. Isso combina com uma alteração só na tabela ARP de Paula. Como tudo funcionou, ela não percebeu o desvio.",
"ops": [
"O .40 encaminha o que recebe, e o roteador responde direto a Paula",
"O servidor mudou de endereço MAC durante a conexão",
"O quadro 29 é falso, pois veio de outro MAC",
"A placa de rede de Paula está com defeito"
],
"c": 0
},
{
"q": "Qual frase pode entrar no parecer como fato?",
"aula": 2,
"w": "É a única que a captura mostra. As outras falam de autoria, intenção e uso, que dependem de investigar o .40 e os acessos da conta.",
"ops": [
"O dono do computador .40 roubou a senha de Paula",
"A senha foi usada por um invasor",
"A empresa sofreu um ataque planejado",
"A partir do quadro 28, o tráfego de saída foi enviado ao MAC :28"
],
"c": 3
}
],
"modelo": "<p><b>Fato.</b> Aos 2,17 s, o computador 192.168.10.23 recebeu uma resposta ARP não solicitada que associou o IP do roteador ao MAC 02:1a:4b:00:00:28, usado por 192.168.10.40. Em seguida, usuário e senha de paula.alves foram enviados por HTTP, sem cifra, para esse MAC.</p><p><b>Interpretação.</b> Os indícios são compatíveis com ARP spoofing (T1557.002). O .40 pode ter lido a senha. O login por HTTP permitiu a exposição, e com HTTPS o desvio não teria revelado o conteúdo.</p><p><b>Lacuna.</b> A captura não mostra por que Paula abriu a página por HTTP, quem controla o .40, se a senha foi lida nem se foi usada depois.</p><p><b>Próximos passos.</b> Isolar o .40 e preservar o estado dele. Trocar a senha de Paula por outro computador e revisar os acessos da conta. Exigir HTTPS no ponto. Ativar a inspeção de ARP no switch. À parte, verificar o serviço da porta 8080.</p>",
"nota": "Captura feita em laboratório próprio, com nomes fictícios. <a href=\"laboratorio/redes-aulas.pcap\" download>Baixe o arquivo</a> e siga no Wireshark."
}
]
]
});
