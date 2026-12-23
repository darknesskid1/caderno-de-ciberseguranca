#!/bin/sh
# Rode antes de cada envio. Marca os arquivos com a versão do conteúdo e refaz as páginas com endereço próprio.
# Conflito no git em arquivo gerado (pastas das páginas, rotas.js, sitemap.xml, estado.json): aceite qualquer lado e rode de novo.
cd "$(dirname "$0")" && exec node ferramentas/gerar.js
