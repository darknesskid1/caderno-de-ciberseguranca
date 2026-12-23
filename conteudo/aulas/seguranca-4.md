## Do que trata esta aula
Nenhuma proteção acerta sempre. Pessoas clicam, programas têm falhas, senhas vazam. Esta aula trata de duas ideias que partem disso: dar a cada conta só o acesso necessário e combinar proteções diferentes, para que um erro isolado não se transforme em desastre.

## Privilégio mínimo
**Privilégio** é o que uma conta pode fazer. **Privilégio mínimo** é a regra de conceder só o que a tarefa exige, e só pelo tempo necessário.

No cotidiano: você entrega ao manobrista a chave do carro, e não o chaveiro com a chave de casa. Não é desconfiança. É limitar o que pode dar errado.

Quando um criminoso toma uma conta, ele recebe os poderes dela. Se a conta do atendimento só consulta pedidos, o estrago é ler pedidos. Se ela também administra o servidor, o estrago é a empresa inteira.

### Por que os acessos se acumulam
Uma pessoa entra no atendimento e recebe acesso ao cadastro. Muda para o financeiro e recebe acesso aos pagamentos. Ninguém retira o anterior, porque nada parou de funcionar. Depois de alguns anos, ela pode fazer coisas que o cargo atual não pede.

A solução é a **revisão periódica**: listar o que cada conta pode, comparar com o que ela usou nos últimos meses e retirar a diferença. Contas de ex-funcionários e de fornecedores antigos são as primeiras a procurar.

### Como aplicar no computador de casa
Use uma conta comum no dia a dia e outra, de administrador, só para instalar programas. Se você abrir um arquivo malicioso na conta comum, ele encontra mais barreiras para alterar o sistema.

## Defesa em profundidade
É o uso de várias camadas de proteção, de tipos diferentes. Uma casa pode ter portão, fechadura, alarme e seguro. Cada um age em um momento distinto, e nenhum precisa ser perfeito.

| Momento | O que a camada faz | Exemplos |
| --- | --- | --- |
| Antes | Evita que o problema comece | Filtro de e-mail, atualizações, treinamento |
| Durante | Limita o avanço | Segundo fator, permissão mínima, rede separada |
| Depois | Descobre e recupera | Monitoramento, plano de resposta, backup testado |

### As camadas precisam ser diferentes
Dois antivírus parecem duas camadas. Mas os dois procuram arquivos maliciosos de modo parecido, e um arquivo novo pode passar por ambos. Um antivírus mais uma permissão restrita são camadas de fato diferentes: se o arquivo passar pelo primeiro, ainda encontra um limite de outra natureza.

Pergunte sobre cada par de camadas: **o mesmo erro derruba as duas?** Se sim, elas contam como uma.

### Fazendo a conta
Considere 100 e-mails falsos, com números escolhidos só para ilustrar:

```
100 e-mails falsos
  filtro barra 90%              -> chegam 10
  1 em cada 10 pessoas digita   -> 1 senha entregue
  segundo fator resistente      -> 0 contas invadidas
```

Nenhuma camada isolada resolveu. Juntas, resolveram neste exemplo. A multiplicação só é válida quando as falhas são independentes. Se um mesmo ataque desliga duas camadas, a conta real é pior.

## Separação de funções
É uma aplicação das duas ideias a processos com pessoas: quem cadastra um fornecedor não é quem aprova o pagamento. Uma pessoa enganada por um golpista, ou mal-intencionada, não consegue concluir a fraude sozinha.

Em equipe pequena, onde não há gente para dividir, uma alternativa é exigir confirmação por outro canal para mudança de dados bancários e revisar os pagamentos no fim do mês.

## Acesso temporário
Um fornecedor precisa entrar no servidor por dois dias. O caminho cuidadoso:

1. conta própria para ele, nunca emprestada, para que o registro mostre quem fez o quê;
2. permissão só no servidor necessário;
3. data de expiração definida na criação;
4. segundo fator;
5. registro das ações.

A expiração automática importa porque a remoção manual costuma ser esquecida.

## Erros comuns
- Dar acesso de administrador "para não dar problema" e deixar para ajustar depois.
- Usar uma conta compartilhada pela equipe. Quando algo acontece, não há como saber quem foi.
- Contar o treinamento como única camada. Pessoas bem treinadas também erram, principalmente com pressa.
- Ter backup e nunca testar a recuperação.

## Como aplicar
Escolha uma conta importante sua. Escreva o que aconteceria se a senha dela vazasse hoje e quais camadas ainda protegeriam você. Se a resposta for "nenhuma", ative a [verificação em duas etapas](#golpes-duas-etapas) nela.
