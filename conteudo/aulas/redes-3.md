## Do que trata esta aula
Um servidor pode oferecer vários serviços ao mesmo tempo: site, e-mail, banco de dados. Esta aula explica como o computador separa um do outro, como uma conexão confiável é criada e como descobrir, pela resposta, se um serviço está funcionando, desligado ou bloqueado.

## O que é uma porta
O endereço IP leva os dados até a máquina. A **porta** é um número, de 0 a 65535, que indica a qual programa entregar. Em um prédio comercial, o IP é o endereço e a porta é o número da sala.

Alguns números são de uso comum:

| Porta | Serviço |
| --- | --- |
| 22 | SSH, acesso remoto a Linux |
| 53 | DNS, tradução de nomes |
| 80 e 443 | Sites, sem e com cifra |
| 3306 | Banco de dados MySQL |
| 3389 | Área de Trabalho Remota do Windows |

O número é uma convenção. Nada impede um programa de usar a 443 para outra finalidade.

## O problema que o TCP resolve
O IP faz o melhor que pode, mas não promete entrega nem ordem. Um pacote pode se perder, chegar duas vezes ou depois do seguinte. Para um site ou um arquivo, isso seria inaceitável.

O **TCP** acrescenta garantias. Ele numera cada byte enviado, e o outro lado confirma informando **qual é o próximo byte que espera**. Se a confirmação não chega, o trecho é reenviado.

É como ditar um número longo por telefone: a outra pessoa repete, e você corrige o que ela perdeu.

## A abertura em três passos
Antes dos dados, os dois lados combinam de onde a numeração começa:

1. **SYN:** o cliente diz "quero conversar, começo a contar em *x*".
2. **SYN-ACK:** o servidor responde "aceito, começo em *y*, e espero de você o *x* + 1".
3. **ACK:** o cliente confirma "espero de você o *y* + 1".

```
cliente  -> SYN      seq=1000
servidor -> SYN-ACK  seq=5000  ack=1001
cliente  -> ACK      seq=1001  ack=5001
```

O "+ 1" existe porque o SYN, mesmo sem levar dados, ocupa um número da contagem. O começo é sorteado para dificultar que alguém de fora adivinhe a sequência e se intrometa.

## O que a resposta revela
A reação ao primeiro SYN mostra o estado da porta:

| Resposta | Estado | O que costuma significar |
| --- | --- | --- |
| SYN-ACK | **Aberta** | Há um programa esperando conexões |
| RST | **Fechada** | A máquina recebeu, mas nenhum programa usa essa porta |
| Nada | **Filtrada** | Um firewall descartou, ou a máquina não existe |

Isso muda a experiência de quem usa. Com a porta fechada, o erro aparece na hora, porque houve resposta. Com a porta filtrada, a tela fica carregando: o sistema tenta de novo várias vezes, esperando cada vez mais, até desistir.

## Como usar isso em um chamado
- **"Deu erro na hora"** sugere porta fechada. Verifique com quem cuida do servidor se o serviço está ligado.
- **"Fica carregando até cair"** sugere bloqueio no caminho. Verifique com quem cuida da rede e do firewall.
- **"Conecta, mas a página dá erro"** indica que a rede funcionou. O problema está na aplicação.

Para testar uma porta em um servidor seu:

```
Windows (PowerShell):  Test-NetConnection servidor.example -Port 443
Linux:                 nc -vz servidor.example 443
```

## UDP: mais simples e sem garantias
O **UDP** envia o pacote e não espera confirmação. Parece pior, mas é adequado quando a velocidade importa mais do que cada pedaço. Em uma chamada de vídeo, um trecho atrasado já não serve, então não adianta reenviar. O DNS também usa UDP com frequência, porque a pergunta cabe em um pacote.

Como não há abertura, testar uma porta UDP é difícil. O programa pode estar lá e ignorar uma mensagem que não entendeu. Uma porta fechada costuma gerar um aviso ICMP, mas muitos firewalls bloqueiam esse aviso. Por isso, no UDP, o silêncio não permite saber se a porta está aberta ou filtrada.

## O que isso mostra para a defesa
Uma conexão normal tem abertura, troca de dados e encerramento. Quando uma mesma origem tenta dezenas de portas em sequência, sem trocar dados, o padrão é o de uma **varredura de portas**: alguém está descobrindo quais serviços existem. Pode ser um atacante ou a própria equipe de segurança, e o passo seguinte é identificar a origem.

## Erros comuns
- Concluir que "filtrada" quer dizer "segura". O serviço pode estar acessível por outro caminho.
- Confundir ping com teste de serviço. O ping usa ICMP, não usa portas, e muitas redes o bloqueiam com o serviço funcionando.
- Testar portas de sistemas alheios. Faça só no que é seu ou com autorização por escrito.
