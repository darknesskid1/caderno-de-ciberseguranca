## Phishing
A mensagem imita algo que você já espera: banco, entrega, setor de TI. O objetivo é levar você a **agir antes de conferir**.

Um ataque típico tem três partes:

1. **a isca:** a mensagem, com urgência ou vantagem;
2. **o destino:** uma página falsa ou um arquivo;
3. **o uso:** a senha é testada em minutos, às vezes de forma automática.

Alguns golpes atuais repassam a senha e o código para o site verdadeiro no mesmo instante. Por isso, um código digitado não protege tanto quanto uma **chave de acesso**, que só responde ao endereço certo.

**Em uma empresa,** o domínio de e-mail tem três proteções contra imitação: **SPF** lista quem pode enviar, **DKIM** assina a mensagem e **DMARC** diz o que fazer se a verificação falhar. Elas não impedem domínios parecidos.

Se alguém clicou, o aviso rápido vale mais do que a punição. Quem tem medo demora a contar.

## Vishing
O golpe por voz usa algo que o texto não tem: a conversa. O golpista responde às dúvidas, muda o roteiro e não dá tempo para pensar.

**Etapas comuns:**

1. uma ligação informa uma compra suspeita;
2. dados corretos, vindos de vazamentos, dão credibilidade;
3. a "solução" é instalar um aplicativo, informar um código ou transferir para uma "conta segura";
4. a pessoa é orientada a não desligar e a não comentar com ninguém.

O número na tela **pode ser falsificado**. Ver o nome do banco no identificador não prova nada.

Bancos não pedem que você transfira dinheiro para protegê-lo. Se tiver dúvida, desligue e ligue para o número impresso no cartão, de preferência usando outro telefone.

O texto sobre a [falsa central](#golpes-falsa-central) traz a conversa completa.

## Personificação
Aqui o criminoso assume um **papel**: filho com número novo, chefe em reunião, fornecedor que mudou de banco. Ele não precisa invadir nada. Aproveita a confiança que já existe.

**Em empresas,** a troca de dados bancários é o caso mais caro. O fornecedor "avisa" por e-mail que mudou de conta, a próxima fatura é paga e a falta só aparece quando o verdadeiro cobra.

**Um procedimento que evita o prejuízo:**

1. toda mudança de dados bancários é confirmada por telefone;
2. o número usado é o do **cadastro**, e não o da mensagem;
3. duas pessoas aprovam;
4. o primeiro pagamento na conta nova espera um dia.

O procedimento vale para todos, inclusive para pedidos da diretoria. Se há exceção para "urgências do chefe", é ela que o golpe vai usar.

## Boleto adulterado
O boleto traz uma **linha digitável** de 47 números, que contém banco, valor, vencimento e os dados que levam à conta que recebe. Se esses números mudam, o dinheiro vai para outro lugar, mesmo que o logotipo e o valor estejam certos.

**Como a troca acontece:** e-mail falso com a segunda via, site que imita o da empresa, programa no computador que altera o arquivo ou contato de WhatsApp que se passa pelo setor de cobrança.

**A verificação que resolve:** antes de confirmar, o aplicativo do banco mostra o nome e o CPF ou CNPJ do **beneficiário**. Compare com o contrato ou com um boleto anterior. Algumas empresas usam uma instituição de pagamento como intermediária. Nesse caso, confirme pelo canal oficial.

Pagou e percebeu depois? Ligue imediatamente para o banco e siga [os passos](#socorro-pix). Veja também o texto sobre [boleto falso](#golpes-boleto-falso).

## Fadiga de MFA
**MFA** é a autenticação com mais de um fator. Em alguns sistemas, o segundo é uma notificação: "Está tentando entrar? Sim ou não".

O atacante já tem a senha. Ele tenta entrar dezenas de vezes, e cada tentativa gera uma notificação, em geral de madrugada. Às vezes, liga dizendo ser do suporte e pede que você aprove "para parar o problema".

**Se acontecer com você:** recuse, não silencie. As notificações são a prova de que **alguém tem a sua senha**. Troque-a e avise a equipe de TI.

**Para administradores:**

- exija que a pessoa digite no celular o número mostrado na tela de entrada;
- mostre o local e o aplicativo no pedido;
- bloqueie após algumas recusas;
- crie um alerta para várias negativas seguidas de uma aprovação;
- adote chaves de acesso, que não têm esse botão.

## Troca indevida de chip
O número de telefone pertence à operadora, que pode transferi-lo de um chip para outro. É o que ocorre quando você perde o aparelho. No golpe, alguém convence ou corrompe um atendente, ou usa documentos falsos, e a transferência é feita para o chip **dele**.

A partir daí, SMS e ligações vão para o golpista, inclusive códigos de banco e de e-mail.

**O sinal é claro:** o celular fica sem rede em um lugar onde sempre funcionou, e reiniciar não resolve.

**O que fazer, nesta ordem:**

1. de outro telefone, ligue para a operadora e peça o bloqueio da linha;
2. avise os bancos;
3. troque a senha do e-mail;
4. registre a ocorrência.

**Para prevenir,** troque o SMS por aplicativo autenticador ou chave de acesso nas contas importantes e pergunte à operadora se há senha para atendimento.
