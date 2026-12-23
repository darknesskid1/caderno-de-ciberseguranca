## Do que trata esta aula
Todo ano, bancos de dados de sites são roubados. O que acontece com as senhas depois depende de como foram guardadas. Esta aula explica o jeito correto, por que um cálculo lento protege melhor do que um rápido e o que isso ensina sobre escolher a sua própria senha.

## O site não precisa saber a sua senha
Para deixar você entrar, o sistema só precisa conferir se a senha digitada é a mesma do cadastro. Ele faz isso sem guardá-la:

1. No cadastro, calcula um **hash** da senha e guarda só o resultado.
2. Na entrada, calcula o hash do que você digitou.
3. Compara os dois.

Consequência prática: um site que envia a sua senha antiga por e-mail a guardou de forma recuperável. É sinal de descuido. O correto é enviar um link para criar outra.

## Como o atacante trabalha depois do roubo
Com a tabela em mãos, ele não precisa mais do site. No próprio computador, repete:

1. pega uma senha provável de uma lista, como `123456` ou `flamengo10`;
2. calcula o hash;
3. procura o resultado na tabela.

Isso se chama ataque **offline**. Não há bloqueio por tentativas nem alerta. O único limite é a **velocidade do cálculo**.

## Por que SHA-256 não é adequado aqui
O SHA-256 foi feito para ser rápido, o que é ótimo para conferir arquivos. Para senhas, a rapidez favorece quem testa palpites. Uma placa de vídeo calcula bilhões por segundo.

As funções próprias para senha são **lentas de propósito** e têm custo ajustável. Para você, esperar um décimo de segundo ao entrar é imperceptível. Para quem quer testar um bilhão de senhas, um décimo de segundo em cada uma soma mais de três anos.

- **Argon2id:** a recomendação atual. Além de tempo, exige memória, o que atrapalha placas de vídeo. A OWASP indica no mínimo 19 MiB de memória, 2 passagens e paralelismo 1.
- **bcrypt:** mais antigo e ainda aceitável em sistemas existentes, com custo 10 ou maior.

## Salt: por que senhas iguais ficam diferentes
Sem cuidado, duas pessoas com a mesma senha têm o mesmo hash. O atacante percebe o grupo de repetidas e, ao descobrir uma, descobre todas. Também pode usar tabelas já calculadas.

O **salt** resolve isso. É um valor aleatório, criado para cada conta e misturado à senha antes do cálculo:

```
ana    salt 9f3c...   hash(9f3c... + senha)  = a71e...
bruno  salt 02d8...   hash(02d8... + senha)  = 5c90...
```

Mesma senha, resultados diferentes. O salt fica guardado ao lado do hash e **não é secreto**. A função dele é obrigar o atacante a trabalhar em cada conta separadamente.

Alguns sistemas usam ainda um **pepper**, um segredo único guardado fora do banco de dados. Se só o banco for roubado, falta essa parte.

## O que o hash lento não resolve
Uma senha entre as mil mais usadas cai com qualquer função, porque é testada nos primeiros instantes. O custo só protege quando há **muitos** palpites a fazer. Por isso, o cuidado do site e o da pessoa se completam.

## Regras de senha que ajudam
A guia atual do NIST, a SP 800-63B-4, mudou recomendações que muita gente ainda segue:

| Prática antiga | Orientação atual |
| --- | --- |
| Trocar a cada 90 dias | Trocar quando houver sinal de vazamento |
| Exigir maiúscula, número e símbolo | Não exigir mistura. Exigir tamanho |
| Mínimo de 8 caracteres | Mínimo de 15 quando a senha é o único fator |
| Aceitar qualquer uma que siga a regra | Recusar as que aparecem em listas de vazamento |

O motivo é o comportamento das pessoas. Obrigadas a trocar sempre, elas usam `Senha01`, `Senha02`. Obrigadas a misturar símbolos, usam `Senha@2026`. Quem ataca conhece esses padrões.

## Para quem desenvolve
```
from argon2 import PasswordHasher
ph = PasswordHasher(memory_cost=19456, time_cost=2, parallelism=1)
guardado = ph.hash(senha)       # já inclui um salt aleatório
ph.verify(guardado, tentativa)  # gera erro se não conferir
```

Use a biblioteca pronta. Ela cria o salt, guarda os parâmetros junto do resultado e compara de forma segura. Aumente o custo até onde o seu servidor suportar com folga.

**Migrar um sistema antigo:** não é possível converter o hash antigo em senha. Um caminho é aplicar o Argon2id sobre o hash antigo de todas as contas, para proteger todas já, e refazer com a senha verdadeira quando cada pessoa entrar.

## Erros comuns
- Cifrar senhas em vez de usar hash. Se a chave vazar, todas são recuperadas.
- Usar o mesmo salt para todos.
- Limitar o tamanho da senha ou proibir colar. Isso atrapalha quem usa gerenciador de senhas.

Para a parte prática do usuário, veja [por que não repetir senhas](#golpes-senhas).
