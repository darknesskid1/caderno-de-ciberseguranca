## Do que trata esta aula
Depois do incidente, alguém vai perguntar o que houve, quanto custou e se pode acontecer de novo. O relatório responde a isso para pessoas que não estavam lá. Esta aula mostra como organizar os horários, separar o que é prova do que é opinião e escrever para quem vai decidir.

## Um horário para todos
Cada equipamento pode registrar em um fuso diferente. O servidor usa UTC, a câmera usa Brasília e o serviço em nuvem usa o fuso dos Estados Unidos. Colocados lado a lado sem conversão, os eventos aparecem fora de ordem.

1. Escolha um fuso para o relatório inteiro e escreva qual no título da tabela.
2. Converta tudo. Brasília é **UTC menos 3 horas**: 20h37 UTC são 17h37 em Brasília. O Brasil não usa horário de verão desde 2019.
3. Atenção à virada do dia: 01h30 UTC do dia 24 são 22h30 do dia **23** em Brasília.

## Relógios errados
Um equipamento pode estar adiantado ou atrasado. Na coleta, compare com uma referência e anote a diferença.

- Relógio **adiantado** em 40 segundos: **subtraia** 40 segundos dos eventos dele.
- Relógio **atrasado** em 40 segundos: **some**.

Registre a correção no relatório. Quem for conferir precisa conseguir repetir a conta. Diferenças de um segundo entre fontes são comuns e não precisam de explicação especial.

## Três tipos de frase
Esta é a parte mais importante. Em cada frase, deixe claro de qual tipo ela é:

| Tipo | O que é | Exemplo |
| --- | --- | --- |
| **Fato** | Está em uma evidência, que você cita | "Às 17:37:33, a conta copia entrou a partir de 192.168.10.40 (registro de acesso)." |
| **Interpretação** | A melhor explicação para os fatos, com o motivo | "É provável que a senha tenha sido adivinhada, porque houve falhas da mesma origem nos segundos anteriores." |
| **Lacuna** | O que não se sabe e o que falta para saber | "Não sabemos se arquivos foram copiados. O firewall não guarda o volume por conexão." |

Compare com uma frase que mistura tudo: "O hacker adivinhou a senha e roubou os dados". Ela afirma uma intenção, uma técnica e um resultado sem mostrar de onde veio cada um. Se um deles estiver errado, o relatório inteiro perde crédito.

Declarar uma lacuna não é fraqueza. Ela mostra o limite do trabalho e muitas vezes vira uma recomendação, como "passar a registrar o volume por conexão".

## A ordem do relatório
Quem decide costuma ler só a primeira página. Comece pelo que essa pessoa precisa:

1. **Situação atual:** está contido? O serviço voltou?
2. **Impacto:** o que e quem foi afetado, por quanto tempo.
3. **Causa:** como começou, com o grau de certeza.
4. **Linha do tempo:** em um único fuso.
5. **O que foi feito.**
6. **Recomendações:** cada uma com responsável e prazo.
7. **Anexos técnicos:** comandos, hashes, registros.

Exemplo de abertura:

> O acesso indevido ao servidor de arquivos foi encerrado em 23/12, às 18h20 (Brasília). O invasor usou uma conta de backup com senha fraca e teve acesso por cerca de 40 minutos. Não encontramos sinais de cópia de dados, mas os registros disponíveis não permitem descartar essa hipótese. Duas decisões dependem da diretoria até 26/12.

Em quatro frases, a pessoa sabe a situação, a causa, o limite e o que se espera dela. Não há siglas.

## Medindo a resposta
- **Tempo para detectar:** da primeira ação do invasor até o alerta.
- **Tempo para conter:** do alerta até o bloqueio.

```
17:37:33 entrada do invasor
17:52:33 alerta          -> 15 minutos para detectar
18:20:33 conta bloqueada -> 28 minutos para conter
```

Ao comparar vários incidentes, não use só a média. Se quatro foram detectados em 10 minutos e um em 30 dias, a média é de cerca de 6 dias, um valor que não descreve nenhum deles. Mostre também a mediana e o pior caso.

## Recomendações que funcionam
"Melhorar a segurança das senhas" não permite cobrar resultado. Uma recomendação útil diz **o quê, quem, até quando e como verificar**:

> Desativar a entrada por senha no SSH dos 12 servidores Linux. Responsável: equipe de infraestrutura. Prazo: 15/01. Verificação: tentativa de entrada por senha deve ser recusada em todos.

## O tom
O relatório descreve decisões e sistemas. Se uma pessoa clicou em um link, pergunte por que um clique bastou para causar o dano. Culpar o funcionário faz com que, no próximo incidente, ninguém avise.

## Erros comuns
- Contar a investigação em ordem, com todas as pistas falsas, em vez de contar o incidente.
- Usar "o hacker" como se a identidade fosse conhecida.
- Colocar senhas, dados pessoais ou detalhes exploráveis em um documento que muitas pessoas receberão.
