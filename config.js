// Dados que mudam sem mexer no resto do site. Campo vazio = item oculto.
const CONFIG = {
  // Doação. A página só aparece com chave e nome preenchidos. Use chave aleatória: CPF, telefone ou e-mail ficariam públicos.
  // nome e cidade: iguais aos do código Pix gerado pelo banco. Assim o código "Em aberto" sai idêntico ao original.
  pix: { chave: '98c0a039-cc3f-4791-8125-cda5e71cc746', nome: 'Wallison Avelino da Silva', cidade: 'NA' },
  // Logo em SVG com fundo transparente, por exemplo 'imagens/marca.svg'. Aparece no rodapé, na página Sobre e no crachá
  marca: 'imagens/marca.svg'
};
