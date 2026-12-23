## Do que trata esta aula
Um programa malicioso perde o efeito quando o computador é reiniciado, a menos que algo o inicie de novo. No Windows, os recursos que fazem isso são os mesmos usados por atualizadores, antivírus e programas de backup. Esta aula ensina a encontrá-los e a separar o que é normal do que não é.

## Recursos que iniciam programas sozinhos
**Tarefa agendada.** Executa algo em um horário ou quando ocorre um evento, como a entrada de um usuário. Atualizadores de navegador usam isso.

**Serviço.** Programa que roda em segundo plano, sem janela, muitas vezes desde a inicialização e antes de alguém entrar. A impressora depende de um.

**Chave Run do Registro.** O **Registro** é o banco de configurações do Windows. Programas listados em algumas chaves são abertos quando a pessoa entra.

**Conta nova.** Não executa nada, mas permite voltar pela porta da frente.

| Recurso | Evento gerado | Código no ATT&CK |
| --- | --- | --- |
| Tarefa agendada criada | 4698, em Segurança | T1053.005 |
| Serviço instalado | 7045, em Sistema, e 4697, em Segurança | T1543.003 |
| Conta local criada | 4720, em Segurança | T1136.001 |
| Chave Run alterada | 13, no Sysmon | T1547.001 |

O 7045 é gravado por padrão. O 4698 depende de ativar a auditoria "Outros eventos de acesso a objeto". Verifique isso antes de concluir que nenhuma tarefa foi criada.

## Como listar no seu computador
```
schtasks /query /fo LIST /v
Get-ScheduledTask | Where-Object State -ne 'Disabled'
Get-CimInstance Win32_Service | Select-Object Name, StartName, PathName
Get-ItemProperty 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run'
```

O primeiro funciona no Prompt e os demais no PowerShell. A ferramenta gratuita **Autoruns**, da Microsoft, reúne quase todos os pontos de inicialização em uma tela e permite esconder os que são assinados pela própria Microsoft.

## O nome engana, a ação informa
Quem cria uma tarefa escolhe o nome. Um invasor usará algo como `WindowsUpdateCheck` ou uma pasta parecida com as do sistema. Leia sempre a **ação**: qual programa é executado, com quais argumentos, por qual conta e em que momento.

Compare:

```
Tarefa A   nome:  GoogleUpdateTask
           ação:  C:\Program Files\Google\Update\GoogleUpdate.exe /c
           conta: SYSTEM

Tarefa B   nome:  WindowsUpdateCheck
           ação:  powershell.exe -w hidden -enc SQBFAFgA...
           conta: SYSTEM
```

A tarefa A roda um programa em pasta protegida, com argumento curto. A tarefa B abre o PowerShell com janela escondida e um comando codificado. O nome da B parece mais oficial, mas a ação não combina com ele.

## Quatro perguntas para cada item
1. **Quem criou, e de qual máquina?** O evento mostra a conta e o Logon ID. Com ele, volte ao evento 4624 e descubra a origem.
2. **Com qual conta ele roda?** SYSTEM tem poder máximo na máquina.
3. **Quem pode alterar o programa executado?** Se está em uma pasta em que usuários comuns escrevem, qualquer um pode trocá-lo e ganhar o poder da conta que o executa.
4. **Existe nas outras máquinas iguais?** Em uma empresa, computadores do mesmo setor são parecidos. Um serviço presente em um só merece atenção primeiro.

A quarta pergunta é a mais eficiente quando há muitas máquinas. Em vez de decidir se cada item é bom ou ruim, você procura o que é raro.

## Encontrei uma tarefa maliciosa. E agora?
1. Exporte e guarde: `schtasks /query /tn "nome" /xml > tarefa.xml`.
2. Copie o programa que ela executa e calcule o hash.
3. Procure o mesmo nome, a mesma ação e o mesmo hash nas outras máquinas.
4. Isole os computadores afetados.
5. Remova depois de saber o alcance. Quem apaga na primeira máquina avisa o invasor e pode perder as demais.

## Registro apagado
Limpar o registro de Segurança gera o evento **1102**, com a conta que limpou. É como arrancar as páginas do caderno e assinar a capa. Pode haver motivo legítimo, mas é raro em uma máquina em produção. Procure outras fontes: servidor central de registros, firewall, controlador de domínio.

## Erros comuns
- Confiar na pasta ou no nome por parecerem do sistema.
- Remover um item desconhecido sem pesquisar e quebrar um programa legítimo.
- Achar que uma verificação sem resultados prova que está limpo. Existem outros pontos de persistência além destes quatro.
