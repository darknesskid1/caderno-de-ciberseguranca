### Um exemplo, parte por parte
`https://conta.lojaazul.example/pedido?id=10`

| Parte | Nome | Quem escolhe |
| --- | --- | --- |
| `conta` | Subdomínio | O dono do site, livremente |
| `lojaazul` | Nome do dono | Registrado, só um dono por vez |
| `.example` | Terminação | Faz parte do registro |
| `/pedido?id=10` | Página | O dono do site, livremente |

Como encontrar o dono:

1. Ignore o `https://`. Ele só diz que a conexão é cifrada.
2. Encontre a **primeira barra** depois dele. O que vem à direita é a página dentro do site.
3. Do que sobrou à esquerda, leia **de trás para a frente**: a terminação e, colado nela, o nome do dono.

O que vem antes do nome do dono é o **subdomínio**. Quem é dono do site escreve ali o que quiser, inclusive o nome do seu banco.

### Truques que você vai encontrar
| Truque | Exemplo | Dono verdadeiro |
| --- | --- | --- |
| Nome conhecido no começo | `lojaazul.promocao.example` | promocao.example |
| Nome conhecido depois da barra | `site.example/lojaazul` | site.example |
| Hífen no lugar do ponto | `lojaazul-entrega.example` | lojaazul-entrega.example, um nome diferente |
| Letra trocada | `loja4zul.example` | loja4zul.example |

**Links curtos,** como os de encurtadores, escondem o destino. Um **QR code** faz o mesmo: aponte a câmera, leia o endereço que aparece e só então decida se abre.

**No celular,** mantenha o dedo pressionado sobre o link para ver o endereço sem abrir. Em mensagens importantes, o mais seguro é não usar o link: abra o aplicativo ou digite o endereço que você já conhece.
