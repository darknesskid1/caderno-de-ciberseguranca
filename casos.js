// Cada caso: provas (k:1 = decisiva), perguntas (c = índice da certa) e solução.
// linha: [hora, o que houve, código, o que `quem` vê, o que o atacante faz, onde quebra, o que a defesa faz].
const CASOS = [
{
id: 'boleto', quem: 'Camila', chave: 1, trecho: 'Regra criada, 14h44\nse remetente contém\n  "medsul.example"\nmover para "Feeds RSS"', nome: 'O boleto da clínica', tema: 'Fraude por e-mail', nivel: 'Iniciante', tempo: '15 min',
chamada: 'A clínica pagou. O fornecedor não recebeu.',
intro: 'Quinta-feira, 12 de novembro. A Clínica Vila Aurora recebe uma cobrança da MedSul, sua fornecedora. A clínica tem o comprovante de pagamento. A MedSul jura que nada entrou. Camila, do financeiro, foi quem pagou.',
provas: [
{n:'Ligação da MedSul',k:0,h:`<h3>Anotação da recepção, 12/11, 9h05</h3><p>“A MedSul ligou cobrando a NF 20418, de R$ 4.870,00. Disseram que enviaram o boleto no dia 05/11, pelo e-mail de sempre, e que <b>não mandaram nenhum outro depois</b>. O contato habitual é financeiro@medsul.example.”</p><p>Camila responde que só viu um e-mail, o do dia 06/11, e pagou por ele.</p>`},
{n:'E-mail do boleto',k:1,h:`<h3>Mensagem que Camila recebeu</h3><pre>De: Financeiro MedSul
    &lt;financeiro@medsul-cobranca.example&gt;
Para: camila@vilaaurora.example
Data: sex., 06/11/2026 09:41
Assunto: RE: NF 20418 - boleto
In-Reply-To: &lt;nf20418.0511@medsul.example&gt;
Authentication-Results: spf=pass dkim=pass dmarc=pass
    header.from=medsul-cobranca.example

Bom dia, Camila. Houve troca de banco.
Desconsidere o boleto anterior e use o anexo.</pre><p>O campo In-Reply-To indica que esta mensagem foi escrita como resposta a outra, a do dia 05/11.</p>`},
{n:'Comparação dos boletos',k:1,h:`<h3>O que a MedSul emitiu e o que foi pago</h3><table><thead><tr><th>Campo</th><th>Emitido 05/11</th><th>Pago 09/11</th></tr></thead><tbody><tr><td>Beneficiário</td><td>MedSul Distribuidora</td><td>JR Intermediações</td></tr><tr><td>Banco</td><td>Banco A</td><td>Banco B</td></tr><tr><td>Valor</td><td>R$ 4.870,00</td><td>R$ 4.870,00</td></tr><tr><td>Vencimento</td><td>09/11/2026</td><td>09/11/2026</td></tr></tbody></table><p>O aplicativo do banco mostrou o nome do beneficiário antes da confirmação.</p>`},
{n:'Registro da caixa postal',k:1,h:`<h3>Conta camila@vilaaurora.example</h3><p>IP da clínica: 198.51.100.20. Segundo fator: não configurado.</p><pre>03/11 08:12  login ok     198.51.100.20  Windows
04/11 14:37  login ok     203.0.113.77   Linux
04/11 14:44  regra criada 203.0.113.77
             se remetente contém "medsul.example"
             mover para "Feeds RSS" e marcar como lida
05/11 10:05  recebida     financeiro@medsul.example
             movida por regra
05/11 22:18  login ok     203.0.113.77   Linux
05/11 22:21  leitura      NF 20418 - boleto
06/11 09:41  recebida     financeiro@medsul-cobranca.example
             caixa de entrada
09/11 10:15  login ok     198.51.100.20  Windows</pre>`},
{n:'Computadores',k:1,h:`<h3>Verificação de 12/11</h3><pre>PC-FINANCEIRO (Camila)
  verificação completa: nenhuma detecção
  SHA-256 do PDF no computador:  igual
  SHA-256 do anexo no servidor:  igual

PC-RECEPCAO
  05/11 16:02  programa indesejado: barra de navegador
  ação: removido</pre><p>“Igual” quer dizer que o arquivo salvo no computador e o anexo guardado no servidor têm o mesmo hash. A recepção não acessa o e-mail do financeiro.</p>`},
{n:'Navegação de 04/11',k:1,h:`<h3>Registro web do PC-FINANCEIRO</h3><pre>14:20  e-mail recebido
       de: suporte@webmail-aviso.example
       assunto: Sua caixa está 98% cheia
14:31  GET   webmail-aviso.example/entrar
14:32  POST  webmail-aviso.example/entrar
14:32  GET   webmail real da clínica (redirecionado)</pre><p>Camila lembra: “Pediu a senha, eu digitei e abriu meu e-mail normal. Achei que tinha resolvido.”</p>`}],
perguntas: [
{q:'O que aconteceu?',a:['Um vírus no computador trocou os dados do PDF','Alguém entrou no e-mail e enviou um boleto falso','A MedSul mudou de banco e esqueceu de registrar','A recepção instalou o programa que alterou o boleto'],c:1,w:'O invasor acessou a caixa de Camila, leu a cobrança verdadeira e respondeu à conversa por um domínio parecido.'},
{q:'Por onde o invasor entrou?',a:['Pela barra de navegador na recepção','Por uma falha no banco usado pela clínica','Pela senha digitada em uma página falsa','Pelo PDF anexado ao e-mail do dia 06/11'],c:2,w:'O POST para a página falsa foi às 14h32. Cinco minutos depois houve login de um IP desconhecido, sem segundo fator para barrar.'},
{q:'Por que Camila não viu o e-mail verdadeiro?',a:['Uma regra o moveu para outra pasta','O antivírus bloqueou o anexo original','A MedSul enviou para o endereço errado','O servidor recusou por falha de SPF'],c:0,w:'A regra criada em 04/11 escondia mensagens de medsul.example. O domínio falso não contém esse texto e chegou normalmente.'},
{q:'O que fazer primeiro?',a:['Formatar o computador de Camila e trocar o antivírus','Responder ao e-mail falso pedindo o dinheiro de volta','Apagar as mensagens suspeitas para evitar novos cliques','Avisar o banco, guardar registros e retomar a conta'],c:3,w:'O banco precisa ser avisado já. Ao mesmo tempo: exportar registros, encerrar sessões, trocar a senha, remover a regra e ativar o segundo fator.'}],
ruido: 'A ligação da MedSul dá contexto, e a barra de navegador da recepção era ruído.',
linha: [['04/11, 14h32','Camila digita a senha em uma página falsa.','T1566.002, phishing com link','Uma tela de login igual à de sempre. Depois da senha, o e-mail abre normalmente.','Copia a página do webmail e devolve a vítima ao site real, para ela não desconfiar.','O endereço não é o da clínica. Um gerenciador de senhas não preencheria nada ali.','Filtra domínios recém-criados e recebe denúncias da equipe. Uma denúncia às 14h33 teria encerrado o caso.'],['04/11, 14h37','O invasor entra com a senha válida.','T1078, contas válidas','Nada. Não há aviso de novo acesso.','Entra pela porta da frente. Para o sistema, é Camila.','Um segundo fator. Só com a senha, ele pararia aqui.','Alerta quando a mesma conta aparece em endereço e sistema nunca usados por ela.'],['04/11, 14h44','Cria a regra que esconde os e-mails da MedSul.','T1564.008, regra para ocultar e-mail','Nada. Ela só acha estranho o fornecedor não ter escrito.','Garante que a cobrança verdadeira não chegue aos olhos de Camila.','A regra fica visível nas configurações da caixa e no registro do servidor.','Gera alerta para toda regra nova que esconda, apague ou encaminhe mensagens. É raro e vale olhar.'],['05/11, 22h21','Lê a cobrança verdadeira na caixa.','T1114.002, coleta remota de e-mail','Nada. A mensagem aparece como lida, em uma pasta que ela não abre.','Descobre valor, vencimento e o jeito de escrever do fornecedor.','Ele precisa voltar à caixa para ler. Cada volta deixa um login no registro.','Cruza os acessos do mesmo endereço IP. Foi assim que o caso ganhou uma linha do tempo.'],['06/11, 9h41','Responde à conversa pelo domínio parecido.','T1684.001, personificação','Uma resposta dentro da conversa certa, com a história da troca de banco.','Registra um domínio que passa em SPF, DKIM e DMARC, porque é dele mesmo.','O domínio tem “-cobranca” a mais, e o assunto é mudança de conta.','Marca mensagem de remetente externo novo. Toda mudança de conta exige ligação para o telefone do cadastro.'],['09/11, 10h22','A clínica paga ao beneficiário errado.','T1657, roubo financeiro','O valor e o vencimento certos. O nome do beneficiário, não.','Recebe em conta de terceiro e conta com a pressa de quem paga.','O banco mostrou “JR Intermediações” antes da confirmação.','Aciona o banco, preserva os registros e cria a regra: o beneficiário tem de bater com o cadastro.']],
licoes: [['SPF, DKIM e DMARC passaram. E daí?','Eles confirmam que a mensagem veio de medsul-cobranca.example. Não dizem que esse domínio pertence à MedSul.'],['Por que não foi vírus?','O PDF do computador é idêntico ao anexo que já estava no servidor. O boleto chegou falso, não foi trocado na máquina.'],['O que teria evitado','Segundo fator no e-mail, conferir o beneficiário antes de pagar e confirmar mudança de banco por um telefone já conhecido.'],['O que o relatório admite','Os registros mostram o acesso e o caminho do golpe. Não provam quem é o invasor. JR Intermediações pode ser só uma conta de passagem.']]
},
{
id: 'alertas', quem: 'a equipe', chave: 2, trecho: '27  falhas de login\n 8  varredura interna\n 4  programa indesejado\n 1  login de VPN', nome: 'Quarenta alertas', tema: 'Triagem de SOC', nivel: 'Intermediário', tempo: '20 min',
chamada: 'Quase tudo na fila é barulho. Um alerta não é.',
intro: 'Madrugada, 3h20. Você assume a fila de uma transportadora com 40 alertas abertos. O colega que saiu deixou um recado: “É tudo aquele servidor de backup de novo, pode fechar em lote.”',
provas: [
{n:'Fila de alertas',k:0,h:`<h3>40 alertas abertos às 3h20</h3><table><thead><tr><th>Alerta</th><th>Qtd.</th><th>Gravidade</th></tr></thead><tbody><tr><td>Falha de login, svc-backup</td><td>27</td><td>Alta</td></tr><tr><td>Varredura interna, 10.20.0.15</td><td>8</td><td>Alta</td></tr><tr><td>Programa indesejado, 4 estações</td><td>4</td><td>Média</td></tr><tr><td>Login de VPN em local novo, r.menezes</td><td>1</td><td>Baixa</td></tr></tbody></table><p>A gravidade é atribuída pela regra, antes de qualquer análise humana.</p>`},
{n:'Falhas do svc-backup',k:0,h:`<h3>Evento 4625 no controlador de domínio</h3><pre>22:10  4625  svc-backup  origem SRV-BKP  0xC000006A
22:20  4625  svc-backup  origem SRV-BKP  0xC000006A
22:30  4625  svc-backup  origem SRV-BKP  0xC000006A
...    mesmo intervalo de 10 minutos
02:30  4625  svc-backup  origem SRV-BKP  0xC000006A

Total: 27 falhas, nenhuma seguida de sucesso</pre><p>O subcódigo 0xC000006A significa usuário existente com senha incorreta.</p>`},
{n:'Mudanças da noite',k:1,h:`<h3>Agenda aprovada</h3><table><thead><tr><th>Horário</th><th>Mudança</th></tr></thead><tbody><tr><td>22h00</td><td>Troca da senha da conta svc-backup</td></tr><tr><td>01h00 às 03h00</td><td>Varredura de vulnerabilidades a partir de 10.20.0.15</td></tr></tbody></table><p>Observação no chamado da senha: “atualizar também a tarefa agendada no SRV-BKP”. O item está sem confirmação.</p><p>Os oito alertas de varredura ocorreram entre 1h04 e 2h51.</p>`},
{n:'Registro da VPN',k:1,h:`<h3>Concentrador de VPN</h3><pre>02:41  senha incorreta  a.lima       203.0.113.140
02:42  senha incorreta  b.rocha      203.0.113.140
02:44  senha incorreta  c.nunes      203.0.113.140
...    12 contas, uma tentativa em cada
02:58  senha incorreta  p.teles      203.0.113.140
03:02  senha correta    r.menezes    203.0.113.140
03:02  push enviado     r.menezes    negado
03:03  push enviado     r.menezes    sem resposta
03:04  push enviado     r.menezes    aprovado
03:04  sessão aberta    r.menezes    IP interno 10.30.0.44</pre><p>A regra de força bruta só dispara com cinco falhas na mesma conta.</p>`},
{n:'Contato com Rafael',k:1,h:`<h3>Ligação para Rafael Menezes, 3h26</h3><p>“Eu estava dormindo. O celular apitou, neguei, apitou de novo. Aprovei para ver se parava. Não estou usando a VPN, não.”</p><p>Rafael trabalha na área financeira e está em casa, na mesma cidade da empresa.</p>`},
{n:'Depois do acesso',k:1,h:`<h3>Servidor de arquivos e túnel VPN</h3><pre>03:07  4624 tipo 3  r.menezes  10.30.0.44 -> SRV-ARQ
03:09  acesso       \\\\SRV-ARQ\\Financeiro
03:14  arquivo novo fin.7z (1,8 GB) em \\\\SRV-ARQ\\Financeiro
03:19  leitura      fin.7z por 10.30.0.44

Sessão VPN de r.menezes, até 03:26
  enviado ao cliente:   212 MB
  situação:             ativa</pre><p>Não há leitura do arquivo por outros endereços.</p>`}],
perguntas: [
{q:'Qual alerta merece resposta imediata?',a:['As 27 falhas do svc-backup, de gravidade alta','O login de VPN de r.menezes, de gravidade baixa','A varredura interna feita por 10.20.0.15','Os programas indesejados nas quatro estações'],c:1,w:'Os outros têm explicação ou podem esperar. O login veio depois de tentativas em 12 contas, e o dono da conta diz que não era ele.'},
{q:'Como o invasor passou pelo login?',a:['Testou uma senha por conta e insistiu no push','Tentou muitas senhas na conta do Rafael','Usou a conta svc-backup com a senha antiga','Explorou uma falha achada pela varredura'],c:0,w:'Uma tentativa por conta fica abaixo do limite da regra. Depois, os pedidos repetidos no celular venceram pelo cansaço.'},
{q:'O arquivo fin.7z vazou inteiro?',a:['Sim, porque ele foi lido pela sessão invasora','Não, porque nenhum dado saiu pela VPN','Não até agora, mas parte dele pode ter saído','Sim, porque o arquivo foi criado no servidor'],c:2,w:'O túnel levou 212 MB, e o arquivo tem 1,8 GB. Há indício de cópia parcial, e a sessão ainda está ativa.'},
{q:'O que fazer agora?',a:['Fechar os 40 alertas e avisar o turno da manhã','Desligar o servidor de backup e refazer a senha','Apagar o fin.7z e pedir que Rafael troque a senha','Derrubar a sessão, bloquear a conta e escalar'],c:3,w:'Cada minuto permite copiar mais. Interrompa o acesso, preserve registros e o arquivo, bloqueie a origem e acione a resposta a incidentes.'}],
ruido: 'A fila e as falhas do backup descrevem o barulho. A agenda de mudanças é o que permite descartá-lo com segurança.',
linha: [['02h41','Uma tentativa de senha em cada uma de 12 contas.','T1110.003, password spraying','Doze falhas em doze contas. Nenhuma chega ao limite que gera alerta.','Testa uma senha comum em muita gente, em vez de muitas senhas em uma pessoa.','Todas as tentativas saem do mesmo endereço.','Conta falhas por origem, e não só por usuário. Proíbe senhas comuns na hora da troca.'],['03h02','Senha correta e pedidos de push repetidos.','T1621, geração de pedidos de MFA','Nada na fila. O celular de Rafael toca de madrugada, três vezes.','Insiste até o dono aprovar para ter sossego.','Rafael negou o primeiro. Um pedido negado é sinal de que a senha já vazou.','Exige digitar o número mostrado na tela, limita os pedidos e avisa o SOC a cada negativa.'],['03h04','Sessão aberta com a conta do Rafael.','T1133, serviços remotos externos','Um alerta de gravidade baixa, no meio de outros 39.','Agora tem um endereço interno e parece um funcionário em casa.','O local é novo para essa conta, e o horário também.','Sobe a prioridade quando o login novo vem logo depois de falhas em várias contas.'],['03h09','Acesso à pasta Financeiro pela rede.','T1021.002, compartilhamentos SMB','Nada. Rafael trabalha no financeiro, e o acesso é permitido.','Usa só o que a conta já podia abrir. Não precisa de nenhuma falha.','O acesso é permitido, mas não é normal às 3h09 pela VPN.','Restringe o que a VPN alcança e registra a leitura de pastas sensíveis.'],['03h14','Dados reunidos em um arquivo compactado.','T1560.001, compactação por utilitário','Nada. Ninguém é avisado de que surgiu um arquivo de 1,8 GB.','Junta tudo em um só arquivo para levar de uma vez.','Criar um arquivo grande na própria pasta deixa rastro e leva tempo.','Monitora compactação e volume incomum em servidores de arquivos.'],['03h19','Leitura do arquivo pela sessão da VPN.','T1039, dados de unidade de rede','A sessão ainda está ativa quando o plantonista liga para Rafael.','Começa a copiar. Em sete minutos, 212 MB saíram.','Derrubar a sessão agora impede que o resto saia.','Encerra a sessão, bloqueia a conta e preserva o arquivo. Depois mede o que saiu pelo volume do túnel.']],
licoes: [['Gravidade não é verdade','A regra marcou como alto o que era rotina e como baixo o que era invasão. Contexto decide a prioridade.'],['O recado do colega','Ele acertou quase tudo: 27 dos 40 alertas eram do backup. Fechar em lote sem olhar o resto é que daria errado.'],['O que teria evitado','MFA com confirmação de número ou chave física, alerta por origem que testa várias contas e bloqueio de senhas comuns.'],['Ainda falta corrigir','A tarefa do SRV-BKP está com a senha antiga. Não é ataque, mas a empresa pode estar sem backup desde as 22h.']]
},
{
id: 'pedido', quem: 'o cliente', chave: 3, trecho: 'GET /pedidos/10001  200\nGET /pedidos/10002  200\nGET /pedidos/10003  200\nGET /pedidos/10004  404', nome: 'O pedido do vizinho', tema: 'Segurança de API', nivel: 'Intermediário', tempo: '20 min',
chamada: 'O golpista sabia o que cada cliente comprou.',
intro: 'A loja virtual Casa Jatobá recebe reclamações: golpistas ligam citando o produto, o valor e o endereço de entrega. O firewall de aplicação não registrou invasão, e o banco de dados não teve acesso estranho.',
provas: [
{n:'Reclamações',k:0,h:`<h3>Resumo do atendimento</h3><p>Dezoito clientes relatam o mesmo roteiro: “Seu pedido ficou retido, pague a taxa por Pix para liberar.” O golpista cita número do pedido, produto e endereço.</p><p>Nenhum cliente informou senha ou clicou em link antes da ligação. Os pedidos vão do número 10032 ao 11187.</p>`},
{n:'Registro da API',k:1,h:`<h3>Requisições de uma única sessão, 18/11</h3><pre>00:10:00  GET /api/pedidos/10001  200  conta 88213
00:10:02  GET /api/pedidos/10002  200  conta 88213
00:10:04  GET /api/pedidos/10003  200  conta 88213
00:10:06  GET /api/pedidos/10004  404  conta 88213
...       sequência sem saltos, uma a cada 2 segundos
00:50:06  GET /api/pedidos/11204  200  conta 88213

Total: 1.204 requisições
  200 (pedido entregue):  1.180
  404 (não encontrado):      24</pre>`},
{n:'Conta 88213',k:1,h:`<h3>Cadastro usado na sessão</h3><pre>criada em:        18/11 00:06
e-mail:           descartável, confirmado
pedidos feitos:   0
login:            correto, sem falhas
endereço IP:      192.0.2.61</pre><p>A conta é comum, sem privilégio de funcionário ou administrador.</p>`},
{n:'Trecho do sistema',k:1,h:`<h3>Rota que devolve um pedido</h3><pre>rota GET /api/pedidos/{id}
  se não houver usuário logado:
      responder 401
  pedido = buscar no banco por id
  se pedido não existir:
      responder 404
  responder 200 com pedido</pre><p>O pedido devolvido inclui nome, telefone, endereço e itens. A tela do site só mostra ao cliente os pedidos dele.</p>`},
{n:'Firewall de aplicação',k:1,h:`<h3>Alertas de 18/11</h3><pre>03:22  bloqueado  198.51.100.9
       /busca?q=' OR '1'='1
       regra: injeção de SQL

Sessão da conta 88213
  alertas:  0
  bloqueios: 0</pre><p>O firewall compara cada requisição com padrões de ataque conhecidos. Não há limite de requisições por conta.</p>`},
{n:'Banco de dados',k:0,h:`<h3>Auditoria de 17 a 19/11</h3><p>Só a aplicação acessou a base, com o usuário de sempre. Nenhuma exportação, nenhum login de administrador fora do horário e nenhuma mudança de permissão.</p>`}],
perguntas: [
{q:'Qual é a falha?',a:['O banco aceitou comandos enviados pela busca','A senha de um administrador foi descoberta','A API não confere de quem é o pedido','O site exibia todos os pedidos na tela'],c:2,w:'A rota verifica se há login, mas não se o pedido pertence àquele usuário. É a quebra de autorização em nível de objeto, chamada de IDOR ou BOLA.'},
{q:'Por que o firewall não alertou?',a:['Cada requisição, isolada, parecia legítima','Ele estava desligado durante a madrugada','A conta 88213 estava em lista de exceção','O invasor cifrou as requisições enviadas'],c:0,w:'Não havia código malicioso, só um número trocado. O firewall não sabe quem é o dono de cada pedido.'},
{q:'Quantos pedidos foram expostos por essa sessão?',a:['18, um para cada cliente que reclamou','24, os que retornaram código 404','1.204, o total de requisições feitas','1.180, os que retornaram código 200'],c:3,w:'Só as respostas 200 entregaram dados. As reclamações mostram parte do impacto, não o tamanho dele.'},
{q:'Qual correção resolve a causa?',a:['Bloquear o endereço IP 192.0.2.61 no firewall','Validar no servidor se o pedido é do usuário','Esconder o número do pedido na tela do site','Trocar a senha de todos os clientes da loja'],c:1,w:'Bloquear a conta contém o caso, mas a falha continua. A verificação precisa ocorrer no servidor, em toda rota que recebe um identificador.'}],
ruido: 'As reclamações e a auditoria do banco dão contexto. A injeção de SQL das 3h22 foi bloqueada, veio de outro endereço e era ruído.',
linha: [['00h06','Uma conta comum é criada com e-mail descartável.','Cadastro aberto ao público','Nada.','Cria uma conta igual à de qualquer cliente. Não invade nada.','A conta nasce, não compra nada e começa a consultar pedidos em quatro minutos.','Observa conta nova sem compra que faz muitas consultas. Sozinho não prova nada, mas merece olhar.'],['00h10','A sessão pede o primeiro pedido, que não é dela.','CWE-639, autorização por chave controlada pelo usuário','Nada. O site só mostra a cada um os seus pedidos.','Percebe que o número do pedido está no endereço e que o servidor aceita qualquer um.','Uma linha no servidor resolveria: o pedido é desta conta? Se não for, 404.','Testa toda rota com dois usuários. O segundo nunca pode ver o que é do primeiro.'],['00h10 às 00h50','Os números são percorridos em ordem.','API1:2023, BOLA na lista da OWASP','Nada. A loja continua no ar, sem lentidão.','Consulta 1.204 números, um a cada dois segundos, devagar para não chamar atenção.','Nenhum cliente abre mais de mil pedidos em quarenta minutos.','Limita consultas por conta e alerta para números em sequência.'],['Dias seguintes','Os dados dão credibilidade às ligações.','T1684.001, personificação','Alguém liga sabendo o produto, o valor e o endereço, e cobra uma taxa.','Usa cada detalhe como prova de que é da loja.','A loja não cobra taxa por ligação. O cliente pode desligar e chamar o canal oficial.','Avisa os clientes afetados, diz o que vazou e o que a loja nunca pede. O silêncio só ajuda o golpista.']],
licoes: [['Autenticação não é autorização','Login responde quem é você. Autorização responde se você pode ver isto. A rota só fazia a primeira pergunta.'],['Identificador aleatório basta?','Não. Ele dificulta adivinhar números, mas não corrige a falta de verificação. Use como camada extra.'],['O que teria detectado','Limite por conta, alerta para muitos pedidos diferentes na mesma sessão e teste automatizado com dois usuários.'],['Dever de comunicar','Há dados pessoais expostos e fraude em curso. A empresa deve avaliar com o encarregado e o jurídico a comunicação à ANPD e aos titulares, conforme a LGPD.']]
}
];
