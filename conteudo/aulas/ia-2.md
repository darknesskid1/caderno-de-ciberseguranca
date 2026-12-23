## Do que trata esta aula
A aula anterior mostrou que um modelo pode ser enganado. Esta parte daí e pergunta: quando isso acontecer, qual será o estrago? A resposta depende das permissões, e elas são uma decisão de quem monta o sistema.

## De conversa para ação
Um modelo de linguagem, sozinho, só produz texto. Para agir, ele é ligado a **ferramentas**: funções que buscam arquivos, enviam e-mails ou consultam sistemas. Funciona assim:

1. o modelo escreve um pedido, como "ler o arquivo fornecedores.xlsx";
2. um **programa comum** recebe esse pedido;
3. o programa executa e devolve o resultado ao modelo.

O passo 2 é onde a proteção precisa ficar. O programa pode verificar cada pedido com regras fixas, que um texto não consegue convencer a mudar. Um sistema que usa ferramentas em várias etapas costuma ser chamado de **agente**.

## O intermediário confuso
Suponha que você peça ao porteiro para abrir uma sala. Você não tem a chave, e ele tem. Se ele abrir sem conferir se você está autorizado, você usou o acesso **dele**.

O assistente costuma usar uma conta de serviço com acesso a muitas coisas. Quem consegue lhe dar uma ordem, inclusive por um e-mail, usa esse acesso emprestado. O nome técnico é *confused deputy*, e o problema existe em programas desde muito antes da IA.

## A regra do acesso mais baixo
A orientação do NCSC britânico é: quando o modelo processa conteúdo de um terceiro, os privilégios dele devem cair para os desse terceiro.

Exemplo: um estranho manda um e-mail. Ele poderia pedir a lista de fornecedores da empresa? Não. Então o assistente, depois de ler o e-mail dele, também não pode buscar essa lista **naquela tarefa**.

Muitas equipes se perguntam se três condições aparecem juntas:

1. o assistente lê conteúdo de fora;
2. tem acesso a dados privados;
3. pode enviar algo para fora.

Com as três, uma ordem escondida pode levar dados embora. Retirar qualquer uma interrompe o caminho.

## Quatro controles fora do modelo
| Controle | O que faz | O que evita |
| --- | --- | --- |
| Ferramentas mínimas | Só as necessárias à tarefa | Um resumidor que consegue enviar e-mail |
| Permissão de quem pede | Usa o acesso do usuário, e não o de uma conta geral | Ver mais do que a pessoa poderia |
| Confirmação humana | Antes de enviar, pagar ou apagar | Ação sem volta e sem ninguém ver |
| Registro | Anota cada pedido, inclusive os negados | Incidente sem rastro |

Os pedidos **negados** são especialmente úteis. Um assistente de resumos que tenta enviar arquivos três vezes seguidas indica que algo o está orientando.

## Uma confirmação que funciona
Compare as duas telas:

> O assistente quer enviar um e-mail. Permitir?

> Enviar para: contato@dominio-externo.example (**fora da empresa**)
> Anexo: fornecedores.xlsx
> Este pedido surgiu ao ler: e-mail de "Suporte", recebido hoje às 9h12

Na primeira, a pessoa aprova por hábito. Na segunda, consegue perceber o problema. Peça confirmação só para o que importa: se aparecer a cada minuto, ninguém lê.

## Um caso real
Em 2025, pesquisadores demonstraram que um e-mail podia fazer o Microsoft 365 Copilot revelar dados internos **sem que a vítima clicasse em nada**. A falha recebeu o identificador CVE-2025-32711 e o nome EchoLeak. A Microsoft a corrigiu nos próprios servidores e informou não ter evidência de uso em ataques. O caso reúne as três condições listadas acima.

## Projetando um assistente, passo a passo
Tarefa: marcar reuniões internas.

1. **O que precisa ler?** A agenda de quem pede e os horários livres dos colegas, sem os assuntos.
2. **O que precisa fazer?** Criar eventos com convidados da empresa.
3. **O que não precisa?** Enviar e-mail para fora, ler arquivos, apagar eventos de outros.
4. **Pior caso, se for enganado:** uma reunião indevida, visível e fácil de cancelar.
5. **O que registrar?** Quem pediu, o que foi criado e o que foi negado.

Se o pior caso for inaceitável, volte ao item 2 e reduza.

## Usuários com muito acesso
Usar a permissão da pessoa é bom, mas não resolve quando ela pode ver quase tudo, como uma diretora ou um administrador. Para esses casos, separe as tarefas: o assistente que lê e-mails de fora não é o mesmo que consulta documentos sigilosos.

## Erros comuns
- Escrever nas regras "nunca envie dados para fora" e considerar isso um controle. É um pedido ao modelo, e não uma trava.
- Usar uma conta de administrador para "não dar erro".
- Liberar uma ferramenta de propósito geral, como executar qualquer comando, quando bastaria uma específica.
