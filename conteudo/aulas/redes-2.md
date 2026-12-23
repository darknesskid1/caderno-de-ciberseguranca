## Do que trata esta aula
Antes de enviar qualquer dado, o computador precisa decidir para quem entregar primeiro: direto ao destino ou ao roteador. Esta aula explica como ele decide, como descobre o endereço físico do vizinho e por que essa descoberta pode ser enganada.

## Rede local, em uma comparação
Imagine um prédio. Para entregar algo a um vizinho do mesmo prédio, você vai até o apartamento. Para outro prédio, você deixa na portaria, que encaminha. O computador faz a mesma pergunta para cada pacote: **o destino está no meu prédio?** A portaria é o roteador, também chamado de **gateway**.

## O endereço IP tem duas partes
Um endereço IPv4, como 192.168.10.23, tem 32 bits, divididos em quatro números de 8 bits, os **octetos**. Uma parte dos bits identifica a **rede** (o prédio) e o restante identifica a **máquina** (o apartamento).

Quem informa onde está a divisão é a **máscara**. Escrita como `/24`, ela diz que os primeiros 24 bits são da rede. Em `/26`, são 26 bits de rede, e sobram 6 para máquinas.

## Fazendo a conta passo a passo
Queremos saber a rede de 192.168.10.23/26.

1. Os três primeiros números usam 24 bits, então são todos da rede. Só o último precisa de conta.
2. Escreva 23 em binário, com 8 bits: `00010111`.
3. Dos 8 bits, os 2 primeiros são da rede (26 - 24 = 2).
4. Mantenha esses 2 e coloque zero nos demais: `00000000` = 0. A rede é 192.168.10.0.
5. Coloque um nos demais: `00111111` = 63. Esse é o endereço de **broadcast**, que fala com todos da rede.

```
192.168.10.23   último octeto  00|010111
máscara /26     último octeto  11|000000   (192)
rede                           00|000000   192.168.10.0
broadcast                      00|111111   192.168.10.63

192.168.10.77   último octeto  01|001101   outra rede: 192.168.10.64
```

**Atalho:** com 6 bits livres, cada rede tem 2⁶ = 64 endereços. As redes começam em 0, 64, 128 e 192. O 23 está entre 0 e 63, e o 77 está entre 64 e 127. São redes diferentes, mesmo com os três primeiros números iguais.

Dois endereços não são dados a máquinas: o primeiro, que é o nome da rede, e o último, o broadcast. Sobram 62.

| Máscara | Endereços | Para máquinas |
| --- | --- | --- |
| /24 | 256 | 254 |
| /25 | 128 | 126 |
| /26 | 64 | 62 |
| /27 | 32 | 30 |
| /28 | 16 | 14 |

## Do IP ao endereço físico: ARP
Decidido o próximo vizinho, falta um dado. Na rede local, a entrega é feita pelo **MAC**, o endereço da placa de rede. O computador conhece o IP, mas não o MAC.

O **ARP** resolve isso com uma pergunta em voz alta:

1. O computador pergunta a todos na rede local: "quem tem o IP 192.168.10.1?".
2. O dono responde: "sou eu, e o meu MAC é 02:1a:4b:00:00:01".
3. O computador guarda a resposta por um tempo na **tabela ARP**.

Se o destino está fora da rede, a pergunta é pelo MAC do **roteador**, e não pelo do servidor distante.

Para ver a tabela do seu computador:

```
Windows:  arp -a
Linux:    ip neigh
```

## O ponto fraco do ARP
O protocolo foi criado em 1982, para redes pequenas em que todos se conheciam. Ele não tem como provar que a resposta veio do dono verdadeiro. Muitos sistemas aceitam até uma resposta que não pediram.

Quem está na mesma rede pode responder "o roteador sou eu". Os outros aparelhos passam a entregar os dados a essa máquina, que pode observar e repassar. Isso se chama **ARP spoofing**. O ataque depende de estar na mesma rede local. Alguém em outro país não consegue fazê-lo diretamente contra a sua casa.

**Como suspeitar:** o MAC do roteador mudou sem troca de equipamento, ou o mesmo MAC aparece para vários IPs. Há explicações legítimas, como equipamento com vários endereços, então confirme antes de acusar.

## Como se defende
- **No switch da empresa:** a inspeção dinâmica de ARP compara cada resposta com a lista de endereços entregues pelo DHCP, o serviço que distribui IPs, e descarta as falsas.
- **No desenho da rede:** separar visitantes, câmeras e computadores em redes diferentes reduz quem alcança quem.
- **Na aplicação:** com HTTPS, quem desvia o tráfego vê que há uma conexão, mas não lê o conteúdo.
- **Em Wi-Fi público:** a VPN acrescenta uma camada cifrada até o servidor dela.

## Erros comuns
- Comparar só os três primeiros números do IP para dizer que duas máquinas são da mesma rede. Depende da máscara.
- Esquecer de descontar rede e broadcast ao contar máquinas.
- Achar que o ARP vale para a internet inteira. Ele só funciona na rede local.
