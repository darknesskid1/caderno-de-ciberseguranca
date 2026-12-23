// Aba "Ataques com IA". Os casos interativos são fictícios; o arquivo de casos reais traz fonte e tipo de evidência.

// Cada caso: id (vira o link #ia-<id>), quem (nome da vítima), cenas, finais, frase, nota do final, telas e códigos do ATT&CK.
// Cena: h hora, c canal, de quem, f fala, o opções. Opção: [texto, resposta, próxima cena, anotação].
// Anotação: [o que a pessoa tentou, confirma? (1 sim, 0 não), por quê]. Próxima cena 'certo' ou 'pagou' encerra. A primeira cena é sempre 'inicio'.
// Tela: [cor, hora, onde, resumo, o que a vítima vê, o que o atacante faz, onde quebra, o que a defesa faz].
const CENARIOS = [
{id:'advogado',nome:'A liberação do processo',tema:'Voz imitada',quem:'Lúcia',
intro:'Você é Lúcia e espera há dois anos o fim de um processo trabalhista. Chega uma mensagem da sua advogada.',
frase:'Voz não é prova. O número do contrato é.',
nota:'Para advogados existe também o <a href="https://confirmadv.oab.org.br/" rel="noopener noreferrer">ConfirmADV</a>, da OAB: o sistema escreve para o advogado, que tem cinco minutos para confirmar.',
attck:'T1589 (coleta de dados da vítima), T1588.007 (obtenção de IA), T1566.004 (phishing por voz), T1684.001 (falsa identidade) e T1657 (roubo financeiro)',
cenas:{
inicio:{h:'15h38',c:'Mensagem',de:'Número novo, com a foto da Dra. Renata',
f:'Boa tarde, Lúcia! É a Dra. Renata Prado, este é o meu número novo. Saiu a liberação do seu processo contra a Transportes Vale Sul: <b>R$ 18.420,00</b>. O alvará está anexo. Podemos resolver ainda hoje?',
o:[
['Pergunto o número do processo','“Claro, Lúcia.” Ela manda o número certo, com o nome da empresa e a vara.','ligacao',['Perguntar o número do processo',0,'Em regra, processo é público. O golpista leu o mesmo que você poderia ler.']],
['Peço que ela me ligue, para eu ouvir a voz','O telefone toca na mesma hora.','ligacao',['Pedir para ouvir a voz',0,'Voz pode ser imitada, e quem ligou foi o número novo. Você confirmou com o próprio golpista.']],
['Ligo para o escritório, no número do contrato','','certo',['Ligar para o número do contrato',1,'O golpista não controla esse telefone. Foi você que escolheu o canal.']]]},
ligacao:{h:'15h44',c:'Ligação',de:'Mesmo número novo',
f:'“Lúcia, sou eu.” É a voz da Dra. Renata. “Falta só a guia de custas, <b>R$ 1.280</b>. Se não entrar até as quatro, o alvará volta para a fila, e aí são meses.”',
o:[
['Pergunto o que aconteceu na última audiência','“Foi em agosto, a empresa não quis acordo.” Está certo.','pressa',['Fazer uma pergunta sobre o caso',0,'O andamento do processo também pode ser consultado. A resposta só teria valor se nunca tivesse sido escrita em lugar nenhum.']],
['Peço o número da OAB e consulto','O registro existe e está regular, no nome dela.','pressa',['Consultar o registro na OAB',0,'O registro prova que a advogada existe. Não prova que é ela na ligação.']],
['Digo que vou desligar e ligar para o escritório','“Não desliga, Lúcia, eu perco o prazo!”','pressa',['Avisar que vai ligar de volta',0,'O plano está certo, mas avisar abriu espaço para a pressão. Desligue primeiro.']]]},
pressa:{h:'15h52',c:'Ligação',de:'Mesmo número novo',
f:'“Fica na linha comigo. E não comenta com ninguém do escritório, porque corre em segredo de justiça. Te mandei a chave Pix.”',
o:[
['Desligo e ligo para o número do contrato','','certo',['Desligar e ligar para o número do contrato',1,'O golpista não controla esse telefone. Foi você que escolheu o canal.']],
['Abro o banco para ver em nome de quem está a chave','A tela mostra: M. A. Souza Intermediações.','pix',['Conferir o nome de quem recebe',0,'Ajuda a desconfiar, mas não encerra a dúvida: o golpista já tem uma explicação pronta para o nome.']],
['Pago, porque são quase quatro horas','','pagou',null]]},
pix:{h:'15h56',c:'Aplicativo do banco',de:'Confirmação do Pix',
f:'Recebedor: <b>M. A. Souza Intermediações</b><br>Valor: <b>R$ 1.280,00</b><br><br>Na linha, a voz explica: “É a empresa que recolhe as custas para a gente.”',
o:[
['Cancelo, desligo e ligo para o número do contrato','','certo',['Cancelar e ligar para o número do contrato',1,'O golpista não controla esse telefone. Foi você que escolheu o canal.']],
['Confirmo o pagamento','','pagou',null]]}
},
finais:{
certo:['Você confirmou o pedido','Quem atende é a secretária do escritório. A Dra. Renata está em audiência, não trocou de número e não pediu pagamento nenhum. O dinheiro ficou com você.'],
pagou:['O Pix foi para o golpista','Às 16h10 o número novo bloqueou você. O escritório nunca pediu esse pagamento. Isso acontece com gente atenta: tudo o que você podia ver e ouvir combinava.']
},
telas:[
['udp','Dias antes','Site do tribunal','Dados do processo são lidos','Nada. Lúcia não recebe aviso quando alguém consulta o processo dela.',
'Procura processos perto do fim e anota nome das partes, valor, vara e advogado. Quase tudo já é público.','Ele sabe do processo, mas não sabe o que Lúcia e a advogada combinaram entre si.',
'O escritório combina a regra na assinatura do contrato: por qual número fala e como pede pagamento. Assim a cliente já sabe o que estranhar.'],
['icmp','Dias antes','Vídeos públicos','A voz da advogada é imitada','Nada. A advogada também não fica sabendo.',
'Usa falas gravadas em palestras e redes sociais para imitar a voz. É a etapa em que a IA entra.','A voz só convence enquanto a conversa acontece no canal dele.',
'Voz e rosto deixam de valer como senha. No escritório ou na empresa, pedido de dinheiro por voz exige confirmação por outro canal.'],
['http','15h38','Mensagem','Número novo, foto conhecida','A foto, o nome e o número do processo certos. Nenhum erro de português.',
'Escreve um texto limpo e correto. Procurar erro de português deixou de ser um bom teste.','O número é novo. A história da troca de número existe para esconder isso.',
'Guarda a conversa exportada, o número e o horário. Avisa os outros clientes, porque o golpe costuma vir em lote.'],
['syn','15h44','Ligação','A voz pede com pressa','A voz de quem ela conhece há dois anos, um prazo e um motivo.',
'Mantém Lúcia na linha. Enquanto ela fala com ele, não fala com o escritório.','Desligar. Ele não consegue atender o telefone do contrato.',
'Treina a frase pronta: “Vou desligar e ligo no número do contrato”. Quem treinou não precisa decidir sob pressão.'],
['rst','15h56','Pix','O dinheiro sai para um terceiro','O nome de uma empresa que ela nunca viu e uma explicação para isso.',
'Recebe em conta de terceiro e espalha o valor rápido, para sobrar pouco a bloquear.','O nome do recebedor aparece antes da confirmação.',
'Aciona o banco e pede o MED. O comprovante traz o identificador da transação, que começa com E e permite rastrear o caminho do dinheiro.']
]},

{id:'doacao',nome:'A cirurgia da Bia',tema:'Vídeo falso',quem:'Tiago',
intro:'Você é Tiago. No fim do dia, entre um vídeo e outro, aparece um padre que a sua mãe acompanha há anos.',
frase:'Vídeo não é prova. O canal oficial é.',
nota:'Denuncie o anúncio na própria rede social e guarde prints da página, do endereço e do nome de quem recebe. Quem quer doar não precisa desistir: precisa só começar pelo site da instituição.',
attck:'T1593.001 (busca em redes sociais), T1588.007 (obtenção de IA), T1583.001 (registro de domínio), T1583.008 (anúncio malicioso), T1684.001 (falsa identidade) e T1657 (roubo financeiro)',
cenas:{
inicio:{h:'20h12',c:'Vídeo patrocinado',de:'Padre Anselmo, Casa São Elói',
f:'O padre olha para a câmera: “Faltam só <b>R$ 9 mil</b> para a cirurgia da Bia. A meta fecha à meia-noite. Cinquenta reais já ajudam.” O rosto, a voz e a sala são os de sempre.',
o:[
['Leio os comentários','São quase dois mil. “Já doei.” “Deus abençoe essa menina.”','pagina',['Ler os comentários',0,'Quem publica o golpe também pode publicar os elogios e apagar os avisos.']],
['Procuro defeitos no rosto e na boca','Você assiste três vezes. Não encontra nada fora do lugar.','pagina',['Procurar defeitos no vídeo',0,'Achar um defeito revela o golpe. Não achar não prova nada, e os vídeos melhoram a cada mês.']],
['Fecho a rede e digito o endereço da Casa São Elói','','certo',['Abrir o site oficial por conta própria',1,'Você chegou ao site sem passar pelo anúncio. O golpista não controla esse caminho.']]]},
pagina:{h:'20h16',c:'Página da campanha',de:'doe-casasaoeloi.example',
f:'<b>Ajude a Bia</b><br>91% da meta<br><br>Casa São Elói, com CNPJ no rodapé<br>Selo “Campanha verificada”<br>Cadeado ao lado do endereço',
o:[
['Consulto o CNPJ do rodapé','O CNPJ existe, está ativo e é mesmo da Casa São Elói.','pix',['Consultar o CNPJ do rodapé',0,'O número é verdadeiro porque foi copiado do site verdadeiro. Ele prova que a instituição existe, não que a página é dela.']],
['Confiro o cadeado do endereço','A conexão é segura e o certificado é válido.','pix',['Conferir o cadeado',0,'O cadeado diz que ninguém lê a conversa no caminho. Não diz se do outro lado há gente honesta.']],
['Escolho R$ 50 e sigo para o Pix','','pix',null]]},
pix:{h:'20h19',c:'Aplicativo do banco',de:'Confirmação do Pix',
f:'Recebedor: <b>BC Soluções Digitais Ltda.</b><br>Valor: <b>R$ 50,00</b>',
o:[
['Cancelo e digito o endereço da Casa São Elói','','certo',['Cancelar e abrir o site oficial',1,'Você chegou ao site sem passar pelo anúncio. O golpista não controla esse caminho.']],
['Pergunto no chat da página quem é essa empresa','“É a nossa processadora de doações. Pode confiar!”','insiste',['Perguntar no chat da página',0,'O chat é da página. Você perguntou ao golpista se era golpe.']],
['Confirmo, são só cinquenta reais','','pagou',null]]},
insiste:{h:'20h22',c:'Chat da página',de:'Atendimento da campanha',
f:'“Tiago, faltam <b>três pessoas</b> para fechar a meta. A Bia está internada esperando. Posso contar com você?”',
o:[
['Fecho a página e digito o endereço da Casa São Elói','','certo',['Fechar tudo e abrir o site oficial',1,'Você chegou ao site sem passar pelo anúncio. O golpista não controla esse caminho.']],
['Confirmo o Pix','','pagou',null]]}
},
finais:{
certo:['Você confirmou o pedido','No topo do site oficial há um aviso: a Casa São Elói não tem campanha para nenhuma Bia, e o vídeo do padre é falso. A página ensina como doar de verdade.'],
pagou:['O Pix foi para o golpista','A página some em dois dias. Cinquenta reais parecem pouco para reclamar, e o golpe conta com isso: ele ganha na quantidade. Conteste mesmo assim, porque cada registro ajuda a ligar os pontos.']
},
telas:[
['udp','Dias antes','Vídeos públicos','O rosto do padre é copiado','Nada. O padre também não sabe.',
'Escolhe alguém em quem muita gente confia e que tem horas de vídeo publicadas. A IA cria uma fala que nunca existiu.','O vídeo só existe no perfil e no anúncio dele, nunca no canal oficial.',
'A instituição publica em um só lugar a lista de campanhas ativas e a chave Pix, e repete esse endereço em toda missa, vídeo e panfleto.'],
['icmp','Dias antes','Página nova','A campanha é montada','Nada ainda.',
'Copia nome, logotipo e CNPJ do site verdadeiro e registra um endereço parecido.','O endereço é parecido, mas não é o mesmo, e foi criado há poucos dias.',
'Acompanha certificados e domínios novos com o nome da instituição. Os registros de certificados são públicos, e a página falsa costuma aparecer ali antes do anúncio.'],
['http','20h12','Anúncio','O vídeo chega a quem se importa','Um rosto querido, uma criança doente e um prazo.',
'Paga para mostrar o vídeo a quem costuma se comover com o assunto. O prazo existe para ninguém sair da rede e procurar.','Sair do aplicativo. O anúncio perde a força fora dele.',
'Denuncia o anúncio e guarda o link, o nome do anunciante e a data. Sem isso, a plataforma e a polícia têm pouco por onde começar.'],
['syn','20h16','Página','Tudo parece conferido','CNPJ, selo e cadeado. Os três sinais que ensinaram Tiago a procurar.',
'Entrega de propósito as provas que a vítima aprendeu a pedir. Um selo é só uma imagem.','Nenhum desses sinais foi escolhido por Tiago. Todos vieram do golpista.',
'Ensina a trocar a pergunta: em vez de “a página parece certa?”, “cheguei aqui por um caminho meu?”.'],
['rst','20h19','Pix','O nome não é o da instituição','Uma empresa desconhecida no lugar da Casa São Elói.',
'Usa uma empresa para receber muitos valores pequenos, que chamam menos atenção um a um.','O nome do recebedor aparece antes da confirmação, e o golpista não consegue trocá-lo pelo da instituição.',
'O banco procura conta nova que recebe centenas de valores iguais. Quem doou contesta pelo MED, mesmo que o valor seja pequeno.']
]},

{id:'chefe',nome:'A reunião de nove minutos',tema:'Reunião falsa',quem:'Marcos',
intro:'Você é Marcos, do financeiro da Metalúrgica Boa Vista. São cinco da tarde de uma sexta-feira e o diretor precisa de você.',
frase:'Reunião não é autorização. A segunda aprovação é.',
nota:'Na empresa, a regra protege quem executa: Marcos não precisa desconfiar do diretor, só cumprir o combinado. Há uma <a href="#ia-combinado">folha pronta para empresas</a> nesta página. Se o dinheiro já saiu, ligue para o banco na mesma hora e preserve a gravação, o convite e as mensagens.',
attck:'T1591 (coleta de dados da organização), T1588.007 (obtenção de IA), T1566.003 (phishing por serviço de terceiro), T1684.001 (falsa identidade) e T1657 (roubo financeiro)',
cenas:{
inicio:{h:'17h05',c:'Mensagem',de:'Álvaro, diretor (número não salvo)',
f:'Marcos, estou no celular reserva. Entra agora nesta reunião, por favor. É a compra da concorrente e <b>ainda é sigiloso</b>.',
o:[
['Pergunto se é ele mesmo','“Sou eu, Marcos. O pessoal já está na sala.”','reuniao',['Perguntar se é ele mesmo',0,'Um golpista responde que sim. A resposta veio pelo mesmo canal do pedido.']],
['Entro com a câmera ligada, para ver o rosto dele','A sala abre com três pessoas já conectadas.','reuniao',['Entrar para ver o rosto',0,'Rosto em vídeo pode ser imitado, e quem escolheu a sala foi quem fez o pedido.']],
['Ligo para o celular dele que está no cadastro','','certo',['Ligar para o número do cadastro',1,'O número já estava na empresa antes do pedido. O golpista não controla esse telefone.']]]},
reuniao:{h:'17h09',c:'Reunião por vídeo',de:'Álvaro, a gerente jurídica e um consultor',
f:'“Precisamos do sinal hoje: <b>R$ 186.000</b>. O jurídico já aprovou.” Na tela ao lado, a gerente concorda com a cabeça.',
o:[
['Peço que ele vire o rosto de lado','Ele vira, sorri e comenta que a conexão está ruim.','ordem',['Pedir que vire o rosto',0,'Vale tentar, e o governo de Hong Kong recomenda. Mas só a falha ensina algo: passar no teste não prova que é ele.']],
['Observo se os outros confirmam','A gerente diz: “Está tudo certo do nosso lado.”','ordem',['Contar com as outras pessoas da sala',0,'Todos podem ser falsos. Foi o que a polícia de Hong Kong descreveu em um caso real de 2024.']],
['Digo que acima de R$ 50 mil preciso da segunda aprovação e saio','','certo',['Cumprir a regra da segunda aprovação',1,'A segunda pessoa confirma com o diretor por conta própria. O golpista teria de enganar as duas, em canais diferentes.']]]},
ordem:{h:'17h14',c:'Mensagem',de:'Álvaro, diretor (número não salvo)',
f:'Os dados da conta estão aqui no chat. <b>Não envolva mais ninguém</b>, isso pode vazar para o mercado. Eu respondo pela decisão.',
o:[
['Peço a ordem por e-mail','Chega em um minuto, com a assinatura e o logotipo dele. O remetente é alvaro@boavista-metalurgica.example.','banco',['Pedir a ordem por e-mail',0,'O endereço não é o da empresa. Papel e assinatura chegam pelo mesmo golpista que fez o pedido.']],
['Ligo para o celular dele que está no cadastro','','certo',['Ligar para o número do cadastro',1,'O número já estava na empresa antes do pedido. O golpista não controla esse telefone.']],
['Abro o banco para adiantar','','banco',null]]},
banco:{h:'17h21',c:'Banco da empresa',de:'Nova transferência',
f:'Favorecido: <b>Horizonte Participações Ltda.</b><br>Valor: <b>R$ 186.000,00</b><br>Primeiro pagamento para esta conta<br><br>Nova mensagem de Álvaro: “Conseguiu?”',
o:[
['Paro e ligo para o celular dele que está no cadastro','','certo',['Parar e ligar para o número do cadastro',1,'O número já estava na empresa antes do pedido. O golpista não controla esse telefone.']],
['Confirmo a transferência','','pagou',null]]}
},
finais:{
certo:['Você confirmou o pedido','Álvaro atende no carro, a caminho de casa. “Que reunião?” Ele não tem celular reserva, e a gerente jurídica está de férias. O dinheiro não saiu.'],
pagou:['A transferência foi para o golpista','Às 17h50 o Álvaro verdadeiro liga para falar de outro assunto. Marcos viu o rosto, ouviu a voz e recebeu a ordem por escrito. O que faltou foi a empresa ter uma regra que ele pudesse seguir.']
},
telas:[
['udp','Semanas antes','Site e redes','A empresa é mapeada','Nada. O organograma está no site e nas redes profissionais.',
'Descobre quem manda, quem paga e como o diretor fala. Entrevistas e eventos gravados fornecem rosto e voz.','Ele sabe quem são as pessoas, mas não conhece as regras internas de pagamento.',
'Não dá para apagar tudo. Dá para presumir que esses dados são conhecidos e não usá-los como prova de identidade.'],
['icmp','17h05','Mensagem','Celular reserva e segredo','O nome do diretor e um assunto importante.',
'Usa um número novo e pede sigilo. O sigilo serve para Marcos não perguntar a ninguém.','Ligar para o número do cadastro. Leva um minuto.',
'A diretoria combina, por escrito, que nunca pedirá pagamento por celular novo nem punirá quem conferir.'],
['http','17h09','Reunião','Rostos conhecidos na tela','O diretor, a gerente e um consultor, todos à vontade.',
'Mostra vídeo preparado ou rosto trocado. Fala pouco, culpa a conexão e volta logo para as mensagens.','A regra da segunda aprovação. Ela não depende de Marcos perceber nada.',
'Reunião oficial só pela conta da empresa, com sala de espera e identificação de quem é de fora. O registro da reunião mostra de quais contas as pessoas entraram.'],
['syn','17h14','E-mail','A ordem chega por escrito','Assinatura, logotipo e um endereço quase igual.',
'Registra um domínio parecido. O e-mail passa nas verificações técnicas, porque o domínio é mesmo dele.','O domínio é outro.',
'Marca mensagem de fora com aviso visível e bloqueia domínios parecidos. SPF, DKIM e DMARC protegem o domínio da empresa, não os imitados.'],
['rst','17h21','Banco','Primeiro pagamento para a conta','Um favorecido novo e o diretor perguntando se já foi.',
'Tem conta pronta para receber e dividir o valor logo depois.','O banco da empresa pode exigir duas pessoas para liberar favorecido novo.',
'Configura a dupla aprovação no banco e no sistema de pagamentos. Se saiu, liga para o banco na hora, preserva as evidências e registra ocorrência.']
]}
];

