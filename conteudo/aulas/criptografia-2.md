## Do que trata esta aula
Como saber se um arquivo baixado é igual ao original, sem comparar byte por byte? Como um sistema confere que uma mensagem não foi alterada? A resposta passa pela função de **hash**. Esta aula explica o que ela faz, o que ela prova e o que ela não prova.

## A ideia
Uma função de hash recebe qualquer quantidade de dados e devolve um **resumo** de tamanho fixo. O SHA-256, o mais comum, devolve sempre 256 bits, escritos como 64 caracteres:

```
$ printf 'gato' | sha256sum
$ printf 'Gato' | sha256sum
```

Execute os dois comandos em um Linux ou Mac (no Mac, use `shasum -a 256`). A diferença é só uma letra maiúscula, e os resumos não se parecem em nada.

A comparação usual é com a **impressão digital**: pequena perto da pessoa inteira, mas suficiente para reconhecê-la. E, como ela, não permite reconstruir a pessoa.

## Propriedades
1. **Mesma entrada, mesma saída.** Em qualquer computador, hoje ou daqui a dez anos.
2. **Não tem volta.** A partir do resumo, não há cálculo que devolva o original. O que se pode fazer é **testar palpites**: calcular o hash de várias entradas prováveis e comparar. Se o original é um número de quatro dígitos, isso leva um instante.
3. **Qualquer mudança altera tudo.** Trocar um caractere muda, em média, metade dos bits. É o **efeito avalanche**.
4. **Não se encontram duas entradas com o mesmo resumo.** Como o número de resumos é limitado, colisões existem em teoria. Em um bom algoritmo, ninguém consegue produzir uma na prática.

Os algoritmos **MD5** e **SHA-1** perderam a quarta propriedade: pesquisadores já criaram arquivos diferentes com o mesmo resumo. Não os use contra alguém mal-intencionado.

## Para que serve
- Conferir se um download chegou íntegro.
- Provar que uma evidência digital não mudou desde a coleta.
- Localizar arquivos repetidos.
- Identificar um programa malicioso em bases públicas.
- Guardar senhas, com funções próprias, que são assunto da próxima aula.

## Conferindo um arquivo
```
Windows (PowerShell):  Get-FileHash programa.exe
Linux:                 sha256sum programa.deb
Mac:                   shasum -a 256 programa.dmg
```

Compare o resultado inteiro com o publicado pelo fabricante. Conferir só o começo e o fim abre espaço para erro.

## O que o hash prova
Ele prova que **dois arquivos são iguais**. Não diz quem fez o arquivo nem se ele é seguro.

Imagine que um invasor controle o site do fabricante. Ele troca o programa e também o hash publicado ao lado. Você baixa, confere, e o resultado bate, porque os dois foram trocados. A conferência mostrou que você recebeu exatamente o que o invasor publicou.

Para o hash ajudar nesse caso, ele precisa vir por um **caminho diferente** do arquivo, ou estar acompanhado de uma **assinatura digital**, explicada na aula 4.

| Situação | O hash da mesma página ajuda? |
| --- | --- |
| Download corrompido por queda de conexão | Sim |
| Arquivo trocado em um site espelho, hash no site oficial | Sim |
| Site oficial invadido, arquivo e hash trocados | Não |

## HMAC: conferir também a origem
Considere uma loja que recebe pela internet o aviso "pedido 1041 pago". Qualquer pessoa pode enviar esse texto e calcular o hash dele. O hash simples não ajuda, porque não envolve segredo.

O **HMAC** mistura uma **chave secreta** no cálculo. A loja e o serviço de pagamento têm a mesma chave:

1. o serviço calcula o HMAC do aviso e envia os dois;
2. a loja recalcula com a chave dela;
3. se os valores são iguais, o aviso veio de quem tem a chave e não foi alterado.

Falta um cuidado: alguém pode capturar um aviso verdadeiro e reenviá-lo. Por isso, inclui-se data e um número único na mensagem, e a loja recusa repetidos.

O HMAC prova a origem entre os dois participantes. Como ambos têm a chave, ele não serve para provar a um terceiro qual dos dois enviou. Para isso existe a assinatura.

## Hash não é cifra
| | Cifra | Hash |
| --- | --- | --- |
| Tem volta? | Sim, com a chave | Não |
| Tamanho da saída | Parecido com o da entrada | Sempre o mesmo |
| Objetivo | Manter em segredo | Comparar e detectar mudança |

Quando alguém diz que "descriptografou um hash", na verdade testou palpites até um deles coincidir.

## Erros comuns
- Incluir uma quebra de linha sem perceber. `echo gato` acrescenta uma, e `printf gato` não. Os resumos ficam diferentes.
- Usar hash para esconder CPF ou telefone. Há poucos valores possíveis, e um computador testa todos.
- Comparar resumos de algoritmos diferentes. Um SHA-256 tem 64 caracteres, um SHA-1 tem 40 e um MD5 tem 32.
