// Socorro e caminho Proteger-se: conteúdo para quem nunca estudou o assunto.
// Os exemplos usam nomes, bancos e endereços fictícios (.example).

// Emergências: [id, botão, título, [passos em HTML], observação, [fonte, link]]
const EMERGENCIAS = [
['pix','Fiz um Pix para um golpista','Pix para golpista: tente bloquear o dinheiro',[
'Abra o aplicativo do <b>seu</b> banco e conteste a transação. Se não achar a opção, ligue para o número no verso do cartão.',
'Diga que foi golpe e peça o <b>MED</b>, Mecanismo Especial de Devolução. É por ele que o seu banco aciona o banco que recebeu.',
'Guarde o comprovante, as conversas, o número de telefone e o perfil. Tire prints antes de bloquear.',
'Registre boletim de ocorrência. Na maioria dos estados dá para fazer pela internet.',
'Se o banco não resolver, reclame na ouvidoria dele, no Banco Central e no Procon.'],
'O prazo é de até 80 dias depois do Pix, mas cada minuto conta: a devolução depende de ainda haver saldo nas contas por onde o dinheiro passou. O MED não cobre arrependimento de compra nem chave digitada errada.',
['Agência Brasil, setembro de 2026','https://agenciabrasil.ebc.com.br/economia/noticia/2026-09/nova-regra-do-pix-amplia-prazo-para-contestar-golpe']],
['senha','Digitei minha senha em um site falso','Senha entregue: troque antes que usem',[
'Entre no site verdadeiro, digitando o endereço, e troque a senha.',
'Troque também em todo lugar onde você usa a mesma senha. Comece pelo e-mail, porque ele redefine as outras.',
'Nas configurações da conta, encerre as sessões abertas em outros aparelhos.',
'Ative a verificação em duas etapas. Se chegar um pedido de aprovação que você não fez, recuse.',
'Se era a senha do banco, ligue para o banco agora.'],
'Só trocar a senha pode não bastar: quem já entrou pode continuar conectado. Por isso o terceiro passo é importante.',
['Cartilha do CERT.br, Golpes: o que fazer','https://cartilha.cert.br/fasciculos/golpes-o-que-fazer/fasciculo-golpes-o-que-fazer.pdf']],
['celular','Roubaram meu celular','Celular roubado: feche as portas nesta ordem',[
'De outro aparelho, entre no <b>Celular Seguro</b> e emita o alerta. Ele avisa a operadora e os bancos participantes. Se você cadastrou uma pessoa de confiança, ela pode fazer isso por você.',
'Ligue para os seus bancos e peça o bloqueio do acesso pelo aparelho.',
'Ligue para a operadora e bloqueie o chip.',
'Bloqueie ou apague o aparelho a distância: <b>Encontrar Meu Dispositivo</b> no Android, <b>Buscar</b> no iPhone.',
'Troque a senha do e-mail e registre boletim de ocorrência.'],
'O alerta do Celular Seguro ajuda, mas não substitui a ligação para o banco. Desconfie de mensagem dizendo que o aparelho foi localizado e pedindo a sua senha: costuma ser o próprio ladrão.',
['Celular Seguro, gov.br','https://www.gov.br/pt-br/servicos/comunicar-roubo-furto-de-aparelho-pelo-aplicativo-celular-seguro']],
['documentos','Levaram minha carteira ou documentos','Carteira ou documentos levados: proteja o seu nome',[
'Bloqueie os cartões no aplicativo do banco ou ligue para o telefone que aparece no site oficial dele.',
'Registre boletim de ocorrência e cite cada documento e cartão levado. Ele ajuda a contestar o que fizerem em seu nome.',
'Ative o <b>BC Protege+</b>, do Banco Central. Com ele ligado, os bancos não podem abrir conta em seu nome.',
'Cadastre o alerta gratuito de documentos perdidos ou roubados na Serasa. Ele avisa as empresas que consultam o seu CPF.',
'Nas semanas seguintes, veja no <b>Registrato</b> se apareceu conta ou dívida que você não reconhece. Peça a segunda via dos documentos.'],
'O BC Protege+ vale para a abertura de contas e para incluir você na conta de outra pessoa. Quando precisar abrir uma conta sua, entre no serviço e desligue a proteção.',
['Banco Central, BC Protege+','https://www.bcb.gov.br/meubc/bcprotege']],
['whatsapp','Tomaram meu WhatsApp','WhatsApp tomado: registre o número de novo',[
'No seu celular, abra o WhatsApp e cadastre o seu número outra vez. Digite o código de seis números que chegar por SMS e não o repasse a ninguém. Às vezes o aplicativo confirma sozinho. Isso desconecta quem entrou.',
'Se ele pedir um PIN que você não criou, foi o golpista que ativou. Nesse caso, a espera para entrar sem o PIN é de sete dias.',
'Avise família e contatos por ligação ou outra rede: ninguém deve mandar dinheiro em seu nome.',
'Em <b>Dispositivos conectados</b>, saia de todos. Isso tira também quem abriu a sua conta em um computador.',
'Crie o seu próprio PIN na confirmação em duas etapas.'],
'Mesmo durante a espera de sete dias, confirmar o código por SMS já tira o invasor da conta. As conversas antigas ficam no seu aparelho: ele não consegue lê-las por ter entrado com o seu número.',
['Central de Ajuda do WhatsApp','https://faq.whatsapp.com/1131652977717250/?lang=pt_br']],
['cartao','Passei os dados do meu cartão','Cartão exposto: bloqueie e conteste',[
'No aplicativo do banco, bloqueie o cartão. Se for virtual, exclua e gere outro.',
'Procure compras que você não fez, inclusive nas faturas anteriores, e conteste cada uma.',
'Peça um cartão novo, com outro número.',
'Não responda a quem ligar oferecendo ajuda com o problema. Ligue você, para o número no verso do cartão.'],
'Compra pequena e desconhecida merece atenção. Pode ser um teste para saber se o cartão funciona.',
['Cartilha do CERT.br, Golpes: o que fazer','https://cartilha.cert.br/fasciculos/golpes-o-que-fazer/fasciculo-golpes-o-que-fazer.pdf']],
['app','Instalei um app que me mandaram','App suspeito: corte a internet do aparelho',[
'Ative o modo avião. Se o app dava acesso à sua tela, isso interrompe a conexão.',
'De outro aparelho, ligue para o banco e troque a senha do e-mail.',
'Copie fotos e contatos importantes e restaure o celular para as configurações de fábrica.',
'Reinstale os aplicativos só pela loja oficial.',
'Confira extratos e registre boletim de ocorrência se houve prejuízo.'],
'Desinstalar pode não resolver. Alguns programas se escondem ou deixam outro no lugar.',
['Cartilha do CERT.br, Golpes: o que fazer','https://cartilha.cert.br/fasciculos/golpes-o-que-fazer/fasciculo-golpes-o-que-fazer.pdf']]
];

