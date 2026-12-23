## Do que trata esta aula
Depois de entrar em um servidor, o invasor sabe que a senha pode ser trocada e a máquina pode ser reiniciada. Por isso, ele costuma deixar uma forma de voltar. Isso se chama **persistência**. Esta aula mostra onde procurar e como juntar as pistas em uma linha do tempo.

## Uma comparação
Um ladrão entra em uma casa por uma janela aberta. Antes de sair, faz uma cópia da chave da porta. Fechar a janela não resolve mais. É preciso descobrir a cópia e trocar a fechadura.

## Onde procurar
O Linux tem vários recursos legítimos que executam programas sozinhos. Um invasor usa os mesmos recursos:

| Lugar | Para que serve normalmente | Código no ATT&CK |
| --- | --- | --- |
| `crontab` e `/etc/cron*` | Executar tarefas em horário marcado | T1053.003 |
| `~/.ssh/authorized_keys` | Permitir entrada com chave, sem senha | T1098.004 |
| `/etc/systemd/system` | Iniciar serviços com o sistema | T1543.002 |
| `/etc/passwd` e `/etc/group` | Guardar contas e grupos | T1136.001 |
| `~/.bashrc` e `/etc/profile.d` | Executar comandos a cada entrada | T1546.004 |

O **ATT&CK** é um catálogo público da organização MITRE que dá um código a cada técnica de ataque. Serve para que equipes diferentes falem da mesma coisa.

## Como ler uma tarefa agendada
O `cron` usa cinco campos de tempo, seguidos do comando:

```
┌ minuto (0-59)
│  ┌ hora (0-23)
│  │  ┌ dia do mês
│  │  │ ┌ mês
│  │  │ │ ┌ dia da semana (0 = domingo)
15 3  * * 1   /usr/local/bin/relatorio.sh
```

Esse exemplo roda às 3h15 de toda segunda-feira. O asterisco significa "qualquer". `*/10` no campo dos minutos significa a cada dez minutos.

Para verificar em um servidor seu:

```
sudo crontab -l -u copia        # tarefas da conta "copia"
ls -la /etc/cron.d /etc/cron.daily
systemctl list-timers --all
systemctl list-unit-files --state=enabled
```

## Por que trocar a senha não basta
O SSH aceita entrada com um **par de chaves**. A chave pública fica no servidor, em `authorized_keys`, e a privada, com a pessoa. Quem tem a chave privada entra sem usar a senha.

Se o invasor acrescentou uma linha nesse arquivo, a troca de senha não tem efeito sobre ela. A limpeza precisa remover a chave desconhecida, as tarefas, os serviços e as contas criadas, além de corrigir a falha por onde ele entrou. Em um servidor em que ele foi root, o mais seguro é reinstalar a partir de uma fonte confiável.

## Os horários de um arquivo
Cada arquivo guarda ao menos três datas, visíveis com `stat arquivo`:

- **Modificação (mtime):** quando o **conteúdo** mudou.
- **Mudança (ctime):** quando mudou o conteúdo, a permissão, o dono ou o nome.
- **Acesso (atime):** quando foi lido. Muitos sistemas atualizam essa data só às vezes, então não confie nela.

O `mtime` pode ser alterado com um comando simples, para um arquivo novo parecer antigo. O `ctime` é gravado pelo próprio sistema no momento da mudança e é mais difícil de forjar. Quando o `mtime` diz 2023 e o `ctime` diz hoje, algo aconteceu com esse arquivo hoje. Pode ser fraude, ou uma cópia de backup que preservou a data original. Verifique qual dos dois.

## Montando a linha do tempo
Reúna fontes diferentes, converta para o mesmo fuso e coloque em ordem:

| Horário | Fonte | O que mostra |
| --- | --- | --- |
| 17:37:24 | Registro de acesso | Começam as falhas de senha da mesma origem |
| 17:37:33 | Registro de acesso | Entrada aceita na conta copia |
| 17:37:33 | Data dos arquivos | Chave de acesso e tarefa agendada gravadas |
| Em seguida | `ps` | Programa desconhecido em execução |

Esses horários são do servidor de laboratório usado neste módulo. Vistos em separado, dizem pouco. Em sequência, a entrada explica os arquivos, e os arquivos mostram como o invasor pretendia voltar. Três fontes diferentes apontam para a mesma história.

Para listar arquivos alterados em um período:

```
sudo find /etc /home /srv -newerct "2026-12-23 17:30" ! -newerct "2026-12-23 18:00" -ls
```

## Os programas do sistema foram trocados?
O gerenciador de pacotes guarda o hash dos arquivos instalados. Use `dpkg -V` em Debian e Ubuntu, ou `rpm -V` em Red Hat. Se nada aparece, os arquivos conferem com o que está anotado. Mas a anotação fica na mesma máquina, e quem foi root pode ter alterado as duas coisas. Para ter certeza, compare com um pacote baixado em outro computador.

## Erros comuns
- Remover o programa e não procurar o que o inicia. Ele volta no próximo horário.
- Apagar as provas ao limpar. Copie antes e anote data, origem e hash.
- Procurar em um lugar só. Invasores costumam deixar mais de um acesso.
