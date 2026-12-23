# Caderno de Cibersegurança

Site em português sobre cibersegurança, do golpe do dia a dia à resposta a incidentes: https://darknesskid1.github.io/caderno-de-ciberseguranca/

Estático, sem cadastro ou cookie. Depois de mudar um arquivo `.js`, `.css` ou o `index.html`, rode `./versao.sh`. Os textos em `conteudo/` não precisam disso. A única consulta a terceiros é ao GeoJS, e só quando a pessoa clica em “Localizar pelo meu IP”. Para testar, rode `python3 -m http.server` na pasta e abra `http://localhost:8000`.

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Estrutura das páginas e política de segurança (CSP) |
| `style.css` | Visual tirado das placas de circuito das conferências hacker: preto fosco, verde de fósforo nos destaques, ciano nos links, âmbar nos contatos e brasa só para urgência |
| `placa.js` | Trilhas de circuito desenhadas por código e conector do início |
| `oficina.js` | Oficina: desmonte de golpe, apito de 2600 Hz, raio-x de foto, caça às bandeiras e história |
| `sala-dos-fundos/`, `robots.txt` | Parte da caça às bandeiras |
| `caminhos.js` | Organização do site (menu, passos, próximo passo), canais oficiais, delegacias por estado e treino de links |
| `globo.js` | Globo do início e da página Seu rastro |
| `mundo.js` | Terra firme (Natural Earth) e fusos horários (IANA), em domínio público |
| `app.js` | Navegação, busca, trilha, treino e simulações |
| `captura.js` | Captura de rede do aquecimento, na página Estudar |
| `conteudo/` | Textos longos (golpes, proteção, aulas, técnicas e glossário), um por arquivo. Guia de edição em [conteudo/README.md](conteudo/README.md) |
| `comece.js` | Socorro e caminho Proteger-se: emergências, mensagens, temas, tarefas e palavras |
| `ia.js` | Página Voz e vídeo falsos (`#ia`): caso interativo, três telas, folha de combinado, casos reais e estudos |
| `fundamentos.js` | Início da trilha. Os módulos entram pelos arquivos seguintes |
| `base.js` | Módulo Segurança da informação, no mesmo formato de `redes.js` |
| `redes.js` | Módulo Redes no formato aprofundado: mecanismo, exemplo resolvido, exercícios com retorno, fontes e avaliação |
| `linux.js` | Módulo Linux, no mesmo formato |
| `cripto.js` | Módulo Criptografia, no mesmo formato. Usa `laboratorio/assinatura/` |
| `defesa.js` | Módulo Defesa e monitoramento, no mesmo formato. Usa os alertas de `laboratorio/regras.py` |
| `windows.js` | Módulo Windows, no mesmo formato. Eventos do projeto Security Datasets, licença MIT |
| `modelos.js` | Módulo Segurança de IA, no mesmo formato |
| `laboratorio/` | Material das aulas para baixar: capturas de rede, registros de servidor, respostas do teste de injeção de prompt e o programa `portao.py`. Tudo com dados fictícios |
| `casos.js` | Simulações |
| `manual.js` | Técnicas |
| `avancado.js` | Índice do Laboratório avançado (`#avancado`). O texto de cada aula fica em `avancado-aulas/<id>.js`. Com `pronta:0`, a aula aparece só como “em preparação” |
| `consulta.js` | Tabelas |
| `imagens/` | Ícones, cartão-postal da caça às bandeiras e capa para redes sociais |
| `config.js` | Chave Pix, nome de quem recebe e logo. Vazio = item oculto |
| `ferramentas/gerar.js` | Chamado pelo `versao.sh`. Cria uma página com endereço próprio para cada aula, golpe e simulação, os cartões de compartilhamento, `rotas.js`, o índice e o `sitemap.xml`. Não edite as pastas geradas |
| `doar.js`, `qr.js` | Página de doação e gerador de QR code (biblioteca de terceiros, licença MIT) |
| `fontes/` | Letra de Painel (adaptada da Routed Gothic), Archivo, Atkinson Hyperlegible Next e Martian Mono, com as licenças |

**Antes de cada envio, rode `./versao.sh`.** Ele marca o CSS e os scripts com a versão do conteúdo. Sem isso, quem já visitou o site pode ver por até 10 minutos a página nova com o visual antigo em cache.

A CSP bloqueia `style=""` e scripts dentro do HTML. Use classes no `style.css`.

Para trocar a logo, coloque o arquivo em `imagens/` e escreva o caminho em `marca`, no `config.js`.

São três caminhos: Socorro, Proteger-se e Estudar, mais o Laboratório avançado e a Oficina. Para acrescentar ou reordenar um passo, edite `CAMINHOS`, em `caminhos.js`. Links antigos (`#comece-...`) são convertidos em `antigo()`, no `app.js`.

Cada golpe tem link próprio, no formato `#golpes-<id>`, e segue a mesma ordem: cena, explicação, sinais, o que fazer e frase final.

Na página Voz e vídeo falsos, todo caso real precisa de data, fonte, tipo de evidência e ressalva. A coluna do atacante mostra dados usados e pontos de falha, sem ferramenta nem passo a passo.

O progresso fica no `localStorage` do navegador.

## Uso responsável

Teste apenas sistemas seus ou com autorização por escrito. Os textos podem conter erros: confirme na documentação oficial.