// Mensagens para julgar. partes: texto simples ou [trecho, sinal que ele revela]
const MENSAGENS = [
{canal:'SMS',de:'28047',ctx:'Você não está esperando nenhuma encomenda.',golpe:true,
partes:['ENTREGAS BR: ',['seu pacote foi retido','Assunto genérico: não diz o que é, de quem veio nem o seu nome.'],'. Pague a taxa de ',['R$ 3,87','Valor baixo de propósito. O alvo é o cartão que você vai digitar.'],' ',['até hoje às 18h','Prazo curto, para você não parar e pensar.'],' em ',['entregasbr-liberacao.example','Endereço parecido com o da empresa, mas não é o dela.']],
fim:'Não abra o link. Se estiver esperando algo, digite o endereço da transportadora e consulte o código de rastreio.'},
{canal:'WhatsApp',de:'Número desconhecido, com a foto da sua filha',ctx:'Sua filha mora em outra cidade.',golpe:true,
partes:['Oi mãe, ',['troquei de número, salva esse','A foto é fácil de copiar da rede social. O número novo é o golpe.'],'. Tô no meio de uma coisa aqui, ',['não consigo atender','Evita a ligação, que acabaria com a farsa.'],'. Consegue ',['fazer um Pix pra mim?','O pedido de dinheiro chega na primeira conversa.'],' ',['Te devolvo amanhã','Promessa que diminui a sua dúvida.']],
fim:'Ligue para o número antigo. Se ela atender, acabou o golpe.'},
{canal:'SMS',de:'Clínica Vila Aurora',ctx:'Você marcou essa consulta na semana passada.',golpe:false,
partes:['Olá, Marta. Sua consulta com a Dra. Helena é quinta, 14/05, às 10h. Responda 1 para confirmar ou 2 para remarcar.'],
fim:'Ela combina com algo que você fez, não tem link, não pede dado nem dinheiro. Na dúvida, ligar para a clínica resolve.'},
{canal:'Ligação',de:'Número igual ao do seu banco',ctx:'Seu celular mostra o nome do banco na tela.',golpe:true,
partes:['“Aqui é da ',['central de segurança','O número que aparece na tela pode ser falsificado.'],'. Identificamos uma compra de R$ 2.900 no seu cartão. O senhor reconhece? Não? ',['Fique na linha','Se você desligar, vai pensar e ligar para o banco.'],', vou orientar a ',['transferir o saldo para uma conta segura','Banco nenhum pede isso. O dinheiro já está na sua conta.'],'. ',['Não comente com o gerente','Pedido de segredo isola a vítima.'],'.”'],
fim:'Desligue. Ligue você para o número no verso do cartão, de outro aparelho se puder.'},
{canal:'WhatsApp',de:'Um conhecido do bairro',ctx:'Acabou de chegar um SMS com seis números no seu celular.',golpe:true,
partes:['Oi! Fui te adicionar no grupo da rua e ',['mandei um código pro seu celular por engano','Esse código é a chave do seu WhatsApp. Foi pedido por alguém tentando entrar.'],'. ',['Pode me passar os números?','Quem tem o código entra na sua conta.'],' ',['É rapidinho','Pressa, de novo.']],
fim:'Não passe. O conhecido provavelmente já perdeu a conta dele. Avise-o por ligação.'},
{canal:'SMS',de:'Loja onde você tem conta',ctx:'Você está entrando na sua conta agora e a tela pediu um código.',golpe:false,
partes:['Seu código de acesso é 481 220. Ele vale por 5 minutos. Não compartilhe com ninguém.'],
fim:'Foi você quem pediu, agora, no site que você mesmo abriu. Digite só ali. Se chegar sem você pedir, alguém tem a sua senha: troque-a.'},
{canal:'WhatsApp',de:'Recrutadora Paula',ctx:'Você não se candidatou a nada.',golpe:true,
partes:['Olá! Vi seu perfil e temos vaga: ',['R$ 300 a R$ 800 por dia','Ganho alto demais para o que é pedido.'],' para ',['curtir vídeos em casa','Tarefa simples, sem entrevista nem contrato.'],'. Para liberar as tarefas maiores, basta um ',['depósito inicial de R$ 50','Emprego paga você, não o contrário.'],'.'],
fim:'No começo o golpe até paga pouco, para você confiar e depositar mais. Pagou para trabalhar, é golpe.'},
{canal:'WhatsApp',de:'Desconhecido',ctx:'Caíram mesmo R$ 150 na sua conta.',golpe:true,
partes:['Boa tarde, moço. ',['Fiz um Pix errado pra você','O dinheiro existe. Por isso a história convence.'],', era pro remédio da minha mãe. Pode devolver ',['nessa outra chave','O golpista recebe por aqui e ainda contesta o primeiro Pix. Você perde duas vezes.'],'? ',['Tô desesperado','Apela para a sua boa vontade.']],
fim:'Devolva só pelo botão de devolução, dentro do próprio Pix recebido. Assim o valor volta para a conta de onde saiu.'}
];

