// Aba "Ataques com IA". O caso é fictício; o arquivo de casos reais traz fonte e tipo de evidência.

// Caso interativo. Cada cena: [hora, canal, quem fala, fala, opções]. Opção: [texto, resposta, próxima cena, anotação].
// Anotação: [o que a pessoa tentou, prova? (1 sim, 0 não), por quê]. Próxima cena 'certo' ou 'pagou' encerra.
const LIGACAO = {
mensagem:{h:'15h38',c:'Mensagem',de:'Número novo, com a foto da Dra. Renata',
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
};
const FINAIS = {
certo:['Você confirmou o pedido','Quem atende é a secretária do escritório. A Dra. Renata está em audiência, não trocou de número e não pediu pagamento nenhum. O dinheiro ficou com você.'],
pagou:['O Pix foi para o golpista','Às 16h10 o número novo bloqueou você. O escritório nunca pediu esse pagamento. Isso acontece com gente atenta: tudo o que você podia ver e ouvir combinava.']
};

// O mesmo golpe em três telas: [cor, hora, onde, resumo, vítima, atacante, onde quebra, defensor]
const TELAS = [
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
['Ano de 2025','O primeiro ano em que o FBI contou','22.364 queixas registradas nos Estados Unidos citaram IA, com perdas de US$ 893 milhões. A maior parte, US$ 632 milhões, veio de falsos investimentos.','Conferir a empresa no órgão regulador antes de transferir.','Estatística oficial','São relatos de vítimas. Quem não percebeu a IA não aparece na conta.',[['FBI, relatório anual de 2025, páginas 39 a 42','https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf']]],
['Novembro de 2026','O servidor que atacava sozinho','O Google relata um servidor que comparava versões de programas, criava o ataque e o executava sem intervenção humana.','Aqui não há pedido a confirmar. A defesa é aplicar correções depressa.','Empresa relata','Os dados são do próprio Google. O relatório também diz que muitos ataques escritos por IA não funcionam.',[['Google Threat Intelligence','https://cloud.google.com/blog/topics/threat-intelligence/agentic-threat-activity-crosses-a-significant-threshold']]],
['Setembro de 2025','A espionagem que usou um assistente','A Anthropic relata uma campanha em que o Claude executou de 80% a 90% do trabalho contra cerca de 30 alvos, com sucesso em poucos. A IA também inventou senhas que não existiam.','Aqui também não há pedido. Contam a verificação em duas etapas, o registro de acessos e a resposta rápida.','Empresa relata','A empresa fala do próprio produto, o mesmo usado para produzir este site.',[['Anthropic','https://www.anthropic.com/news/disrupting-AI-espionage']]]
];

const ESTUDOS = [
['80%','das vezes, as pessoas acharam que a voz clonada e a original eram da mesma pessoa.','604 participantes, com gravações em inglês.',['Scientific Reports, 2025','https://pmc.ncbi.nlm.nih.gov/articles/PMC11958761/']],
['60%','das vezes, reconheceram a voz artificial como artificial. No chute, seriam 50%.','Mesmo estudo. Não encontramos um equivalente em português.',['Scientific Reports, 2025','https://pmc.ncbi.nlm.nih.gov/articles/PMC11958761/']],
['1,7','ponto percentual a menos de falhas entre quem foi treinado contra phishing.','19.789 funcionários de um hospital universitário nos Estados Unidos, em oito meses.',['UC San Diego, 2025','https://sysnet.ucsd.edu/~voelker/pubs/phishtrain-oakland25.pdf']]
];
