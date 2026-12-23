// Módulo Segurança da informação, o primeiro da trilha, no mesmo formato de redes.js.
// O registro da aula 3 é real, de uma loja de teste isolada; os demais casos são fictícios e estão identificados.
TRILHA.push({
"id": "seguranca",
"nome": "Segurança da informação",
"nivel": "Básico",
"pre": "Nenhum. Comece por aqui.",
"desc": "Os conceitos que sustentam todo o resto, aplicados a casos.",
"novo": 1,
"aulas": [
[
"Confidencialidade, integridade e disponibilidade",
"<p>Segurança da informação protege três propriedades. Quase toda decisão da área volta a elas.</p>\n<table><thead><tr><th>Propriedade</th><th>Pergunta</th><th>Quando se perde</th></tr></thead><tbody><tr><td><b>Confidencialidade</b></td><td>Só vê quem pode?</td><td>prontuários vazados</td></tr><tr><td><b>Integridade</b></td><td>A informação está correta e só muda com autorização?</td><td>boleto com a conta trocada</td></tr><tr><td><b>Disponibilidade</b></td><td>Funciona quando preciso?</td><td>hospital sem sistema</td></tr></tbody></table>\n<p><b>Elas competem.</b> Exigir três confirmações para abrir um prontuário protege a confidencialidade e pode atrasar uma emergência. Não existe segurança no máximo em tudo. Existe a escolha certa para cada sistema.</p>\n<p><b>O mesmo incidente pode atingir as três.</b> Um ransomware atual costuma copiar os dados antes de cifrar. Perde-se a disponibilidade na hora, e a confidencialidade aparece dias depois, na ameaça de publicar.</p>\n<p><b>Comece pelo impacto.</b> Diante de um sistema, pergunte: o que acontece se todos virem isto? E se estiver errado? E se parar por um dia? As respostas dizem qual propriedade pesa mais.</p>\n<p>A integridade costuma ser a esquecida. Ninguém percebe o dado errado até ele ser usado.</p>",
"Um ransomware cifra os arquivos da empresa, sem copiá-los. O que foi atingido primeiro?",
[
"Confidencialidade",
"Disponibilidade",
"Autenticidade"
],
1,
"Os arquivos ficaram inacessíveis. Se também tivessem sido copiados, haveria perda de confidencialidade.",
{
"obj": "Classificar um incidente pela propriedade atingida e dizer qual delas pesa mais em um sistema.",
"antes": "Nada. Esta é a primeira aula da trilha.",
"tempo": "20 min",
"nota": "A situação é fictícia, escrita para a aula. ",
"ex": {
"t": "Uma manhã em uma clínica",
"d": "Cinco ocorrências no mesmo dia. Qual propriedade cada uma atingiu, e qual é a mais grave?",
"ev": {
"linhas": [
"08:10  agenda fora do ar por 40 minutos",
"09:25  recepcionista abre o prontuário de um vizinho, por curiosidade",
"10:02  alergia a penicilina some da ficha de um paciente após uma atualização",
"11:40  notebook com fichas é furtado; o disco é cifrado e a senha é forte",
"14:15  e-mail com exames é enviado ao paciente errado"
],
"cab": "",
"tit": ""
},
"passos": [
[
"Agenda fora do ar",
"Disponibilidade. Incômodo real, com efeito limitado e já resolvido.",
0,
0
],
[
"Curiosidade da recepcionista",
"Confidencialidade. Não houve invasão: a pessoa tinha acesso e usou sem motivo. Só o registro de acessos revela.",
1,
1
],
[
"A alergia que sumiu",
"Integridade. É a mais grave da lista. Ninguém percebe, e alguém pode receber o remédio que não podia.",
2,
2
],
[
"O notebook furtado",
"Com disco cifrado e senha forte, a confidencialidade está preservada, a princípio. Perdeu-se o aparelho, e a disponibilidade se não houver cópia.",
3,
3
],
[
"O e-mail errado",
"Confidencialidade, com dado de saúde, que a LGPD trata como sensível. Precisa de registro e avaliação de comunicação.",
4,
4
],
[
"A ordem de prioridade",
"Primeiro a alergia, que põe uma vida em risco. Depois o e-mail e o acesso indevido. O que faz mais barulho, a agenda, não é o mais grave.",
0,
4
]
]
},
"pr": [
{
"q": "Um golpista altera a chave Pix no site de uma loja. Os clientes pagam para a conta errada. O que foi atingido?",
"ops": [
[
"Integridade",
"A informação foi trocada sem autorização. O site continuou no ar, e nada foi exposto.",
1
],
[
"Disponibilidade",
"O site funcionou o tempo todo. Foi isso que tornou o golpe possível."
],
[
"Confidencialidade",
"A chave Pix da loja já era pública. O problema foi a troca."
],
[
"Nenhuma, foi um golpe financeiro",
"O prejuízo é financeiro, e a causa é a informação alterada."
]
]
},
{
"q": "Qual propriedade costuma pesar mais no sistema que controla a dosagem de uma bomba de infusão em um hospital?",
"ops": [
[
"Confidencialidade",
"Vazar a dosagem é ruim e não põe a vida em risco imediato."
],
[
"As três pesam igual, sempre",
"Se tudo é prioridade, não há decisão possível quando elas competem."
],
[
"Integridade, seguida de perto pela disponibilidade",
"Dose errada mata sem avisar. Parar também é grave, mas dispara um alarme e a equipe assume.",
1
],
[
"Nenhuma, é um equipamento e não um sistema",
"O equipamento recebe dados e comandos. É um sistema."
]
]
},
{
"q": "A empresa tem backup diário no mesmo servidor dos arquivos. Contra o que isso protege?",
"ops": [
[
"Contra tudo, porque há cópia",
"A cópia divide o destino do original."
],
[
"Contra vazamento",
"Backup não impede leitura. Sem cifra, é mais um lugar de onde vazar."
],
[
"Contra nada",
"Ainda resolve o erro do dia a dia."
],
[
"Contra apagar um arquivo sem querer. Não protege contra ransomware, furto ou incêndio",
"Se a máquina cai, a cópia cai junto. Mantenha uma cópia fora do servidor e desconectada, e teste a restauração.",
1
]
]
},
{
"q": "Um concurso publica o gabarito errado por duas horas e depois corrige. O que foi afetado, principalmente?",
"ops": [
[
"Confidencialidade",
"O gabarito era para ser publicado."
],
[
"Integridade",
"O dado estava disponível e podia ser público, mas estava incorreto.",
1
],
[
"Disponibilidade",
"A página abriu normalmente."
],
[
"Nenhuma, porque foi corrigido",
"Durante duas horas, pessoas decidiram com base no dado errado."
]
]
}
],
"fontes": [
[
"NIST SP 1800-26, integridade de dados",
"https://csrc.nist.gov/pubs/sp/1800/26/final"
],
[
"LGPD, Lei 13.709/2018",
"https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"
]
]
}
],
[
"Ameaça, vulnerabilidade e risco",
"<p>Três palavras usadas como sinônimos, e que não são.</p>\n<ul><li><b>Vulnerabilidade</b> é a fraqueza: a janela quebrada.</li><li><b>Ameaça</b> é o que pode explorá-la: o ladrão que passa na rua.</li><li><b>Risco</b> junta a chance de acontecer com o tamanho do dano: o que há dentro da casa.</li></ul>\n<p><b>Toda falha conhecida tem um número.</b> O <b>CVE</b> identifica a falha. O <b>CVSS</b> dá uma nota de 0 a 10 para a gravidade técnica. A nota não conhece a sua empresa: não sabe se o servidor está exposto nem o que ele guarda.</p>\n<p><b>A pergunta que a nota não responde: alguém está usando isso agora?</b> A agência CISA, dos Estados Unidos, mantém o <b>KEV</b>, um catálogo de falhas com exploração confirmada. Em 22/12/2026, ele tinha 1.863 falhas. Um item no KEV e exposto à internet vai para o topo da fila, mesmo com nota menor.</p>\n<p><b>Quatro respostas possíveis a um risco</b></p>\n<table><thead><tr><th>Resposta</th><th>Exemplo</th></tr></thead><tbody><tr><td>Reduzir</td><td>aplicar a correção, isolar</td></tr><tr><td>Evitar</td><td>desligar o serviço que ninguém usa</td></tr><tr><td>Transferir</td><td>seguro, contrato com fornecedor</td></tr><tr><td>Aceitar</td><td>registrar a decisão, com responsável e prazo de revisão</td></tr></tbody></table>\n<p>Aceitar sem registrar não é aceitar. É esquecer.</p>",
"Um servidor sem dados e isolado da rede tem uma falha grave. O que se pode dizer?",
[
"O risco é máximo, pois a falha é grave",
"Não existe vulnerabilidade nesse caso",
"O risco é menor, mas a falha existe"
],
2,
"A fraqueza continua lá. O isolamento e a falta de dados reduzem a chance e o impacto.",
{
"obj": "Ordenar correções combinando nota, exploração confirmada, exposição e valor do ativo.",
"antes": "Aula 1 deste módulo.",
"tempo": "30 min",
"nota": "Falhas, notas e datas são reais, do NVD e do catálogo KEV de 22/12/2026. A empresa e os computadores são fictícios.",
"ex": {
"t": "Três falhas, uma equipe pequena",
"d": "Só dá para corrigir uma hoje. A nota aponta uma ordem. O contexto aponta outra.",
"ev": {
"linhas": [
"falha           nota  no KEV desde  onde está na empresa",
"CVE-2021-44228  10.0  10/12/2021    servidor de teste, desligado da rede, sem dados",
"CVE-2023-38831   7.8  24/08/2023    WinRAR em 40 computadores do atendimento",
"CVE-2022-0847    7.8  25/04/2022    servidor Linux interno, só 2 administradores entram",
"",
"CVE-2021-44228  Log4j: comando à distância, sem senha e sem clique",
"CVE-2023-38831  WinRAR antes da 6.23: executa programa ao abrir um arquivo do ZIP",
"CVE-2022-0847   Linux: usuário comum da máquina vira root"
],
"cab": "",
"tit": ""
},
"passos": [
[
"Pela nota",
"A Log4j tem 10, a máxima. Quem ordena só pela nota começa por ela.",
1,
1
],
[
"Pelo contexto",
"O servidor de teste está fora da rede e não guarda nada. A falha é gravíssima, e o risco hoje é baixo. Bloqueie a volta dele à rede até corrigir.",
1,
1
],
[
"O WinRAR",
"Nota menor, mas 40 pessoas abrem anexos o dia todo. Existe exploração confirmada, com uso em ransomware conhecido, segundo o KEV. Este é o primeiro.",
2,
2
],
[
"O servidor Linux",
"A falha exige já ter uma conta na máquina. Com dois administradores, a chance é menor. Entra na sequência, em dias, e não em meses.",
3,
3
],
[
"O que mudaria a ordem",
"Se o servidor de teste fosse ligado à internet amanhã, ele passaria na frente de todos. Risco é uma foto do momento.",
1,
3
],
[
"Registre a decisão",
"“WinRAR hoje, Linux até sexta, servidor de teste bloqueado até corrigir. Responsável: Lia.” Quem ler daqui a um mês entende o motivo.",
1,
7
]
]
},
"pr": [
{
"q": "Qual falha você corrige primeiro?",
"ops": [
[
"Nota 9,8, sem exploração conhecida, em um servidor interno isolado",
"É a segunda. A nota é alta, e o acesso é difícil."
],
[
"Nota 9,1, em um programa que a empresa desinstalou",
"Se foi mesmo desinstalado, não há o que corrigir. Confirme e siga."
],
[
"Nota 7,2, no KEV, no sistema de acesso remoto exposto à internet",
"Exploração confirmada mais exposição. É a porta da frente.",
1
],
[
"Nota 5,3, em todas as impressoras",
"Merece um plano. Não é a urgência de hoje."
]
]
},
{
"q": "Uma falha pode parar a loja virtual. A equipe estima 10% de chance no ano e prejuízo de R$ 200.000. Qual é a perda anual esperada, em reais?",
"certo": [
"20000",
"20.000",
"r$20.000",
"r$20000",
"20.000,00",
"r$20.000,00",
"20mil"
],
"dicas": {
"200000": "Esse é o prejuízo se acontecer. Multiplique pela chance.",
"2000": "2.000 seria 1%.",
"2000000": "Você multiplicou por 10. São 10%, ou 0,10."
},
"padrao": "Multiplique o prejuízo pela chance: 200.000 × 0,10.",
"w": "R$ 20.000 por ano. É uma estimativa para comparar opções, e não uma previsão. Uma correção de R$ 3.000 se justifica com folga.",
"ph": "valor em reais"
},
{
"q": "A diretoria decide manter um sistema antigo, sem correção, por mais seis meses. O que torna essa decisão aceitável?",
"ops": [
[
"A equipe técnica não comentar o assunto",
"Risco escondido é o pior tipo."
],
[
"Registro com motivo, responsável, data de revisão e medidas de proteção enquanto isso",
"Aceitar risco é legítimo quando alguém com autoridade decide sabendo. Isolar o sistema reduz o que foi aceito.",
1
],
[
"Nada, todo risco precisa ser eliminado",
"Não existe risco zero, nem dinheiro para isso."
],
[
"O sistema nunca ter sido invadido",
"O passado não mede a chance de amanhã, e a invasão pode não ter sido notada."
]
]
},
{
"q": "“Nossos funcionários repetem senhas.” Isso é ameaça, vulnerabilidade ou risco?",
"ops": [
[
"Ameaça",
"Ameaça é quem ou o que pode explorar a fraqueza."
],
[
"Risco",
"O risco junta a chance e o dano. A frase ainda não diz nenhum dos dois."
],
[
"Incidente",
"Incidente é quando acontece."
],
[
"Vulnerabilidade",
"É a fraqueza. A ameaça é quem testa senhas vazadas. O risco é essa pessoa entrar no sistema e o dano que causa.",
1
]
]
}
],
"fontes": [
[
"CISA, catálogo de falhas exploradas (KEV)",
"https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
],
[
"NVD, CVE-2023-38831",
"https://nvd.nist.gov/vuln/detail/CVE-2023-38831"
],
[
"NIST SP 800-30, avaliação de riscos",
"https://csrc.nist.gov/pubs/sp/800/30/r1/final"
]
]
}
],
[
"Autenticação, autorização e registro",
"<p>Três controles que trabalham em sequência. Falhar em um não é o mesmo que falhar em outro.</p>\n<table><thead><tr><th>Controle</th><th>Pergunta</th><th>Exemplo</th></tr></thead><tbody><tr><td><b>Autenticação</b></td><td>Quem é você?</td><td>senha, chave física, biometria</td></tr><tr><td><b>Autorização</b></td><td>Você pode fazer isto?</td><td>abrir este pedido, e não aquele</td></tr><tr><td><b>Registro</b></td><td>O que foi feito, por quem e quando?</td><td>linha no registro de acesso</td></tr></tbody></table>\n<p><b>Fatores de autenticação.</b> São três tipos: algo que você sabe, algo que você tem e algo que você é. Duas senhas são o mesmo tipo duas vezes. Código por SMS é melhor que nada e pode ser enganado por página falsa. Chaves de acesso, as <i>passkeys</i>, só funcionam no site verdadeiro, e por isso resistem ao phishing.</p>\n<p><b>O erro mais comum está na autorização.</b> A quebra de controle de acesso é o primeiro item do OWASP Top 10, a lista de riscos em aplicações web, também na edição de 2025. O caso clássico: o sistema confere se você entrou, e não confere se aquele pedido é seu.</p>\n<p><b>Onde verificar.</b> No servidor, em toda requisição. Esconder o botão na tela não é controle: quem digita o endereço passa.</p>\n<p><b>Registro bom é o que responde perguntas.</b> Horário, conta, ação, alvo e resultado. Nunca grave senhas nem números de cartão.</p>",
"Um cliente logado consegue abrir o pedido de outra pessoa. O que falhou?",
[
"Autorização",
"Autenticação",
"Registro"
],
0,
"O sistema sabia quem era o cliente, mas não verificou se ele podia ver aquele pedido.",
{
"obj": "Achar uma falha de autorização lendo o registro de acesso de uma loja.",
"antes": "Aulas 1 e 2 deste módulo.",
"tempo": "30 min",
"nota": "Registro real de uma loja de teste, feita para esta aula e isolada. Clientes e pedidos são fictícios. <a href=\"laboratorio/pedidos-acesso.log\" download>Baixe o registro completo</a>.",
"ex": {
"t": "O cliente que abriu 60 pedidos",
"d": "Cada linha tem horário, endereço, conta, página, resultado e tamanho. 200 é “entregue”, 401 é “entre na sua conta”, 403 é “você não pode”.",
"ev": {
"linhas": [
"17:57:06 198.51.100.7 ana \"GET /pedido/1007\" 200 449",
"17:57:09 198.51.100.21 bia \"GET /pedido/1031\" 200 429",
"17:57:12 198.51.100.90 - \"GET /pedido/1031\" 401 0",
"17:57:14 203.0.113.60 caio \"GET /pedido/1044\" 200 443",
"17:57:16 203.0.113.60 caio \"GET /pedido/1001\" 200 441",
"17:57:16 203.0.113.60 caio \"GET /pedido/1002\" 200 406",
"17:57:16 203.0.113.60 caio \"GET /pedido/1003\" 200 403",
"[mais 55 linhas iguais, de 1004 a 1058]",
"17:57:23 203.0.113.60 caio \"GET /pedido/1059\" 200 345",
"17:57:23 203.0.113.60 caio \"GET /pedido/1060\" 200 372",
"",
"depois da correção",
"17:57:24 203.0.113.60 caio \"GET /pedido/1007\" 403 0",
"17:57:25 198.51.100.7 ana \"GET /pedido/1007\" 200 449"
],
"cab": "",
"tit": ""
},
"passos": [
[
"Uso normal",
"Ana abre o pedido 1007, e Bia abre o 1031. Uma conta, um pedido.",
0,
1
],
[
"A autenticação funciona",
"Alguém sem conta tentou abrir o 1031 e recebeu 401. O sistema exige entrar.",
2,
2
],
[
"Caio abre o próprio pedido",
"O 1044 é dele. Até aqui, normal.",
3,
3
],
[
"E então, em ordem",
"1001, 1002, 1003, até o 1060, em sete segundos. É um programa somando 1 ao número. Todos com resultado 200.",
4,
9
],
[
"Onde está a falha",
"O sistema sabia que era Caio e entregou pedidos dos outros. A autenticação está certa. A autorização não existe.",
4,
9
],
[
"Depois da correção",
"O mesmo pedido 1007: Caio recebe 403, e Ana recebe 200. A regra agora confere o dono, no servidor.",
12,
13
]
]
},
"pr": [
{
"q": "Dos 60 pedidos abertos em sequência, 9 eram do próprio Caio. Quantos pedidos de outras pessoas ficaram expostos?",
"certo": [
"51"
],
"dicas": {
"60": "60 é o total aberto. Tire os que são dele.",
"9": "9 são os dele.",
"61": "61 conta o primeiro acesso ao 1044.",
"50": "60 menos 9 é 51."
},
"padrao": "Subtraia os pedidos dele do total da sequência.",
"w": "51 pedidos, com endereço e telefone. O número de pessoas afetadas é outro dado, porque alguém pode ter vários pedidos. A comunicação do incidente precisa desse número.",
"ph": "número"
},
{
"q": "A equipe propõe trocar o número do pedido por um código longo e aleatório. Isso resolve?",
"ops": [
[
"Ajuda, e não resolve. Falta conferir no servidor se o pedido é de quem pede",
"O código dificulta adivinhar. Mas códigos vazam em e-mails e telas compartilhadas. Quem tem o código entra.",
1
],
[
"Sim, ninguém adivinha o código",
"Adivinhar é só um dos caminhos para obter o código."
],
[
"Não ajuda em nada",
"Tira a contagem fácil de 1 em 1. É uma camada a mais."
],
[
"Sim, desde que o botão também seja escondido",
"Esconder o botão não muda o que o servidor entrega."
]
]
},
{
"q": "Qual combinação tem dois fatores de verdade e resiste melhor a uma página falsa?",
"ops": [
[
"Senha e pergunta secreta",
"São duas coisas que você sabe."
],
[
"Senha e código por SMS",
"São dois fatores. Mas uma página falsa pede os dois e usa na hora."
],
[
"Chave de acesso (passkey) no celular, liberada pela biometria",
"Algo que você tem mais algo que você é. E a chave só responde ao site verdadeiro.",
1
],
[
"Duas senhas diferentes",
"É o mesmo tipo de fator duas vezes."
]
]
},
{
"q": "Qual regra de alerta teria pegado o Caio mais cedo?",
"ops": [
[
"Muitos erros 403",
"Antes da correção, não houve nenhum 403. Depois dela, essa regra passa a ser útil."
],
[
"Muitas senhas erradas",
"Ele entrou com a própria senha."
],
[
"Acesso de fora do país",
"O endereço não diz nada sobre a falha, e barraria clientes em viagem."
],
[
"Uma conta abrindo muitos pedidos diferentes em poucos segundos",
"Um cliente comum abre um ou dois. Vinte em três segundos já basta para bloquear.",
1
]
]
}
],
"fontes": [
[
"OWASP Top 10:2025, A01 Broken Access Control",
"https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/"
],
[
"OWASP, controle de autorização",
"https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
],
[
"NIST SP 800-63B-4, autenticação",
"https://pages.nist.gov/800-63-4/sp800-63b.html"
]
]
}
],
[
"Privilégio mínimo e defesa em profundidade",
"<p>Duas ideias partem do mesmo princípio: <b>alguma coisa vai falhar</b>. O projeto bom decide de antemão o tamanho do estrago.</p>\n<p><b>Privilégio mínimo</b> é dar só o acesso necessário, pelo tempo necessário. Se a conta for tomada, o invasor recebe só o que ela podia fazer. Na prática, o acesso só cresce: a pessoa muda de setor e leva as permissões antigas junto. Por isso existe a revisão periódica.</p>\n<p><b>Defesa em profundidade</b> é usar camadas diferentes, de modo que a falha de uma não baste. O detalhe está em “diferentes”: dois antivírus não são duas camadas, porque falham do mesmo jeito.</p>\n<table><thead><tr><th>Momento</th><th>Camada</th></tr></thead><tbody><tr><td>antes</td><td>filtro de e-mail, correções, treinamento</td></tr><tr><td>durante</td><td>segundo fator, permissão mínima, rede separada</td></tr><tr><td>depois</td><td>detecção, resposta, backup testado</td></tr></tbody></table>\n<p><b>A conta das camadas.</b> Se o filtro barra 90% dos e-mails falsos, sobram 10 de cada 100. Se 1 em cada 10 pessoas digita a senha, sobra 1. Se há segundo fator resistente a phishing, esse 1 também é barrado. Os números são ilustrativos, e a multiplicação só vale quando as camadas falham por motivos diferentes.</p>\n<p><b>Separação de funções.</b> Quem cadastra o fornecedor não aprova o pagamento. Uma pessoa enganada, ou mal-intencionada, não conclui a fraude sozinha.</p>",
"Qual medida aplica o privilégio mínimo?",
[
"Usar dois antivírus na mesma máquina",
"Tirar direitos de administrador de quem não precisa",
"Fazer backup todos os dias"
],
1,
"As outras medidas podem ter valor ou problemas próprios, mas não tratam da extensão do acesso.",
{
"obj": "Revisar uma tabela de permissões e apontar qual camada teria parado um ataque.",
"antes": "Aulas 1 a 3 deste módulo.",
"tempo": "30 min",
"nota": "A situação é fictícia, escrita para a aula. ",
"ex": {
"t": "A revisão de acessos do escritório",
"d": "Compare o que cada conta pode com o que ela usou nos últimos 90 dias. Quem tem mais poder do que precisa?",
"ev": {
"linhas": [
"conta        função                  pode                          usou em 90 dias",
"paula        financeiro              aprovar e cadastrar pagamento  os dois",
"marcos       vendas, antes no RH     vendas, folha de pagamento     vendas",
"backup-srv   programa de backup      administrador do domínio       ler arquivos",
"lia          segurança               administrador, conta separada  administrador, 6 vezes",
"estagio2024  saiu em dezembro/2024   e-mail, pasta de clientes      e-mail, ontem às 23h"
],
"cab": "",
"tit": ""
},
"passos": [
[
"Paula: funções juntas",
"Ela usa tudo o que tem, e mesmo assim há um problema. Quem cadastra e aprova pode ser enganada em um único telefonema. Separe as duas tarefas.",
1,
1
],
[
"Marcos: acesso que ficou",
"Mudou de setor há tempo e ainda vê a folha. Não usa. Retire.",
2,
2
],
[
"backup-srv: poder demais",
"Um programa que lê arquivos não precisa administrar o domínio. Senhas de programas raramente mudam. É um alvo excelente.",
3,
3
],
[
"lia: exemplo certo",
"Conta separada para administrar, usada poucas vezes. O e-mail fica na outra conta.",
4,
4
],
[
"estagio2024: o achado urgente",
"A pessoa saiu, e a conta entrou no e-mail ontem às 23h. Isso já não é revisão: é um possível incidente. Bloqueie e investigue agora.",
5,
5
],
[
"A ordem",
"Primeiro o estágio, hoje. Depois o backup-srv, com teste para não parar a cópia. Em seguida, Paula e Marcos.",
1,
5
]
]
},
"pr": [
{
"q": "Uma pessoa do atendimento caiu em phishing e entregou a senha. Qual camada mais reduz o dano <b>depois</b> disso?",
"ops": [
[
"Trocar o filtro de e-mail",
"Melhora o próximo caso. A senha deste já foi."
],
[
"Segundo fator resistente a phishing, e uma conta sem acesso além do atendimento",
"O primeiro impede o uso da senha. O segundo limita o estrago se alguém passar.",
1
],
[
"Uma senha mais longa",
"A senha foi entregue inteira. O tamanho não importou."
],
[
"Um segundo antivírus",
"Não houve arquivo malicioso. E os dois falhariam juntos."
]
]
},
{
"q": "O filtro barra 95% de 200 e-mails falsos. Das pessoas que recebem o resto, 1 em cada 5 digita a senha. Quantas senhas são entregues?",
"certo": [
"2",
"duas"
],
"dicas": {
"10": "10 são os e-mails que passaram. Falta aplicar 1 em cada 5.",
"38": "Você aplicou 1 em 5 aos 190 barrados.",
"40": "Você aplicou 1 em 5 aos 200, sem contar o filtro.",
"1": "5% de 200 são 10. Um quinto de 10 é 2."
},
"padrao": "Primeiro, quantos passam pelo filtro: 5% de 200. Depois, um quinto deles.",
"w": "Duas senhas. É para essas duas que existem o segundo fator e a permissão mínima.",
"ph": "número"
},
{
"q": "Qual destas é uma camada realmente diferente do antivírus?",
"ops": [
[
"Outro antivírus, de outra marca",
"Procura o mesmo tipo de sinal e tende a falhar nos mesmos casos."
],
[
"Atualizar o antivírus duas vezes por dia",
"Melhora a mesma camada."
],
[
"Backup desconectado, com restauração testada",
"Funciona mesmo quando a prevenção falha por completo.",
1
],
[
"Um aviso na tela pedindo cuidado",
"Ajuda pouco e perde o efeito com a repetição."
]
]
},
{
"q": "Um fornecedor precisa de acesso ao servidor por dois dias. Qual é a melhor forma?",
"ops": [
[
"Emprestar a conta do administrador",
"O registro mostraria a pessoa errada, e o poder seria total."
],
[
"Conta nominal, só naquele servidor, com segundo fator, registro e vencimento automático",
"Mínimo em alcance e em tempo. E, se algo acontecer, há um nome no registro.",
1
],
[
"Criar a conta “fornecedor” e deixar para a próxima vez",
"A próxima vez pode ser de outra pessoa."
],
[
"Pedir que alguém compartilhe a tela o tempo todo",
"Pode funcionar para algo rápido. Em dois dias, ninguém acompanha."
]
]
}
],
"fontes": [
[
"NIST SP 800-53, AC-5 e AC-6",
"https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final"
],
[
"CERT.br, cartilhas de segurança",
"https://cartilha.cert.br/"
],
[
"CIS Controls",
"https://www.cisecurity.org/controls"
]
]
}
],
[
"Avaliação: o escritório de contabilidade",
"<p>Um pagamento errado, uma conta esquecida, três falhas e uma decisão de prioridade. Oito perguntas e um parecer. Avalia os conceitos da base.</p>",
"",
[],
0,
"",
{
"av": 1,
"obj": "Usar os conceitos do módulo para decidir o que fazer primeiro em um caso com informação incompleta.",
"antes": "As quatro aulas do módulo.",
"tempo": "35 min",
"cena": "<p>Um escritório de contabilidade com 12 pessoas pagou R$ 18.400 para a conta errada. A dona pediu a sua ajuda para entender o que houve e o que corrigir primeiro.</p><p>O caso é fictício. As falhas citadas na evidência 3 são reais, com notas do NVD.</p>",
"ev": [
{
"linhas": [
"seg 09:12  estagio2024 entra no e-mail, de um endereço nunca visto",
"seg 09:20  estagio2024 abre “Fornecedores 2026.xlsx”, na pasta compartilhada",
"ter 10:05  fornecedor “Papelaria Sol” tem a conta bancária alterada",
"           na planilha, por estagio2024",
"qua 15:30  paula cadastra e aprova o pagamento de R$ 18.400",
"qui 11:00  a Papelaria Sol liga: não recebeu"
],
"cab": "",
"tit": "1. Registros da semana"
},
{
"linhas": [
"conta        situação               pode",
"estagio2024  saiu em dezembro/2024  e-mail, ler e alterar a pasta compartilhada",
"paula        financeiro             cadastrar e aprovar pagamento",
"todas        12 pessoas             só senha, sem segundo fator"
],
"cab": "",
"tit": "2. Contas"
},
{
"linhas": [
"falha           nota  no KEV  onde está",
"CVE-2021-44228  10.0  sim     computador antigo, fora da rede, sem dados",
"CVE-2023-38831   7.8  sim     WinRAR dos 12 computadores"
],
"cab": "",
"tit": "3. Falhas sem correção"
},
{
"linhas": [
"Paula: \"Recebi o boleto de sempre. Conferi com a planilha, e batia.\"",
"Dona: \"A senha do estágio era o nome do escritório e o ano.\"",
"TI terceirizada: \"O backup é diário, no mesmo servidor.\""
],
"cab": "",
"tit": "4. Conversas"
}
],
"qs": [
{
"q": "Qual propriedade foi atingida quando a conta do fornecedor mudou?",
"aula": 1,
"w": "Um dado foi alterado sem autorização. Paula conferiu, e conferiu com uma fonte já adulterada.",
"ops": [
"Disponibilidade",
"Integridade",
"Nenhuma, foi um erro de Paula",
"Só a confidencialidade"
],
"c": 1
},
{
"q": "Qual conta foi usada na alteração?",
"aula": 3,
"w": "Está no registro de terça, às 10:05. A pessoa saiu em 2024, então o uso não é do trabalho dela.",
"certo": [
"estagio2024"
],
"ph": "nome da conta"
},
{
"q": "A conta estagio2024 conseguir alterar a planilha é uma falha de quê?",
"aula": 4,
"w": "A senha estava certa. O problema é a conta existir, e com esse poder. O registro funcionou: é por ele que você sabe.",
"ops": [
"De autenticação, porque a senha estava errada",
"De disponibilidade",
"De privilégio mínimo: a conta deveria estar encerrada e não deveria alterar esse arquivo",
"De registro"
],
"c": 2
},
{
"q": "Qual controle teria impedido o pagamento, mesmo com a planilha adulterada?",
"aula": 4,
"w": "É uma camada que não depende da planilha nem da mesma pessoa. É a separação de funções.",
"ops": [
"Confirmar mudança de conta bancária por telefone já conhecido, com aprovação de outra pessoa",
"Um antivírus melhor",
"Uma planilha com senha",
"Backup duas vezes por dia"
],
"c": 0
},
{
"q": "Qual falha técnica da evidência 3 deve ser corrigida primeiro?",
"aula": 2,
"w": "O computador antigo está fora da rede e sem dados. Mantenha-o fora até corrigir ou descartar.",
"ops": [
"A de nota 10, por ser a maior nota",
"A do WinRAR, porque está nos 12 computadores em uso e tem exploração confirmada",
"Nenhuma, porque não causaram o caso",
"As duas no mesmo dia, sempre"
],
"c": 1
},
{
"q": "O backup diário no mesmo servidor serve para quê neste caso?",
"aula": 1,
"w": "Uma cópia de segunda mostra o dado original. Contra ransomware ou furto do servidor, falta uma cópia fora e desconectada.",
"ops": [
"Para nada",
"Para recuperar a planilha anterior e comparar o que mudou",
"Para impedir novo golpe",
"Para proteger contra ransomware"
],
"c": 1
},
{
"q": "Qual é a primeira ação, agora?",
"aula": 4,
"w": "O banco pode tentar recuperar o valor, e o tempo conta. Bloquear a conta fecha a porta em uso. Os registros são a prova.",
"ops": [
"Demitir Paula",
"Comprar um firewall",
"Formatar todos os computadores",
"Avisar o banco, bloquear estagio2024 e guardar os registros"
],
"c": 3
},
{
"q": "Qual frase é um fato?",
"aula": 3,
"w": "O registro mostra a conta, e não a pessoa. A senha fraca torna provável que tenha sido adivinhada, mas isso ainda é interpretação.",
"ops": [
"A pessoa que fez estágio cometeu o golpe",
"A senha foi adivinhada",
"A conta estagio2024 alterou os dados bancários na terça, às 10:05",
"Paula foi descuidada"
],
"c": 2
}
],
"modelo": "<p><b>Fato.</b> Na segunda, a conta estagio2024, de alguém que saiu em 2024, entrou no e-mail a partir de um endereço nunca visto e abriu a planilha de fornecedores. Na terça, às 10:05, a mesma conta alterou os dados bancários da Papelaria Sol. Na quarta, foram pagos R$ 18.400. Na quinta, o fornecedor avisou que não recebeu.</p><p><b>Interpretação.</b> É provável que alguém tenha descoberto a senha, que era previsível, e preparado o desvio. A pessoa do estágio não deve ser acusada: o registro não mostra quem usou a conta. Paula seguiu a conferência que existia.</p><p><b>Lacuna.</b> Quem usou a conta. O que mais foi lido no e-mail e na pasta. Se outros fornecedores foram alterados.</p><p><b>Próximos passos.</b> Hoje: avisar o banco, registrar a ocorrência, bloquear estagio2024, guardar os registros e comparar a planilha com o backup de antes de segunda. Nesta semana: segundo fator para todos, atualizar o WinRAR, confirmar mudança de conta bancária por telefone conhecido e separar cadastro de aprovação. Neste mês: revisar todas as contas e manter um backup fora do servidor. Como a pasta tem dados de clientes, avaliar também a comunicação prevista na LGPD.</p>"
}
]
]
});
