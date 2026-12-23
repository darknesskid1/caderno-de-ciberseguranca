// Módulo Linux, no mesmo formato de redes.js. Saídas reais de um servidor de laboratório isolado, gravadas em 23/12/2026.
// O "invasor" das evidências é uma simulação inofensiva; a linha acrescentada em copia.sh é descrita, e não reproduzida.
TRILHA.splice(TRILHA.findIndex(m=>m.id==='criptografia'),0,{
"id": "linux",
"nome": "Linux",
"nivel": "Básico",
"pre": "Segurança da informação. Redes ajuda na aula 2.",
"desc": "Ler permissões, processos e registros de um servidor até contar o que aconteceu.",
"novo": 1,
"aulas": [
[
"Permissões: quem pode o quê",
"<p>Cada arquivo tem um <b>dono</b>, um <b>grupo</b> e três conjuntos de permissão: para o dono, para o grupo e para os outros. O sistema testa nessa ordem e <b>para no primeiro que servir</b>. Se você é o dono, valem as permissões do dono, mesmo que as dos outros sejam maiores.</p>\n<table><thead><tr><th>Letra</th><th>Valor</th><th>Em arquivo</th><th>Em pasta</th></tr></thead><tbody><tr><td>r</td><td>4</td><td>ler o conteúdo</td><td>listar os nomes</td></tr><tr><td>w</td><td>2</td><td>alterar o conteúdo</td><td>criar, apagar e renomear</td></tr><tr><td>x</td><td>1</td><td>executar</td><td>entrar e alcançar o que há dentro</td></tr></tbody></table>\n<p>Os valores se somam. 640 é dono 4+2, grupo 4, outros 0.</p>\n<p><b>A pasta manda no apagar.</b> Apagar um arquivo é mudar a lista da pasta. Quem escreve na pasta pode apagar um arquivo que nem consegue ler. Por isso /tmp usa o <i>sticky bit</i>, o t no final: ali cada um só apaga o que é seu.</p>\n<p><b>Um arquivo que roda com o poder do dono.</b> O bit SUID faz o programa executar como o dono do arquivo, e não como quem chamou. O comando passwd precisa disso para alterar a senha. Um SUID de root inesperado é um achado sério.</p>\n<p><b>Para a defesa.</b> O caso mais perigoso é o cruzamento: um arquivo que <b>muitos podem alterar</b> e que <b>alguém poderoso executa</b>. Quem altera ganha o poder de quem executa.</p>",
"O que 750 permite aos outros usuários?",
[
"Ler e executar",
"Nada",
"Apenas ler"
],
1,
"O último número é o dos outros usuários. Zero significa nenhuma permissão.",
{
"obj": "Ler uma listagem de permissões, prever quem consegue fazer o quê e achar a combinação perigosa.",
"antes": "Abrir um terminal e usar ls e cd. Privilégio mínimo, em Segurança da informação.",
"tempo": "30 min",
"nota": "Saída real de um servidor de laboratório isolado, gravada em 23/12/2026. Pessoas, senhas e chave são fictícias. Para repetir, crie os arquivos em uma máquina virtual sua.",
"ex": {
"t": "Uma pasta de sistema, quatro decisões",
"d": "Este é o /srv/app de um servidor. Paula é do grupo financeiro. Marcos não é. O que cada um consegue fazer?",
"ev": {
"linhas": [
"$ ls -l /srv/app",
"-rw-r--r-- 1 root  root         26 2026-12-10 09:00 config.ini",
"-rwxrwxrwx 1 root  root         50 2026-12-10 09:00 copia.sh",
"drwxrwxrwt 2 root  root       4096 2026-12-10 09:00 envios",
"drwxr-x--- 2 paula financeiro 4096 2026-12-10 09:00 relatorios",
"",
"marcos$ cat /srv/app/relatorios/novembro.csv",
"cat: /srv/app/relatorios/novembro.csv: Permission denied",
"marcos$ cat /srv/app/config.ini",
"senha_banco=ficticia-0001"
],
"cab": "",
"tit": ""
},
"passos": [
[
"Leia da esquerda para a direita",
"O primeiro caractere é o tipo: traço é arquivo, d é pasta. Depois vêm três grupos de três: dono, grupo, outros.",
1,
4
],
[
"relatorios: 750",
"Paula, a dona, faz tudo. O grupo financeiro lista e entra. Marcos cai em “outros”, com zero. A tentativa dele é negada, como deveria.",
4,
7
],
[
"config.ini: 644",
"Só root altera, mas <b>todos leem</b>. Marcos abriu e viu a senha do banco. Não houve invasão nenhuma, só uma permissão larga demais. O certo seria 640, com o grupo do serviço.",
1,
1
],
[
"O que Marcos levou",
"Com a senha do banco, a proteção da pasta relatorios perde valor: ele pode consultar os dados por outro caminho.",
8,
9
],
[
"envios: 1777",
"Todos podem gravar, e o t impede que um apague o arquivo do outro. É o mesmo desenho do /tmp.",
3,
3
],
[
"copia.sh: 777",
"Qualquer usuário altera este programa. A pergunta decisiva é quem o executa. Se for uma tarefa agendada do root, qualquer usuário vira root na próxima execução.",
2,
2
]
]
},
"pr": [
{
"q": "O dono deve ler e gravar, o grupo só ler, e os outros nada. Qual é o número?",
"certo": [
"640",
"0640"
],
"dicas": {
"644": "O último dígito dá leitura aos outros. O pedido foi nada.",
"750": "O 7 e o 5 incluem execução, que não foi pedida.",
"660": "O 6 do meio dá escrita ao grupo. O pedido foi só leitura.",
"600": "O grupo ficou sem leitura.",
"460": "A ordem é dono, grupo, outros. Você trocou os dois primeiros."
},
"padrao": "Some por conjunto: ler 4, gravar 2, executar 1. A ordem é dono, grupo, outros.",
"w": "4+2 = 6 para o dono, 4 para o grupo, 0 para os outros.",
"ph": "três dígitos"
},
{
"q": "A pasta /dados tem permissão 777, sem sticky bit. Dentro há um arquivo de root com 600. O que um usuário comum consegue fazer com ele?",
"ops": [
[
"Nada, porque o arquivo é 600 e pertence ao root",
"O 600 protege o conteúdo. A existência do nome é controlada pela pasta."
],
[
"Apagar ou renomear, mesmo sem poder ler",
"Apagar mexe na pasta, e a pasta aceita escrita de todos. Ele pode até pôr outro arquivo com o mesmo nome no lugar.",
1
],
[
"Ler, porque a pasta é 777",
"A permissão da pasta não passa para o arquivo. A leitura continua negada."
],
[
"Alterar o conteúdo, mas não apagar",
"É o contrário: o conteúdo está protegido, e o nome não."
]
]
},
{
"q": "Uma tarefa do root executa /srv/app/copia.sh de hora em hora. Qual correção resolve a causa?",
"ops": [
[
"Rodar a tarefa uma vez por dia",
"Reduz a frequência, mas a próxima execução ainda roda o que alguém tiver escrito."
],
[
"Renomear o arquivo para um nome difícil",
"Qualquer usuário lista a pasta e lê a tarefa agendada. Esconder não é controlar."
],
[
"Dono root e permissão 755 ou 700, inclusive na pasta",
"Ninguém além do root altera o arquivo nem troca o arquivo por outro. A pasta importa pelo motivo do exercício anterior.",
1
],
[
"Colocar o sticky bit no arquivo",
"Em arquivo ele não impede alteração. O efeito que interessa é em pastas."
]
]
},
{
"q": "Uma verificação encontra um arquivo com SUID de root em /home/marcos/ferramenta. O que isso indica?",
"ops": [
[
"Nada demais, porque o arquivo está na pasta do próprio usuário",
"O local é justamente o que chama a atenção. E só o root consegue criar um arquivo de root com SUID."
],
[
"Um achado sério: quem executar age como root. Preservar e investigar quem criou",
"Programas SUID legítimos ficam em pastas do sistema e vêm de pacotes. Na pasta de um usuário, a hipótese principal é uma porta dos fundos.",
1
],
[
"Que Marcos é administrador",
"Administradores usam sudo, com registro. Um SUID na pasta pessoal dribla esse registro."
],
[
"Que o arquivo está corrompido e deve ser apagado",
"Apagar destrói a prova. Isole, copie, calcule o hash e só depois remova."
]
]
}
],
"fontes": [
[
"Manual do chmod, GNU coreutils",
"https://www.gnu.org/software/coreutils/manual/html_node/File-permissions.html"
],
[
"MITRE ATT&CK T1548.001, Setuid and Setgid",
"https://attack.mitre.org/techniques/T1548/001/"
]
]
}
],
[
"Processos: achar o que não pertence",
"<p>Um processo é um programa em execução. O nome dele não prova nada: quem inicia escolhe o nome. A investigação cruza cinco perguntas.</p>\n<table><thead><tr><th>Pergunta</th><th>Onde olhar</th></tr></thead><tbody><tr><td>Quem é o dono?</td><td>ps, coluna USER</td></tr><tr><td>Quem o iniciou?</td><td>ps, coluna PPID</td></tr><tr><td>De qual arquivo ele veio?</td><td>/proc/PID/exe</td></tr><tr><td>Com quem ele fala?</td><td>ss -tulpn e ss -tnp</td></tr><tr><td>Desde quando?</td><td>ps, coluna STARTED</td></tr></tbody></table>\n<p><b>O /proc é a fonte.</b> Ele não fica no disco: o núcleo do sistema o monta na hora. Em /proc/PID há o caminho do programa, a pasta de trabalho, a linha de comando e os arquivos abertos. Mesmo se o arquivo original foi apagado, <b>/proc/PID/exe ainda dá acesso ao conteúdo</b> enquanto o processo viver.</p>\n<p><b>Órfãos.</b> Quando o pai termina, o processo costuma ser adotado pelo PID 1. Serviços normais também têm PPID 1, então isso sozinho não condena. Ganha peso quando o dono é um usuário comum.</p>\n<p><b>Lugares incomuns.</b> /dev/shm e /tmp aceitam escrita de todos. O /dev/shm fica na memória e some ao reiniciar. Programa rodando dali pede explicação.</p>\n<p><b>Antes de matar o processo, colete.</b> O kill apaga o que só existe na memória: o programa removido do disco, as conexões, os argumentos.</p>",
"Qual comando lista portas em escuta?",
[
"ps aux",
"ls -la",
"ss -tulpn"
],
2,
"As opções mostram sockets TCP e UDP em escuta, com número e processo.",
{
"obj": "Separar um processo legítimo de um disfarçado e coletar a prova antes que ela suma.",
"antes": "Aula 1 deste módulo. Porta em escuta, em Redes.",
"tempo": "30 min",
"nota": "Saída real de um servidor de laboratório isolado, gravada em 23/12/2026. Pessoas, senhas e chave são fictícias. O programa estranho é uma cópia inofensiva do Python que só abre uma porta. Colunas foram reduzidas para caber na tela.",
"ex": {
"t": "Um processo chamado kworker",
"d": "O servidor web01 roda site e acesso remoto. Alguém notou uma porta desconhecida. Procure o que não pertence.",
"ev": {
"linhas": [
"$ ps -eo user,pid,ppid,lstart,cmd --forest",
"USER   PID  PPID  STARTED   CMD",
"root    13     1  17:37:13  rsyslogd",
"root    16     1  17:37:13  sshd: /usr/sbin/sshd [listener]",
"root    19     1  17:37:13  cron",
"root    21     1  17:37:13  nginx: master process nginx",
"nobody  22    21  17:37:13   \\_ nginx: worker process",
"copia  291     1  17:37:32  ./kworker v/a.py",
"",
"$ ss -tulpn",
"tcp  LISTEN  0.0.0.0:4444  users:((\"kworker\",pid=291,fd=3))",
"tcp  LISTEN  0.0.0.0:22    users:((\"sshd\",pid=16,fd=3))",
"tcp  LISTEN  0.0.0.0:80    users:((\"nginx\",pid=22,fd=4),(\"nginx\",pid=21,fd=4))",
"",
"$ ls -l /proc/291/exe /proc/291/cwd",
"/proc/291/cwd -> /dev/shm/.cache",
"/proc/291/exe -> /dev/shm/.cache/kworker (deleted)",
"",
"$ sha256sum /proc/291/exe /usr/bin/python3.13",
"dc9c6efba6e3583b8a2570140928b5278d8d39858dfcfe3792ca39daba7e045f  /proc/291/exe",
"dc9c6efba6e3583b8a2570140928b5278d8d39858dfcfe3792ca39daba7e045f  /usr/bin/python3.13"
],
"cab": "",
"tit": ""
},
"passos": [
[
"O que é esperado",
"Registro, acesso remoto, tarefas agendadas e site. Todos do root ou de um usuário de serviço, iniciados juntos às 17:37:13.",
2,
6
],
[
"O que destoa",
"Usuário comum, iniciado 19 segundos depois, chamado com ./ de uma pasta qualquer. O nome kworker imita um processo do núcleo, que aparece entre colchetes, como [kworker/0:1], e pertence ao root.",
7,
7
],
[
"Está escutando na rede",
"A porta 4444 aceita conexão de qualquer endereço. Um site não precisa dela.",
10,
10
],
[
"De onde ele veio",
"A pasta de trabalho é /dev/shm/.cache: memória, escrita livre e nome oculto com ponto.",
15,
15
],
[
"O arquivo foi apagado",
"“(deleted)” quer dizer que o programa foi removido do disco depois de iniciar. Quem procurar o arquivo não acha. O processo segue vivo.",
16,
16
],
[
"O que ele é de verdade",
"O hash do processo é igual ao do Python instalado. É uma cópia renomeada do Python. O que interessa agora é o que ela executa: v/a.py.",
18,
20
],
[
"A ordem certa",
"Copie /proc/291/exe e a pasta v, salve a saída de ps e ss, registre a hora. Depois isole o servidor. O kill vem por último.",
14,
20
]
]
},
"pr": [
{
"q": "Qual destes processos merece ser investigado primeiro?",
"ops": [
[
"root, PPID 2: [kworker/2:1]",
"Entre colchetes, filho do PID 2 e do root: é do próprio núcleo."
],
[
"nobody, PPID 21 (nginx): nginx: worker process",
"É o trabalhador do site, com usuário sem privilégio. É assim que deve ser."
],
[
"paula, PPID 880 (sshd): -bash",
"Uma sessão remota comum. Só chamaria atenção pelo horário ou pela origem."
],
[
"www-data, PPID 21 (nginx): /bin/sh -c \"id; uname -a\"",
"Um servidor web não costuma abrir terminal para identificar a máquina. É um sinal clássico de que alguém executa comandos por uma falha do site.",
1
]
]
},
{
"q": "O programa foi apagado do disco, mas o processo 291 continua ativo. Como preservar o programa?",
"ops": [
[
"cp /proc/291/exe /evidencia/kworker",
"O núcleo mantém o conteúdo enquanto o processo existir. Copie para outro disco e calcule o hash.",
1
],
[
"Reiniciar o servidor e procurar de novo",
"Reiniciar encerra o processo e limpa o /dev/shm. A prova acaba ali."
],
[
"kill -9 291 e depois recuperar o arquivo",
"Depois do kill, o conteúdo é liberado. A cópia tem de vir antes."
],
[
"find / -name kworker",
"A busca não encontra: o nome já foi removido do disco."
]
]
},
{
"q": "Qual porta da saída não tem relação com o que o servidor deveria oferecer?",
"certo": [
"4444"
],
"dicas": {
"22": "22 é o acesso remoto por SSH, esperado neste servidor.",
"80": "80 é o site, atendido pelo nginx.",
"291": "291 é o PID. A porta vem depois dos dois-pontos do endereço."
},
"padrao": "O servidor oferece site e acesso remoto. Qual das três portas sobra?",
"w": "4444, atendida pelo processo 291. O endereço 0.0.0.0 quer dizer que ela aceita conexão por qualquer interface.",
"ph": "porta"
},
{
"q": "O hash do processo suspeito é igual ao do Python instalado. O que isso permite concluir?",
"ops": [
[
"O processo é legítimo e pode ser ignorado",
"Por que alguém copiaria o Python com outro nome para a memória e apagaria a cópia? O hash inocenta o arquivo, e não o uso."
],
[
"O Python do sistema está infectado",
"Os dois são iguais, mas nada indica alteração. Confira com o pacote: dpkg -V."
],
[
"O programa é o Python. Falta descobrir qual código ele está rodando",
"A ferramenta é legítima e o uso não. Um antivírus que só olha o programa não acusaria nada. Veja a linha de comando e o arquivo v/a.py.",
1
],
[
"O hash está errado, porque os nomes são diferentes",
"O hash depende só do conteúdo. O nome não entra na conta."
]
]
}
],
"fontes": [
[
"Manual do proc, em inglês",
"https://man7.org/linux/man-pages/man5/proc.5.html"
],
[
"Manual do ss, em inglês",
"https://man7.org/linux/man-pages/man8/ss.8.html"
],
[
"MITRE ATT&CK T1036.005, nome ou local que imita um legítimo",
"https://attack.mitre.org/techniques/T1036/005/"
]
]
}
],
[
"Registros: da linha solta à história",
"<p>Um registro responde quando, onde, quem e o quê. O trabalho é transformar centenas de linhas em poucas afirmações.</p>\n<p><b>Leia a linha por partes.</b> Em <code>17:37:33 web01 sshd[270]: Accepted password for copia from 192.168.10.40</code>, há horário, máquina, programa com o número do processo, resultado, método, conta e origem. O número entre colchetes liga as linhas da mesma conexão.</p>\n<p><b>Três contagens que resolvem muito</b></p>\n<ul><li><b>Por origem:</b> um endereço com muitas falhas é tentativa em massa.</li><li><b>Por conta:</b> muitas contas com poucas falhas cada é <i>password spraying</i>, que evita o bloqueio.</li><li><b>Falhas seguidas de sucesso</b> da mesma origem: a linha que mais importa.</li></ul>\n<p><b>Um erro não é um ataque.</b> Gente erra senha. O que separa os casos é o conjunto: quantas contas, em quanto tempo, de onde e o que veio depois.</p>\n<p><b>Limites do registro.</b> Quem vira root pode alterar o arquivo local. Por isso se envia uma cópia para outra máquina. E confira o fuso: servidores costumam usar UTC, três horas à frente de Brasília.</p>\n<p><b>Onde ficam.</b> Em Debian e Ubuntu com rsyslog, /var/log/auth.log. Em Red Hat, /var/log/secure. Em sistemas com systemd, <code>journalctl -u ssh</code> no Ubuntu e no Debian.</p>",
"Por que sincronizar o relógio dos servidores?",
[
"Para cruzar eventos de máquinas diferentes",
"Para reduzir o tamanho dos registros",
"Para impedir a criação de contas"
],
0,
"Sem horário confiável, não dá para saber o que veio antes.",
{
"obj": "Extrair de um registro de autenticação a origem, o método, a conta comprometida e o momento da entrada.",
"antes": "Aula 2 deste módulo. Ajuda conhecer grep e o uso de |.",
"tempo": "30 min",
"nota": "Saída real de um servidor de laboratório isolado, gravada em 23/12/2026. Pessoas, senhas e chave são fictícias. A porta de origem foi omitida na tela. <a href=\"laboratorio/linux-auth.log\" download>Baixe o registro completo</a> e repita as contagens. O horário está em UTC.",
"ex": {
"t": "Vinte linhas, dois endereços",
"d": "Registro de acesso remoto do web01, filtrado por “Failed password” e “Accepted”. Quem errou e quem atacou?",
"ev": {
"linhas": [
"17:37:14 web01 sshd[26]: Accepted password for paula from 192.168.10.23",
"17:37:17 web01 sshd[52]: Failed password for marcos from 192.168.10.23",
"17:37:19 web01 sshd[89]: Accepted password for marcos from 192.168.10.23",
"17:37:24 web01 sshd[135]: Failed password for invalid user admin from 192.168.10.40",
"17:37:25 web01 sshd[141]: Failed password for invalid user admin from 192.168.10.40",
"17:37:25 web01 sshd[148]: Failed password for root from 192.168.10.40",
"17:37:26 web01 sshd[155]: Failed password for root from 192.168.10.40",
"17:37:26 web01 sshd[169]: Failed password for invalid user teste from 192.168.10.40",
"17:37:26 web01 sshd[162]: Failed password for invalid user teste from 192.168.10.40",
"17:37:26 web01 sshd[176]: Failed password for invalid user oracle from 192.168.10.40",
"17:37:27 web01 sshd[183]: Failed password for invalid user oracle from 192.168.10.40",
"17:37:28 web01 sshd[190]: Failed password for invalid user suporte from 192.168.10.40",
"17:37:29 web01 sshd[197]: Failed password for invalid user suporte from 192.168.10.40",
"17:37:30 web01 sshd[204]: Failed password for paula from 192.168.10.40",
"17:37:30 web01 sshd[211]: Failed password for paula from 192.168.10.40",
"17:37:31 web01 sshd[217]: Failed password for marcos from 192.168.10.40",
"17:37:32 web01 sshd[224]: Failed password for marcos from 192.168.10.40",
"17:37:32 web01 sshd[231]: Failed password for copia from 192.168.10.40",
"17:37:33 web01 sshd[238]: Failed password for copia from 192.168.10.40",
"17:37:33 web01 sshd[270]: Accepted password for copia from 192.168.10.40",
"",
"$ grep \"Failed password\" auth.log | grep -oE \"from [0-9.]+\" | sort | uniq -c",
"      1 from 192.168.10.23",
"     16 from 192.168.10.40"
],
"cab": "",
"tit": ""
},
"passos": [
[
"Paula entra normalmente",
"Uma linha, uma origem: 192.168.10.23, a rede dos funcionários.",
0,
0
],
[
"Marcos erra e acerta",
"Uma falha e, dois segundos depois, sucesso, da mesma origem de Paula. É o desenho de um erro de digitação.",
1,
2
],
[
"Outra origem, outro ritmo",
"De 192.168.10.40, 16 falhas em 9 segundos, em 8 contas, 2 por conta. Nenhuma pessoa digita assim.",
3,
18
],
[
"Contas que não existem",
"“invalid user” aparece para admin, teste, oracle e suporte. Quem ataca não conhece a máquina e usa uma lista de nomes comuns.",
3,
4
],
[
"A linha que muda tudo",
"“Accepted password for copia”, da mesma origem, no mesmo segundo da última falha. A conta de serviço tinha senha fraca. Daqui em diante, tudo o que a conta copia fez é suspeito.",
19,
19
],
[
"Contar em vez de ler",
"Um filtro resume a origem das falhas. Com 20 linhas é conforto. Com 20 mil, é o único jeito.",
21,
23
]
]
},
"pr": [
{
"q": "Quantas contas diferentes a origem 192.168.10.40 tentou?",
"certo": [
"8",
"oito"
],
"dicas": {
"16": "16 são as tentativas. Cada conta foi tentada duas vezes.",
"4": "4 são só as que não existem. Conte também root, paula, marcos e copia.",
"17": "Esse é o total de falhas de todas as origens.",
"7": "Confira se você contou root e copia.",
"9": "Marcos aparece também com a origem .23. Conte os nomes, e não as linhas."
},
"padrao": "Liste os nomes depois de “for” e de “invalid user”, só nas linhas da .40, sem repetir.",
"w": "admin, root, teste, oracle, suporte, paula, marcos e copia. Duas senhas para cada: password spraying, T1110.003.",
"ph": "número"
},
{
"q": "Seu alerta dispara com “mais de 5 falhas na mesma conta em 10 minutos”. Ele teria pegado este ataque?",
"ops": [
[
"Sim, porque houve 16 falhas",
"As 16 estão espalhadas em 8 contas. Nenhuma passou de 2."
],
[
"Sim, porque o login teve sucesso no fim",
"A regra só conta falhas. O sucesso após falhas precisa de outra regra, que vale muito a pena."
],
[
"Não, e nenhuma regra pegaria",
"A contagem por origem pega com folga. O caso difícil é quando o ataque usa muitas origens."
],
[
"Não. Foram só 2 falhas por conta. Falta uma regra por origem",
"É para isso que serve o spraying. Uma regra como “falhas em 4 ou mais contas a partir da mesma origem” dispararia em 2 segundos.",
1
]
]
},
{
"q": "A conta copia só é usada por uma rotina de backup. Qual medida teria evitado a entrada?",
"ops": [
[
"Trocar a senha a cada 90 dias",
"A nova senha pode ser tão fraca quanto a anterior. O problema é aceitar senha adivinhável."
],
[
"Desativar o login por senha dessa conta e usar chave, restrita à origem do backup",
"Sem senha, não há o que adivinhar. A restrição de origem limita o uso da chave se ela vazar.",
1
],
[
"Mudar o SSH para outra porta",
"Reduz o ruído de robôs, mas uma varredura acha a porta nova em segundos."
],
[
"Esconder o nome da conta",
"O nome estava em uma lista comum. Não é um segredo."
]
]
},
{
"q": "O invasor conseguiu virar root no servidor. O que isso muda na confiança em /var/log/auth.log?",
"ops": [
[
"Nada, porque registros são só de leitura",
"Para o root, a permissão não segura. O arquivo é um texto como outro."
],
[
"Nada, porque o invasor não saberia onde fica",
"É o primeiro lugar que se limpa. O local é padrão e documentado."
],
[
"O arquivo pode ter sido alterado. Compare com a cópia enviada a outra máquina",
"Root apaga e edita o que quiser. A cópia remota, feita antes, é a que vale. Uma lacuna entre as duas já é uma evidência.",
1
],
[
"O arquivo inteiro deve ser descartado",
"Ele ainda vale como indício, com a ressalva. O que não dá é tratá-lo como prova única."
]
]
}
],
"fontes": [
[
"Manual do journalctl",
"https://man7.org/linux/man-pages/man1/journalctl.1.html"
],
[
"MITRE ATT&CK T1110.003, Password Spraying",
"https://attack.mitre.org/techniques/T1110/003/"
],
[
"Manual do sshd_config",
"https://man7.org/linux/man-pages/man5/sshd_config.5.html"
]
]
}
],
[
"Persistência e linha do tempo",
"<p>Quem invade quer voltar. <b>Persistência</b> é o que garante o acesso depois de uma senha trocada ou de um reinício. Em Linux, os lugares são conhecidos, e isso ajuda quem defende.</p>\n<table><thead><tr><th>Lugar</th><th>O que faz</th><th>ATT&amp;CK</th></tr></thead><tbody><tr><td>crontab do usuário e /etc/cron*</td><td>executa em horário marcado</td><td>T1053.003</td></tr><tr><td>~/.ssh/authorized_keys</td><td>entra sem senha</td><td>T1098.004</td></tr><tr><td>/etc/systemd/system</td><td>sobe como serviço</td><td>T1543.002</td></tr><tr><td>/etc/passwd e grupos</td><td>conta nova ou promovida</td><td>T1136.001</td></tr><tr><td>~/.bashrc e /etc/profile.d</td><td>executa a cada login</td><td>T1546.004</td></tr></tbody></table>\n<p><b>Trocar a senha não basta.</b> A chave em authorized_keys não depende da senha. Quem só troca a senha deixa a porta aberta.</p>\n<p><b>Três horários por arquivo.</b> Modificação (mtime) é quando o conteúdo mudou. Mudança (ctime) é quando mudou o conteúdo, a permissão ou o dono. Acesso (atime) é a leitura, e costuma ser pouco confiável. O mtime pode ser forjado com um comando simples. O ctime é atualizado pelo sistema e é mais difícil de falsificar. Compare os dois.</p>\n<p><b>A linha do tempo une tudo.</b> Junte o registro de acesso, os arquivos alterados e o início dos processos em uma única lista por horário. O que parecia solto se encaixa.</p>\n<p><b>Integridade.</b> Para saber se um programa do sistema mudou, compare com o pacote: <code>dpkg -V</code> em Debian e Ubuntu, <code>rpm -V</code> em Red Hat.</p>",
"Um invasor deixou a chave dele em authorized_keys. O que a troca da senha da conta resolve?",
[
"Remove o acesso dele",
"Nada quanto à chave",
"Bloqueia a conta"
],
1,
"A chave é outro caminho de entrada. É preciso retirar a chave e encerrar as sessões abertas.",
{
"obj": "Localizar mecanismos de persistência e montar uma linha do tempo com três fontes diferentes.",
"antes": "Aulas 2 e 3 deste módulo, que usam o mesmo servidor.",
"tempo": "30 min",
"nota": "Saída real de um servidor de laboratório isolado, gravada em 23/12/2026. Pessoas, senhas e chave são fictícias. O caminho do find foi encurtado na tela.",
"ex": {
"t": "O que a conta copia deixou para trás",
"d": "Nas aulas anteriores, vimos o processo estranho e a entrada às 17:37:33. Falta saber como o invasor pretendia voltar.",
"ev": {
"linhas": [
"$ crontab -l -u copia",
"* * * * * /dev/shm/.cache/kworker /dev/shm/.cache/v/a.py",
"",
"$ ls -la /home/copia/.ssh",
"-rw------- 1 copia copia 91 2026-12-23 17:37 authorized_keys",
"",
"$ cat /home/copia/.ssh/authorized_keys",
"ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIFicticia...00 manutencao",
"",
"$ find /home /var/spool/cron /srv /dev/shm -newermt \"17:36\" -type f -printf ...",
"17:37:33 copia /dev/shm/.cache/v/a.py",
"17:37:33 copia /home/copia/.ssh/authorized_keys",
"17:37:33 copia /var/spool/cron/crontabs/copia"
],
"cab": "",
"tit": ""
},
"passos": [
[
"Tarefa a cada minuto",
"Os cinco asteriscos significam todo minuto. O comando chama o mesmo programa disfarçado da aula 2. Mesmo que você mate o processo, a tarefa tenta iniciar outro.",
0,
1
],
[
"Uma falha do invasor",
"A tarefa aponta para o arquivo kworker, que ele apagou. Neste estado, ela não funciona. Registre assim mesmo: mostra a intenção e o modo de agir.",
1,
1
],
[
"Uma chave para voltar",
"O comentário “manutencao” é só um texto, escolhido por quem criou. O que identifica é a chave. Procure a mesma chave nos outros servidores.",
3,
7
],
[
"Tudo no mesmo segundo",
"Três arquivos criados às 17:37:33, o mesmo horário do login aceito na aula 3. Foi automatizado.",
9,
12
],
[
"A linha do tempo",
"17:37:24, primeira falha. 17:37:33, entrada como copia, chave e tarefa gravadas. O processo começa em seguida. Três fontes diferentes, uma história só.",
9,
12
],
[
"Uma ressalva honesta",
"Na aula 2, o ps mostrou 17:37:32 para o início do processo, um segundo <b>antes</b> do login. O ps calcula esse horário a partir do relógio interno, com arredondamento. Diferença de um segundo entre fontes é comum. Não invente uma explicação para ela.",
9,
12
]
]
},
"pr": [
{
"q": "Você confirmou a invasão da conta copia. Qual sequência encerra o acesso de verdade?",
"ops": [
[
"Trocar a senha e reiniciar o servidor",
"A chave continua valendo, a tarefa também. E reiniciar apaga o que estava em /dev/shm."
],
[
"Isolar o servidor, coletar, remover chave e tarefa, encerrar sessões e processos, trocar a senha",
"Cobre todos os caminhos encontrados, e a coleta vem antes da limpeza. Se houve acesso de root, o mais seguro é reinstalar.",
1
],
[
"Matar o processo 291 e apagar /dev/shm/.cache",
"Remove o sintoma. Restam a chave, a tarefa e a senha fraca."
],
[
"Apagar a conta copia",
"Processos e sessões abertas podem continuar. E você perde a prova na pasta dela."
]
]
},
{
"q": "Um arquivo suspeito mostra mtime de 2023 e ctime de hoje às 3h. Qual é a melhor leitura?",
"ops": [
[
"O arquivo é antigo e pode ser ignorado",
"O mtime é fácil de alterar. O ctime de hoje mostra que algo aconteceu."
],
[
"O relógio do servidor está errado",
"Seria preciso ver outros arquivos. Relógio errado afetaria todos."
],
[
"O disco está com defeito",
"Defeito não produz datas coerentes assim."
],
[
"O conteúdo ou os atributos foram mexidos hoje, e a data antiga pode ter sido forjada",
"Também acontece em cópias que preservam a data e em restaurações de backup. Verifique se houve alguma às 3h.",
1
]
]
},
{
"q": "Uma tarefa agendada começa com “30 2 * * 0”. A que horas ela roda? Responda no formato 00:00.",
"certo": [
"02:30",
"2:30",
"02h30",
"2h30"
],
"dicas": {
"30:02": "O primeiro campo é o minuto, e o segundo é a hora.",
"00:30": "O primeiro campo é o minuto. Veja o segundo.",
"02:00": "Falta o minuto, que vem primeiro."
},
"padrao": "A ordem dos campos é minuto, hora, dia do mês, mês e dia da semana.",
"w": "Às 2h30, só aos domingos: o último campo, 0, é o dia da semana. Horários de madrugada pedem confirmação com o dono do sistema.",
"ph": "00:00"
},
{
"q": "O comando dpkg -V não mostra nada sobre /usr/sbin/sshd. O que isso diz?",
"ops": [
[
"O arquivo bate com o que o pacote registrou. É bom sinal, mas a base local também poderia ter sido alterada",
"Para certeza, compare com um pacote baixado de fonte confiável, em outra máquina.",
1
],
[
"O sshd não está instalado",
"Arquivo ausente apareceria como “missing”. Silêncio significa que confere."
],
[
"O sshd foi alterado",
"Alteração apareceria com um 5, de soma diferente, na linha do arquivo."
],
[
"O servidor está livre de invasão",
"Ele só confere arquivos de pacotes. Chave, tarefa e programa em /dev/shm não aparecem."
]
]
}
],
"fontes": [
[
"MITRE ATT&CK, tática Persistence",
"https://attack.mitre.org/tactics/TA0003/"
],
[
"Manual do crontab",
"https://man7.org/linux/man-pages/man5/crontab.5.html"
],
[
"Manual do inode: mtime e ctime",
"https://man7.org/linux/man-pages/man7/inode.7.html"
]
]
}
],
[
"Avaliação: o servidor de arquivos",
"<p>Um servidor Linux com uma conta que ninguém criou, cinco evidências, oito perguntas e um parecer. Avalia permissões, processos, registros e persistência.</p>",
"",
[],
0,
"",
{
"av": 1,
"obj": "Reconstruir como uma conta comum chegou a administrador, só com registros e permissões.",
"antes": "As quatro aulas do módulo.",
"tempo": "40 min",
"cena": "<p>O servidor arq01 guarda relatórios. O inventário encontrou uma conta que ninguém reconhece: suporte2, com poder de administrador. A equipe jura que não criou.</p><p>Marcos usa o computador 192.168.10.23, junto com Paula. Ele não tem sudo. As evidências são reais, gravadas em um servidor de laboratório, com pessoas e senhas fictícias. O horário está em UTC.</p>",
"arq": [
"laboratorio/linux-avaliacao.log",
"Baixar o registro completo",
"É o auth.log inteiro. Abaixo, as linhas principais."
],
"ev": [
{
"linhas": [
"17:37:40 arq01 sshd[26]: Accepted password for paula from 192.168.10.23",
"17:37:40 arq01 sshd[26]: session opened for user paula(uid=1001)",
"17:37:41 arq01 sshd[26]: session closed for user paula",
"17:37:41 arq01 sshd[52]: Accepted password for marcos from 192.168.10.23",
"17:37:41 arq01 sshd[52]: session opened for user marcos(uid=1002)",
"17:37:42 arq01 sshd[52]: session closed for user marcos",
"17:37:48 arq01 sshd[128]: Accepted password for marcos from 192.168.10.40",
"17:37:48 arq01 sshd[128]: session opened for user marcos(uid=1002)",
"17:37:50 arq01 sshd[128]: session closed for user marcos",
"17:38:01 arq01 CRON[272]: session opened for user root(uid=0)",
"17:38:01 arq01 useradd[280]: new group: name=suporte2, GID=30033",
"17:38:01 arq01 useradd[280]: new user: name=suporte2, UID=30033, GID=30033, home=/home/suporte2, shell=/bin/bash",
"17:38:01 arq01 useradd[280]: add 'suporte2' to group 'sudo'",
"17:38:01 arq01 chpasswd[289]: password changed for suporte2",
"17:38:01 arq01 CRON[272]: session closed for user root",
"17:38:04 arq01 sshd[322]: Accepted password for suporte2 from 192.168.10.40",
"17:38:04 arq01 sshd[322]: session opened for user suporte2(uid=30033)",
"17:38:10 arq01 sshd[322]: session closed for user suporte2"
],
"cab": "",
"tit": "1. auth.log do arq01, 23/12"
},
{
"linhas": [
"17:37:40 cron[19]: (CRON) STARTUP (fork ok)",
"17:38:01 CRON[273]: (root) CMD (/srv/app/copia.sh)",
"",
"$ cat /etc/cron.d/app",
"* * * * * root /srv/app/copia.sh"
],
"cab": "",
"tit": "2. Tarefas agendadas"
},
{
"linhas": [
"-rw-r--r-- 1 root  root         26 2026-12-10 09:00 config.ini",
"-rwxrwxrwx 1 root  root        188 2026-12-23 17:37 copia.sh",
"drwxrwxrwt 2 root  root       4096 2026-12-10 09:00 envios",
"drwxr-x--- 2 paula financeiro 4096 2026-12-10 09:00 relatorios"
],
"cab": "",
"tit": "3. ls -l /srv/app"
},
{
"linhas": [
"#!/bin/bash",
"tar czf /var/backups/app.tgz -C / srv/app",
"[linha acrescentada: se a conta suporte2 não existir,",
" cria a conta no grupo sudo e define uma senha]"
],
"cab": "",
"tit": "4. Conteúdo de copia.sh, última linha descrita"
},
{
"linhas": [
"17:37:50 root     /srv/app/copia.sh",
"17:38:01 root     /etc/group",
"17:38:01 root     /etc/passwd",
"17:38:04 suporte2 /home/suporte2/config.ini"
],
"cab": "",
"tit": "5. Arquivos alterados: hora, dono e caminho"
}
],
"qs": [
{
"q": "Qual acesso de Marcos é o suspeito? Responda com o horário, no formato 00:00:00.",
"aula": 3,
"w": "É o que vem de 192.168.10.40. O das 17:37:41 vem do computador dele.",
"certo": [
"17:37:48"
],
"ph": "00:00:00"
},
{
"q": "Não há nenhuma falha de senha antes desse acesso. O que isso sugere?",
"aula": 3,
"w": "Acertar na primeira indica senha obtida antes, por phishing, vazamento ou reuso. O registro diz “password”, e não “publickey”. E ele não mostra lacuna que indique limpeza.",
"ops": [
"Que o invasor já tinha a senha de Marcos",
"Que houve password spraying neste servidor",
"Que o registro foi apagado",
"Que o acesso foi por chave"
],
"c": 0
},
{
"q": "Qual permissão tornou possível o que veio depois?",
"aula": 1,
"w": "Qualquer usuário altera copia.sh, e o root executa esse arquivo. É a combinação perigosa da aula 1. O config.ini também está errado, mas não dá poder de root.",
"ops": [
"relatorios com 750",
"copia.sh com 777",
"envios com 1777",
"config.ini com 644"
],
"c": 1
},
{
"q": "Quem executou o comando que criou a conta suporte2?",
"aula": 4,
"w": "Às 17:38:01, a tarefa do root roda copia.sh, e no mesmo segundo o useradd registra a conta. Marcos não tem sudo, e a sessão dele já tinha terminado.",
"ops": [
"Marcos, com sudo",
"Paula, na sessão dela",
"A tarefa agendada do root",
"O próprio serviço de SSH"
],
"c": 2
},
{
"q": "Quantos segundos se passaram entre a alteração de copia.sh e a criação da conta?",
"aula": 4,
"w": "17:37:50 a 17:38:01. O invasor só teve que esperar a virada do minuto. A ação perigosa aconteceu quando ele nem estava conectado.",
"certo": [
"11"
],
"ph": "segundos"
},
{
"q": "O arquivo copia.sh mostra root como dono. Isso prova que root o alterou?",
"aula": 1,
"w": "Gravar em um arquivo existente não troca o dono. O horário, junto da sessão das 17:37:48 às 17:37:50, aponta para a conta marcos.",
"ops": [
"Sim, o dono é quem gravou por último",
"Não. Com 777, qualquer conta altera sem mudar o dono",
"Sim, porque só o dono altera um arquivo",
"Não, porque a data está errada"
],
"c": 1
},
{
"q": "O que o invasor levou com certeza, segundo as evidências?",
"aula": 3,
"w": "O arquivo aparece às 17:38:04 na pasta da conta nova. Mesmo assim, a evidência mostra a cópia, e não a saída do servidor. Trate a senha do banco como exposta.",
"ops": [
"Todos os relatórios de Paula",
"A senha de root",
"Nada, porque a sessão foi curta",
"Uma cópia de config.ini, com a senha do banco, foi feita na pasta de suporte2"
],
"c": 3
},
{
"q": "Qual frase pode entrar no parecer como fato?",
"aula": 4,
"w": "O registro mostra a conta e o endereço. Quem estava ao teclado, e de quem é a máquina .40, ainda precisa ser investigado.",
"ops": [
"Marcos criou a conta suporte2",
"O invasor trabalha na empresa",
"A conta marcos entrou às 17:37:48 a partir de 192.168.10.40",
"O computador .40 pertence ao invasor"
],
"c": 2
}
],
"modelo": "<p><b>Fato.</b> Às 17:37:48 UTC de 23/12, a conta marcos entrou por senha no arq01, a partir de 192.168.10.40. Às 17:37:50, copia.sh foi alterado. Às 17:38:01, a tarefa do root executou o arquivo e a conta suporte2 foi criada no grupo sudo. Às 17:38:04, suporte2 entrou, também a partir do .40, e uma cópia de config.ini apareceu na pasta dela.</p><p><b>Interpretação.</b> É provável que a senha de Marcos já fosse conhecida. A elevação de privilégio ocorreu por um arquivo que todos podiam alterar e que o root executava (T1053.003). A conta nova serve de persistência (T1136.001).</p><p><b>Lacuna.</b> Não sabemos como a senha foi obtida, quem usava o .40, se config.ini saiu do servidor nem o que mais foi feito com poder de administrador.</p><p><b>Próximos passos.</b> Isolar arq01 e o .40 e preservar os dois. Bloquear suporte2 e a senha de Marcos. Trocar a senha do banco. Corrigir copia.sh para 755 com dono root e config.ini para 640. Procurar arquivos 777 executados por root nos outros servidores. Como houve acesso de administrador, reinstalar a partir de uma imagem confiável.</p>"
}
]
]
});
