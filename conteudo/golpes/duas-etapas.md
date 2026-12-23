## O que é
Verificação em duas etapas é um segundo pedido de confirmação depois da senha. Mesmo que alguém descubra a sua senha, ainda falta a segunda parte. Outros nomes para a mesma ideia: autenticação de dois fatores, 2FA e MFA.

## A ideia por trás
Existem três tipos de prova de identidade:

- **Algo que você sabe:** senha, PIN.
- **Algo que você tem:** celular, cartão, chave física.
- **Algo que você é:** digital, rosto.

Duas senhas não valem como duas etapas de verdade, porque são do mesmo tipo e podem ser roubadas do mesmo jeito. A segurança vem de misturar tipos. No caixa eletrônico é assim há décadas: cartão, que você tem, mais senha, que você sabe.

## Tipos de segunda etapa
| Tipo | Como funciona | Ponto fraco |
| --- | --- | --- |
| Código por SMS | Chega por mensagem | Pode ser desviado se roubarem a sua linha, e você pode ser convencido a ditar |
| Aplicativo de códigos | Um número novo a cada 30 segundos, sem internet | Você ainda pode digitar o código em um site falso |
| Aviso para aprovar | O celular pergunta "foi você?" | Dá para aprovar sem pensar |
| Chave de acesso ou chave física | O aparelho responde só ao site verdadeiro | Perder o aparelho sem ter outra opção cadastrada |

Qualquer um é muito melhor do que nenhum. Se puder escolher, prefira os de baixo.

## Como o aplicativo gera códigos sem internet
Ao ativar, o site mostra um QR Code. Dentro dele há um **segredo**, que passa a existir em dois lugares: no site e no seu aplicativo. A cada 30 segundos, os dois fazem a mesma conta usando o segredo e o horário. Se o resultado é igual, o site sabe que você está com o aplicativo.

Isso explica duas situações: o código falha quando o relógio do celular está errado, e ninguém deve ver ou receber foto daquele QR Code.

## Por que a chave de acesso resiste a site falso
Na chave de acesso, ou *passkey*, nenhum código é digitado. O celular guarda uma chave secreta ligada ao **endereço** do site. Quando o site pede confirmação, o aparelho confere o endereço e só responde ao verdadeiro. Em um site falso, ele não encontra a chave e não envia nada. Você não precisa perceber o golpe para estar protegido dele.

## Como ativar
Comece pelo e-mail, depois WhatsApp, redes sociais e bancos.

1. Abra as configurações da conta e procure **Segurança**.
2. Entre em "Verificação em duas etapas" ou "Autenticação de dois fatores".
3. Escolha chave de acesso ou aplicativo de códigos, se houver.
4. **Salve os códigos de recuperação.** São códigos de uso único para quando você perder o celular. Escreva em papel e guarde em casa.
5. Confira se o telefone e o e-mail de recuperação ainda são seus.

Aplicativos de códigos conhecidos: Google Authenticator, Microsoft Authenticator, Aegis (Android) e os próprios gerenciadores de senhas.

## O golpe do cansaço
Se você recebe um pedido de aprovação que não fez, alguém já tem a sua senha. Alguns criminosos enviam dezenas de pedidos, de madrugada, até a pessoa aprovar para ter sossego.

O que fazer: negue, entre na conta digitando o endereço e troque a senha.

## Perguntas comuns
**Se eu perder o celular, perco a conta?** Não, se tiver os códigos de recuperação ou uma segunda opção cadastrada. Esse é o motivo do passo 4.

**Vou ter que confirmar toda vez?** Em geral, não. O site lembra dos aparelhos que você usa sempre e pede de novo em um aparelho novo.

**Alguém me pediu o código por telefone.** É golpe, sempre. O código serve para você digitar, e não para falar.

## Fontes
- [CERT.br, fascículo de verificação em duas etapas](https://cartilha.cert.br/guardiao/fasciculo-verificacao-duas-etapas-egc-saida-grafica.pdf)
- [CERT.br, fascículo de autenticação](https://cartilha.cert.br/guardiao/fasciculo-autenticacao-egc.pdf)
