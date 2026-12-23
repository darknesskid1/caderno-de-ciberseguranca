## Do que trata esta aula
Um alerta não é uma conclusão. É um aviso de que algo combina com uma regra. **Triagem** é o trabalho de decidir, em poucos minutos, o que fazer com ele. Esta aula apresenta um método e mostra, com números, por que a maioria dos alertas não é ataque.

## A origem da palavra
Triagem vem dos hospitais. Quem chega ao pronto-socorro passa por uma avaliação rápida que define a ordem de atendimento. Não é o tratamento, e não segue a ordem de chegada. Em segurança funciona da mesma forma.

As saídas possíveis são três:

- **Fechar:** há explicação conhecida e verificada.
- **Observar:** falta informação, e o risco permite esperar por um prazo definido.
- **Escalar:** há sinais suficientes para acionar quem investiga e responde.

Fechar algo real é um erro grave. Escalar tudo também é, porque transfere a decisão e esgota a equipe seguinte.

## Cinco perguntas, nesta ordem
**1. O que exatamente a regra mediu?** Leia a condição, e não só o título. "Possível invasão" pode significar apenas "três falhas de senha".

**2. Qual é a máquina e quanto ela importa?** O mesmo alerta em um computador de testes e no servidor de pagamentos tem pesos diferentes. Para isso, a empresa precisa de uma lista de equipamentos com responsável e importância.

**3. Isso é normal para essa conta, essa origem e esse horário?** Compare com as últimas semanas. Uma administradora que sempre trabalha de madrugada não é estranha às 2h.

**4. O que veio antes e depois?** Um evento isolado diz pouco. Falha de senha seguida de acerto e de uma conta nova forma uma sequência.

**5. O que mudaria a minha conclusão?** Procure ativamente a informação que contraria a sua primeira ideia. É a proteção contra ver apenas o que confirma a suspeita.

## Por que tantos alertas são falsos
Imagine um dia com 100.000 entradas em sistemas, das quais 10 são de criminosos. A regra é boa: percebe 90% dos ataques e erra em só 1% das entradas normais.

```
ataques:           10  × 90%  =      9 alertas verdadeiros
entradas normais:  99.990 × 1% = cerca de 1.000 alertas falsos

de cada 100 alertas, menos de 1 é ataque
```

A regra acerta quase sempre, e mesmo assim quase todos os alertas são falsos. O motivo é que ataques são raros perto do uso normal. É o mesmo efeito de um exame médico aplicado em toda a população para uma doença rara: muitos resultados positivos serão de pessoas saudáveis.

Duas conclusões práticas:

- Diminuir o erro de 1% para 0,1% corta 900 alertas falsos por dia. Costuma ajudar mais do que subir a detecção de 90% para 95%.
- **O contexto muda a chance.** Um alerta em uma conta de administrador, em horário incomum e de um país novo tem probabilidade muito maior de ser real do que o alerta médio.

## Exemplo de raciocínio
> Alerta: entrada de local incomum. Conta: marcos. Origem: Lisboa. Horário: 14h32.

1. **A regra mediu** país diferente do habitual. Ela não mediu viagem.
2. **A conta** tem acesso ao sistema financeiro. Importância alta.
3. **É normal?** Marcos nunca entrou de fora do Brasil.
4. **Antes e depois:** o segundo fator foi aprovado, e às 14h35 foi criada uma regra que encaminha e-mails para fora.
5. **O que mudaria a conclusão?** Marcos estar em viagem e reconhecer a regra. Ligue para ele, por telefone cadastrado, e não pelo e-mail, que pode estar sob controle do invasor.

Mesmo que Marcos esteja em Lisboa, a regra de encaminhamento precisa de explicação. Escale e contenha a conta enquanto confirma.

## Como escrever o encerramento
Um registro ruim: "Falso positivo".

Um registro útil:

> Varredura de portas a partir de 10.0.5.12. Confirmado com a equipe de vulnerabilidades: varredura semanal programada, chamado 4471. IP e horário conferem. Fechado. Sugestão: ignorar essa origem às terças, das 22h às 24h.

O segundo permite que outra pessoa confira, e indica como evitar o próximo alerta igual. A exceção proposta é **estreita**: uma origem, um horário. Ignorar a origem para sempre criaria um ponto cego que um invasor poderia usar.

## Erros comuns
- Atender por ordem de chegada.
- Confiar só na gravidade que a ferramenta atribui. Ela não conhece o seu ambiente.
- Fechar em lote porque "é sempre aquele servidor".
- Investigar por duas horas um alerta que precisava ser escalado em dez minutos. Defina um tempo máximo.

## Para praticar
A simulação [Quarenta alertas](#simulacao-alertas) apresenta uma fila com um único caso real escondido.