const COMBINADO = {
familia:['Combinado da família','Quem pedir dinheiro, senha ou código com urgência será confirmado antes. Vale para todos, e ninguém se ofende.',
['Desligue. Não avise que vai conferir.','Ligue para o número escrito nesta folha, nunca para o que acabou de chamar.','Peça a palavra combinada. Ela foi escolhida pessoalmente e não está anotada aqui nem em mensagem.','Ninguém atendeu? Ligue para outra pessoa da lista. Até confirmar, nada é pago.'],['Nome','Telefone já conferido']],
empresa:['Combinado da empresa','Pagamento novo, troca de conta bancária ou pedido urgente da chefia só segue depois de confirmado por outro canal. Vale também para a diretoria.',
['Não responda pelo canal em que o pedido chegou.','Ligue para o contato do cadastro ou desta folha, nunca para o que veio no pedido.','Acima de R$ ____________, uma segunda pessoa aprova.','Registre quem confirmou, quando e por qual telefone. Sem registro, não se paga.'],['Quem autoriza ou fornecedor','Telefone do cadastro']]
};

// Casos reais: [data, título, o que se sabe, o que confirmar resolveria, tipo de evidência, cuidado, [[fonte, link]]]
const REAIS = [
['Maio de 2026','A central que imitava advogados','Oito pessoas foram presas em São Paulo. O grupo usava dados de processos reais e, em alguns casos, a voz imitada do advogado. A polícia identificou ao menos 12 vítimas e cerca de R$ 10 milhões movimentados em seis meses.','Ligar para o telefone do contrato.','Investigação policial','São suspeitos, não condenados. Os comunicados oficiais falam em tecnologia que reproduz a voz; a imprensa a identifica como IA.',[['OAB SP','https://www.oabsp.org.br/noticia/26-05-20-1636-operacao-conjunta-da-oab-sp-e-policia-civil-prende-organizacao-criminosa-que-movimentou-r-milhoes-com-golpe-do-falso-advogado'],['Agência SP','https://www.agenciasp.sp.gov.br/golpe-do-advogado-entenda-como-agia-a-quadrilha-presa-em-sao-paulo/'],['Imprensa','https://www.acessa.com/noticias/2026/05/326019-golpe-usava-ia-para-clonar-voz-de-advogados-diz-policia-de-sp-oito-suspeitos-sao-presos.html']]],
['Outubro de 2026','A campanha de doação com rostos famosos','Vídeos falsos de um cantor e de padres conhecidos pediam doações em redes sociais. Cinco pessoas foram presas em operação da Polícia Civil do Distrito Federal, que estima cerca de R$ 10 milhões arrecadados.','Procurar a campanha no canal oficial da instituição, sem usar o link do vídeo.','Investigação policial','São suspeitos, não condenados. O número de vítimas não foi informado.',[['Jornal de Brasília','https://jornaldebrasilia.com.br/brasilia/pcdf-prende-suspeitos-de-arrecadar-quase-r-10-milhoes-com-falsas-campanhas-de-doacao/']]],
['Janeiro de 2024','A reunião em que só um era real','Um funcionário da Arup em Hong Kong entrou em uma reunião por vídeo com um falso diretor financeiro e outros colegas imitados. Ele transferiu cerca de 200 milhões de dólares de Hong Kong. A empresa confirmou o uso de voz e imagem falsas.','Ligar para o diretor pelo número do cadastro e exigir uma segunda aprovação.','Investigação policial','A polícia acredita que a reunião era gravada, sem interação real. Em junho de 2024, última resposta oficial que consultamos, a investigação continuava.',[['Governo de Hong Kong','https://www.info.gov.hk/gia/general/202406/26/P2024062600192.htm'],['Dezeen','https://www.dezeen.com/2024/05/17/arup-victim-deepfake-video-scam/']]],
['Ano de 2025','O primeiro ano em que o FBI contou','22.364 queixas registradas nos Estados Unidos citaram IA, com perdas de US$ 893 milhões. A maior parte, US$ 632 milhões, veio de falsos investimentos.','Conferir a empresa no órgão regulador antes de transferir.','Estatística oficial','São relatos de vítimas. Quem não percebeu a IA não aparece na conta.',[['FBI, relatório anual de 2025, páginas 39 a 42','https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf']]],
['Novembro de 2026','O servidor que atacava sozinho','O Google relata um servidor que comparava versões de programas, criava o ataque e o executava sem intervenção humana.','Aqui não há pedido a confirmar. A defesa é aplicar correções depressa.','Empresa relata','Os dados são do próprio Google. O relatório também diz que muitos ataques escritos por IA não funcionam.',[['Google Threat Intelligence','https://cloud.google.com/blog/topics/threat-intelligence/agentic-threat-activity-crosses-a-significant-threshold']]],
['Setembro de 2025','A espionagem que usou um assistente','A Anthropic relata uma campanha em que o Claude executou de 80% a 90% do trabalho contra cerca de 30 alvos, com sucesso em poucos. A IA também inventou senhas que não existiam.','Aqui também não há pedido. Contam a verificação em duas etapas, o registro de acessos e a resposta rápida.','Empresa relata','A empresa fala do próprio produto, o mesmo usado para produzir este site.',[['Anthropic','https://www.anthropic.com/news/disrupting-AI-espionage']]]
];

const ESTUDOS = [
['80%','das vezes, as pessoas acharam que a voz clonada e a original eram da mesma pessoa.','604 participantes, com gravações em inglês.',['Scientific Reports, 2025','https://pmc.ncbi.nlm.nih.gov/articles/PMC11958761/']],
['60%','das vezes, reconheceram a voz artificial como artificial. No chute, seriam 50%.','Mesmo estudo. Não encontramos um equivalente em português.',['Scientific Reports, 2025','https://pmc.ncbi.nlm.nih.gov/articles/PMC11958761/']],
['1,7','ponto percentual a menos de falhas entre quem foi treinado contra phishing.','19.789 funcionários de um hospital universitário nos Estados Unidos, em oito meses.',['UC San Diego, 2025','https://sysnet.ucsd.edu/~voelker/pubs/phishtrain-oakland25.pdf']]
];
