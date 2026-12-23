## Do que trata esta aula
Um servidor executa dezenas de programas ao mesmo tempo. Quando alguém instala algo sem autorização, esse algo também precisa estar em execução para agir. Esta aula ensina a olhar a lista de programas ativos e identificar o que não deveria estar ali.

## O que é um processo
Um **programa** é um arquivo guardado no disco. Um **processo** é esse programa em execução, com memória, conta e conexões próprias. O mesmo programa pode gerar vários processos, como várias janelas do mesmo editor.

Cada processo recebe um número, o **PID**. Cada um também tem um pai, o processo que o iniciou, identificado pelo **PPID**. Quando você digita `ls`, o pai é o terminal. O primeiro processo do sistema tem PID 1, geralmente o `systemd`.

## Como listar
```
$ ps -eo pid,ppid,user,lstart,cmd
  PID  PPID USER    STARTED                   CMD
    1     0 root    Wed Dec 23 08:00:01 2026  /sbin/init
  612     1 root    Wed Dec 23 08:00:09 2026  /usr/sbin/sshd -D
  840     1 www     Wed Dec 23 08:00:12 2026  /usr/sbin/nginx
```

Da esquerda para a direita: número, pai, conta, quando começou e a linha de comando.

## O nome não serve como prova
Quem inicia um processo escolhe o nome que aparece na lista. Um programa malicioso pode se apresentar como `kworker`, nome usado por tarefas internas do Linux, para passar despercebido. Um crachá impresso em casa também mostra qualquer nome.

Por isso, a análise cruza várias informações que são mais difíceis de falsificar ao mesmo tempo:

| Pergunta | Onde olhar |
| --- | --- |
| Qual conta o executa? | `ps`, coluna USER |
| Quem o iniciou? | `ps`, coluna PPID |
| De qual arquivo ele veio? | `ls -l /proc/PID/exe` |
| Com quem ele se comunica? | `ss -tulpn` (esperando conexão) e `ss -tnp` (conectado) |
| Desde quando? | `ps`, coluna STARTED |

Nos caminhos, troque `PID` pelo número do processo. Para ver processos de outras contas, use `sudo`.

## A pasta /proc
`/proc` parece uma pasta comum, mas não está no disco. O **núcleo** do sistema a monta na hora, com informações sobre cada processo ativo. Em `/proc/291/`, por exemplo:

- `exe` aponta para o programa em execução;
- `cwd` mostra a pasta de trabalho;
- `cmdline` guarda a linha de comando;
- `fd/` lista os arquivos e as conexões abertas;
- `environ` traz as variáveis definidas no início.

Há um detalhe útil na investigação. Alguns invasores apagam o arquivo do programa depois de iniciá-lo. Enquanto o processo estiver vivo, o conteúdo ainda pode ser copiado por `/proc/PID/exe`:

```
sudo cp /proc/291/exe /mnt/coleta/291.bin
sha256sum /mnt/coleta/291.bin
```

## Sinais que merecem atenção
**Local incomum.** Programas do sistema ficam em `/usr/bin`, `/usr/sbin` e similares. Já `/tmp` e `/dev/shm` aceitam escrita de qualquer conta, e o segundo fica na memória e some ao reiniciar. Um programa executado dali precisa de explicação.

**Pai inesperado.** Um servidor de site que inicia um terminal (`sh` ou `bash`) é suspeito: páginas não costumam precisar disso.

**Processo órfão.** Quando o pai termina, o filho costuma ser adotado pelo PID 1. Serviços normais também têm pai 1, então isso isolado não indica nada. Passa a importar quando a conta é de uma pessoa comum e ninguém reconhece o programa.

**Porta desconhecida.** Compare as portas em espera com a lista do que o servidor deveria oferecer. Um servidor de site e acesso remoto tem 22, 80 e 443. Uma 4444 a mais pede verificação.

Nenhum sinal sozinho condena. Dois ou três juntos justificam abrir um incidente.

## Antes de encerrar o processo
O impulso é usar `kill` imediatamente. Isso interrompe o programa, mas apaga o que só existe na memória. Se o risco permitir alguns minutos, colete primeiro:

1. a lista de processos e de conexões, com data e hora;
2. uma cópia do programa, por `/proc/PID/exe`;
3. a linha de comando e os arquivos abertos;
4. o hash de cada item coletado.

Grave em outro disco ou máquina, e não no servidor investigado. Se há dano em andamento, como arquivos sendo cifrados, interrompa primeiro.

## Limite desta técnica
Um invasor que virou root pode alterar as próprias ferramentas do sistema ou instalar um **rootkit**, programa que esconde processos. Nesse caso, `ps` pode mentir. Compare com o que se vê de fora, por exemplo o tráfego de rede daquela máquina.

## Erros comuns
- Pesquisar o nome na internet e concluir que é legítimo. O nome é justamente o que se falsifica.
- Encerrar o processo sem descobrir o que o iniciou. Se houver uma tarefa agendada, ele volta. A aula 4 trata disso.
