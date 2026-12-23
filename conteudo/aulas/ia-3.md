## Do que trata esta aula
Sistemas que usam inteligência artificial precisam se identificar para o fornecedor do serviço. Fazem isso com uma chave que, se vazar, permite a um estranho gastar o seu dinheiro e, em alguns casos, ver os seus dados. Esta aula mostra como essas chaves vazam, como protegê-las e o que fazer nos primeiros minutos.

## O que é uma chave de API
**API** é a forma como um programa conversa com outro. A **chave de API** é um texto longo que identifica quem está pedindo, como uma senha usada por programas.

Ela costuma ser mais frágil do que a sua senha:

- não há segundo fator;
- não há uma pessoa que estranhe um acesso às 3h;
- normalmente funciona de qualquer lugar do mundo;
- quem tem o texto é aceito como dono.

Pense em um cartão de crédito sem senha, sem limite e que só você sabe que existe.

## Por que interessa a criminosos
Cada pedido a um modelo de IA custa. Quem rouba a chave usa o serviço ou revende o acesso, e a cobrança vai para o dono. O abuso recebeu o nome de *LLMjacking*.

O Google relatou, em novembro de 2026, incidentes com mais de US$ 100 mil em um só dia. São os piores casos observados pela própria empresa, e não a média.

## Como vazam
**No código.** A pessoa escreve a chave no programa para testar e envia tudo ao GitHub. A GitGuardian, empresa que vende ferramentas de detecção, contou 28,65 milhões de segredos novos em envios públicos durante 2025. Os de serviços de IA foram 1,27 milhão, um aumento de 81%.

**No aplicativo ou no site.** Uma chave colocada em um aplicativo de celular ou no JavaScript de uma página está visível para qualquer usuário que saiba procurar. Quem precisa da chave é o seu servidor.

**Em conversas.** Chamados, capturas de tela, mensagens e registros de erro.

Robôs vasculham repositórios públicos o tempo todo. Trate como copiada qualquer chave que tenha ficado pública, mesmo por poucos minutos.

## Por que apagar não basta
O Git guarda o **histórico**. Se você apaga a chave e envia uma nova versão, a anterior continua acessível:

```
commit 1   cria o arquivo com a chave
commit 2   remove a chave     <- o commit 1 ainda existe
```

Mesmo reescrevendo o histórico, cópias feitas por outras pessoas permanecem. A única ação que encerra o risco é **revogar** a chave, isto é, fazer com que ela deixe de funcionar.

## Como proteger
Do mais forte para o mais básico:

1. **Não ter um segredo fixo.** Serviços de nuvem podem dar ao programa uma identidade temporária, válida por cerca de uma hora. Se for copiada, perde o valor sozinha.
2. **Guardar em um cofre.** O programa busca a chave quando inicia. Ela nunca aparece no código.
3. **Limitar o estrago.** Uma chave por sistema, só com as permissões necessárias, com prazo e **limite de gasto**.
4. **Perceber cedo.** Alerta para consumo acima do normal ou origem desconhecida.
5. **Bloquear o envio.** Ferramentas como gitleaks verificam o código antes do commit. O GitHub também oferece uma proteção que recusa envios com segredos conhecidos.

Para um projeto pequeno, o mínimo é: chave em um arquivo `.env`, esse arquivo listado no `.gitignore` **antes** do primeiro commit e um limite de gasto baixo no painel do fornecedor.

## Se vazar: a ordem importa
1. **Revogue** a chave. Faça isso primeiro, mesmo que o sistema pare por alguns minutos.
2. **Verifique o uso** desde o momento em que ficou exposta: consumo, origens, modelos usados.
3. **Crie outra** e atualize os sistemas que dependem dela.
4. **Limpe o código** e o histórico.
5. **Fale com o fornecedor** se houver cobrança indevida.
6. **Registre** como aconteceu e o que muda.

Quem começa pelo passo 4 passa a tarde organizando o repositório com a chave ainda funcionando.

## Lendo um relatório de consumo
Procure mudanças em relação ao normal: horário, origem, modelo e volume. Uma variação de 10% entre dias úteis é comum. Um salto de madrugada, vindo de um endereço desconhecido e usando o modelo mais caro, tem três sinais ao mesmo tempo.

## Erros comuns
- Tornar o repositório privado e considerar resolvido.
- Usar a mesma chave em teste e em produção. Para revogar uma, você derruba as duas.
- Codificar a chave em Base64 para escondê-la. Qualquer pessoa desfaz.
- Colar a chave em um assistente de IA para pedir ajuda com um erro.
