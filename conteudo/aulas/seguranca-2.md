## Do que trata esta aula
Toda equipe tem mais problemas do que tempo. Para decidir o que corrigir primeiro, é preciso usar três palavras com precisão: vulnerabilidade, ameaça e risco. No dia a dia elas se misturam. Em uma análise de segurança, misturá-las leva a gastar esforço no lugar errado.

## A diferença em uma casa
Imagine uma casa com a fechadura quebrada.

- **Vulnerabilidade** é a fraqueza: a fechadura quebrada.
- **Ameaça** é quem ou o que pode se aproveitar dela: uma pessoa disposta a furtar, ou até uma tempestade.
- **Risco** é a combinação entre a **chance** de algo acontecer e o **tamanho do dano**.

Uma casa vazia em uma ilha com a fechadura quebrada tem vulnerabilidade, mas pouco risco. A mesma fechadura em uma joalheria no centro representa risco alto. A fraqueza é idêntica. O que muda é o contexto.

## Como as falhas de software são identificadas
Quando alguém descobre uma falha em um programa, ela recebe um código público, o **CVE**. Ele funciona como o número de registro da falha, por exemplo CVE-2021-44228. Assim, fabricantes, jornais e equipes falam do mesmo problema sem confusão.

Muitas falhas recebem também uma nota, o **CVSS**, de 0 a 10. A nota considera características técnicas, como:

- dá para atacar pela internet ou é preciso estar na frente do computador?
- é preciso ter uma senha antes?
- alguém precisa clicar em algo?
- qual o efeito sobre confidencialidade, integridade e disponibilidade?

A nota é útil, mas tem um limite. A versão mais divulgada, chamada **nota base**, é igual para todo mundo. Ela não sabe se o seu servidor está na internet, nem se guarda dados de clientes ou o cardápio do refeitório.

## A informação que faltava: a falha está sendo usada?
Milhares de falhas novas são publicadas por mês, e só uma parte pequena é usada em ataques conhecidos. A agência americana CISA mantém um catálogo com as que têm exploração confirmada, o **KEV** (*Known Exploited Vulnerabilities*). Em 22/12/2026, ele tinha 1.863 falhas.

O catálogo é público e gratuito. Estar nele quer dizer que alguém já atacou usando aquela falha. Não estar nele quer dizer apenas que a CISA não confirmou uso.

## Como ordenar uma fila de correções
Junte quatro informações, nesta ordem de peso:

1. **Exploração confirmada:** a falha está no KEV ou o fabricante avisou de ataques?
2. **Exposição:** o sistema pode ser alcançado pela internet?
3. **Valor:** o que se perde se ele for invadido? Ele dá acesso a outros sistemas?
4. **Nota técnica:** qual o CVSS?

Exemplo: uma falha de nota 9,8 em um servidor de testes isolado pode esperar alguns dias. Uma de nota 7,5, já explorada e em um servidor de acesso remoto exposto, deve ser corrigida hoje.

## Como colocar um risco em números
Quando há dados, uma conta simples ajuda a comparar opções. A **perda anual esperada** multiplica a chance de o problema ocorrer em um ano pelo prejuízo de cada ocorrência.

```
chance no ano   × prejuízo por ocorrência = perda anual esperada
20% (0,20)      × R$ 50.000               = R$ 10.000
```

Se uma proteção custa R$ 3.000 por ano e reduz a chance para 5%, a perda esperada cai para R$ 2.500. A economia esperada é de R$ 7.500, maior do que o custo.

Esse número é uma estimativa. A chance costuma ser incerta, e um evento raro pode fechar a empresa mesmo com média baixa. Use a conta para comparar alternativas, e não como previsão.

## O que fazer com um risco
| Resposta | O que significa | Exemplo |
| --- | --- | --- |
| Reduzir | Diminuir a chance ou o dano | Aplicar a correção, isolar o servidor |
| Evitar | Parar a atividade que gera o risco | Desligar um serviço que ninguém usa |
| Transferir | Dividir o prejuízo com outra parte | Seguro, contrato com fornecedor |
| Aceitar | Conviver com ele, de forma consciente | Manter por três meses, com responsável e data de revisão |

Transferir não elimina o problema. Um seguro pode pagar parte do prejuízo, mas os clientes continuam com os dados expostos.

Aceitar é uma decisão legítima quando corrigir custa mais do que o dano possível. Para ser uma decisão de verdade, precisa de registro: quem decidiu, com qual motivo e até quando.

## Erros comuns
- **Corrigir só pela nota.** As mais altas nem sempre são as usadas pelos atacantes.
- **Chamar tudo de "crítico".** Se toda falha é urgente, a fila deixa de existir.
- **Olhar só para falhas de software.** Senha repetida, acesso de ex-funcionário e falta de backup também são vulnerabilidades e não têm número CVE.

## Como aplicar
Monte uma tabela com três problemas que você conhece, no trabalho ou em casa. Para cada um, escreva a fraqueza, quem ou o que pode explorá-la, a exposição e o dano. Depois ordene. Se dois empatarem, pergunte qual deles dá acesso a mais coisas.
