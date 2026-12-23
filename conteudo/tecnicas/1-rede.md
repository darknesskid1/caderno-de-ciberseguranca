## Captura de tráfego
Dados viajam em pequenos pedaços, os **pacotes**. Um programa de captura copia os que passam pela placa de rede e mostra o conteúdo. Administradores usam isso todos os dias para descobrir por que algo não funciona.

Quem captura só vê o que passa por ali. Em uma rede com switch, cada máquina recebe principalmente o próprio tráfego. Em Wi-Fi aberto, quem está por perto pode captar o dos outros.

**O que a criptografia muda:** com HTTPS, o conteúdo aparece embaralhado. Ainda ficam visíveis os endereços IP, os horários, os volumes e, em muitos casos, o nome do site.

**Procure na sua rede** protocolos que enviam tudo legível: HTTP, FTP, Telnet e versões antigas de e-mail. Cada um deve ser substituído: HTTPS, SFTP, SSH e e-mail com TLS.

A aula [de Redes](#fundamentos-redes-1) mostra como ler uma captura.

## Análise de tráfego
Mesmo sem ler uma carta, o carteiro sabe quem escreve para quem, com que frequência e o tamanho do envelope. Na rede acontece o mesmo.

Com conteúdo cifrado, ainda é possível observar:

- **com quem:** endereços de origem e destino;
- **quando:** horários e regularidade;
- **quanto:** volume em cada direção.

Um envio grande todos os dias às 2h sugere backup. Uma conexão curta e idêntica a cada minuto sugere um programa automático, que pode ser legítimo ou malicioso.

A defesa usa a mesma técnica. Como o conteúdo é cifrado também para a equipe de segurança, padrões de horário e volume são, muitas vezes, a principal pista de um computador infectado.

Uma VPN esconde os destinos da rede local, mas quem opera a VPN passa a vê-los.

## ARP spoofing
Dentro de uma rede local, as máquinas se encontram pelo **endereço MAC**, um número da placa de rede. O protocolo **ARP** faz a pergunta: "quem tem o IP 192.168.0.1?". A máquina responde com o seu MAC, e as outras anotam.

O ARP foi criado sem nenhuma verificação. Qualquer máquina pode responder "sou eu". Se um atacante, já dentro da rede, anuncia o IP do roteador com o MAC dele, o tráfego dos outros passa por ele.

**O que ele consegue ver:** o que não estiver cifrado. Com HTTPS válido, o navegador acusa erro se alguém tentar se passar pelo site.

**Como verificar:** anote o MAC do roteador em um momento normal. Se mudar sem troca de equipamento, investigue. Há explicações legítimas, como roteadores redundantes que compartilham um endereço.

Em redes de empresa, switches têm a **inspeção dinâmica de ARP**, que descarta respostas falsas.

## DNS spoofing
O **DNS** converte o nome de um site no endereço da máquina. Se a resposta for falsa, você digita o nome certo e chega ao lugar errado.

Isso pode acontecer de formas diferentes:

- o roteador foi invadido e passou a indicar outro servidor de DNS;
- alguém na mesma rede respondeu antes do servidor verdadeiro;
- um programa alterou a configuração do computador.

**Por que o aviso do navegador importa:** o site falso não tem um certificado válido para o nome verdadeiro. O navegador percebe e avisa. Quem ignora o aviso desfaz a proteção.

**Comparar respostas** exige cuidado. Sites grandes usam vários endereços e devolvem o mais próximo de você, então respostas diferentes são comuns. Desconfie quando o endereço for da sua rede local ou de um país sem relação com o serviço.

**Em casa:** troque a senha de administrador do roteador, atualize-o e confira o DNS configurado.

## Negação de serviço
Um serviço atende uma quantidade limitada de pedidos. Se chegarem muitos mais, os clientes verdadeiros ficam sem resposta. É como cem pessoas ocupando a fila de uma padaria sem intenção de comprar.

- **DoS:** vem de uma origem.
- **DDoS:** vem de milhares ao mesmo tempo, em geral aparelhos infectados.

**Três alvos diferentes:** a conexão de internet, enchida com volume; o equipamento, com conexões abertas demais; ou a aplicação, com pedidos que custam muito para responder, como buscas pesadas.

**Antes de concluir que é ataque,** compare com outras causas: campanha de vendas, notícia, erro em uma atualização. Um aumento legítimo costuma vir acompanhado de compras e navegação normal.

Contra grande volume, a proteção precisa estar **antes** da sua conexão, no provedor ou em uma rede de distribuição (CDN). Um firewall local não ajuda se o cabo já está cheio. Tenha o contato de emergência do provedor anotado.

## Replay
Uma mensagem pode ser autêntica e, mesmo assim, ser usada duas vezes. O atacante não precisa entender nem alterar o conteúdo. Ele grava e envia de novo.

**Exemplo:** um portão antigo abre com um código fixo de rádio. Quem grava o sinal uma vez consegue repeti-lo. Controles modernos usam um código que muda a cada uso, e o portão recusa os anteriores.

Em sistemas, o mesmo ocorre com uma ordem de pagamento: "transferir R$ 100", válida e cifrada, executada três vezes.

**Como impedir:**

- **número único** (*nonce*): o servidor guarda os já usados e recusa repetidos;
- **horário:** a mensagem só vale por alguns segundos;
- **contador:** cada mensagem precisa ter um número maior que a anterior.

Cifrar não resolve sozinho, porque a cópia da mensagem cifrada também é válida. O número ou o horário precisa estar dentro da parte **autenticada**, para não ser trocado.

## Roubo de sessão
Depois que você entra em um site, ele entrega ao navegador um **cookie de sessão**, que funciona como a pulseira de um evento: quem a apresenta é aceito, sem mostrar o ingresso outra vez.

Quem copia esse cookie entra na conta sem senha e **sem segundo fator**, porque as duas etapas já foram cumpridas por você. Os caminhos mais comuns são programas que roubam dados do navegador e páginas falsas que ficam no meio da conexão.

**Se aconteceu com você:** trocar a senha pode não bastar. Procure "Sair de todos os aparelhos" e use essa opção.

**Para quem desenvolve,** três marcas no cookie:

- `HttpOnly`: scripts da página não conseguem lê-lo;
- `Secure`: só viaja por HTTPS;
- `SameSite`: limita o envio a partir de outros sites.

Some a isso prazo curto e um novo pedido de senha para ações sensíveis, como trocar o e-mail.
