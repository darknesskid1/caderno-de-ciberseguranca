## Do que trata esta aula
Quando você abre um site, o seu computador e o servidor trocam dados por cabos e ondas de rádio. No fim, tudo o que passa é uma sequência de números. Esta aula mostra como essa sequência é organizada, para que você consiga olhar os dados brutos e dizer quem mandou, para quem e com qual finalidade.

## Os dados viajam em pedaços
Uma página não é enviada inteira. Ela é dividida em pedaços pequenos, chamados **pacotes**. Assim, vários aparelhos dividem a mesma rede e, se um pedaço se perde, só ele é reenviado.

Cada pedaço precisa levar informações de entrega, como uma encomenda leva etiqueta. Essas informações ficam em **cabeçalhos**, colocados antes do conteúdo.

## Por que existem camadas
Entregar dados envolve problemas muito diferentes: transformar bits em sinal elétrico, achar o caminho entre cidades, reenviar o que se perdeu, entender o pedido da página. Juntar tudo em um programa só tornaria impossível trocar uma parte sem quebrar o resto.

A solução foi dividir o trabalho em **camadas**. Cada uma resolve um problema e usa o serviço da camada de baixo. Por isso você pode trocar o cabo pelo Wi-Fi sem mudar o navegador.

Uma comparação com o correio:

- você escreve a carta (**aplicação**);
- coloca em um envelope com o nome do destinatário dentro da casa (**transporte**);
- escreve o endereço da casa (**rede**);
- o carteiro leva até a próxima agência, um trecho por vez (**enlace**).

## As quatro camadas da internet
| Camada | O que acrescenta | Bytes nesta captura | Quem lê |
| --- | --- | --- | --- |
| Aplicação (HTTP) | O pedido em si | 84 | O servidor web |
| Transporte (TCP) | Portas, ordem e confirmações | + 32 | O sistema de cada ponta |
| Rede (IP) | Endereços IP de origem e destino | + 20 | Cada roteador do caminho |
| Enlace (Ethernet) | Endereços MAC | + 14 | O próximo aparelho da rede local |

No envio, cada camada coloca o seu cabeçalho na frente do que recebeu da camada de cima. O nome disso é **encapsulamento**. Na chegada, ocorre o inverso: cada camada lê e retira o seu. No exemplo desta aula, um pedido de 84 bytes virou um **quadro** de 150, porque 84 + 32 + 20 + 14 = 150.

## Três endereços, três funções
- **Endereço MAC:** identifica a placa de rede. Só tem utilidade no trecho local, entre um aparelho e o próximo.
- **Endereço IP:** identifica a máquina de destino na internet. Permite que os roteadores escolham o caminho.
- **Porta:** identifica o programa dentro da máquina. A 443, por exemplo, costuma ser do serviço de sites com HTTPS.

## O que muda no caminho
O pacote passa por vários **roteadores**, aparelhos que ligam redes diferentes. Em cada um:

1. O cabeçalho Ethernet é descartado e refeito, porque o próximo vizinho é outro.
2. O IP de origem e o de destino, em regra, continuam os mesmos.
3. O campo **TTL** diminui em 1. Ele é um contador que impede um pacote perdido de circular para sempre. Ao chegar a zero, o pacote é descartado.

Há uma exceção importante. O roteador da sua casa faz **NAT**: troca o IP interno do seu aparelho pelo IP público da conexão, porque vários aparelhos dividem um só endereço. Nesse caso, IP e porta também mudam.

## Como ler bytes
Um **byte** guarda um número de 0 a 255. Para ficar curto, escrevemos em **hexadecimal**, uma numeração com 16 algarismos: de 0 a 9 e depois a (10), b (11), c (12), d (13), e (14), f (15). Cada byte vira dois algarismos.

```
0x40 = 4 × 16 + 0  = 64
0x1f = 1 × 16 + 15 = 31
01 bb, dois bytes juntos = 1 × 256 + 187 = 443
```

Para saber onde um cabeçalho termina, use o tamanho dele. O Ethernet comum tem 14 bytes, e o IP mais simples tem 20. As posições são contadas a partir de zero, então o IP começa na posição 14 e o TCP na posição 34.

## OSI ou TCP/IP?
Você vai encontrar dois modelos. O **OSI** tem sete camadas e é usado como vocabulário: "problema de camada 3" é de endereço IP, "camada 7" é da aplicação. O modelo da internet, descrito na RFC 1122, tem quatro. As camadas de sessão e apresentação do OSI não aparecem como cabeçalhos separados nesta captura.

## Por que isso importa para a defesa
Todo equipamento de proteção decide com base no que consegue ler. Um filtro de pacotes simples lê IP e porta. Ele consegue bloquear a porta 23, mas não sabe se dentro da porta 443 há um site ou um programa malicioso, porque isso está em outra camada e cifrado. Saber o que cada controle enxerga evita confiar demais nele.

## Erros comuns
- Achar que o MAC do servidor distante aparece na sua captura. O que aparece é o do seu roteador.
- Supor que o cabeçalho IP tem sempre 20 bytes. Ele pode ter campos opcionais. O tamanho está escrito nele mesmo.
- Confundir porta física, onde se liga o cabo, com porta de rede, que é um número.
