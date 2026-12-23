## Do que trata esta aula
O PowerShell é um terminal de comandos do Windows, usado por quem administra, por quem investiga e também por quem ataca. Esta aula apresenta os comandos básicos de investigação e mostra como ler o que outra pessoa executou, mesmo quando o texto foi codificado.

## Primeiros passos
Abra o menu Iniciar, digite `PowerShell` e clique. Para ler o registro de Segurança, escolha **Executar como administrador**.

Os comandos seguem o padrão **verbo-substantivo**: `Get-Process` lista processos, `Get-Service` lista serviços. Para descobrir outros:

```
Get-Command *Event*          # comandos com "Event" no nome
Get-Help Get-WinEvent        # explicação de um comando
```

Diferente de um terminal comum, o resultado não é só texto. É uma lista de **objetos** com campos. Isso permite filtrar e ordenar sem recortar linhas:

```
Get-Process | Sort-Object CPU -Descending | Select-Object -First 5 Name, Id, CPU
```

O sinal `|` entrega o resultado ao próximo comando. Aqui: lista os processos, ordena por uso de processador e mostra os cinco primeiros.

## Perguntas de investigação
| Pergunta | Comando |
| --- | --- |
| Quem entrou na última hora? | `Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4624; StartTime=(Get-Date).AddHours(-1)}` |
| Quais conexões estão ativas? | `Get-NetTCPConnection -State Established` |
| De qual processo é a conexão? | `Get-Process -Id 2316` |
| Este arquivo é igual ao original? | `Get-FileHash arquivo.exe` |

Na segunda, a coluna `OwningProcess` traz o número a usar na terceira. Todos esses comandos só leem informações.

## Por que atacantes usam PowerShell
Ele já está instalado, é assinado pela Microsoft e consegue baixar arquivos, mexer na rede e executar código direto na memória, sem gravar no disco. Um arquivo que não existe no disco escapa de verificações simples.

## O que o Windows registra
Com a opção **Registro de Bloco de Script** ativada, o evento **4104** guarda o texto executado. Ele fica em:

```
Logs de Aplicativos e Serviços > Microsoft > Windows > PowerShell > Operational
```

O registro acontece quando o PowerShell vai interpretar o código, e nessa hora a codificação externa já foi desfeita. Por isso, o 4104 costuma mostrar o conteúdo legível. Mesmo sem a opção ligada, versões 5 e mais novas gravam, como aviso, blocos com termos considerados suspeitos. Para investigar bem, deixe a opção ligada: a detecção automática não cobre tudo.

## Codificar não é cifrar
Você vai encontrar linhas assim:

```
powershell.exe -w hidden -enc dwBoAG8AYQBtAGkA
```

- `-w hidden` esconde a janela.
- `-enc` indica que o comando vem em **Base64**.

Base64 é uma forma de escrever qualquer dado usando só letras, números e poucos sinais. É usada em e-mails para transportar anexos. **Não há senha.** Qualquer pessoa desfaz. Já **cifrar** exige uma chave para voltar ao original.

Existem usos legítimos do `-enc`, como evitar problemas com aspas. Mas ele também esconde o conteúdo de quem olha rapidamente.

## Decodificando com segurança
```
$t = 'SABlAGwAbABvAA=='
[Text.Encoding]::Unicode.GetString([Convert]::FromBase64String($t))
```

Isso devolve `Hello`. O comando transforma o texto e mostra. Não executa.

O `Unicode` está aí porque o PowerShell usa UTF-16, com dois bytes por letra. Em textos em inglês, o segundo byte é zero, e por isso aparecem tantos `A` no Base64. Reconhecer esse padrão ajuda a identificar um comando de PowerShell codificado.

**Regra de segurança:** nunca cole o conteúdo decodificado em um terminal para ver o que acontece. Leia como texto, de preferência em uma máquina isolada. Se houver um endereço de internet, não abra. Anote para procurar nos registros de rede.

## O que procurar no conteúdo
- Endereços de internet ou IP.
- Comandos de download, como `DownloadString` e `Invoke-WebRequest`.
- `IEX` ou `Invoke-Expression`, que executam um texto como código.
- Outra camada de Base64 ou compressão dentro da primeira.
- Alterações no antivírus, como `Set-MpPreference`.

## Bloquear o PowerShell resolve?
Raramente. O próprio Windows e a equipe de suporte dependem dele. Medidas mais equilibradas:

1. ligar o registro de blocos de script e enviar para um servidor central;
2. usar controle de aplicativos, que limita o PowerShell a funções básicas para quem não precisa de mais;
3. remover a versão 2, antiga e sem esses registros, onde ainda existir;
4. alertar quando programas do Office iniciam o PowerShell.

## Erros comuns
- Copiar comandos da internet e executar como administrador sem entender.
- Achar que a "Política de Execução" impede ataques. Ela evita execução acidental de scripts e é fácil de contornar.
