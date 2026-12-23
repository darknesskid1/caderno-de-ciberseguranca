// Organização do site. O menu, o início, as páginas de caminho e o "próximo passo" saem daqui.
// Passo: [id da página, nome, o que a pessoa ganha com ele]
const CAMINHOS=[
{id:'proteger',nome:'Proteger-se',para:'Para todo mundo',h:'Proteja o seu dinheiro, as suas contas e a sua família',
t:'Cinco passos, sem termo técnico e sem instalar nada. Faça na ordem ou vá direto ao que precisa.',
passos:[
['golpes','Conheça os golpes','Doze golpes comuns: a cena, os sinais e o que fazer.'],
['ia','Voz e vídeo falsos','Decida sob pressão em três casos com inteligência artificial.'],
['treino','Treine o olho','Descubra o dono de um link e julgue mensagens reais e falsas.'],
['rastro','Seu rastro','Veja o que este site já sabe sobre você sem perguntar.'],
['casa','Arrume a casa','Nove tarefas curtas para fechar as portas mais usadas.']]},
{id:'estudar',nome:'Estudar',para:'Para quem quer a área',h:'Estude cibersegurança investigando',
t:'Da teoria ao relatório de incidente. Comece pelos fundamentos se você nunca estudou o assunto.',
passos:[
['fundamentos','Fundamentos','Sete módulos, do básico ao avançado, com evidência real, exercícios e avaliação.'],
['tecnicas','Técnicas','Como o ataque funciona, como detectar e como se defender.'],
['simulacoes','Simulações','Seis provas, uma dúvida e um relatório para fechar.'],
['consulta','Consulta','Portas, eventos, comandos e leis, para usar enquanto investiga.']]}
];

// Canais oficiais de cada emergência: [o que fazer lá, endereço que a pessoa deve ver, link, aviso]
const C_BC=['Reclamar do banco no Banco Central','bcb.gov.br','https://www.bcb.gov.br/meubc/registrar_reclamacao','O banco tem até 10 dias úteis para responder. O Banco Central não resolve o caso individual.'],
C_CONS=['Reclamar da empresa','consumidor.gov.br','https://www.consumidor.gov.br/','A própria empresa responde por ali.'],
C_REG=['Ver contas e dívidas abertas no seu nome','bcb.gov.br','https://www.bcb.gov.br/meubc/registrato','É o Registrato. Exige conta gov.br prata ou ouro com duas etapas.'],
C_GOOG=['Recuperar a conta Google','accounts.google.com','https://accounts.google.com/signin/recovery','De preferência em um aparelho que você já usava.'];
const CANAIS={
pix:[C_BC,C_CONS],
senha:[C_GOOG,['Recuperar o Instagram','instagram.com','https://www.instagram.com/hacked/','Página da própria rede para conta invadida.'],C_REG],
celular:[['Emitir o alerta do Celular Seguro','celularseguro.mj.gov.br','https://celularseguro.mj.gov.br/','Entre com a conta gov.br.'],['Bloquear ou apagar um Android','google.com','https://www.google.com/android/find/','Use a conta Google que estava no aparelho.'],['Bloquear ou apagar um iPhone','icloud.com','https://www.icloud.com/find/','Use a Conta Apple que estava no aparelho.']],
documentos:[['Ativar o BC Protege+','bcb.gov.br','https://www.bcb.gov.br/meubc/bcprotege','Gratuito. Exige conta gov.br prata ou ouro com duas etapas.'],['Avisar a Serasa sobre os documentos','serasa.com.br','https://www.serasa.com.br/premium/documentos-perdidos-extraviados/','O alerta é gratuito. Não é preciso assinar o serviço pago.'],C_REG],
whatsapp:[['Ajuda do WhatsApp para conta roubada','faq.whatsapp.com','https://faq.whatsapp.com/1131652977717250/?lang=pt_br','A recuperação é feita no próprio aplicativo.']],
cartao:[C_BC,C_CONS],
app:[C_GOOG,C_REG]
};

// Delegacias virtuais por estado. Fonte: lista do Ministério da Justiça para o Celular Seguro, conferida em 23/12/2026.
// GO e DF usam o endereço atual do serviço, porque o da lista estava errado ou só apontava para uma página intermediária.
const SINESP='https://delegaciavirtual.sinesp.gov.br/portal/home';
const DELEGACIAS=[['AC','Acre'],['AL','Alagoas'],['AP','Amapá'],['AM','Amazonas'],['BA','Bahia'],['CE','Ceará','https://www.delegaciaeletronica.ce.gov.br'],['DF','Distrito Federal','https://delegaciaeletronica.pcdf.df.gov.br/'],['ES','Espírito Santo','https://delegaciaonline.sesp.es.gov.br'],['GO','Goiás','https://raivirtual.ssp.go.gov.br/'],['MA','Maranhão'],['MT','Mato Grosso','https://delegaciadigital.pjc.mt.gov.br'],['MS','Mato Grosso do Sul','http://devir.pc.ms.gov.br'],['MG','Minas Gerais','https://delegaciavirtual.sids.mg.gov.br'],['PA','Pará','https://www.delegaciavirtual.pa.gov.br'],['PB','Paraíba','https://delegaciaonline.pc.pb.gov.br'],['PR','Paraná','https://www.policiacivil.pr.gov.br/BO'],['PE','Pernambuco','https://servicos.sds.pe.gov.br/delegacia/'],['PI','Piauí'],['RJ','Rio de Janeiro','https://delegaciaonline.pcivil.rj.gov.br'],['RN','Rio Grande do Norte'],['RS','Rio Grande do Sul','https://www.delegaciaonline.rs.gov.br'],['RO','Rondônia'],['RR','Roraima'],['SC','Santa Catarina','https://delegaciavirtual.sc.gov.br/nova-ocorrencia'],['SP','São Paulo','https://www.delegaciaeletronica.policiacivil.sp.gov.br'],['SE','Sergipe'],['TO','Tocantins']];

// Treino de leitura de link: [quem o link diz ser, partes do endereço, índice do dono, confiável?, explicação]
const LINKS=[
['O Banco Aurora, onde você tem conta',['www.','bancoaurora.example','/conta','/entrar'],1,1,'O nome logo antes da terminação é o do banco. O que vem depois da barra é só a página.'],
['O Banco Aurora, avisando de uma compra',['bancoaurora.','seguro-acesso.example','/entrar'],1,0,'“bancoaurora” aparece primeiro, mas é só um enfeite que o dono de “seguro-acesso” criou. Quem manda é o nome colado na terminação.'],
['Os Correios, com um pacote retido',['rastreio-liberado.example','/correios','/pacote'],0,0,'“correios” está depois da barra. Qualquer pessoa pode criar uma página com esse nome dentro do próprio site.'],
['O Mercado Vila, com uma promoção',['ofertas.','mercadovila.example','/semana'],1,1,'“ofertas” é uma seção do site do mercado. O dono continua sendo “mercadovila”. O link é dele, e o preço você ainda confere.'],
['O Banco Aurora, pedindo atualização',['www.','bancoaur0ra.example','/atualizar'],1,0,'O dono é “bancoaur0ra”, com zero no lugar do “o”. É outro nome, registrado por outra pessoa.'],
['O Banco Aurora, pelo atalho do SMS',['bancoaurora.example@','login-rapido.example','/a1'],1,0,'O navegador ignora o que vem antes da arroba. O endereço de verdade começa depois dela.']
];
