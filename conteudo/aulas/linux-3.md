## Do que trata esta aula
Sistemas anotam o que acontece: quem entrou, quem errou a senha, qual serviço parou. Essas anotações são os **registros**, ou *logs*. Esta aula ensina a ler uma linha, contar o que importa e transformar centenas de linhas em uma história que outra pessoa entenda.

## Para que serve um registro
Pense no caderno da portaria de um prédio: horário, nome, apartamento visitado. Em um dia comum, ninguém lê. Quando algo some, ele passa a ser a principal fonte. Com servidores é igual. E, como na portaria, só ajuda se estiver sendo preenchido e se ninguém tiver arrancado páginas.

## Onde ficam
| Sistema | Registro de acessos |
| --- | --- |
| Debian e Ubuntu com rsyslog | `/var/log/auth.log` |
| Red Hat e derivados | `/var/log/secure` |
| Sistemas com systemd | `journalctl -u ssh` ou `journalctl -u sshd` |

## Uma linha, parte por parte
```
17:37:33 web01 sshd[270]: Accepted password for copia from 192.168.10.40 port 37344 ssh2
```

- `17:37:33`: horário. No arquivo original, há também a data.
- `web01`: a máquina que registrou.
- `sshd[270]`: o programa e o número do processo. Linhas com o mesmo número são da mesma conexão.
- `Accepted password`: a entrada foi aceita, por senha.
- `copia`: a conta.
- `192.168.10.40`: de onde veio.

Uma tentativa errada traz `Failed password`. Se a conta nem existe, aparece `invalid user`.

## Filtrar e contar
Ler tudo linha por linha não é viável. O caminho é separar o que interessa e contar. Alguns comandos resolvem a maior parte:

- `grep "texto" arquivo` mostra só as linhas com aquele texto;
- `sort` coloca em ordem;
- `uniq -c` junta linhas iguais seguidas e conta;
- `sort -rn` ordena do maior para o menor;
- `|` entrega o resultado de um comando ao próximo.

Quantas falhas por endereço de origem?

```
grep "Failed password" linux-auth.log | grep -oE 'from [0-9.]+' | sort | uniq -c | sort -rn
     16 from 192.168.10.40
      1 from 192.168.10.23
```

Lendo da esquerda para a direita: pega as falhas, extrai o endereço, agrupa, conta e ordena.

## Três contagens que respondem muito
1. **Por origem.** Um endereço com muitas falhas sugere tentativa automática.
2. **Por conta.** Muitas falhas na mesma conta são **força bruta**. Poucas falhas em muitas contas são **password spraying**: o atacante testa uma senha comum em todo mundo, para não bloquear ninguém.
3. **Sucesso depois de falhas, da mesma origem.** É a linha mais importante, porque pode ser o momento em que a tentativa deu certo.

## Um erro não é um ataque
Pessoas erram a senha todos os dias, principalmente depois das férias. Para separar os casos, observe o conjunto:

| Situação | Leitura provável |
| --- | --- |
| 2 falhas e 1 acerto, mesma conta, computador de sempre | Pessoa errou a digitação |
| 12 falhas em 8 contas, em 20 segundos, mesma origem | Tentativa automática |
| 1 falha por hora em contas diferentes, durante dias | Tentativa lenta, para não chamar atenção |

O terceiro caso não é percebido por quem olha apenas os últimos dez minutos.

## Cuidados com o horário
Servidores costumam registrar em **UTC**, o horário de referência mundial. Brasília está três horas atrás: 20h em UTC são 17h em Brasília. Confira o fuso com `timedatectl` antes de comparar duas máquinas ou perguntar a alguém "o que você fazia às 20h?".

## Em que o registro pode falhar
- **Alteração.** Quem se torna administrador pode editar ou apagar o arquivo local. A proteção é enviar cópia em tempo real para outra máquina, em que essa conta não entra.
- **Rotação.** Para não encher o disco, arquivos antigos são compactados (`auth.log.1`, `auth.log.2.gz`) e depois apagados. Descubra o prazo antes de precisar.
- **Ausência.** Se um evento não foi configurado para ser registrado, o silêncio não significa que ele não ocorreu.

## Erros comuns
- Citar só a linha que confirma a suspeita, sem mostrar as que a enfraquecem.
- Afirmar que "Paula entrou". O registro mostra que a **conta** de Paula foi usada. Quem estava no teclado é outra pergunta.
- Trabalhar no arquivo original. Copie, calcule o hash e analise a cópia.

## Como praticar
Baixe o [registro das aulas](laboratorio/linux-auth.log), rode as três contagens e escreva o que houve em quatro frases, citando os horários.
