## Do que trata esta aula
Entrar em um sistema e poder fazer tudo dentro dele são coisas diferentes. Esta aula separa três controles que aparecem juntos, explica por que o segundo é o que mais falha e mostra como o terceiro permite descobrir o que houve.

## Um hotel como comparação
1. Na recepção, você mostra o documento. O hotel confere **quem você é**. Isso é **autenticação**.
2. Você recebe um cartão que abre o quarto 305 e a academia, mas não o quarto 306. Isso define **o que você pode fazer**. É a **autorização**.
3. A fechadura guarda o horário de cada abertura. Se algo sumir, dá para saber qual cartão entrou. Isso é o **registro**, também chamado de *log*.

| Controle | Pergunta | Exemplo em um sistema |
| --- | --- | --- |
| **Autenticação** | Quem é você? | Senha, chave de acesso, digital |
| **Autorização** | Você pode fazer isto? | Abrir este pedido, e não o de outra pessoa |
| **Registro** | O que foi feito, por quem e quando? | Uma linha no arquivo de acessos |

## Autenticação: tipos de prova
Existem três tipos, chamados de **fatores**:

- **Algo que você sabe:** senha, PIN.
- **Algo que você tem:** celular, chave física, cartão.
- **Algo que você é:** digital, rosto.

Usar dois tipos diferentes dificulta o ataque, porque o criminoso precisa roubar coisas de naturezas diferentes. Uma senha e uma pergunta secreta são duas provas do **mesmo** tipo: ambas podem ser descobertas ou digitadas em uma página falsa.

As segundas etapas também não são iguais. Um código recebido por SMS pode ser ditado a um golpista. Uma **chave de acesso** (*passkey*) só responde ao endereço verdadeiro do site, então não funciona em uma página falsa.

## Como o site lembra que você entrou
O protocolo da web, o HTTP, trata cada pedido como se fosse o primeiro. Para você não digitar a senha a cada clique, o servidor entrega ao navegador um **identificador de sessão**, geralmente em um *cookie*. O navegador o envia de volta em cada pedido.

Esse identificador vale como uma pulseira de evento: quem estiver com ela entra. Por isso existem ataques que roubam o cookie em vez da senha, e por isso "encerrar sessões em outros aparelhos" faz parte da recuperação de uma conta.

## Autorização: onde está a falha mais comum
A quebra de controle de acesso ocupa o primeiro lugar do **OWASP Top 10** de 2025, uma lista de referência dos riscos mais importantes em aplicações web.

O caso clássico é assim. Uma loja mostra o seu pedido neste endereço:

```
https://loja.example/pedido/1041
```

Você troca o número para 1042 e aparece o pedido de outra pessoa, com nome, endereço e telefone. O servidor conferiu se você **entrou** na conta. Não conferiu se aquele pedido **é seu**. Essa falha é chamada de IDOR ou BOLA.

A correção é uma pergunta a mais no servidor, a cada pedido. Em vez de procurar "o pedido 1042", ele procura "o pedido 1042 **que pertence a esta conta**":

```
SELECT * FROM pedidos WHERE id = 1042 AND cliente = 77
```

Se não houver resultado, a resposta é "não encontrado".

## Por que esconder o botão não protege
A tela que você vê roda no seu aparelho, e você tem controle sobre ela. Um botão escondido apenas deixa de aparecer. O endereço por trás dele continua funcionando para quem o digitar. Toda verificação que importa precisa acontecer **no servidor**, que o usuário não controla.

## Registro: o que guardar
Um registro útil responde quem, o quê, quando, de onde e com qual resultado:

```
17:57:24 203.0.113.60 caio "GET /pedido/1007" 403 0
```

Da esquerda para a direita: horário, endereço de origem, conta, o que foi pedido, código de resposta e tamanho em bytes. Os códigos mais usados nesta aula:

- **200:** entregue.
- **401:** você ainda não entrou na conta.
- **403:** você entrou, mas não tem permissão.
- **404:** não encontrado.

Com linhas assim, dá para notar uma conta que pediu 60 pedidos seguidos. Sem elas, a empresa só descobre quando os clientes reclamam.

Nunca grave senhas, códigos ou números completos de cartão no registro. Muitas pessoas têm acesso a ele, e isso criaria um segundo vazamento.

## Erros comuns
- Achar que login forte resolve autorização. São problemas separados.
- Trocar o número do pedido por um código longo e parar aí. Dificulta adivinhar, mas quem receber o código ainda abre.
- Registrar só as falhas. Uma sequência de acessos **bem-sucedidos** também pode ser um ataque.

## Como aplicar
Se você desenvolve sistemas, crie dois usuários de teste, entre com o primeiro e tente abrir cada item do segundo. Faça isso só em sistemas seus ou com autorização por escrito.
