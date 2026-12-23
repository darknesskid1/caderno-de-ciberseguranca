// Dados que mudam sem mexer no resto do site. Campo vazio = item oculto.
const CONFIG = {
  // Doação. A página só aparece com chave e nome preenchidos. Use chave aleatória: CPF, telefone ou e-mail ficariam públicos.
  // nome e cidade: iguais aos do código Pix gerado pelo banco. Assim o código "Em aberto" sai idêntico ao original.
  pix: { chave: 'b193d2a3-2a7a-4443-a778-b4f24f83693a', nome: 'Wallison Avelino da Silva', cidade: 'NA' },
  // Logo em SVG com fundo transparente, por exemplo 'imagens/marca.svg'. Aparece no rodapé, na página Sobre e no crachá
  marca: 'imagens/marca.svg'
};
