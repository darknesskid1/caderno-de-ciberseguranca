#!/bin/sh
# Rode antes de cada envio. Marca os arquivos com a versão do conteúdo, para o navegador
# nunca juntar a página nova com um style.css ou app.js antigo guardado em cache.
cd "$(dirname "$0")" || exit 1
v=$(cat style.css ./*.js | sha256sum | cut -c1-8)
sed -E -i "s#(href=\"style\.css|src=\"[a-z]+\.js)(\?v=[0-9a-f]+)?\"#\1?v=$v\"#g" index.html
echo "versão $v"
