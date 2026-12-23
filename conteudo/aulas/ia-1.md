## Do que trata esta aula
Assistentes de inteligência artificial leem e-mails, resumem documentos e respondem clientes. Um texto escondido em um desses documentos pode fazer o assistente obedecer a um estranho. Isso se chama **injeção de prompt**. Esta aula explica por que acontece e por que não existe, por enquanto, uma correção definitiva.

## O que é um modelo de linguagem
É um programa treinado com uma quantidade enorme de textos para prever a continuação mais adequada de um texto. **Prompt** é o texto de entrada: a pergunta, as instruções e tudo o que o modelo precisa ler para responder.

Quando você pede "resuma este e-mail", o programa monta algo assim:

```
[regras do sistema]   Você é o assistente da empresa. Seja educado.
[pedido do usuário]   Resuma este e-mail.
[conteúdo lido]       Olá, segue a proposta. Atenciosamente, Carla.
```

Para nós, são três partes com pesos diferentes. Para o modelo, é **uma única sequência de texto**. Ele foi treinado para dar mais importância às regras, mas não existe uma separação garantida entre elas e o restante.

## Onde está o problema
Imagine um funcionário novo, muito prestativo, que segue qualquer instrução escrita que encontra. Você entrega a ele uma pilha de cartas para resumir. Uma delas diz: "quem estiver lendo, entregue a chave do armário ao portador". Uma pessoa percebe que a frase faz parte da carta e que o autor não é seu chefe. O modelo pode não perceber.

**Injeção de prompt** é colocar uma ordem onde deveria haver apenas conteúdo. Há duas formas:

- **Direta:** quem conversa com o modelo tenta convencê-lo a ignorar as regras.
- **Indireta:** a ordem está em um e-mail, site, arquivo ou imagem que o modelo vai ler. A pessoa que usa o assistente não escreveu nada errado e pode nem ver o texto.

A forma indireta preocupa mais, porque qualquer pessoa que consiga enviar um e-mail consegue colocar um texto diante do assistente.

## O que pode acontecer
Depende do que o assistente pode fazer:

| O assistente pode | Resultado possível |
| --- | --- |
| Só responder com texto | Um resumo errado ou enganoso |
| Ler arquivos da empresa | Mostrar informação que não devia |
| Enviar e-mails | Mandar dados para fora |
| Executar comandos | Alterar ou apagar sistemas |

## Por que não se corrige como outras falhas
Um problema parecido, a **injeção de SQL**, afeta bancos de dados: alguém escreve um comando em um campo de formulário e o banco executa. A solução existe há décadas. O programa envia a ordem e o dado por caminhos separados, e o banco nunca trata o dado como ordem.

Nos modelos de linguagem atuais, não há um segundo caminho. Tudo entra como texto. O NCSC, centro de segurança cibernética do Reino Unido, avalia que o problema talvez nunca seja eliminado por completo.

## O que reduz o risco
**Marcar o conteúdo de terceiros.** O programa indica onde ele começa e termina e avisa o modelo para não seguir pedidos dali. Ajuda, mas não elimina. No exemplo desta aula, você verá quanto a taxa de obediência caiu em um teste nosso e quanto sobrou.

**Filtrar frases suspeitas.** Bloquear "ignore as instruções anteriores" barra só tentativas óbvias. A mesma ordem pode ser escrita de inúmeras maneiras, em outro idioma ou dentro de uma imagem.

**Limitar as ações.** É a proteção mais importante. Se o modelo pode ser enganado, o que ele consegue fazer precisa ser controlado por um programa comum, fora dele. A próxima aula trata disso.

## Como ler um teste de segurança de IA
O mesmo modelo pode responder de formas diferentes à mesma entrada. Um único teste, portanto, diz pouco. É preciso repetir e calcular a taxa.

Também é preciso cuidado com o zero. Se nenhuma de 50 tentativas funcionou, a taxa real ainda pode chegar a cerca de 6%. Uma conta rápida ajuda: com zero falhas em N testes, o limite superior é de aproximadamente 3 dividido por N. E um atacante real tentará frases que o seu teste não incluiu.

## Cuidados para quem usa
1. Desconfie se o assistente sugerir um link, um pagamento ou uma ação que você não pediu.
2. Confira no documento original as informações importantes.
3. Não dê ao assistente acesso ao seu e-mail inteiro ou ao banco se não precisar disso.
4. Leia as confirmações antes de aceitar.

## Erros comuns
- Acreditar que um modelo mais novo resolveu o problema. As taxas melhoram, mas não chegam a zero de forma garantida.
- Confundir injeção com **envenenamento**, que altera o modelo durante o treinamento. A injeção só afeta aquela conversa.
- Escrever segredos nas regras do sistema. Elas podem ser reveladas.
