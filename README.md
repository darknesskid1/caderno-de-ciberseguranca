# Caderno de Cibersegurança

Site em português sobre cibersegurança, do golpe do dia a dia à resposta a incidentes: https://darknesskid1.github.io/caderno-de-ciberseguranca/

Estático, sem etapa de build, cadastro, cookie ou requisição a terceiros. Para testar, rode `python3 -m http.server` na pasta e abra `http://localhost:8000`.

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Estrutura das páginas e política de segurança (CSP) |
| `style.css` | Visual. As cores são as regras padrão do Wireshark |
| `app.js` | Navegação, busca, trilha, treino e simulações |
| `captura.js` | Captura de rede da página inicial |
| `comece.js` | Aba para iniciantes: emergências, mensagens, temas, tarefas e palavras |
| `ia.js` | Aba Ataques com IA: caso interativo, três telas, folha de combinado, casos reais e estudos |
| `fundamentos.js` | Módulos e aulas |
| `casos.js` | Simulações |
| `manual.js` | Técnicas |
| `consulta.js` | Tabelas |
| `imagens/` | Logo, ícones e capa para redes sociais |
| `config.js` | Chave Pix e link de apoio. Vazio = seção oculta |
| `fontes/` | Archivo, Atkinson Hyperlegible Next e Martian Mono, com as licenças |

A CSP bloqueia `style=""` e scripts dentro do HTML. Use classes no `style.css`.

Cada tema da aba para iniciantes tem link próprio, no formato `#comece-<id>`, e segue a mesma ordem: cena, explicação, sinais, o que fazer e frase final.

Na aba Ataques com IA, todo caso real precisa de data, fonte, tipo de evidência e ressalva. A coluna do atacante mostra dados usados e pontos de falha, sem ferramenta nem passo a passo.

O progresso fica no `localStorage` do navegador.

## Uso responsável

Teste apenas sistemas seus ou com autorização por escrito. Os textos têm apoio de inteligência artificial e podem conter erros.
