// Nas páginas com endereço próprio, o texto vem pronto no HTML para buscadores e para quem está sem JavaScript.
// Aqui ele dá lugar ao aplicativo, guardado no <template>.
{const c=document.getElementById('casco');if(c)c.parentNode.replaceChildren(c.content)}
