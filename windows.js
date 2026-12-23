// Módulo Windows, no mesmo formato de redes.js. Eventos do projeto Security Datasets (OTRF, licença MIT),
// commit d9d40ef; comandos codificados foram cortados e não são publicados. Licença em laboratorio/LICENCA-security-datasets.txt.
TRILHA.splice(TRILHA.findIndex(m=>m.id==='criptografia'),0,{
"id": "windows",
"nome": "Windows",
"nivel": "Básico",
"pre": "Segurança da informação.",
"desc": "Ler eventos reais de login, processo, serviço e PowerShell até reconstruir um ataque.",
"novo": 1,
"aulas": [
[
"Contas e logins: quem entrou, e como",
"<p>Toda entrada no Windows cria uma sessão, e o sistema grava o evento <b>4624</b> no registro de Segurança. A falha gera o <b>4625</b>. O nome da conta é só o começo da leitura.</p>\n<p><b>Conta local ou de domínio.</b> A local vale em uma máquina. A de domínio é administrada no Active Directory e vale em várias. Nome com cifrão no final, como WORKSTATION6$, é a conta do próprio computador. SYSTEM é a conta mais poderosa da máquina.</p>\n<p><b>O tipo de login diz como a pessoa entrou</b></p>\n<table><thead><tr><th>Tipo</th><th>Nome</th><th>Exemplo</th></tr></thead><tbody><tr><td>2</td><td>interativo</td><td>teclado e tela da própria máquina</td></tr><tr><td>3</td><td>rede</td><td>pasta compartilhada, administração remota</td></tr><tr><td>5</td><td>serviço</td><td>um serviço iniciou</td></tr><tr><td>7</td><td>desbloqueio</td><td>tela bloqueada que voltou</td></tr><tr><td>10</td><td>remoto interativo</td><td>Área de Trabalho Remota</td></tr></tbody></table>\n<p><b>O fio que liga tudo: Logon ID.</b> Cada sessão recebe um número, como 0x551686. Ele aparece nos eventos seguintes. Filtre por ele, e você vê o que aquela sessão fez.</p>\n<p><b>4672 logo após 4624</b> quer dizer sessão com privilégios de administrador. É comum em contas de computador. Em conta de pessoa, em máquina que não é a dela, pede explicação.</p>\n<p><b>A regra de ouro.</b> Administrador de domínio não lê e-mail nem navega. Um clique em phishing entregaria a rede inteira.</p>",
"Qual uso de uma conta de administrador do domínio é inadequado?",
[
"Administrar o controlador de domínio",
"Ler e-mails do dia a dia",
"Alterar uma política aprovada"
],
1,
"Um único clique em phishing exporia a conta mais poderosa da rede.",
{
"obj": "Ler um evento 4624 e ligar a sessão às ações feitas depois, pelo Logon ID.",
"antes": "Segurança da informação. Ajuda ter um Windows para abrir o Visualizador de Eventos.",
"tempo": "30 min",
"nota": "Eventos reais do projeto <a href=\"https://github.com/OTRF/Security-Datasets\" target=\"_blank\" rel=\"noopener\">Security Datasets</a> (OTRF, licença MIT), gravados em 2020 em um laboratório com ataques simulados. Campos escolhidos para caber na tela. Horário local do laboratório.",
"ex": {
"t": "Um login de rede e uma conta nova",
"d": "Seis eventos na máquina WORKSTATION6, todos em 14/09/2020, às 08:06:02. Quem criou a conta “backdoor”?",
"ev": {
"linhas": [
"4624  login        pgustavo       tipo 3  de 172.18.39.5  Logon ID 0x551686",
"4672  privilégios  pgustavo       SeDebugPrivilege, ...   Logon ID 0x551686",
"4688  processo     net.exe        pai: WmiPrvSE.exe       Logon ID 0x551686",
"4688  processo     net1.exe       pai: net.exe            Logon ID 0x551686",
"4720  conta nova   backdoor       criada por pgustavo     Logon ID 0x551686",
"4724  senha        redefinição    feita por pgustavo      Logon ID 0x551686"
],
"cab": "",
"tit": ""
},
"passos": [
[
"Tipo 3: veio pela rede",
"Ninguém estava sentado na WORKSTATION6. A sessão veio de 172.18.39.5, outra estação.",
0,
0
],
[
"Privilégio de administrador",
"O 4672 aparece com o mesmo Logon ID. SeDebugPrivilege permite mexer em processos de outras contas. A conta pgustavo é administradora nesta máquina.",
1,
1
],
[
"WmiPrvSE.exe como pai",
"É o componente do WMI, o serviço de administração remota do Windows. Um comando chegou pela rede e foi executado aqui.",
2,
3
],
[
"4720: a conta nasceu",
"“backdoor” foi criada por pgustavo. O 4724 logo depois é a definição da senha, e faz parte da criação.",
4,
5
],
[
"O mesmo número em tudo",
"0x551686 liga login, privilégio, processo e conta. Sem ele, seriam seis linhas soltas no mesmo segundo.",
0,
5
],
[
"O que ainda não se sabe",
"Se foi a pessoa ou alguém com a senha dela. O próximo passo é investigar 172.18.39.5: o que rodava lá às 08:06:01?",
0,
0
]
]
},
"pr": [
{
"q": "Um login tipo 10 com a conta do setor financeiro aparece às 3h, vindo da internet. O que ele indica?",
"ops": [
[
"Alguém digitou a senha na frente do computador",
"Isso seria tipo 2."
],
[
"O computador desbloqueou a tela",
"Isso seria tipo 7."
],
[
"Um serviço iniciou de madrugada",
"Isso seria tipo 5, e sem endereço de origem da internet."
],
[
"Uso da Área de Trabalho Remota, exposta à internet. Investigar já",
"Tipo 10 é sessão remota com tela. Exposta à internet, é um caminho muito usado em ataques de ransomware.",
1
]
]
},
{
"q": "Qual evento você procura para listar falhas de login?",
"certo": [
"4625"
],
"dicas": {
"4624": "4624 é o sucesso.",
"4634": "4634 é o encerramento da sessão.",
"4720": "4720 é a criação de conta.",
"4672": "4672 é a atribuição de privilégios especiais."
},
"padrao": "É o número logo depois do evento de sucesso.",
"w": "4625. O subcódigo, no campo Sub Status, diz se a conta não existe ou se a senha estava errada.",
"ph": "número"
},
{
"q": "No registro há centenas de logins tipo 3 da conta WORKSTATION5$ no controlador de domínio. Qual é a leitura inicial?",
"ops": [
[
"Conta do próprio computador buscando políticas: esperado, a princípio",
"O cifrão indica conta de máquina. No mesmo conjunto de dados, ela lê arquivos de política em SYSVOL logo depois.",
1
],
[
"Um usuário com nome estranho está atacando",
"Não é uma pessoa. O cifrão é a marca da conta de computador."
],
[
"Força bruta contra o controlador",
"Seriam falhas, eventos 4625. Aqui são sucessos."
],
[
"Conta criada por um invasor",
"A criação de conta de computador gera outro evento, o 4741, e acontece ao entrar no domínio."
]
]
},
{
"q": "Você quer saber tudo o que uma sessão suspeita fez. Qual filtro é o melhor?",
"ops": [
[
"Nome da conta, em todas as máquinas",
"Traz também o uso legítimo. Serve para o alcance, depois."
],
[
"Horário, com um minuto de margem",
"Traz tudo o que aconteceu junto, de qualquer conta."
],
[
"Logon ID da sessão, na máquina onde ela aconteceu",
"Reúne processos, contas e acessos daquela sessão. O número só vale naquela máquina, até ela reiniciar.",
1
],
[
"Endereço de origem",
"Nem todo evento registra a origem. Os processos, por exemplo, não registram."
]
]
}
],
"fontes": [
[
"Microsoft Learn, evento 4624: login com sucesso",
"https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624"
],
[
"Microsoft Learn, evento 4672: privilégios especiais",
"https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4672"
],
[
"Security Datasets, OTRF",
"https://github.com/OTRF/Security-Datasets"
]
]
}
],
[
"Processos: a árvore conta a história",
"<p>O evento <b>4688</b> registra cada processo criado: o programa, a conta, o processo pai e, se configurado, a linha de comando. O <b>Sysmon</b>, ferramenta gratuita da Microsoft, registra o mesmo no evento 1, com hash, e as conexões no evento 3.</p>\n<p><b>Desconfie da relação, e não só do nome.</b></p>\n<table><thead><tr><th>Pai e filho</th><th>Leitura</th></tr></thead><tbody><tr><td>explorer.exe e chrome.exe</td><td>a pessoa abriu o navegador</td></tr><tr><td>services.exe e svchost.exe</td><td>um serviço do Windows</td></tr><tr><td>winword.exe e powershell.exe</td><td>um documento abriu um terminal: suspeito</td></tr><tr><td>wscript.exe e powershell.exe</td><td>um script abriu um terminal: suspeito</td></tr></tbody></table>\n<p><b>O caminho importa.</b> O svchost.exe legítimo fica em C:\\Windows\\System32, ou em SysWOW64 na versão de 32 bits, e é filho de services.exe. Em Downloads, é outra coisa com o mesmo nome.</p>\n<p><b>Programa legítimo, uso ilegítimo.</b> PowerShell, WMI e agendador vêm com o Windows e são assinados pela Microsoft. Usá-los evita levar um arquivo novo para a vítima. Por isso, o antivírus que só procura arquivos maliciosos pode não reclamar.</p>\n<p><b>Ligue antes de precisar.</b> A linha de comando no 4688 vem desativada. É preciso ativar a auditoria de criação de processos e a política que inclui a linha de comando.</p>",
"O que é mais suspeito?",
[
"svchost.exe em System32",
"Um navegador com vários processos",
"svchost.exe na pasta Downloads"
],
2,
"O nome é legítimo, mas o local não é. Navegadores usam vários processos normalmente.",
{
"obj": "Montar a árvore de processos a partir dos eventos e apontar o elo que não deveria existir.",
"antes": "Aula 1 deste módulo.",
"tempo": "30 min",
"nota": "Eventos reais do projeto <a href=\"https://github.com/OTRF/Security-Datasets\" target=\"_blank\" rel=\"noopener\">Security Datasets</a> (OTRF, licença MIT), gravados em 2020 em um laboratório com ataques simulados. O texto codificado foi cortado. Horário local do laboratório.",
"ex": {
"t": "Um duplo clique em launcher.vbs",
"d": "Estação WORKSTATION5, 04/09/2020. A pessoa abriu um arquivo da área de trabalho. O que veio depois?",
"ev": {
"linhas": [
"hora      evento  processo        PID     pai             PID pai",
"16:09:55  4688    wscript.exe     0x988   explorer.exe    0x1660",
"          \"C:\\Users\\pgustavo\\Desktop\\launcher.vbs\"",
"16:09:55  4688    powershell.exe  0x90c   wscript.exe     0x988",
"          -noP -sta -w 1 -enc SQBmACgAJABQAFMAVgBF[cortado]",
"16:09:55  4688    conhost.exe     0x1e14  powershell.exe  0x90c",
"16:10:01  Sysmon 3  PID 2316 powershell.exe  para 10.10.10.5:80",
"16:10:22  4688    whoami.exe      0x23c0  powershell.exe  0x90c"
],
"cab": "",
"tit": ""
},
"passos": [
[
"Começa com a pessoa",
"explorer.exe é a área de trabalho. Filho dela é o que foi aberto com um clique. O wscript.exe executa scripts .vbs.",
1,
2
],
[
"O elo que não deveria existir",
"Um script abriu o PowerShell no mesmo segundo. Nenhum trabalho de escritório comum precisa disso.",
3,
4
],
[
"As opções entregam a intenção",
"-noP ignora o perfil do usuário. -w 1 esconde a janela. -enc recebe o comando codificado. Cada uma tem uso legítimo. Juntas, e vindas de um .vbs, pedem investigação.",
4,
4
],
[
"Ligue os números",
"O registro de Segurança mostra o PID em hexadecimal. O Sysmon mostra em decimal. 0x90c é 2316: o mesmo PowerShell se conectou a 10.10.10.5.",
3,
6
],
[
"Sinal de que há alguém do outro lado",
"21 segundos depois da conexão, roda whoami, que mostra a conta em uso. É um primeiro comando típico de quem acabou de entrar.",
7,
7
],
[
"O antivírus viu?",
"Neste intervalo, nenhum arquivo malicioso foi citado nos eventos. Os três programas são do próprio Windows.",
1,
7
]
]
},
"pr": [
{
"q": "O registro de Segurança mostra o PID 0x988. Qual é o número em decimal? A calculadora do Windows, no modo Programador, converte.",
"certo": [
"2440"
],
"dicas": {
"988": "Falta converter. O 0x indica hexadecimal.",
"2316": "2316 é 0x90c, o PowerShell.",
"2424": "Refaça a conta: 9 × 256 + 8 × 16 + 8.",
"2448": "Refaça a conta: 9 × 256 + 8 × 16 + 8."
},
"padrao": "9 × 256 + 8 × 16 + 8.",
"w": "2304 + 128 + 8 = 2440. É o wscript.exe.",
"ph": "número"
},
{
"q": "Qual destas árvores é a mais suspeita?",
"ops": [
[
"services.exe, svchost.exe, wuauclt.exe",
"É o serviço de atualização do Windows em seu caminho normal."
],
[
"explorer.exe, powershell.exe",
"A pessoa abriu o terminal. Normal para quem administra, e vale perguntar se for do atendimento."
],
[
"explorer.exe, chrome.exe, chrome.exe",
"O Chrome usa um processo para cada aba."
],
[
"outlook.exe, winword.exe, cmd.exe, powershell.exe",
"Anexo aberto no Word que chama terminais. É o desenho clássico de documento malicioso.",
1
]
]
},
{
"q": "O arquivo powershell.exe tem assinatura válida da Microsoft. Isso encerra a análise?",
"ops": [
[
"Sim, programa assinado é seguro",
"O programa é legítimo. O comando que ele recebeu, não."
],
[
"Não. A assinatura atesta o programa, e não o que mandaram ele fazer",
"Olhe a linha de comando, o pai e as conexões. É a mesma lição do Python renomeado, no módulo Linux.",
1
],
[
"Sim, desde que esteja em System32",
"O local certo confirma que é o programa verdadeiro, e só isso."
],
[
"Não, a assinatura pode ter vencido",
"O problema aqui não é a validade da assinatura."
]
]
},
{
"q": "A empresa não usa scripts .vbs. Qual medida corta este ataque mais cedo?",
"ops": [
[
"Bloquear o endereço 10.10.10.5",
"Vale na resposta. Amanhã o endereço será outro."
],
[
"Desinstalar o whoami",
"Ele só lê informação. O ataque segue sem ele."
],
[
"Impedir a execução de .vbs, por exemplo abrindo-os no Bloco de Notas",
"Corta no primeiro elo. A Microsoft já trata o VBScript como recurso em descontinuação.",
1
],
[
"Pedir para as pessoas não clicarem",
"Ajuda, e uma hora alguém clica. A trava técnica cobre esse dia."
]
]
}
],
"fontes": [
[
"Microsoft Learn, evento 4688: processo criado",
"https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4688"
],
[
"MITRE ATT&CK T1059.005, Visual Basic",
"https://attack.mitre.org/techniques/T1059/005/"
],
[
"MITRE ATT&CK T1059.001, PowerShell",
"https://attack.mitre.org/techniques/T1059/001/"
],
[
"Sysmon, Microsoft",
"https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon"
]
]
}
],
[
"Serviços e tarefas: o que volta sozinho",
"<p>Quem invade quer continuar depois do reinício. No Windows, os esconderijos mais usados são recursos de administração.</p>\n<table><thead><tr><th>Recurso</th><th>Evento</th><th>ATT&amp;CK</th></tr></thead><tbody><tr><td>Tarefa agendada criada</td><td>4698, em Segurança</td><td>T1053.005</td></tr><tr><td>Serviço instalado</td><td>7045, em Sistema, e 4697, em Segurança</td><td>T1543.003</td></tr><tr><td>Conta local criada</td><td>4720, em Segurança</td><td>T1136.001</td></tr><tr><td>Chave Run do Registro</td><td>13, no Sysmon</td><td>T1547.001</td></tr></tbody></table>\n<p><b>Leia o conteúdo, e não o nome.</b> O nome é escolhido por quem cria. Nomes de invasores imitam os da Microsoft. O que não mente é a ação: qual programa roda, com qual conta e quando.</p>\n<p><b>Quatro perguntas para cada tarefa ou serviço</b></p>\n<ul><li>Quem criou, e a partir de qual máquina?</li><li>Com qual conta roda? SYSTEM é o máximo.</li><li>O programa está em uma pasta que usuários comuns podem alterar?</li><li>Existe nas outras máquinas iguais? O que só aparece em uma merece atenção.</li></ul>\n<p><b>O 4698 pode não estar ligado.</b> Ele depende da auditoria “Outros eventos de acesso a objeto”. O 7045 é gravado por padrão.</p>\n<p><b>Registro apagado também é evento.</b> Limpar o registro de Segurança gera o 1102. Se ele aparece sem explicação, o incidente ficou mais sério.</p>",
"Várias falhas 4625 e depois um 4624 da mesma origem sugerem o quê?",
[
"Possível descoberta de senha",
"Atualização do sistema",
"Falta de espaço em disco"
],
0,
"Também pode ser alguém que errou e depois acertou. Verifique volume, origem e horário.",
{
"obj": "Avaliar uma tarefa agendada pelo conteúdo e reconhecer um nome que imita o da Microsoft.",
"antes": "Aulas 1 e 2 deste módulo.",
"tempo": "30 min",
"nota": "Eventos reais do projeto <a href=\"https://github.com/OTRF/Security-Datasets\" target=\"_blank\" rel=\"noopener\">Security Datasets</a> (OTRF, licença MIT), gravados em 2020 em um laboratório com ataques simulados. O programa agendado é o Bloco de Notas, usado como substituto inofensivo. Horário em UTC.",
"ex": {
"t": "EventCacheManager: da Microsoft ou não?",
"d": "Em 19/12/2020, a WORKSTATION6 ganhou uma tarefa em uma pasta com nome de sistema. O conteúdo está abaixo, resumido.",
"ev": {
"linhas": [
"07:00:22.190  WORKSTATION5  4688  schtasks.exe  /create  destino: WORKSTATION6",
"07:00:22.238  WORKSTATION6  4624  pgustavo  tipo 3  de 172.18.39.5",
"07:00:22.264  WORKSTATION6  4698  tarefa criada",
"    URI      \\Microsoft\\Windows\\SoftwareProtectionPlatform\\EventCacheManager",
"    Autor    THESHIRE\\pgustavo",
"    Gatilho  BootTrigger (ao ligar)",
"    Conta    SYSTEM",
"    Ação     cmd.exe /C C:\\Windows\\System32\\notepad.exe",
"07:00:22.267  WORKSTATION6  4634  pgustavo  sessão encerrada"
],
"cab": "",
"tit": ""
},
"passos": [
[
"O nome parece oficial",
"A pasta SoftwareProtectionPlatform existe em todo Windows. Qualquer administrador pode criar uma tarefa dentro dela.",
3,
3
],
[
"O autor denuncia",
"Tarefas da Microsoft não têm como autor uma conta de usuário do domínio.",
4,
4
],
[
"Gatilho e conta",
"Roda ao ligar a máquina, como SYSTEM. É a combinação que garante a volta com poder máximo.",
5,
6
],
[
"A ação",
"Aqui é o Bloco de Notas, porque é um teste. Um serviço de sistema não abre o Bloco de Notas. Em um caso real, estaria ali o programa do invasor.",
7,
7
],
[
"Três centésimos de segundo",
"Do login ao fim da sessão, 29 milésimos. Foi um comando, e não uma pessoa navegando.",
1,
8
],
[
"A origem é a WORKSTATION5",
"O registro da outra máquina mostra o schtasks.exe apontado para cá. Achar a tarefa não basta: a máquina de onde ela veio também está comprometida.",
0,
1
]
]
},
"pr": [
{
"q": "Você achou a tarefa em uma máquina. Qual é o próximo passo mais útil?",
"ops": [
[
"Apagar a tarefa e encerrar",
"A origem continua ativa e pode criar outra em um segundo."
],
[
"Procurar a mesma tarefa em todas as máquinas e investigar a WORKSTATION5",
"Mede o alcance e vai à origem. Apagar em uma só deixa as outras.",
1
],
[
"Trocar o nome da tarefa",
"O nome não tem efeito no que ela faz."
],
[
"Reiniciar a máquina para ver o que acontece",
"O gatilho é justamente ligar a máquina."
]
]
},
{
"q": "Qual destes serviços merece análise primeiro?",
"ops": [
[
"“Spooler”, em C:\\Windows\\System32\\spoolsv.exe",
"É o serviço de impressão, no lugar certo."
],
[
"Um antivírus conhecido, presente em todas as máquinas",
"Presença em todas e em Arquivos de Programas é o esperado. Confira a assinatura."
],
[
"Um serviço parado e desativado há dois anos",
"Pode ser limpeza pendente. Não é a prioridade agora."
],
[
"“WinUpdateSvc”, em C:\\Users\\Public\\svc.exe, conta SYSTEM, criado ontem em uma única máquina",
"Pasta que qualquer usuário altera, conta máxima, nome que imita e presença isolada. Quatro sinais juntos.",
1
]
]
},
{
"q": "Qual evento do registro de Sistema avisa que um serviço foi instalado?",
"certo": [
"7045"
],
"dicas": {
"4697": "4697 é o equivalente no registro de Segurança, e depende da auditoria.",
"4698": "4698 é tarefa agendada.",
"1102": "1102 é o registro de Segurança apagado.",
"7036": "7036 é um serviço que iniciou ou parou."
},
"padrao": "Está na tabela da aula, na linha de serviços.",
"w": "7045 é gravado por padrão. Por isso é um bom começo em máquinas sem auditoria configurada.",
"ph": "número"
},
{
"q": "O registro de Segurança foi apagado às 2h10, com um 1102 da conta marcia.adm. O que concluir?",
"ops": [
[
"Alguém com essa conta apagou o registro. Buscar a cópia central e tratar como incidente",
"O fato é a conta e o horário. Se os eventos eram enviados a outro servidor, o que foi apagado ainda existe lá.",
1
],
[
"Márcia é a invasora",
"O registro mostra a conta, e não a pessoa."
],
[
"É a rotação automática do registro",
"A rotação sobrescreve os eventos antigos e não gera 1102."
],
[
"Sem registros, não há o que investigar",
"Restam a cópia central, os outros registros, o disco e as outras máquinas."
]
]
}
],
"fontes": [
[
"MITRE ATT&CK T1053.005, Scheduled Task",
"https://attack.mitre.org/techniques/T1053/005/"
],
[
"MITRE ATT&CK T1543.003, Windows Service",
"https://attack.mitre.org/techniques/T1543/003/"
],
[
"Microsoft Learn, evento 4697: serviço instalado",
"https://learn.microsoft.com/windows/keep-secure/event-4697"
],
[
"Security Datasets, OTRF",
"https://github.com/OTRF/Security-Datasets"
]
]
}
],
[
"PowerShell: investigar com ele e ler o que ele fez",
"<p>O PowerShell é a ferramenta de quem administra, de quem ataca e de quem investiga. Os comandos seguem o padrão verbo e substantivo, e devolvem objetos com campos, não só texto.</p>\n<table><thead><tr><th>Pergunta</th><th>Comando</th></tr></thead><tbody><tr><td>Quem entrou na última hora?</td><td><code>Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4624; StartTime=(Get-Date).AddHours(-1)}</code></td></tr><tr><td>Que conexões estão ativas?</td><td><code>Get-NetTCPConnection -State Established</code></td></tr><tr><td>De qual processo é esta conexão?</td><td><code>Get-Process -Id 2316</code></td></tr><tr><td>Este arquivo é o original?</td><td><code>Get-FileHash arquivo.exe</code></td></tr></tbody></table>\n<p>Ler o registro de Segurança exige abrir o PowerShell como administrador.</p>\n<p><b>O que ele registra.</b> Com o registro de blocos de script ligado, o evento <b>4104</b> guarda o texto que foi executado, <b>já decodificado</b>. Mesmo sem ligar, o PowerShell 5 ou mais novo grava como aviso os blocos que contêm termos considerados suspeitos.</p>\n<p><b>Codificado não é cifrado.</b> O parâmetro -enc recebe texto em Base64, uma forma de escrever bytes com letras. Não há senha. Qualquer pessoa reverte. No PowerShell, o texto usa dois bytes por letra (UTF-16), e por isso aparecem tantos “A” no resultado.</p>\n<p><b>Decodificar é seguro. Executar, não.</b> Trate o conteúdo como texto. Nunca cole em um terminal para “ver o que faz”.</p>",
"Qual comando mostra conexões TCP no PowerShell?",
[
"Get-Service",
"Get-NetTCPConnection",
"Get-FileHash"
],
1,
"Ele lista conexões e portas, com o PID do processo dono.",
{
"obj": "Decodificar um comando em Base64 sem executá-lo e usar o evento 4104 para ler o que rodou.",
"antes": "Aula 2 deste módulo, com o PowerShell aberto pelo launcher.vbs.",
"tempo": "30 min",
"nota": "Eventos reais do projeto <a href=\"https://github.com/OTRF/Security-Datasets\" target=\"_blank\" rel=\"noopener\">Security Datasets</a> (OTRF, licença MIT), gravados em 2020 em um laboratório com ataques simulados. O script completo não é publicado aqui, porque prepara um acesso remoto. O começo basta para a análise.",
"ex": {
"t": "O que havia depois do -enc",
"d": "É o mesmo PowerShell da aula 2, PID 2316. Primeiro a linha de comando, depois o que o próprio Windows guardou.",
"ev": {
"linhas": [
"linha de comando (4688)",
"-noP -sta -w 1 -enc SQBmACgAJABQAFMAVgBFAFIAUwBpAE8AbgBUAGEAQgBsAEUA[cortado]",
"",
"decodificado, como texto",
"If($PSVERSiOnTaBlE[cortado]",
"",
"evento 4104, 16:09:59, conta pgustavo, processo 2316",
"nível: aviso    parte 1 de 1    1.899 caracteres",
"If($PSVERSiOnTaBlE.PSVErSIOn.MajOR -gE 3){[cortado]"
],
"cab": "",
"tit": ""
},
"passos": [
[
"Muitos A alternados",
"SQBmACgA. O padrão de letra e A repetidos é a marca de texto UTF-16 em Base64. Com prática, você reconhece de olho.",
1,
1
],
[
"Decodifique como texto",
"O começo é “If($PSVersionTable”. O script verifica a versão do PowerShell antes de agir.",
3,
4
],
[
"Maiúsculas fora do lugar",
"O PowerShell não diferencia maiúsculas. Misturá-las tenta enganar filtros que procuram a palavra exata. Ninguém escreve assim por acaso.",
4,
4
],
[
"O 4104 já tinha a resposta",
"Quatro segundos depois, o Windows gravou o bloco decodificado e inteiro. Quem investiga não precisa quebrar nada.",
6,
8
],
[
"Nível: aviso",
"O PowerShell marcou sozinho este bloco como suspeito. Filtrar 4104 com nível de aviso é uma busca barata e útil.",
7,
7
],
[
"Para onde levou",
"Dois segundos depois, o mesmo PID abriu a conexão com 10.10.10.5. Texto, processo e rede contam a mesma história.",
6,
8
]
]
},
"pr": [
{
"q": "Decodifique dwBoAG8AYQBtAGkA. Qual é o texto? No PowerShell: [Text.Encoding]::Unicode.GetString([Convert]::FromBase64String(\"dwBoAG8AYQBtAGkA\"))",
"certo": [
"whoami"
],
"dicas": {
"w.h.o.a.m.i": "O texto está certo, mas foi lido com um byte por letra. Use Unicode, ou UTF-16LE.",
"hostname": "Não é esse. Copie o texto inteiro, sem espaços."
},
"padrao": "Escolha UTF-16LE como codificação. O resultado tem seis letras.",
"w": "É o primeiro comando que o invasor rodou na aula 2. Um texto curto e inofensivo de decodificar.",
"ph": "texto"
},
{
"q": "Você recebeu um comando com -enc para analisar. Qual é o procedimento correto?",
"ops": [
[
"Rodar em uma máquina virtual com internet para ver",
"Pode avisar o invasor de que foi descoberto. Execução controlada é outra etapa, com ambiente preparado."
],
[
"Colar em um site qualquer que decodifica",
"O comando pode conter senhas ou endereços internos. Prefira uma ferramenta local."
],
[
"Decodificar como texto, em uma máquina de análise, e guardar o original com hash",
"Você lê sem executar e preserva a evidência.",
1
],
[
"Trocar -enc por -Command e executar",
"Isso executa o conteúdo."
]
]
},
{
"q": "Qual frase sobre Base64 está correta?",
"ops": [
[
"É uma cifra fraca",
"Não é cifra, porque não há chave."
],
[
"É um hash",
"O hash não tem volta. O Base64 tem."
],
[
"É usado só em ataques",
"Está em e-mails, páginas e certificados. O contexto é que torna suspeito."
],
[
"É uma forma de escrever dados. Qualquer pessoa reverte, sem chave",
"Serve para transportar bytes como texto. Não protege nada.",
1
]
]
},
{
"q": "A equipe propõe bloquear o PowerShell em toda a empresa. Qual resposta é mais equilibrada?",
"ops": [
[
"Bloquear em tudo, sem exceção",
"Quebra rotinas de administração, e o invasor usa outro recurso do Windows."
],
[
"Restringir para quem não precisa e registrar o uso de todos, com 4104 enviado ao servidor central",
"Mantém a administração funcionando e torna o abuso visível.",
1
],
[
"Não mudar nada, porque é uma ferramenta oficial",
"A ferramenta oficial é justamente a mais usada no exemplo."
],
[
"Renomear o powershell.exe",
"Atrapalha programas legítimos, e o abuso continua possível por outros caminhos."
]
]
}
],
"fontes": [
[
"Microsoft Learn, registro do PowerShell",
"https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_logging_windows"
],
[
"MITRE ATT&CK T1027.010, Command Obfuscation",
"https://attack.mitre.org/techniques/T1027/010/"
],
[
"MITRE ATT&CK T1059.001, PowerShell",
"https://attack.mitre.org/techniques/T1059/001/"
]
]
}
],
[
"Avaliação: o serviço Updater",
"<p>Duas estações, um serviço instalado à distância e uma conexão para fora. Oito perguntas e um parecer. Avalia logins, processos, serviços e PowerShell.</p>",
"",
[],
0,
"",
{
"av": 1,
"obj": "Reconstruir um movimento entre duas máquinas Windows usando só o registro de eventos.",
"antes": "As quatro aulas do módulo.",
"tempo": "40 min",
"cena": "<p>O monitoramento acusou um serviço novo chamado Updater na WORKSTATION6. A equipe de TI diz que não instalou nada. A WORKSTATION5, endereço 172.18.39.5, é o computador de uso da conta pgustavo.</p><p>Os eventos são reais, do projeto Security Datasets, gravados em 20/09/2020 em um laboratório. O horário é o local do laboratório.</p>",
"arq": [
"laboratorio/windows-avaliacao.csv",
"Baixar os eventos em CSV",
"São 34 eventos das três máquinas, incluindo o ruído normal. Abre no Excel ou no LibreOffice."
],
"ev": [
{
"linhas": [
"12:16:56  4672  pgustavo  privilégios especiais       Logon ID 0x2990d17",
"12:16:56  4624  pgustavo  tipo 3  de 172.18.39.5      Logon ID 0x2990d17",
"12:16:56  4697  pgustavo  serviço “Updater”           Logon ID 0x2990d17",
"12:16:56  7045  “Updater”, início sob demanda",
"          %COMSPEC% /C start /b [...]\\powershell -noP -sta -w 1 -enc [cortado]"
],
"cab": "",
"tit": "1. WORKSTATION6, login e serviço"
},
{
"linhas": [
"hora      processo             PID     pai             conta",
"12:16:37  OfficeC2RClient.exe  0xfec   svchost.exe     SYSTEM",
"12:16:56  cmd.exe              0x2344  services.exe    SYSTEM",
"12:16:56  powershell.exe       0x10d8  cmd.exe         SYSTEM",
"12:16:56  conhost.exe          0x10c8  powershell.exe  SYSTEM",
"12:17:02  WmiPrvSE.exe         0x1f04  svchost.exe     SYSTEM",
"12:17:18  whoami.exe           0x270c  powershell.exe  SYSTEM"
],
"cab": "",
"tit": "2. WORKSTATION6, processos criados"
},
{
"linhas": [
"12:16:57  WORKSTATION5  powershell.exe  pgustavo  172.18.39.6:135",
"12:16:57  WORKSTATION5  powershell.exe  pgustavo  172.18.39.6:49726",
"12:17:02  WORKSTATION6  powershell.exe  SYSTEM    10.10.10.5:80"
],
"cab": "",
"tit": "3. Conexões, Sysmon evento 3"
}
],
"qs": [
{
"q": "De qual endereço partiu o login que instalou o serviço?",
"aula": 1,
"w": "O 4624 de tipo 3 tem o mesmo Logon ID do 4697, 0x2990d17.",
"certo": [
"172.18.39.5"
],
"ph": "endereço IP"
},
{
"q": "O que o tipo 3 diz sobre esse login?",
"aula": 1,
"w": "Tipo 3 é rede. Área de Trabalho Remota seria 10, teclado local seria 2 e serviço seria 5.",
"ops": [
"Veio pela Área de Trabalho Remota",
"Alguém digitou a senha na WORKSTATION6",
"Veio pela rede, sem sessão de tela",
"Foi um serviço local que iniciou"
],
"c": 2
},
{
"q": "Qual é o PID do powershell.exe em decimal?",
"aula": 2,
"w": "0x10d8 é 4096 + 208 + 8 = 4312. É o número que aparece em ferramentas que mostram o PID em decimal.",
"certo": [
"4312"
],
"ph": "número"
},
{
"q": "Qual sequência é a evidência mais forte de abuso?",
"aula": 2,
"w": "Um serviço que abre um terminal, que abre o PowerShell, que pergunta quem é. O OfficeC2RClient é a atualização do Office, e o WmiPrvSE e o conhost são normais.",
"ops": [
"services.exe, cmd.exe, powershell.exe, whoami.exe",
"svchost.exe, OfficeC2RClient.exe",
"svchost.exe, WmiPrvSE.exe",
"powershell.exe, conhost.exe"
],
"c": 0
},
{
"q": "A conta pgustavo fez o login, mas o PowerShell rodou como SYSTEM. Por quê?",
"aula": 3,
"w": "Quem inicia o programa é o services.exe, e não a sessão de pgustavo. Instalar um serviço é um modo de subir de administrador para SYSTEM.",
"ops": [
"O registro está errado",
"Porque pgustavo é a conta SYSTEM",
"O PowerShell sempre roda como SYSTEM",
"Porque o serviço instalado executa como SYSTEM"
],
"c": 3
},
{
"q": "O serviço Updater foi criado com início “sob demanda”. Qual é a leitura mais correta?",
"aula": 3,
"w": "Sob demanda não inicia sozinho. É execução por serviço, T1569.002. Continue procurando tarefas, contas e chaves de Registro.",
"ops": [
"Ele garante a volta do invasor a cada reinício",
"Serviu para executar um comando à distância uma vez. A persistência, se houver, está em outro lugar",
"Ele nunca foi executado",
"Isso prova que é um atualizador legítimo"
],
"c": 1
},
{
"q": "Qual contenção faz sentido agora?",
"aula": 3,
"w": "O PowerShell que abriu o caminho já rodava na WORKSTATION5. Ela foi comprometida antes. E outras máquinas podem ter falado com o mesmo endereço.",
"ops": [
"Remover o serviço Updater da WORKSTATION6",
"Isolar só a WORKSTATION6",
"Isolar as duas estações, bloquear pgustavo e procurar 10.10.10.5 nos registros de toda a rede",
"Bloquear só o endereço 10.10.10.5"
],
"c": 2
},
{
"q": "Qual frase é um fato?",
"aula": 4,
"w": "Está nos eventos 4624 e 4697, ligados pelo Logon ID. As outras três precisam de evidência que não está aqui.",
"ops": [
"Foi instalado um serviço na WORKSTATION6 às 12:16:56, em uma sessão da conta pgustavo vinda de 172.18.39.5",
"A pessoa dona da conta pgustavo atacou a empresa",
"O invasor roubou arquivos",
"A WORKSTATION5 foi invadida por e-mail"
],
"c": 0
}
],
"modelo": "<p><b>Fato.</b> Em 20/09, às 12:16:56, a conta pgustavo abriu uma sessão de rede na WORKSTATION6, a partir de 172.18.39.5, com privilégios de administrador. Na mesma sessão, foi instalado o serviço Updater. Ele iniciou cmd.exe e powershell.exe como SYSTEM. Às 12:17:02, esse PowerShell se conectou a 10.10.10.5, porta 80. Às 12:17:18, executou whoami.</p><p><b>Interpretação.</b> É provável que alguém já controlasse a WORKSTATION5 e tenha usado a conta para avançar para a WORKSTATION6. O serviço serviu para executar um comando à distância (T1569.002), e a conexão indica controle externo.</p><p><b>Lacuna.</b> Como a WORKSTATION5 foi comprometida. O que foi feito depois do whoami. Se outras máquinas falaram com 10.10.10.5.</p><p><b>Próximos passos.</b> Isolar as duas estações, ligadas. Bloquear a conta pgustavo e trocar a senha. Coletar memória e o evento 4104 das duas. Procurar 10.10.10.5, serviços e tarefas novas em toda a rede. Retirar de pgustavo o poder de administrador em estações que não são a dele.</p>"
}
]
]
});
