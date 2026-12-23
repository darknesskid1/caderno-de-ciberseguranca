// Captura da página inicial. c = regra de cor; b = bytes mostrados no painel hexadecimal.
const CLIENTE='10.0.4.21', FALSO='192.0.2.80', DNS='10.0.4.1';
const PACOTES = [
{h:'14:31:02,118',o:CLIENTE,d:DNS,p:'DNS',c:'udp',i:'Consulta A webmail-aviso.example',b:'\x0dwebmail-aviso\x07example\x00\x00\x01\x00\x01',
 rede:'O computador pergunta ao DNS em que endereço fica webmail-aviso.example. Um domínio nunca visto pela clínica já é um bom ponto de partida.',tela:'“Sua caixa está 98% cheia.” Ela clicou no botão do e-mail.',v:'A senha ainda não foi digitada.'},
{h:'14:31:02,141',o:DNS,d:CLIENTE,p:'DNS',c:'udp',i:'Resposta A 192.0.2.80',b:'\x0dwebmail-aviso\x07example\x00\x00\x01\x00\x01',
 rede:'O DNS devolve o endereço 192.0.2.80. Ele só traduz nomes, não avalia se o site é honesto.',tela:'Uma aba nova, ainda em branco.',v:'Ainda não. Aqui só houve a tradução do nome.'},
{h:'14:31:02,143',o:CLIENTE,d:FALSO,p:'TCP',c:'syn',i:'50214 → 80 [SYN] Seq=0',b:'',
 rede:'Primeiro passo da conexão TCP, na porta 80. É HTTP sem criptografia: o que vier depois passa legível pela rede.',tela:'A aba continua carregando.',v:'Ainda não. É só o pedido de conexão.'},
{h:'14:31:02,201',o:CLIENTE,d:FALSO,p:'HTTP',c:'http',i:'GET /entrar HTTP/1.1',b:'GET /entrar HTTP/1.1\r\nHost: webmail-aviso.example\r\n\r\n',
 rede:'O navegador pede a página /entrar. GET busca conteúdo e, neste caso, não leva nenhum dado de Camila.',tela:'Uma tela de login igual à do e-mail da clínica. Só o endereço, lá em cima, é outro.',v:'Quase. A página falsa abriu, mas ela ainda não digitou nada.'},
{h:'14:32:18,774',o:CLIENTE,d:FALSO,p:'HTTP',c:'http',i:'POST /entrar HTTP/1.1 (formulário)',b:'usuario=camila&senha=Aurora%402026',certo:1,
 rede:'POST envia o formulário. Usuário e senha estão no corpo do pacote, legíveis. A partir daqui, a senha precisa ser tratada como perdida.',tela:'Ela digitou a senha e clicou em Entrar.',v:'É este. A senha saiu às 14h32. Leia o painel da rede: ela aparece nos bytes, legível.'},
{h:'14:32:18,902',o:FALSO,d:CLIENTE,p:'HTTP',c:'http',i:'HTTP/1.1 302 Found',b:'HTTP/1.1 302 Found\r\nLocation: https://webmail.vilaaurora.example/\r\n\r\n',
 rede:'O site falso redireciona para o webmail verdadeiro. É assim que a vítima não percebe nada.',tela:'O e-mail de sempre, já aberto. “Achei que tinha resolvido.”',v:'Já tinha saído. Este é o disfarce.'},
{h:'14:32:18,905',o:FALSO,d:CLIENTE,p:'TCP',c:'rst',i:'80 → 50214 [RST, ACK]',b:'',
 rede:'O servidor falso encerra a conexão de forma brusca. Em cinco minutos, alguém entra na conta de outro endereço.',tela:'Nada. Ela voltou ao trabalho.',v:'Já tinha saído. Veja o que vem depois na simulação “O boleto da clínica”.'}
];
const CORES = [['http','HTTP','Comece aqui'],['tcp','TCP','Fundamentos'],['icmp','ICMP','Técnicas'],['rst','TCP RST','Emergências e simulações'],['udp','UDP','Consulta'],['arp','ARP','Sobre'],['bad','TCP com problema','Registros e provas'],['syn','TCP SYN/FIN','Início e fim de conexão']];
