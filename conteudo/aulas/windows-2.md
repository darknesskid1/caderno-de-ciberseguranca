## Do que trata esta aula
Quando alguém abre um anexo malicioso, o programa que aparece em seguida quase sempre é iniciado por outro. Seguir essa relação de "quem abriu quem" permite reconstruir o que houve a partir de um clique. Esta aula ensina a ler essa árvore.

## Processo, pai e filho
**Processo** é um programa em execução. Cada um recebe um número, o **PID**, e tem um **processo pai**, que o iniciou. Quando você clica no ícone do Chrome, o pai é o `explorer.exe`, que cuida da área de trabalho. Desenhando essas relações, temos uma árvore:

```
explorer.exe
└─ winword.exe  proposta.docx
   └─ powershell.exe  -enc SQBFAFgA...
```

Lendo de cima para baixo: a pessoa abriu um documento do Word, e o Word abriu um terminal de comandos. Editores de texto não precisam disso no uso comum. A relação levanta a suspeita, mesmo que os dois programas sejam legítimos.

## Onde isso fica registrado
**Evento 4688**, no registro de Segurança: criação de processo. Mostra o programa, a conta, o pai e, se configurado, a linha de comando.

**Sysmon**: ferramenta gratuita da Microsoft, instalada à parte. O evento 1 registra o processo com hash e linha de comando. O evento 3 registra conexões de rede.

**Atenção:** a auditoria do 4688 e a gravação da linha de comando precisam ser ativadas nas políticas do Windows. Se não estavam ligadas antes do incidente, a informação não existe. Vale configurar com antecedência. O cuidado é que linhas de comando às vezes contêm senhas, então o acesso ao registro deve ser restrito.

Os números de processo aparecem em **hexadecimal**, como `0x90c`. A calculadora do Windows, no modo Programador, converte: `0x90c` é 2316.

## Relações comuns e suspeitas
| Pai | Filho | Leitura |
| --- | --- | --- |
| `explorer.exe` | `chrome.exe` | A pessoa abriu o navegador |
| `services.exe` | `svchost.exe` | Um serviço do Windows iniciou |
| `winword.exe` | `powershell.exe` | Documento abriu um terminal: suspeito |
| `wscript.exe` | `powershell.exe` | Script abriu um terminal: suspeito |
| `outlook.exe` | `winword.exe` | A pessoa abriu um anexo: normal, mas veja o que vem depois |

## O caminho do arquivo
O nome sozinho não identifica um programa. O `svchost.exe` verdadeiro fica em `C:\Windows\System32` (ou `SysWOW64`, na versão de 32 bits) e é iniciado por `services.exe`. Um `svchost.exe` em `C:\Users\ana\Downloads` tem só o nome igual.

Observe também trocas de letras, como `scvhost.exe` ou `svch0st.exe`.

## Quando o programa é legítimo e o uso não é
PowerShell, WMI, Agendador de Tarefas e outros já vêm no Windows, com assinatura da Microsoft. Criminosos os usam para não precisar trazer um arquivo novo, que poderia ser detectado. A técnica é conhecida como *living off the land*, algo como "viver do que há no lugar".

Uma chave de fenda pode montar um móvel ou forçar uma janela. Examinar a chave não diz qual das duas coisas aconteceu. A pergunta certa é: **quem iniciou, com quais argumentos, para fazer o quê?**

Por isso, um antivírus que só procura arquivos conhecidos pode não alertar. Ferramentas do tipo **EDR** acompanham o comportamento e registram a árvore de processos.

## Roteiro de análise
1. Comece pelo processo estranho e anote PID, conta, horário e linha de comando.
2. Suba para o pai, e depois para o pai do pai, até chegar a uma ação da pessoa ou a um serviço.
3. Desça para os filhos: o que ele abriu, criou ou acessou na rede?
4. Procure o mesmo padrão nas outras máquinas.
5. Escreva a sequência em ordem, separando o que o evento mostra do que você supõe.

**Um cuidado:** o Windows reutiliza PIDs. O número 2316 de hoje de manhã pode ser outro programa à tarde. Confira sempre o horário junto.

## Como reduzir esse risco
- Bloquear macros em documentos vindos da internet.
- Fazer arquivos `.vbs` e `.js` abrirem no Bloco de Notas, ou bloquear a execução de scripts, se a empresa não os usa.
- Usar controle de aplicativos, que define o que pode ser executado.
- Mostrar as extensões dos arquivos. Por padrão, o Windows esconde `.vbs` em `nota.pdf.vbs`, e a pessoa vê só `nota.pdf`.

## Erros comuns
- Encerrar a análise porque a assinatura digital é válida. Ela prova a origem do programa, e não a intenção de quem o usou.
- Olhar só o último processo e não descobrir por onde o ataque entrou.