// Resumo de cada golpe: nome, cena (uma frase que explica), sinais, o que fazer e frase para enviar a alguém.
// A explicação completa fica em conteudo/golpes/<id>.md, em texto simples. Cada golpe tem endereço próprio: #golpes-<id>
const TEMAS = [
{id:'numero-novo',nome:'Golpe do novo número: “mãe, troquei de número”',
cena:'Alguém usa a foto de um parente seu em um número desconhecido, diz que trocou de celular e pede dinheiro.',
sinais:['Número que você não tem salvo.','Pedido de dinheiro logo na primeira conversa.','Desculpa para não atender ligação.','Conta de destino no nome de outra pessoa.'],
fazer:['Ligue para o número antigo.','Não envie dinheiro antes de falar com a pessoa.','Combine uma palavra secreta com a família.'],
frase:'Ligue para o número antigo antes de enviar dinheiro.'},
{id:'falsa-central',nome:'Golpe da falsa central do banco',
cena:'Alguém liga dizendo ser do banco, avisa sobre uma compra suspeita e orienta você a transferir dinheiro, passar senhas ou instalar um aplicativo.',
sinais:['Pedido de senha, código ou token.','Orientação para fazer um Pix “de teste” ou mover o saldo para uma “conta segura”.','Pedido para instalar um aplicativo de suporte.','Insistência para você não desligar.'],
fazer:['Desligue.','Ligue para o número no verso do cartão, de outro aparelho se puder.','Não instale nada nem faça transferência por orientação de ligação.'],
frase:'Desligue e ligue você para o número no verso do cartão.'},
{id:'codigo-whatsapp',nome:'Golpe do código de seis números do WhatsApp',
cena:'Alguém pede um código que chegou por SMS no seu celular. Com ele, a sua conta do WhatsApp passa para o aparelho do golpista.',
sinais:['Código que chega sem você ter pedido.','Alguém pedindo os números, com qualquer desculpa: grupo, sorteio, pesquisa, cadastro.'],
fazer:['Não repasse código nenhum.','Ative a confirmação em duas etapas no WhatsApp.','Cadastre um e-mail ali, para recuperar o PIN se esquecer.'],
frase:'Não repasse códigos que chegam no seu celular.'},
{id:'loja-falsa',nome:'Golpe da loja falsa na internet',
cena:'Um site copia uma loja conhecida ou inventa uma nova, com preços muito baixos. Você paga e o produto não chega.',
sinais:['Desconto forte só para pagamento por Pix.','Endereço parecido com o de uma loja conhecida.','CNPJ ausente ou de outra empresa.','Anúncio patrocinado levando direto ao pagamento.'],
fazer:['Digite o endereço da loja em vez de clicar no anúncio.','Procure o nome da loja junto com a palavra “reclamação”.','Prefira cartão virtual, que permite contestar.','Confira o nome de quem recebe antes de confirmar o Pix.'],
frase:'Confira o endereço e o CNPJ da loja antes de pagar.'},
{id:'boleto-falso',nome:'Golpe do boleto falso',
cena:'O boleto tem o valor, o vencimento e o logotipo certos, mas o dinheiro vai para a conta de outra pessoa.',
sinais:['Beneficiário que você não reconhece.','E-mail avisando de “troca de banco”.','Boleto que chegou sem você pedir a segunda via.'],
fazer:['Leia o nome do beneficiário na tela do banco antes de confirmar.','Baixe a segunda via no site ou aplicativo da empresa.','Se avisarem que mudou o banco, confirme por um telefone que você já tinha.'],
frase:'Leia o nome do beneficiário na tela do banco antes de pagar.'},
{id:'pix-engano',nome:'Golpe do Pix enviado por engano',
cena:'Um valor cai na sua conta e alguém pede a devolução em outra chave. Depois, contesta o primeiro Pix, e o valor sai de novo.',
sinais:['A chave para devolver é diferente da conta que enviou.','Pressa e uma história triste.','Mensagem que chega quase junto com o dinheiro.'],
fazer:['Confira no extrato se o dinheiro entrou mesmo.','Use o botão de devolver dentro do Pix recebido.','Se insistirem em outra chave, fale com o seu banco.'],
frase:'Devolva só pelo botão que fica dentro do Pix recebido.'},
{id:'taxa-entrega',nome:'Golpe da taxa de entrega',
cena:'Uma mensagem diz que a sua encomenda está retida e cobra uma taxa pequena, em uma página falsa que copia os dados do cartão.',
sinais:['Mensagem sem código de rastreio que você reconheça.','Link que não é o da transportadora.','Prazo de poucas horas.'],
fazer:['Consulte o rastreio digitando o endereço da transportadora.','Se já digitou o cartão, bloqueie agora no aplicativo do banco.','Denuncie a mensagem como spam e apague.'],
frase:'Consulte a encomenda no site da transportadora, sem usar o link.'},
{id:'emprego',nome:'Golpe do emprego fácil e das tarefas pagas',
cena:'Uma vaga promete dinheiro por tarefas simples, como curtir vídeos. O golpe paga um pouco no início e depois exige depósitos.',
sinais:['Contato que você não procurou.','Depósito, taxa ou curso obrigatório para começar.','Conversa só por mensagem, sem empresa identificável.'],
fazer:['Procure a vaga no site oficial da empresa.','Não envie foto de documento nem selfie antes de confirmar.','Se já depositou, pare e conteste. Não pague para liberar o saque.'],
frase:'Não pague para trabalhar nem para receber.'},
{id:'voz-clonada',nome:'Golpe da voz clonada',
cena:'Um programa de inteligência artificial imita a voz de alguém que você conhece, em uma emergência inventada, para pedir dinheiro.',
sinais:['Emergência com dinheiro envolvido.','Pedido para você não desligar nem falar com mais ninguém.','A pessoa evita responder perguntas pessoais.'],
fazer:['Desligue e ligue para o número que você já tem.','Peça a palavra secreta da família.','Pergunte algo que só a pessoa saberia.'],
frase:'Desligue e confirme pelo número que você já tem.'},
{id:'senhas',nome:'Senha repetida: por que é perigoso',
cena:'Quando um site é invadido, a senha vazada é testada em todos os outros. Quem repete a senha perde várias contas de uma vez.',
sinais:['Aviso de acesso em aparelho que você não reconhece.','E-mail de troca de senha que você não pediu.'],
fazer:['Use um gerenciador de senhas.','Troque primeiro a senha do e-mail e a do banco.','Para a senha que precisa decorar, junte quatro ou cinco palavras sorteadas.'],
frase:'Use uma senha diferente em cada lugar.'},
{id:'duas-etapas',nome:'Verificação em duas etapas',
cena:'É uma segunda confirmação depois da senha. Com ela, quem descobre a sua senha ainda não consegue entrar.',
sinais:['Pedido de aprovação que você não iniciou: alguém tem a sua senha.','Vários pedidos seguidos, para você aprovar por cansaço.'],
fazer:['Ative primeiro no e-mail, depois no WhatsApp e nas redes sociais.','Prefira chave de acesso ou aplicativo de códigos.','Guarde os códigos de recuperação em papel, em casa.'],
frase:'Ative no e-mail primeiro. Negue todo pedido que você não fez.'},
{id:'celular-roubado',nome:'Como preparar o celular contra roubo',
cena:'Quem pega o celular desbloqueado pode chegar ao banco e às suas contas. Nove ajustes reduzem esse risco.',
sinais:['Tela que demora minutos para bloquear.','Senha anotada no bloco de notas ou em foto.','Mensagens aparecendo na tela bloqueada.'],
fazer:['Cadastre o aparelho e uma pessoa de confiança no Celular Seguro.','Bloqueie a tela em 30 segundos ou menos.','Coloque PIN no chip e esconda o conteúdo das notificações.','Digite *#06# e anote o IMEI fora do celular.'],
frase:'Faça os ajustes antes de precisar deles.'}
];

