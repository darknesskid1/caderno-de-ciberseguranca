## Do que trata esta aula
O Windows anota cada entrada em um computador: qual conta, de onde e de que forma. Esta aula ensina a encontrar esses registros e a responder à primeira pergunta de quase toda investigação: **quem entrou, e como?**

## Onde ver
Abra o menu Iniciar e digite **Visualizador de Eventos**. Em Logs do Windows, há três registros principais:

- **Aplicativo:** mensagens dos programas.
- **Segurança:** entradas, falhas de senha, contas criadas. Exige permissão de administrador.
- **Sistema:** serviços, drivers, desligamentos.

Cada anotação é um **evento** e tem um número que indica o tipo. Você não precisa decorar todos. Estes cobrem o começo:

| Evento | Significado |
| --- | --- |
| 4624 | Entrada com sucesso |
| 4625 | Falha na entrada |
| 4634 e 4647 | Saída |
| 4672 | A sessão recebeu privilégios de administrador |
| 4720 | Conta criada |
| 1102 | O registro de Segurança foi apagado |

A tabela completa está em [Consulta](#consulta).

## Tipos de conta
- **Conta local:** existe em uma única máquina, como a do computador de casa.
- **Conta de domínio:** em empresas, um serviço central chamado **Active Directory** administra as contas. A mesma conta entra em vários computadores. O servidor que faz essa conferência é o **controlador de domínio**.
- **Conta de computador:** termina com cifrão, como `WORKSTATION6$`. É a própria máquina se identificando na rede.
- **SYSTEM:** usada pelo sistema operacional. Tem mais poder na máquina do que um administrador comum.

## O tipo de entrada
O evento 4624 traz um campo chamado **Tipo de Logon**. Ele mostra a forma de entrada:

| Tipo | Nome | Exemplo |
| --- | --- | --- |
| 2 | Interativo | Pessoa sentada diante do teclado |
| 3 | Rede | Acesso a uma pasta compartilhada |
| 4 | Em lote | Tarefa agendada |
| 5 | Serviço | Um serviço iniciou |
| 7 | Desbloqueio | A tela estava bloqueada e voltou |
| 10 | Remoto interativo | Área de Trabalho Remota |

O mesmo 4624 pode ser rotina ou alerta, conforme o tipo. Entradas de tipo 3 ocorrem centenas de vezes por dia em um servidor de arquivos. Uma entrada de tipo 10, vinda da internet, às 3h, na conta de alguém que nunca trabalha remotamente, precisa ser verificada logo.

## Logon ID: o número que liga os eventos
Ao aceitar uma entrada, o Windows cria uma **sessão** e dá a ela um número, por exemplo `0x551686`. Esse número se repete nos eventos seguintes daquela sessão: a conta criada, o programa iniciado, o arquivo aberto.

Funciona como o número de uma comanda. Várias pessoas podem ter o mesmo nome no restaurante, mas a comanda mostra o que **aquela** mesa consumiu. Filtre pelo Logon ID, e não só pelo nome da conta, para separar duas sessões da mesma pessoa. O número vale para aquela máquina e até ela reiniciar.

## Um exemplo de leitura
```
08:06:02  4624  conta: pgustavo   tipo: 3   Logon ID: 0x551686
08:06:02  4672  conta: pgustavo             Logon ID: 0x551686
08:06:02  4720  conta criada: backdoor      Logon ID: 0x551686
```

1. Alguém entrou pela rede (tipo 3), com a conta `pgustavo`.
2. A sessão tinha poder de administrador (4672).
3. A mesma sessão criou uma conta nova (4720).

O que está provado: a sessão `0x551686`, aberta com a conta `pgustavo`, criou `backdoor`. O que não está provado: que a pessoa dona da conta fez isso. A senha pode ter sido roubada.

## 4672 é sempre suspeito?
Não. Ele aparece sempre que alguém com direitos de administrador entra, inclusive a conta SYSTEM e as contas de computador. Passa a importar quando envolve uma conta de pessoa em uma máquina que não é a dela, ou em horário estranho.

## Prática recomendada: separar contas de administração
Quem administra a rede deve ter duas contas: uma comum, para e-mail e internet, e outra só para administrar. Se a conta comum for enganada por um e-mail falso, o criminoso ganha acesso a uma estação, e não à rede inteira.

## Erros comuns
- Olhar só as falhas (4625). Quem roubou a senha certa não gera falha.
- Concluir pela conta, sem olhar tipo e origem.
- Esquecer que o registro tem tamanho limitado. Quando enche, os eventos antigos são sobrescritos. Em empresas, envie cópia para um servidor central.

## Como praticar
No seu computador, bloqueie a tela, erre a senha uma vez e entre. Depois procure os eventos 4625 e 4624 no horário em que fez isso. Se o 4625 não aparecer, a auditoria de falhas pode estar desligada.
