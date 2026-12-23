# Caderno de Cibersegurança

Site em português sobre cibersegurança, do golpe do dia a dia à resposta a incidentes: https://darknesskid1.github.io/caderno-de-ciberseguranca/

Estático, sem etapa de build, cadastro ou cookie. A única consulta a terceiros é ao GeoJS, e só quando a pessoa clica em “Localizar pelo meu IP”. Para testar, rode `python3 -m http.server` na pasta e abra `http://localhost:8000`.

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Estrutura das páginas e política de segurança (CSP) |
| `style.css` | Visual tirado das placas de circuito das conferências hacker: preto fosco, contato dourado, serigrafia cor de osso, brasa para ação e azul para sinal |
| `placa.js` | Trilhas de circuito desenhadas por código e conector do início |
| `oficina.js` | Oficina: desmonte de golpe, apito de 2600 Hz, raio-x de foto, caça às bandeiras e história |
| `sala-dos-fundos/`, `robots.txt` | Parte da caça às bandeiras |
| `caminhos.js` | Organização do site (menu, passos, próximo passo), canais oficiais, delegacias por estado e treino de links |
| `globo.js` | Globo do início e da página Seu rastro |
| `mundo.js` | Terra firme (Natural Earth) e fusos horários (IANA), em domínio público |
| `app.js` | Navegação, busca, trilha, treino e simulações |
| `captura.js` | Captura de rede do aquecimento, na página Estudar |
| `comece.js` | Socorro e caminho Proteger-se: emergências, mensagens, temas, tarefas e palavras |
| `ia.js` | Página Voz e vídeo falsos (`#ia`): caso interativo, três telas, folha de combinado, casos reais e estudos |
| `fundamentos.js` | Módulos e aulas |
| `casos.js` | Simulações |
| `manual.js` | Técnicas |
| `consulta.js` | Tabelas |
| `imagens/` | Ícones, cartão-postal da caça às bandeiras e capa para redes sociais |
| `config.js` | Chave Pix, link de apoio e imagem da marca. Vazio = item oculto |
| `fontes/` | Letra de Painel (adaptada da Routed Gothic), Archivo, Atkinson Hyperlegible Next e Martian Mono, com as licenças |

**Antes de cada envio, rode `./versao.sh`.** Ele marca o CSS e os scripts com a versão do conteúdo. Sem isso, quem já visitou o site pode ver por até 10 minutos a página nova com o visual antigo em cache.

A CSP bloqueia `style=""` e scripts dentro do HTML. Use classes no `style.css`.

Para trocar a marca, coloque o arquivo em `imagens/` e escreva o caminho em `marca`, no `config.js`. Os ícones da aba e do aplicativo são `icone-aba.png`, `icone-192.png` e `icone-512.png`.

São três caminhos: Socorro, Proteger-se e Estudar, mais a Oficina. Para acrescentar ou reordenar um passo, edite `CAMINHOS`, em `caminhos.js`. Links antigos (`#comece-...`) são convertidos em `antigo()`, no `app.js`.

Cada golpe tem link próprio, no formato `#golpes-<id>`, e segue a mesma ordem: cena, explicação, sinais, o que fazer e frase final.

Na página Voz e vídeo falsos, todo caso real precisa de data, fonte, tipo de evidência e ressalva. A coluna do atacante mostra dados usados e pontos de falha, sem ferramenta nem passo a passo.

O progresso fica no `localStorage` do navegador.

## Uso responsável

Teste apenas sistemas seus ou com autorização por escrito. Os textos têm apoio de inteligência artificial e podem conter erros.
