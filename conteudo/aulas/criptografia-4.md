## Do que trata esta aula
O hash mostra se dois arquivos são iguais, mas não diz quem os fez. A assinatura digital responde a essa segunda pergunta e sustenta três coisas que você usa todo dia: atualizações de programas, sites com cadeado e documentos assinados eletronicamente.

## Assinar com um par de chaves
Na aula 1, a chave pública servia para cifrar, e a privada, para abrir. Na assinatura, o uso se inverte:

- o autor **assina** com a chave **privada**, que só ele tem;
- qualquer pessoa **confere** com a chave **pública**.

O processo:

1. O autor calcula o hash do documento.
2. Com a chave privada, produz a assinatura a partir desse hash.
3. Envia o documento e a assinatura.
4. Quem recebe usa a chave pública para verificar se a assinatura corresponde àquele documento.

Se uma vírgula mudar, o hash muda e a verificação falha. Se outra pessoa assinar, a chave pública não corresponde e a verificação também falha.

| Ferramenta | Detecta alteração | Identifica quem fez |
| --- | --- | --- |
| Hash | Sim, se você tem o valor original | Não |
| HMAC | Sim | Só entre quem compartilha a chave |
| Assinatura | Sim | Sim, quem tem a chave privada |

Uma assinatura digital não é a imagem de uma assinatura à mão colada em um PDF. A imagem pode ser copiada para qualquer documento.

## De quem é esta chave pública?
Um golpista pode criar um par de chaves e dizer "esta é a chave do Banco Aurora". A matemática funcionaria, com o dono errado. Falta algo que ligue a chave ao nome.

Esse algo é o **certificado digital**. Ele traz um nome, uma chave pública, um prazo e a **assinatura de uma autoridade certificadora**, que conferiu se quem pediu controla aquele nome.

A comparação é com o documento de identidade. Ele liga uma foto a um nome, e você confia porque foi emitido por um órgão reconhecido, e não pela própria pessoa.

## A corrente de confiança
Seu sistema já vem com uma lista de autoridades confiáveis, chamadas **raízes**. As raízes assinam certificados de autoridades **intermediárias**, e estas assinam os dos sites:

```
Raiz (já está no seu computador)
└─ Intermediária
   └─ www.loja.example
```

O navegador segue de baixo para cima até encontrar uma raiz da lista. Se não encontra, mostra o aviso.

## O que é verificado
| Verificação | Falha típica |
| --- | --- |
| O nome é o do endereço aberto | Certificado de outro site |
| Está dentro do prazo | Esqueceram de renovar |
| A corrente chega a uma raiz confiável | Certificado criado pelo próprio dono |
| Não foi cancelado (revogado) | A chave privada vazou |

A verificação de cancelamento varia entre navegadores e nem sempre é imediata. Esse é um dos motivos para prazos cada vez menores.

## Prazos mais curtos
Um certificado com prazo longo continua válido por muito tempo depois de um erro. Por isso, o limite para certificados públicos de sites está diminuindo:

- desde 15 de março de 2026: 200 dias;
- a partir de março de 2027: 100 dias;
- a partir de março de 2029: 47 dias.

Com prazos assim, renovar à mão deixa de ser viável. A empresa precisa automatizar e monitorar o vencimento.

## O que o cadeado garante, afinal
Garante que a conexão é cifrada e que o site controla aquele nome. Não garante que a empresa é honesta. Um golpista pode registrar `banco-atendimento.example` e obter um certificado válido para esse nome. O que revela o golpe é o **endereço**.

## Assinatura de programas
Fabricantes assinam seus instaladores e atualizações. Se alguém trocar o arquivo no caminho, ou no próprio site, a assinatura não confere, a menos que a chave privada também tenha sido roubada.

Para conferir no Windows: botão direito no arquivo, Propriedades, aba Assinaturas Digitais. No Linux, os gerenciadores de pacotes fazem isso sozinhos.

Se a verificação falhar, **não instale**. As causas possíveis são arquivo corrompido, arquivo trocado ou chave errada. Baixe de novo da fonte oficial e, se persistir, avise o fabricante.

## Se a chave privada vazar
A ordem importa:

1. gerar um **novo par** de chaves;
2. obter um novo certificado para a chave nova;
3. instalar nos servidores;
4. pedir a **revogação** do certificado antigo;
5. investigar como vazou e quem usou.

Renovar o certificado com a **mesma** chave não resolve: quem a copiou continua podendo se passar pelo site. Trate a janela entre a descoberta e a troca como incidente aberto.

## Erros comuns
- Interpretar "assinatura inválida" como "documento falso". Ela mostra que algo não corresponde. A causa ainda precisa ser descoberta.
- Guardar a chave privada no repositório do código.
- Obter o programa, a assinatura e a chave pública da mesma página desconhecida. A chave precisa vir de uma fonte em que você já confia.