// Lista de tarefas: [id, tarefa, como fazer, minutos]
const CASA = [
['email','Trocar a senha do e-mail','Ele recupera todas as outras contas. Use uma senha que não exista em nenhum outro lugar.',5],
['2fa','Ativar duas etapas no e-mail','Nas configurações de segurança da conta.',4],
['zap','Criar o PIN do WhatsApp','Configurações, Conta, Confirmação em duas etapas.',2],
['tela','Bloquear a tela em 30 segundos','E esconder o conteúdo das notificações na tela bloqueada.',2],
['atual','Atualizar o celular e os aplicativos','Boa parte das atualizações fecha falhas já conhecidas.',5],
['seguro','Cadastrar o Celular Seguro','Com a conta gov.br. Inclua uma pessoa de confiança.',5],
['pix','Reduzir o limite do Pix','No aplicativo do banco. Vale principalmente para o limite noturno.',3],
['bc','Ativar o BC Protege+','No Meu BC, do Banco Central. Impede que abram conta em seu nome. Exige gov.br prata ou ouro com duas etapas.',5],
['palavra','Combinar a palavra secreta da família','Pessoalmente. Serve para confirmar quem está do outro lado.',2]
];

// Palavras: [termo, explicação, comparação]
const PALAVRAS = [
['Phishing','Mensagem falsa feita para você entregar algo: senha, código, dinheiro.','É a isca no anzol.'],
['Link','Endereço que abre uma página. O texto pode dizer uma coisa e o endereço levar a outra.','É uma placa. Alguém pode ter trocado.'],
['Verificação em duas etapas','Confirmação extra além da senha.','É a segunda tranca da porta.'],
['Vazamento','Dados guardados por uma empresa que foram parar em mãos erradas.','É a agenda da recepção que sumiu.'],
['Malware','Programa feito para prejudicar. Vírus é um dos tipos.','É a visita que entra para furtar.'],
['Backup','Cópia dos seus arquivos em outro lugar.','É a chave reserva na casa da vizinha.'],
['Gerenciador de senhas','Cofre digital que cria e guarda senhas diferentes.','É o chaveiro com uma chave só para abrir.'],
['Engenharia social','Convencer alguém a abrir a porta, em vez de arrombar.','É o falso entregador no portão.']
];
