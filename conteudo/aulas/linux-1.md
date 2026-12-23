## Do que trata esta aula
O Linux está na maior parte dos servidores da internet, nos celulares Android e em muitos equipamentos. Nele, quase tudo é tratado como arquivo, e cada arquivo tem regras de quem pode ler, alterar e executar. Entender essas regras permite descobrir por que um acesso foi negado e, principalmente, encontrar permissões que dão poder demais.

## Usuários, grupos e root
- **Usuário:** cada pessoa ou serviço tem uma conta. O programa do site, por exemplo, roda com uma conta própria e limitada.
- **Grupo:** reúne contas que precisam do mesmo acesso, como `financeiro`.
- **root:** a conta de administração. Em regra, as permissões comuns não a impedem.

Para ver quem você é e de quais grupos participa:

```
$ id
uid=1001(paula) gid=1001(paula) groups=1001(paula),1005(financeiro)
```

## Como ler uma permissão
O comando `ls -l` mostra os detalhes:

```
-rw-r-----  1 paula financeiro  2048 dez 23 10:00 folha.csv
```

O primeiro bloco tem dez caracteres:

- o **primeiro** diz o tipo: `-` é arquivo, `d` é pasta;
- os **três seguintes**, `rw-`, são do **dono** (paula);
- os **três seguintes**, `r--`, são do **grupo** (financeiro);
- os **três últimos**, `---`, são dos **outros**.

Portanto, Paula lê e altera, o grupo financeiro lê, e os demais não têm acesso.

| Letra | Valor | Em um arquivo | Em uma pasta |
| --- | --- | --- | --- |
| r | 4 | Ler o conteúdo | Listar os nomes |
| w | 2 | Alterar o conteúdo | Criar, apagar e renomear (junto com o x) |
| x | 1 | Executar como programa | Entrar e alcançar o que há dentro |

## Os números 640, 755 e 777
Cada conjunto vira a soma dos seus valores:

```
rw-  r--  ---
4+2   4    0    = 640
```

- **640:** dono lê e altera, grupo lê, outros nada.
- **755:** dono faz tudo, os demais leem e executam. Comum em programas.
- **777:** todos podem tudo. Quase nunca é a solução correta.

Para alterar: `chmod 640 folha.csv`. Para trocar dono e grupo: `chown paula:financeiro folha.csv`.

## A ordem da verificação
O sistema testa **dono, depois grupo, depois outros**, e usa o **primeiro** que servir. Um efeito curioso: se o dono tem `---` e os outros têm `r--`, o dono não consegue ler, embora os outros consigam. O dono pode mudar a permissão, mas até lá o acesso é negado.

## A pasta decide quem apaga
Uma pasta guarda a lista de nomes que estão nela. Apagar um arquivo é retirar um nome dessa lista. Por isso, quem pode escrever na pasta consegue apagar um arquivo **mesmo sem poder lê-lo**.

Pense em uma caixa de correio coletiva: você não consegue abrir o envelope lacrado do vizinho, mas, se tem acesso à caixa, pode jogá-lo fora.

A pasta `/tmp` é usada por todos os programas, então todos escrevem nela. Para evitar que um apague o que é do outro, ela tem o **sticky bit**, um `t` no fim da permissão (`drwxrwxrwt`). Com ele, só o dono do arquivo, o dono da pasta ou o root apagam.

## SUID: executar com o poder de outra conta
Normalmente, um programa roda com as permissões de quem o iniciou. Com o bit **SUID**, um `s` no lugar do `x` do dono, ele roda com as permissões do **dono do arquivo**.

Existe um motivo legítimo. As senhas ficam em `/etc/shadow`, que usuários comuns não podem alterar. Mas cada um precisa trocar a própria senha. O programa `passwd` pertence ao root e tem SUID, então faz essa alteração de forma controlada.

O risco aparece quando um programa **inesperado** tem SUID de root. Se ele permitir abrir outros programas, qualquer usuário vira administrador. Para listar os arquivos com SUID em um servidor seu:

```
find / -perm -4000 -type f 2>/dev/null
```

Compare o resultado com uma instalação limpa do mesmo sistema. O que for diferente precisa de explicação.

## O cruzamento mais perigoso
Procure esta combinação: um arquivo que **muita gente pode alterar** e que **uma conta poderosa executa**.

Exemplo: um script de backup com permissão 777, executado pelo root de hora em hora. Qualquer usuário pode acrescentar uma linha nele. Na próxima hora, o root executa essa linha.

A correção é retirar a escrita dos demais, tanto no arquivo quanto na **pasta** em que ele está. Se a pasta continuar aberta, alguém pode apagar o script e criar outro com o mesmo nome.

## Erros comuns
- Usar `chmod 777` para "resolver" um erro. O erro some, e a proteção também. Descubra qual conta precisa de acesso e use um grupo.
- Conferir o arquivo e esquecer a pasta.
- Trabalhar sempre como root. Um erro de digitação passa a atingir o sistema inteiro.

## Como praticar
Em uma máquina virtual ou no seu computador, crie uma pasta e um arquivo, mude as permissões e tente acessá-lo com outra conta. Anote a mensagem de cada tentativa e explique por que ela apareceu.
