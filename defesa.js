// Módulo Defesa e monitoramento, no mesmo formato de redes.js. Os alertas saem de laboratorio/regras.py sobre os registros publicados.
// Um exercício pede o SHA-256 de laboratorio/linux-avaliacao.log: se o arquivo mudar, atualize a resposta.
TRILHA.splice(TRILHA.findIndex(m=>m.id==='ia'),0,{
"id": "defesa",
"nome": "Defesa e monitoramento",
"nivel": "Intermediário",
"pre": "Linux e Redes.",
"desc": "Criar regras, triar alertas, conter um incidente e escrever o parecer.",
"novo": 1,
"aulas": [
[
"Detecção: do registro ao alerta",
"<p>Um centro de operações de segurança, o <b>SOC</b>, não lê todas as linhas. Ele transforma registros em eventos, eventos em alertas e alertas em decisões.</p>\n<table><thead><tr><th>Etapa</th><th>O que acontece</th><th>O que dá errado</th></tr></thead><tbody><tr><td>Coletar</td><td>cada máquina envia seus registros</td><td>uma máquina para de enviar e ninguém nota</td></tr><tr><td>Normalizar</td><td>formatos diferentes ganham os mesmos campos</td><td>horários em fusos misturados</td></tr><tr><td>Correlacionar</td><td>uma regra junta eventos ligados</td><td>a regra olha o campo errado</td></tr><tr><td>Alertar</td><td>alguém recebe o resultado</td><td>volume grande demais, e o time ignora</td></tr></tbody></table>\n<p><b>As ferramentas.</b> O <b>SIEM</b> junta registros de várias fontes e aplica regras. O <b>EDR</b> observa processos dentro da máquina. O <b>IDS</b> observa o tráfego e avisa, e o <b>IPS</b> também bloqueia.</p>\n<p><b>Uma regra é uma pergunta.</b> “Houve mais de 5 falhas na mesma conta?” e “Houve falhas em 4 contas da mesma origem?” parecem iguais. Encontram ataques diferentes.</p>\n<p><b>O silêncio não prova nada.</b> Sem alerta, há três hipóteses: nada aconteceu, a regra não cobre o caso ou o registro não chegou. Testar a regra contra um ataque conhecido é o que separa as três.</p>",
"Qual ferramenta cruza registros de várias fontes?",
[
"SIEM",
"IPS",
"Antivírus"
],
0,
"Cruzar fontes é a função central do SIEM.",
{
"obj": "Ler o resultado de regras de detecção e explicar por que uma dispara e outra fica calada.",
"antes": "Módulo Linux, aulas 3 e 4. Os registros são os mesmos.",
"tempo": "30 min",
"nota": "Registros reais de dois servidores de laboratório isolados, gravados em 23/12/2026, em UTC. Pessoas e senhas são fictícias. Baixe as <a href=\"laboratorio/regras.py\" download>quatro regras em Python</a> e os registros do <a href=\"laboratorio/linux-auth.log\" download>web01</a> e do <a href=\"laboratorio/linux-avaliacao.log\" download>arq01</a> para repetir o resultado.",
"ex": {
"t": "Quatro regras, dois servidores invadidos",
"d": "Quatro regras rodaram sobre os registros dos dois servidores do módulo Linux. R1: mais de 5 falhas na mesma conta. R2: falhas em 4 contas da mesma origem. R3: sucesso após falha. R4: conta criada.",
"ev": {
"linhas": [
"$ python3 regras.py linux-auth.log linux-avaliacao.log",
"25 eventos",
"17:37:19  R3 sucesso após falha  web01  marcos    192.168.10.23  1 falha(s) antes do sucesso",
"17:37:26  R2 contas por origem   web01  oracle    192.168.10.40  falhas em 4 contas da mesma origem",
"17:37:33  R3 sucesso após falha  web01  copia     192.168.10.40  2 falha(s) antes do sucesso",
"17:38:01  R4 conta criada        arq01  suporte2  -              nova conta no sistema"
],
"cab": "",
"tit": ""
},
"passos": [
[
"25 eventos, 4 alertas",
"A normalização separou 25 eventos úteis entre as linhas dos dois arquivos. Quatro mereceram atenção.",
1,
5
],
[
"R1 ficou calada",
"Foram 17 falhas ao todo, mas nenhuma conta passou de duas falhas. A regra mais comum do mercado não viu o ataque.",
1,
5
],
[
"R2 pegou em dois segundos",
"A primeira falha foi às 17:37:24. Na quarta conta diferente, às 17:37:26, a regra disparou. O invasor só entrou às 17:37:33.",
3,
3
],
[
"R3 disparou duas vezes",
"Marcos errou uma vez e acertou, do próprio computador. A conta copia foi invadida. A regra é a mesma, e o significado é oposto. Quem separa os dois é o contexto.",
2,
4
],
[
"R4 viu o efeito",
"A conta nova no arq01 gerou alerta. Mas ela é o fim da história naquele servidor, e não o começo.",
5,
5
],
[
"O que nenhuma regra viu",
"Às 17:37:48, a conta marcos entrou no arq01 a partir do .40, na primeira tentativa. Foi um login comum, sem falha antes. Esse é o ponto cego.",
3,
5
]
]
},
"pr": [
{
"q": "Qual regra nova teria pegado a entrada no arq01 às 17:37:48?",
"ops": [
[
"Mais de 3 falhas na mesma conta",
"Não houve nenhuma falha no arq01. Baixar o limite não muda isso."
],
[
"Qualquer login aceito, de qualquer origem",
"Pegaria este e todos os logins do dia. Um alerta que dispara sempre deixa de ser lido."
],
[
"Login aceito vindo de uma origem que já gerou alerta em outro servidor",
"O .40 disparou a R2 no web01 22 segundos antes. É para isso que serve reunir as máquinas em um só lugar.",
1
],
[
"Login fora do horário comercial",
"Eram 14h37 em Brasília. O ataque aconteceu em pleno expediente."
]
]
},
{
"q": "A R1 nunca disparou em seis meses. Qual é a conclusão correta?",
"ops": [
[
"Não houve tentativas de adivinhar senha",
"O exemplo mostra 17 falhas que ela não acusou."
],
[
"A regra é inútil e deve ser apagada",
"Ela pega o caso de muitas senhas em uma conta. Só não cobre o outro caso."
],
[
"O sistema está bem protegido",
"Falta de alerta mede a regra, e não a proteção."
],
[
"Não dá para saber sem testar a regra com um caso conhecido",
"Pode não ter havido ataque desse tipo, o limite pode estar errado ou o registro pode não chegar. O teste responde.",
1
]
]
},
{
"q": "Se a R2 exigisse 6 contas da mesma origem, em que horário dispararia? Falhas do .40, por conta: admin 17:37:24, root 25, teste 26, oracle 26, suporte 28, paula 30, marcos 31, copia 32.",
"certo": [
"17:37:30",
"30"
],
"dicas": {
"17:37:28": "Aí são 5 contas: admin, root, teste, oracle e suporte.",
"17:37:31": "Marcos é a sétima conta.",
"17:37:26": "Essa é a hora da quarta conta.",
"17:37:32": "copia é a oitava."
},
"padrao": "Conte os nomes na ordem até chegar ao sexto.",
"w": "Paula é a sexta conta. Sobrariam 3 segundos até a invasão. Limite alto demais atrasa, e baixo demais gera ruído.",
"ph": "00:00:00"
},
{
"q": "O arq01 parou de enviar registros há dois dias. Qual controle deveria perceber isso?",
"ops": [
[
"A regra R4, de conta criada",
"Sem registro chegando, nenhuma regra sobre o conteúdo dispara."
],
[
"Um alerta de ausência: fonte sem evento por mais tempo que o normal",
"Silêncio de uma fonte pode ser defeito ou alguém apagando rastros. Os dois casos pedem ação.",
1
],
[
"O antivírus do arq01",
"Ele não acompanha o envio de registros."
],
[
"A revisão mensal de relatórios",
"Pegaria, com até um mês de atraso."
]
]
}
],
"fontes": [
[
"MITRE ATT&CK DET, estratégias de detecção",
"https://attack.mitre.org/detectionstrategies/"
],
[
"Sigma, formato aberto de regras de detecção",
"https://github.com/SigmaHQ/sigma"
],
[
"NIST SP 800-92, gestão de registros",
"https://csrc.nist.gov/pubs/sp/800/92/final"
]
]
}
],
[
"Triagem: decidir com contexto",
"<p>Triar é decidir, em poucos minutos, entre fechar, observar e escalar. O erro não está só em fechar o que era real. Escalar tudo também é não decidir.</p>\n<p><b>Cinco perguntas, nesta ordem</b></p>\n<ol><li>O que exatamente a regra mediu?</li><li>Qual é o ativo e quanto ele importa?</li><li>Isso é normal para essa conta, essa origem e esse horário?</li><li>O que veio antes e depois?</li><li>O que mudaria a minha conclusão?</li></ol>\n<p><b>Por que tanto alerta é falso?</b> Ataques são raros perto do uso normal. Imagine 100.000 logins por dia, 10 deles maliciosos. Uma regra acerta 90% dos ataques e erra em só 1% dos logins normais. Ela aponta 9 ataques e cerca de 1.000 logins inocentes. De cada 100 alertas, menos de 1 é ataque. A regra não é ruim: o evento é que é raro.</p>\n<p>Por isso, cortar falsos positivos costuma valer mais do que detectar um pouco mais. E por isso o contexto pesa: ele muda a chance de cada alerta ser real.</p>\n<p><b>Como fechar um alerta.</b> Escreva o que foi verificado, com o quê e por que fechou. “Falso positivo”, sozinho, não ajuda o próximo turno nem corrige a regra.</p>",
"Um alerta de gravidade baixa mostra login após tentativas em várias contas. O que fazer?",
[
"Fechar, porque a gravidade é baixa",
"Investigar, porque o contexto pesa mais",
"Aguardar que o alerta se repita"
],
1,
"A gravidade vem da regra. O contexto pode mudar a prioridade.",
{
"obj": "Ordenar uma fila de alertas pelo risco real e justificar cada decisão em duas frases.",
"antes": "Aula 1 deste módulo.",
"tempo": "25 min",
"nota": "Registros reais de dois servidores de laboratório isolados, gravados em 23/12/2026, em UTC. Pessoas e senhas são fictícias. A lista de ativos é fictícia e foi escrita para a aula.",
"ex": {
"t": "A fila das 14h40",
"d": "Você assume o turno com quatro alertas abertos e a lista de ativos ao lado. Por onde começar?",
"ev": {
"linhas": [
"1  17:37:19  R3 sucesso após falha  web01  marcos    192.168.10.23  1 falha(s) antes do sucesso",
"2  17:37:26  R2 contas por origem   web01  oracle    192.168.10.40  falhas em 4 contas da mesma origem",
"3  17:37:33  R3 sucesso após falha  web01  copia     192.168.10.40  2 falha(s) antes do sucesso",
"4  17:38:01  R4 conta criada        arq01  suporte2  -              nova conta no sistema",
"",
"192.168.10.23  computador da sala do financeiro, usado por Paula e Marcos",
"192.168.10.40  notebook da sala de reunião, sem dono fixo",
"web01          site público e acesso remoto",
"arq01          relatórios financeiros e senha do banco de dados"
],
"cab": "",
"tit": ""
},
"passos": [
[
"Alerta 1: provável engano",
"Uma falha, dois segundos, computador habitual, conta da própria pessoa. Verifique se houve algo estranho na sessão. Se não houver, feche e registre o motivo.",
0,
0
],
[
"Alerta 2: ataque em curso",
"Quatro contas da mesma origem em dois segundos. Pessoas não fazem isso. O notebook é compartilhado, então a origem não aponta para ninguém.",
1,
1
],
[
"Alerta 3: mudou de fase",
"Mesma regra do alerta 1. Mas a origem é a do alerta 2, e a conta é de serviço. Tentativa virou acesso. Deixa de ser triagem e vira incidente.",
2,
2
],
[
"Alerta 4: parece isolado",
"Outro servidor, sem origem no alerta. Quem lê só este abre um chamado para “ver quem criou a conta”.",
3,
3
],
[
"Junte 3 e 4",
"Diferença de 28 segundos. Procure o .40 no arq01, e o login de marcos das 17:37:48 aparece. É um incidente só, em dois servidores.",
2,
3
],
[
"Ordem de trabalho",
"Primeiro 3 e 4 juntos: há acesso confirmado e o ativo mais sensível. O 2 entra como origem do caso. O 1 fica por último, mas não some: Marcos aparece nos dois lados.",
0,
8
]
]
},
"pr": [
{
"q": "São 50.000 logins normais por dia e uma regra que erra em 2% deles. Quantos alertas falsos por dia?",
"certo": [
"1000",
"1.000",
"mil"
],
"dicas": {
"100": "100 seria 0,2%. Multiplique 50.000 por 0,02.",
"500": "500 seria 1%.",
"10000": "10.000 seria 20%.",
"2500": "2.500 seria 5%."
},
"padrao": "Multiplique o total de logins normais pela taxa de erro: 50.000 × 0,02.",
"w": "Mil por dia, para um time que talvez consiga analisar cinquenta. A regra precisa de mais contexto antes de ir para a fila.",
"ph": "número"
},
{
"q": "Qual registro de encerramento é o melhor?",
"ops": [
[
"Falso positivo",
"Não diz o que foi verificado. Se estiver errado, ninguém descobre."
],
[
"Fechado porque Marcos é de confiança",
"Confiança na pessoa não prova quem usou a conta. Aliás, a conta dele foi usada pelo invasor."
],
[
"Fechado. Uma falha seguida de acerto em 2 s, do computador habitual. Sessão de 1 s, sem comando incomum. Regra gera ruído com 1 falha: sugerido mínimo de 3",
"Diz o que foi visto, por que fechou e o que melhorar. Outra pessoa consegue conferir.",
1
],
[
"Fechado por excesso de alertas na fila",
"É honesto, mas é um problema de regra a corrigir, e não um motivo de encerramento."
]
]
},
{
"q": "Uma varredura de portas interna dispara 300 alertas. A origem é o servidor da equipe de vulnerabilidades. O que fazer?",
"ops": [
[
"Fechar os 300, pois a origem é conhecida",
"E se o servidor da equipe tiver sido invadido? Confirme antes."
],
[
"Confirmar a janela aprovada e criar uma exceção limitada a essa origem, a esse tipo e a esse horário",
"A exceção estreita corta o ruído sem abrir um ponto cego. Fora da janela, o alerta volta a valer.",
1
],
[
"Desativar a regra de varredura",
"Aí uma varredura de verdade também passa."
],
[
"Isolar o servidor imediatamente",
"Pode ser atividade aprovada. Uma ligação de dois minutos evita uma parada."
]
]
},
{
"q": "Qual informação mais muda a sua avaliação do alerta 1, de Marcos?",
"ops": [
[
"Marcos trabalha na empresa há dez anos",
"Tempo de casa não diz quem digitou a senha."
],
[
"A regra R3 tem gravidade média",
"A gravidade da regra é igual para os dois casos. Não ajuda a separar."
],
[
"O servidor web01 roda Linux",
"Não altera nada na hipótese."
],
[
"A conta dele entrou no arq01 às 17:37:48 a partir de outra máquina",
"A senha dele estava com outra pessoa no mesmo minuto. O alerta 1 pode continuar inocente, mas a conta está comprometida.",
1
]
]
}
],
"fontes": [
[
"Axelsson, The Base-Rate Fallacy and the Difficulty of Intrusion Detection, 2000",
"https://doi.org/10.1145/357830.357849"
],
[
"CERT.br, estatísticas de incidentes",
"https://stats.cert.br/"
],
[
"NIST SP 800-61 Rev. 3",
"https://csrc.nist.gov/pubs/sp/800/61/r3/final"
]
]
}
],
[
"Resposta: conter sem apagar a prova",
"<p>Você confirmou o incidente. Duas pressões disputam a próxima hora: parar o dano e entender o que houve. A ordem das ações atende às duas.</p>\n<table><thead><tr><th>Função</th><th>O que responde</th></tr></thead><tbody><tr><td>Detectar</td><td>o que está acontecendo e até onde foi</td></tr><tr><td>Responder</td><td>conter, coletar, comunicar, remover</td></tr><tr><td>Recuperar</td><td>voltar a operar com segurança</td></tr><tr><td>Melhorar</td><td>o que muda para não se repetir</td></tr></tbody></table>\n<p>A versão atual do guia do NIST, a SP 800-61 Rev. 3, de abril de 2025, organiza a resposta pelas funções do CSF 2.0. Governar, identificar e proteger são a preparação. Muitos materiais ainda citam o ciclo da versão de 2012, que ela substituiu.</p>\n<p><b>Do mais volátil ao menos.</b> A RFC 3227 recomenda coletar primeiro o que some antes: memória, processos e conexões. Depois, arquivos temporários. Depois, o disco. Desligar a máquina antes disso apaga o começo da lista.</p>\n<p><b>Conter não é formatar.</b> Isolar da rede interrompe o acesso e mantém a memória. A RFC faz um alerta: um programa malicioso pode apagar provas ao perceber a perda de rede. Colete o essencial antes, se o risco permitir.</p>\n<p><b>Cadeia de custódia.</b> Para cada item, registre quem coletou, quando, como, onde ficou guardado e o hash. O hash mostra que o arquivo analisado é o mesmo que foi coletado.</p>\n<p><b>E os dados pessoais?</b> A Resolução CD/ANPD nº 15/2024 dá três dias úteis para comunicar à ANPD e aos titulares um incidente que possa causar risco ou dano relevante. O prazo conta de quando a organização sabe que dados pessoais foram afetados. Mesmo o incidente não comunicado deve ficar registrado por pelo menos cinco anos.</p>",
"Uma estação está comprometida e ainda ligada. Qual é a primeira ação mais adequada, em geral?",
[
"Formatar a estação imediatamente",
"Avisar todos os clientes por e-mail",
"Isolar da rede e preservar evidências"
],
2,
"O isolamento contém o dano. A formatação pode vir depois da coleta.",
{
"obj": "Escolher a ordem de contenção e coleta e registrar uma evidência que outra pessoa consiga conferir.",
"antes": "Módulo Linux, aula 2. Hash, em Criptografia, ajuda.",
"tempo": "35 min",
"nota": "Registros reais de dois servidores de laboratório isolados, gravados em 23/12/2026, em UTC. Pessoas e senhas são fictícias. O nome da analista é fictício. O hash é o do arquivo publicado aqui: você pode conferir.",
"ex": {
"t": "Os primeiros minutos no web01",
"d": "O processo 291 ainda está ativo no web01. A equipe registra cada passo. Observe a ordem.",
"ev": {
"linhas": [
"1  processos e conexões   ps, ss                       salvos em outro disco",
"2  programa em memória    /proc/291/exe                \"(deleted)\" no disco",
"     sha256 dc9c6efba6e3583b8a2570140928b5278d8d39858dfcfe3792ca39daba7e045f",
"3  arquivos em memória    /dev/shm/.cache              somem ao reiniciar",
"4  isolamento             rede desligada, máquina ligada",
"5  chaves e tarefas       authorized_keys, crontab de copia",
"6  registro de acesso     auth.log",
"     sha256 2c68d05c91c164dde6a0b9c050bbda6c6c1e2c927d9c76e6c601e71143261a1d",
"",
"Custódia do item 6: coletado por Lia, do SOC, em 23/12/2026,",
"direto do web01, cópia somente leitura, cofre de evidências 02"
],
"cab": "",
"tit": ""
},
"passos": [
[
"Primeiro, o que muda a cada segundo",
"Processos e conexões vêm antes de tudo. A saída vai para outro disco, para não gravar por cima de espaço que pode conter provas.",
0,
0
],
[
"O programa que não existe no disco",
"Só o processo vivo mantém essa cópia. Um kill neste momento perderia a peça central do caso.",
1,
2
],
[
"/dev/shm também é memória",
"Parece uma pasta comum, mas desaparece no reinício.",
3,
3
],
[
"Agora, isolar",
"Rede cortada, máquina ligada. O invasor perde o acesso, e a memória continua disponível.",
4,
4
],
[
"O que está no disco pode esperar",
"Chaves, tarefas e registros sobrevivem a um reinício. Vêm depois.",
5,
7
],
[
"Custódia",
"Quem, quando, de onde, como e em que lugar está. Com o hash, qualquer pessoa confere se o arquivo mudou. Sem isso, a prova pode ser contestada.",
9,
10
]
]
},
"pr": [
{
"q": "Baixe o <a href=\"laboratorio/linux-avaliacao.log\" download>registro do arq01</a> e calcule o SHA-256. Quais são os 6 primeiros caracteres? No Windows: Get-FileHash. No Linux: sha256sum. No Mac: shasum -a 256.",
"certo": [
"4820de"
],
"dicas": {
"2c68d0": "Esse é o hash do registro do web01. O exercício pede o do arq01.",
"dc9c6e": "Esse é o hash do programa em memória, do exemplo."
},
"padrao": "Confira se o arquivo foi baixado inteiro, sem abrir e salvar em um editor. Uma quebra de linha diferente já muda o hash.",
"w": "O seu arquivo é idêntico ao publicado. É exatamente a verificação que um perito faz ao receber uma evidência.",
"ph": "6 caracteres"
},
{
"q": "Qual destes itens deve ser coletado primeiro?",
"ops": [
[
"Tabela de processos e conexões ativas",
"Muda a cada segundo e some ao desligar. Está perto do topo da lista da RFC 3227.",
1
],
[
"Imagem do disco",
"É importante e demorada. O disco continua lá daqui a uma hora."
],
[
"Cópia de segurança do mês passado",
"É a menos volátil de todas. Serve para comparar, depois."
],
[
"Diagrama da rede",
"Ajuda a entender o alcance, mas não vai sumir."
]
]
},
{
"q": "Um ransomware está cifrando arquivos agora, em um servidor. A coleta de memória levaria 20 minutos. O que fazer?",
"ops": [
[
"Coletar primeiro, porque a RFC manda",
"A própria situação muda a prioridade. Vinte minutos podem ser o servidor inteiro."
],
[
"Formatar para interromper",
"Para o dano, mas elimina a prova e talvez a chance de recuperar arquivos."
],
[
"Isolar imediatamente, mantendo ligado, e coletar em seguida",
"Aqui o dano cresce a cada segundo e pesa mais que a perda de parte da prova. A ordem de coleta é um guia, e não uma lei.",
1
],
[
"Aguardar a autorização da diretoria",
"A autorização para isolar deve estar combinada antes, no plano de resposta."
]
]
},
{
"q": "A investigação confirma hoje que CPF e senhas de 40.000 clientes foram copiados. A invasão foi há três semanas. Quando começa o prazo da ANPD?",
"ops": [
[
"Há três semanas, e já passou",
"O prazo conta do conhecimento, e não da invasão. Mas documente quando e como cada fato foi descoberto."
],
[
"Quando o relatório final ficar pronto",
"A comunicação pode ser complementada depois. Esperar o relatório estoura o prazo."
],
[
"Não há prazo, porque o invasor é o culpado",
"A obrigação é de quem controla os dados, seja qual for a origem do ataque."
],
[
"Hoje, quando se soube que dados pessoais foram afetados: três dias úteis",
"É o que diz o art. 6º, § 1º, do regulamento. Há dado de autenticação e larga escala, dois critérios de risco relevante do art. 5º. Os titulares também devem ser avisados.",
1
]
]
}
],
"fontes": [
[
"NIST SP 800-61 Rev. 3, abril de 2025",
"https://csrc.nist.gov/pubs/sp/800/61/r3/final"
],
[
"RFC 3227, Guidelines for Evidence Collection and Archiving",
"https://www.rfc-editor.org/rfc/rfc3227.html"
],
[
"Resolução CD/ANPD nº 15, de 24/04/2024, texto",
"https://www.normasbrasil.com.br/norma/?id=458235"
],
[
"ANPD, comunicação de incidente",
"https://www.gov.br/anpd/pt-br/assuntos/incidente-de-seguranca"
]
]
}
],
[
"Linha do tempo e relatório",
"<p>O relatório é o que sobra do incidente. Quem lê vai decidir sobre dinheiro, pessoas e risco sem ter visto nada do que você viu.</p>\n<p><b>Uma linha do tempo, um fuso.</b> Escolha UTC, ou o horário de Brasília, e converta tudo. Brasília é UTC menos 3 horas, e o Brasil não adota horário de verão desde 2019. Escreva o fuso no título da tabela.</p>\n<p><b>Corrija relógios adiantados.</b> Compare a máquina com uma referência no momento da coleta e anote a diferença. Se o relógio dela está 90 segundos adiantado, subtraia 90 segundos dos eventos.</p>\n<p><b>Três tipos de frase</b></p>\n<ul><li><b>Fato:</b> está em uma evidência, e você cita qual.</li><li><b>Interpretação:</b> é a melhor explicação para os fatos. Use “provável” e diga por quê.</li><li><b>Lacuna:</b> o que não se sabe e o que faltaria para saber.</li></ul>\n<p><b>Medidas que ajudam a melhorar.</b> Tempo para detectar vai da primeira ação do invasor até o alerta. Tempo para conter vai do alerta até o bloqueio. Médias escondem os casos ruins: mostre também o pior.</p>\n<p><b>A ordem do relatório.</b> Situação atual e impacto primeiro. Depois causa, linha do tempo, ações feitas, recomendações com responsável e prazo. O detalhe técnico vai em anexo.</p>",
"Qual frase descreve um fato registrado?",
[
"A conta entrou às 3h02 pela VPN",
"O invasor queria vender os dados",
"A equipe foi descuidada"
],
0,
"As outras são suposição e julgamento. Só podem aparecer com base e identificadas como tal.",
{
"obj": "Unir fontes com relógios e fusos diferentes e escrever um parecer que separa fato, interpretação e lacuna.",
"antes": "Aulas 1 a 3 deste módulo.",
"tempo": "30 min",
"nota": "Registros reais de dois servidores de laboratório isolados, gravados em 23/12/2026, em UTC. Pessoas e senhas são fictícias. O chamado e a ação do suporte são fictícios, escritos para a aula.",
"ex": {
"t": "Três fontes, uma história",
"d": "Cada fonte marca o tempo de um jeito. Veja a tabela unificada e o que ela permite afirmar.",
"ev": {
"linhas": [
"UTC       Brasília  fonte              evento",
"17:37:24  14:37:24  auth.log do web01  primeira falha vinda de 192.168.10.40",
"17:37:26  14:37:26  regra R2           alerta: 4 contas da mesma origem",
"17:37:33  14:37:33  auth.log do web01  conta copia entra a partir do .40",
"17:37:48  14:37:48  auth.log do arq01  conta marcos entra a partir do .40",
"17:38:01  14:38:01  auth.log do arq01  conta suporte2 criada",
"17:52:00  14:52:00  chamado            Marcos avisa que não reconhece um acesso",
"18:05:00  15:05:00  suporte            .40, web01 e arq01 isolados"
],
"cab": "",
"tit": ""
},
"passos": [
[
"Duas colunas de horário",
"Os servidores registram em UTC, e o chamado veio em horário de Brasília. Sem converter, o aviso de Marcos, às 14h52, pareceria ter vindo quase três horas <b>antes</b> do ataque.",
0,
6
],
[
"Tempo para detectar",
"Da primeira falha ao alerta, 2 segundos. A regra funcionou.",
1,
2
],
[
"Tempo para conter",
"Do alerta ao isolamento, 27 minutos e 34 segundos. Ninguém estava olhando a fila. O problema não era de detecção.",
2,
7
],
[
"O dano coube no intervalo",
"Do alerta à conta de administrador passaram 35 segundos. Nenhuma pessoa responde tão rápido. Isso justifica um bloqueio automático para a R2.",
2,
5
],
[
"Fato e interpretação",
"Fato: a conta marcos entrou a partir do .40. Interpretação: a senha dele já era conhecida, pois não houve falha antes. Lacuna: como ela foi obtida.",
4,
4
],
[
"A recomendação sai da tabela",
"“Bloquear por 15 minutos a origem que falhar em 4 contas, responsável: infraestrutura, prazo: 10 dias.” É melhor que “melhorar o monitoramento”.",
2,
7
]
]
},
"pr": [
{
"q": "Um servidor em UTC registra 02:15 do dia 24. Que horas eram em Brasília?",
"certo": [
"23:15",
"23h15"
],
"dicas": {
"05:15": "Você somou. Brasília está atrás do UTC: subtraia 3 horas.",
"5:15": "Você somou. Brasília está atrás do UTC: subtraia 3 horas.",
"02:15": "Falta converter.",
"22:15": "São 3 horas, e não 4.",
"00:15": "São 3 horas, e não 2."
},
"padrao": "Subtraia 3 horas. O resultado cai no dia anterior.",
"w": "23h15 do dia 23. A data também muda, e é aí que muita linha do tempo se perde.",
"ph": "00:00"
},
{
"q": "O relógio de um firewall está 90 segundos adiantado. Ele registrou um bloqueio às 14:40:00. Qual é o horário corrigido?",
"certo": [
"14:38:30",
"14h38m30"
],
"dicas": {
"14:41:30": "Adiantado quer dizer que ele marca mais do que o real. Subtraia.",
"14:39:10": "90 segundos são 1 minuto e 30 segundos.",
"14:39:00": "Você tirou 60 segundos. Faltam 30.",
"14:38:00": "Você tirou 120 segundos."
},
"padrao": "Se ele está adiantado, o horário real é anterior ao que ele mostra.",
"w": "Registre no relatório a diferença medida e a correção aplicada.",
"ph": "00:00:00"
},
{
"q": "Qual frase de resumo serve melhor à diretoria?",
"ops": [
[
"Houve password spraying (T1110.003) seguido de abuso de tarefa agendada (T1053.003)",
"Está correto e pertence ao anexo técnico. A diretoria não sabe o que decidir com isso."
],
[
"Dois servidores foram acessados por 27 minutos. A senha do banco de clientes ficou exposta e já foi trocada. Verificamos agora se houve cópia de dados. Resposta até as 18h",
"Impacto, situação, próxima resposta com horário. Dá para decidir com isso.",
1
],
[
"Está tudo sob controle",
"Não há como saber ainda. Se estiver errado, você perde a confiança quando mais precisa dela."
],
[
"Marcos deixou vazar a senha",
"É acusação sem prova. A evidência mostra o uso da conta, e não a culpa."
]
]
},
{
"q": "A causa apontada foi “senha fraca na conta copia”. Qual recomendação ataca a causa de forma verificável?",
"ops": [
[
"Conscientizar os usuários sobre senhas fortes",
"A conta copia é de um programa, e não de uma pessoa."
],
[
"Reforçar a segurança dos servidores",
"Não diz o quê, quem nem quando."
],
[
"Desativar login por senha nas contas de serviço até 15/01, com a infraestrutura, e conferir por varredura semanal",
"Tem ação, dono, prazo e jeito de conferir.",
1
],
[
"Trocar a senha da conta copia",
"Necessário, mas resolve só uma conta. As outras contas de serviço continuam com o mesmo risco."
]
]
}
],
"fontes": [
[
"NIST SP 800-61 Rev. 3",
"https://csrc.nist.gov/pubs/sp/800/61/r3/final"
],
[
"RFC 3339, Date and Time on the Internet",
"https://www.rfc-editor.org/rfc/rfc3339.html"
],
[
"Decreto 9.772/2019, fim do horário de verão",
"https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/decreto/D9772.htm"
]
]
}
],
[
"Avaliação: um turno no SOC",
"<p>Quatro alertas, dois servidores, um chamado e uma decisão sobre dados pessoais. Oito perguntas e um parecer. Avalia detecção, triagem, resposta e relatório.</p>",
"",
[],
0,
"",
{
"av": 1,
"obj": "Conduzir um incidente do alerta ao parecer, com evidências de fontes diferentes.",
"antes": "As quatro aulas do módulo.",
"tempo": "45 min",
"cena": "<p>Você está de plantão. Os registros dos servidores estão em UTC, e os chamados estão no horário de Brasília. Decida o que é fato, o que fazer primeiro e quem precisa ser avisado.</p><p>As evidências 1 e 2 são reais, gravadas em laboratório. As evidências 3 e 4 são fictícias, escritas para a avaliação.</p>",
"ev": [
{
"linhas": [
"17:37:19  R3 sucesso após falha  web01  marcos    192.168.10.23  1 falha(s) antes do sucesso",
"17:37:26  R2 contas por origem   web01  oracle    192.168.10.40  falhas em 4 contas da mesma origem",
"17:37:33  R3 sucesso após falha  web01  copia     192.168.10.40  2 falha(s) antes do sucesso",
"17:38:01  R4 conta criada        arq01  suporte2  -              nova conta no sistema"
],
"cab": "",
"tit": "1. Alertas, horário em UTC"
},
{
"linhas": [
"web01  17:37:33  Accepted password for copia    from 192.168.10.40",
"arq01  17:37:40  Accepted password for paula    from 192.168.10.23",
"arq01  17:37:41  Accepted password for marcos   from 192.168.10.23",
"arq01  17:37:48  Accepted password for marcos   from 192.168.10.40",
"arq01  17:38:01  new user: name=suporte2",
"arq01  17:38:01  add 'suporte2' to group 'sudo'",
"arq01  17:38:04  Accepted password for suporte2 from 192.168.10.40",
"arq01  17:38:04  arquivo criado: /home/suporte2/config.ini"
],
"cab": "",
"tit": "2. Acessos aceitos e mudanças, em UTC"
},
{
"linhas": [
"14:52  Marcos: \"Recebi ontem um e-mail pedindo para revalidar a senha.",
"       Preenchi. Agora vi no sistema um acesso que não é meu.\"",
"15:01  Suporte: \"O .40 é o notebook da sala de reunião. Fica ligado,",
"       sem senha de tela. Três visitantes usaram a sala hoje.\""
],
"cab": "",
"tit": "3. Chamados de 23/12, horário de Brasília"
},
{
"linhas": [
"config.ini   endereço e senha do banco de clientes",
"banco        nome, CPF e senha (em hash) de 12.000 clientes",
"             aceita conexão a partir de web01 e arq01",
"             registro de consultas: ativado, ainda não analisado"
],
"cab": "",
"tit": "4. Ficha dos ativos"
}
],
"qs": [
{
"q": "O alerta R2 disparou a que horas em Brasília? Responda no formato 00:00:00.",
"aula": 4,
"w": "17:37:26 em UTC, menos 3 horas.",
"certo": [
"14:37:26"
],
"ph": "00:00:00"
},
{
"q": "Qual alerta é o mais provável falso positivo?",
"aula": 2,
"w": "Uma falha seguida de acerto, do computador habitual. Ainda assim, a conta de Marcos está comprometida por outro caminho.",
"ops": [
"R2, do .40 no web01",
"R3, da conta copia",
"R3, da conta marcos a partir do .23",
"R4, da conta suporte2"
],
"c": 2
},
{
"q": "Qual evento decisivo não gerou alerta nenhum?",
"aula": 1,
"w": "Foi um login aceito de primeira. Só chamaria atenção para quem cruzasse a origem com o alerta do web01.",
"ops": [
"O login de marcos no arq01 às 17:37:48",
"A criação de suporte2",
"A invasão da conta copia",
"As falhas em várias contas"
],
"c": 0
},
{
"q": "Quantos segundos se passaram entre o alerta R2 e a criação de suporte2?",
"aula": 4,
"w": "De 17:37:26 a 17:38:01. É curto demais para uma resposta manual e justifica um bloqueio automático.",
"certo": [
"35"
],
"ph": "segundos"
},
{
"q": "Qual é a melhor contenção imediata?",
"aula": 3,
"w": "Cobre as três contas e os três equipamentos e preserva a memória. Trocar uma senha deixa duas portas abertas. Desligar ou formatar perde prova.",
"ops": [
"Formatar web01 e arq01",
"Trocar só a senha de Marcos",
"Desligar os três equipamentos da tomada",
"Isolar .40, web01 e arq01 da rede, ligados, e bloquear copia, marcos e suporte2"
],
"c": 3
},
{
"q": "O relato de Marcos sobre o e-mail permite escrever o quê?",
"aula": 4,
"w": "O relato combina com o login sem falhas. Continua sendo uma hipótese até alguém examinar a mensagem e a página.",
"ops": [
"Está provado que a senha saiu pelo e-mail",
"É provável que a senha tenha saído pelo e-mail. Falta analisar a mensagem",
"Marcos é cúmplice",
"O e-mail não tem relação com o caso"
],
"c": 1
},
{
"q": "Ainda não se sabe se o banco foi consultado. O que fazer quanto aos dados pessoais?",
"aula": 3,
"w": "O prazo de três dias úteis conta de quando se sabe que dados pessoais foram afetados. Demorar para verificar não é uma estratégia. E afirmar um vazamento sem prova também está errado.",
"ops": [
"Nada, até haver prova de vazamento",
"Avisar hoje os 12.000 clientes de que os dados vazaram",
"Acionar já a pessoa encarregada, analisar o registro de consultas com urgência e registrar o incidente",
"Esperar o relatório final e comunicar no próximo mês"
],
"c": 2
},
{
"q": "Qual frase é um fato?",
"aula": 4,
"w": "Está no registro, com conta, origem e horário. A senha fraca é provável, porque caiu em poucas tentativas, mas o registro não mostra a senha.",
"ops": [
"Um dos visitantes atacou a empresa",
"A conta suporte2 entrou no arq01 a partir de 192.168.10.40 às 17:38:04 UTC",
"O invasor copiou o banco de clientes",
"A senha da conta copia era fraca"
],
"c": 1
}
],
"modelo": "<p><b>Situação.</b> Dois servidores foram acessados a partir do notebook da sala de reunião. A senha do banco de clientes ficou exposta. Ainda verificamos se o banco foi consultado.</p><p><b>Fato.</b> Em 23/12, em horário de Brasília: às 14:37:26, falhas em 4 contas a partir do .40 no web01. Às 14:37:33, a conta copia entrou. Às 14:37:48, a conta marcos entrou no arq01 a partir do .40. Às 14:38:01, a conta suporte2 foi criada com poder de administrador, e às 14:38:04 ela entrou e uma cópia de config.ini apareceu.</p><p><b>Interpretação.</b> É provável que a mesma pessoa ou programa tenha feito as duas entradas, pela origem comum e pelo intervalo de 15 segundos. É provável que a senha de Marcos tenha saído pelo e-mail que ele relatou.</p><p><b>Lacuna.</b> Quem usava o notebook. Se houve consulta ao banco. O que foi feito com a conta administradora depois de 14:38:04.</p><p><b>Ações.</b> Isolar os três equipamentos, ligados. Coletar memória e registros com hash. Bloquear as três contas. Trocar a senha do banco e analisar as consultas ainda hoje. Acionar a pessoa encarregada de dados pessoais e registrar o incidente. Depois: bloqueio automático para a R2, fim do login por senha em contas de serviço e bloqueio de tela no notebook.</p>"
}
]
]
});
