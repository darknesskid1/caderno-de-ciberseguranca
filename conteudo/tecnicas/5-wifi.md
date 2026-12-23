## Handshake WPA2
Quando um aparelho entra em uma rede WPA2, ele e o roteador trocam quatro mensagens para provar que ambos conhecem a senha, **sem enviá-la**. Quem está por perto pode gravar essa troca e testar senhas depois, em casa, comparando o resultado.

O roteador não percebe esses testes, porque eles não passam por ele. Por isso, a única defesa no WPA2 é uma senha que não esteja em listas: **longa e sem padrão**. Quatro ou cinco palavras sorteadas servem.

Senhas de fábrica curtas ou só com números são um risco conhecido. O telefone da casa e o nome da família com o ano também.

**O WPA3** mudou o cálculo: cada palpite exige uma nova conversa com o roteador, o que impede o teste offline. Use "WPA3" ou, se houver aparelhos antigos, o modo misto "WPA2/WPA3".

Desative o **WPS**, o recurso de entrar com um PIN curto: ele pode ser descoberto por tentativa em muitos roteadores.

Teste só a sua própria rede.

## Desautenticação
O padrão Wi-Fi tem uma mensagem que diz "você foi desconectado". Nas versões antigas, ela não é autenticada. Qualquer aparelho por perto pode enviá-la em nome do roteador, e o celular obedece.

**Para que serve ao atacante:** derrubar uma câmera sem fio, forçar uma nova conexão ou empurrar a pessoa para uma rede falsa.

**Antes de concluir que é ataque:** Wi-Fi cai por muitos motivos, como distância, interferência de vizinhos e roteador superaquecido. Em uma captura, algumas mensagens dessas são normais. Centenas em poucos segundos, não.

**Como resolver:** o **802.11w**, ou "quadros de gerência protegidos" (PMF), autentica essas mensagens. É obrigatório no WPA3 e opcional no WPA2. Procure a opção no roteador.

**Para segurança física,** prefira câmeras com cabo ou que gravem em cartão de memória quando a rede cai. O sinal de rádio também pode ser bloqueado por interferência, e isso o 802.11w não impede.

## Ponto de acesso gêmeo
O celular reconhece uma rede Wi-Fi pelo **nome**, que qualquer pessoa pode copiar. Um aparelho com o mesmo nome da rede do café, e com sinal mais forte, recebe as conexões.

**O que o dono da rede falsa consegue:** ver quais sites você acessa, mostrar uma página pedindo a senha do e-mail e interferir em conexões sem cifra. **O que ele não consegue** facilmente: ler o conteúdo de sites com HTTPS, desde que você não aceite avisos de certificado.

**Cuidados em rede pública:**

1. desligue a conexão automática para redes abertas;
2. apague redes antigas que não usa mais;
3. não digite senha do e-mail em página de "acesso ao Wi-Fi";
4. para o banco, use os dados móveis.

**Em empresas,** o WPA-Enterprise permite ao aparelho verificar o certificado da rede. Só funciona se a validação estiver configurada. Se cada pessoa puder clicar em "confiar", a proteção se perde.
