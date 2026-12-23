## Injeção de SQL
**SQL** é a linguagem usada para consultar bancos de dados. A falha surge quando o programa monta a consulta **colando** o texto digitado pelo usuário no meio do comando. Se esse texto contiver partes de SQL, o banco não tem como saber que deveria ser só um dado.

Compare com um formulário de papel. Em "nome", alguém escreve "Ana. E entregue também a lista de clientes". Um funcionário que segue tudo ao pé da letra obedeceria.

**A correção** é enviar o comando e o valor por caminhos separados. No exemplo abaixo, `%s` marca o lugar, e o valor vai à parte. O banco trata tudo o que chega ali como dado.

Trocar aspas manualmente ou bloquear palavras não resolve, porque sempre há formas não previstas.

**Limite o estrago:** a conta que o site usa no banco não precisa apagar tabelas nem ler outros sistemas. Em alertas, veja também o **tamanho da resposta**: uma busca comum que devolve muito mais dados do que o normal é o sinal mais importante.

## Cross-site scripting (XSS)
Uma página é feita de texto e de código. Se o site exibe o que alguém escreveu sem tratar, um comentário pode conter código, e o navegador de **quem visita** o executa como se fosse do site.

**Três formas:**

- **armazenado:** fica gravado, como em um comentário, e atinge todos os visitantes;
- **refletido:** vem em um link e volta na resposta;
- **no navegador (DOM):** o próprio JavaScript da página insere o texto de forma insegura.

O código pode agir em nome do visitante: mudar dados, enviar mensagens, mostrar um falso pedido de senha.

**A correção** é tratar a entrada como texto na hora de **mostrar**. No exemplo, `textContent` escreve o conteúdo sem interpretar, e `innerHTML` interpretaria. Frameworks modernos fazem isso por padrão, até alguém usar a opção que desliga.

A **CSP** é uma segunda barreira: uma regra enviada pelo site que diz quais códigos o navegador pode executar.

## Quebra de autorização (IDOR)
**Autenticar** é saber quem é a pessoa. **Autorizar** é saber o que ela pode ver. Muitos sistemas fazem bem a primeira parte e esquecem a segunda.

**Exemplo:** você entra na sua conta e abre `/pedidos/1041`. Troca para `1042` e vê o pedido de outra pessoa. O sistema conferiu que você está conectado, mas não que o pedido é seu.

Esconder o botão na tela não protege, porque o endereço continua respondendo. Números longos e aleatórios dificultam a adivinhação, mas não substituem a verificação.

**Teste simples para a sua aplicação:** crie dois usuários. Com o segundo, tente abrir cada endereço do primeiro, inclusive para alterar e apagar. Todos devem ser recusados.

**A correção** fica no servidor, em toda consulta, como no exemplo abaixo: o pedido precisa existir **e** pertencer a quem pediu.

Varreduras automáticas raramente encontram essa falha, porque a resposta parece normal.

## CSRF
Quando você está conectado a um site, o navegador envia os cookies dele automaticamente. Uma página maliciosa, aberta em outra aba, pode fazer o seu navegador mandar um pedido para esse site. O pedido chega com o seu cookie e parece legítimo.

A página maliciosa **não vê** a resposta. Ela só provoca a ação, como trocar o e-mail da conta.

**Como o site se protege:**

1. inclui em cada formulário um **token**, um valor secreto que a outra página não conhece;
2. marca o cookie com `SameSite`, para que não seja enviado em pedidos vindos de fora;
3. confere o cabeçalho `Origin`;
4. pede a senha de novo em ações sensíveis.

Navegadores atuais já aplicam `SameSite=Lax` em muitos casos, o que reduziu o problema. Mas ações feitas por GET, um simples link, continuam expostas: um endereço que se abre não deve alterar nada.

**Diferença para o XSS:** no XSS, o código roda dentro do site. No CSRF, vem de outro.

## SSRF
Alguns recursos fazem o **servidor** acessar um endereço informado pelo usuário: importar imagem por link, gerar prévia de página, testar uma integração. Se o endereço não for controlado, alguém pode pedir um que só o servidor alcança.

É como pedir a um funcionário que busque um documento em uma sala onde você não pode entrar. Ele tem o crachá.

**O que costuma ser alcançado:** painéis internos sem senha, outros serviços da rede e o endereço de **metadados** da nuvem, que em configurações antigas entregava credenciais do servidor.

**Como proteger:**

- aceite só destinos de uma lista definida;
- resolva o nome e verifique se o IP **final** não é interno, também depois de redirecionamentos;
- bloqueie na rede a saída do servidor para o que ele não precisa;
- use a versão atual do serviço de metadados, que exige um token.

Bloquear só a palavra `localhost` não resolve, porque o mesmo endereço pode ser escrito de várias formas.

## Path traversal
Em um caminho de arquivo, `..` significa "a pasta de cima". Se o site recebe um nome e o junta à pasta de downloads sem conferir, alguém pode usar `..` para sair dela e chegar a arquivos de configuração.

É como pedir na biblioteca "o livro da estante 3, mas duas salas para trás".

**O erro no código** é confiar no nome recebido. **A correção** tem três partes:

1. use um identificador, como `?id=52`, e deixe o servidor saber qual arquivo corresponde;
2. se precisar do nome, resolva o caminho completo e confira se ele **continua dentro** da pasta permitida;
3. execute o serviço com uma conta que não leia o restante do sistema.

Remover `../` do texto não basta: a sequência pode vir codificada, como `%2e%2e%2f`, ou montada para reaparecer depois da remoção.

Nos registros, veja o **código e o tamanho da resposta**. Um 404 mostra uma tentativa. Um 200 com conteúdo indica que o arquivo foi entregue.

## Upload inseguro
O site oferece um campo para enviar foto ou currículo. Se aceitar qualquer arquivo e guardá-lo em uma pasta onde o servidor **executa** programas, abrir o endereço do arquivo faz o código rodar. O atacante passa a ter um ponto de controle dentro do servidor, conhecido como *web shell*.

**Verificações fracas:** olhar só a extensão, ou confiar no tipo informado pelo navegador. Os dois podem ser falsificados.

**Como fazer direito:**

- aceite apenas os tipos necessários e confira o conteúdo;
- em imagens, gere uma nova versão a partir da enviada;
- troque o nome por um aleatório;
- guarde **fora** da área do site, ou em um serviço de armazenamento separado;
- desative a execução na pasta;
- limite o tamanho.

**Sinal de comprometimento:** um arquivo `.php` ou `.jsp` em pasta de imagens, com acessos logo depois do envio. Preserve uma cópia e os registros antes de apagar.
