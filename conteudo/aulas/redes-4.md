## Do que trata esta aula
Digitar um endereço e apertar Enter inicia pelo menos três conversas diferentes. Esta aula explica cada uma e responde a uma dúvida comum: usando HTTPS, o que alguém no mesmo Wi-Fi ainda consegue ver?

## Conversa 1: DNS, do nome ao endereço
Pessoas lembram nomes, e computadores usam números. O **DNS** faz a tradução. O computador pergunta "qual é o IP de ponto.empresa.example?" e recebe algo como 203.0.113.10.

A pergunta normalmente vai para um **servidor recursivo**, do provedor ou de uma empresa. Se ele não souber, consulta outros em ordem: os servidores raiz, os da terminação (.br, .com) e os do próprio domínio. A resposta fica guardada por um tempo, para não repetir o trabalho.

O DNS tradicional viaja sem cifra. Quem está no caminho lê os nomes consultados.

## Conversa 2: TLS, confirmar com quem se fala
Saber o endereço não garante que a máquina do outro lado é a verdadeira. O **TLS** resolve duas questões: confirma a identidade e combina chaves para cifrar o restante.

A identidade é provada por um **certificado digital**, um documento que associa um nome de site a uma chave, assinado por uma **autoridade certificadora**. O navegador confere:

1. **Assinatura:** foi emitido por uma autoridade em que o sistema confia, diretamente ou por uma corrente de certificados?
2. **Nome:** o endereço que você abriu está na lista do certificado?
3. **Validade:** hoje está dentro do prazo?

Além disso, o servidor prova que tem a **chave privada** correspondente. Sem essa prova, bastaria copiar o certificado, que é público.

Quando uma verificação falha, aparece o aviso de conexão não segura. O motivo exibido ajuda a saber qual das três falhou. Um certificado vencido costuma ser descuido da empresa. Um nome diferente ou autoridade desconhecida pode ser erro de configuração ou alguém interceptando a conexão. Em um site com senha ou pagamento, não prossiga.

## Conversa 3: HTTP, o pedido e a resposta
Com o canal pronto, o navegador faz o pedido, e o servidor responde:

```
GET /entrar HTTP/1.1
Host: ponto.empresa.example

HTTP/1.1 200 OK
Content-Type: text/html
```

**HTTPS** é o HTTP dentro do canal cifrado pelo TLS. Sem ele, esse texto passa legível por todo o caminho, com senhas e cookies.

## O que fica visível
| Quem está no caminho vê | HTTP | HTTPS com TLS 1.3 |
| --- | --- | --- |
| IP, porta, horário e volume | Sim | Sim |
| Nome do site | Sim | Em geral, sim |
| Página aberta, senha, cookies | Sim | Não |
| Certificado do servidor | Não existe | Não, vai cifrado |

**Por que o nome do site ainda aparece?** Por dois caminhos. O primeiro é o DNS sem cifra. O segundo é o **SNI**, um campo no início do TLS em que o navegador informa o nome desejado. Ele existe porque um mesmo IP pode hospedar centenas de sites, e o servidor precisa saber qual certificado apresentar.

Existem soluções para os dois: o DNS cifrado (DoH e DoT) e o **ECH**, padronizado na RFC 9849 em 2026, que cifra o SNI. Eles dependem de o navegador, o DNS e o site oferecerem suporte.

## Exemplo do cotidiano
Você usa o Wi-Fi de um café para acessar o banco. Alguém grava o tráfego.

- **Vê:** que o seu aparelho falou com o banco, a que horas e quanto trafegou.
- **Não vê:** a sua senha, o saldo, a página aberta.

O risco maior em um Wi-Fi público não é a leitura do HTTPS. É ser levado a uma página falsa ou aceitar um aviso de certificado sem ler. O aplicativo do banco na rede do celular reduz essa chance.

## O que o cadeado não garante
O certificado prova que você fala com quem controla aquele **nome**. Se o nome for `banco-seguro-login.example`, registrado por um golpista, o certificado será válido e a página será falsa. Conferir o endereço continua sendo tarefa sua. Pratique em [De quem é este link?](#treino-links).

## Como olhar por conta própria
- **No navegador:** clique no ícone ao lado do endereço e abra os detalhes do certificado. Veja para quais nomes ele vale e quando vence.
- **No terminal:**

```
nslookup example.com
curl -vI https://example.com
```

O `curl -v` mostra a versão do TLS, o certificado e os cabeçalhos da resposta.

## Erros comuns
- Acreditar que HTTPS esconde quais sites você visita.
- Clicar em "continuar mesmo assim" por hábito.
- Proteger só a página de login. Se o formulário envia para um endereço `http://`, a senha sai sem cifra.
