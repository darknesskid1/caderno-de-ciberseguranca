## Do que trata esta aula
Mensagens, senhas e pagamentos passam por redes que você não controla. A criptografia permite que eles viajem ou fiquem guardados sem que outros leiam. Esta aula explica os dois tipos principais, por que são usados juntos e como uma escolha errada de configuração revela dados mesmo com um bom algoritmo.

## Cifrar, em palavras simples
**Cifrar** é transformar um texto legível em algo embaralhado, usando uma regra e uma **chave**. **Decifrar** é voltar ao original com a chave certa.

Um exemplo muito antigo, que não protege nada hoje: trocar cada letra pela terceira seguinte no alfabeto. "GATO" vira "JDWR". A regra é "avançar letras" e a chave é o número 3. Alguém que conheça a regra testa as 25 chaves possíveis em poucos minutos.

Os algoritmos atuais também têm regras públicas. A segurança está no número de chaves. Com 128 bits, são cerca de 340 undecilhões de possibilidades (3,4 × 10³⁸), e testar todas não é viável. Publicar a regra é uma vantagem: especialistas do mundo inteiro procuram defeitos nela.

## Criptografia simétrica
A **mesma chave** cifra e decifra. É como um cadeado com uma chave copiada para as duas pessoas. O algoritmo mais usado é o **AES**.

- **Vantagem:** é muito rápida.
- **Dificuldade:** as duas pessoas precisam ter a chave. Se você a envia pela mesma rede que quer proteger, quem estiver escutando também a recebe.

## Criptografia assimétrica
Cada pessoa tem um **par de chaves** ligadas por matemática:

- a **pública**, que pode ser divulgada;
- a **privada**, que nunca sai com o dono.

No RSA, o que é cifrado com a pública só abre com a privada. Pense em uma caixa de correio: qualquer um coloca uma carta pela abertura, mas só o dono tem a chave para retirar. Outros algoritmos, de **curva elíptica**, como o **X25519**, não cifram a mensagem diretamente: servem para as duas pessoas chegarem à mesma chave secreta trocando só informações públicas.

- **Vantagem:** duas pessoas que nunca se encontraram podem se comunicar.
- **Dificuldade:** é lenta, e você precisa ter certeza de que a chave pública é mesmo daquela pessoa. A aula 4 trata disso.

| | Simétrica | Assimétrica |
| --- | --- | --- |
| Chaves | Uma, compartilhada | Um par: pública e privada |
| Exemplos | AES, ChaCha20 | RSA, X25519, Ed25519 |
| Uso típico | Cifrar os dados | Combinar chaves e assinar |

## Por que as duas são usadas juntas
Medimos no servidor usado para preparar o curso: o AES-128-GCM cifrou cerca de 10.000 MB por segundo, e o RSA de 2048 bits decifrou cerca de 0,5 MB por segundo. Os números mudam conforme a máquina, mas a diferença é sempre enorme.

A solução é híbrida, e é o que o HTTPS faz:

1. No início, a parte assimétrica serve para os dois lados combinarem uma chave secreta.
2. Essa chave alimenta a cifra simétrica, que protege todo o restante.
3. No fim, a chave é descartada.

## O modo de uso
O AES cifra blocos de 16 bytes. Para dados maiores, é preciso definir como os blocos se relacionam. Isso é o **modo**.

**ECB:** cada bloco é cifrado de forma isolada. O problema é que dois blocos iguais produzem resultados iguais. Em uma tabela de salários cifrada assim, quem não tem a chave ainda percebe que duas pessoas ganham o mesmo. O conteúdo está oculto, mas o padrão aparece.

**GCM:** usa um número único por mensagem, chamado **nonce**. Textos iguais passam a gerar resultados diferentes. Além disso, acrescenta uma **etiqueta de autenticação**: se alguém alterar um bit no caminho, a decifragem acusa erro.

Para projetos novos, prefira um modo autenticado, como AES-GCM ou ChaCha20-Poly1305.

## Onde os erros acontecem
1. **Repetir o nonce com a mesma chave.** No GCM, isso permite descobrir relações entre as mensagens e até falsificar outras.
2. **Guardar a chave ao lado dos dados.** Um banco cifrado com a chave em um arquivo no mesmo servidor protege contra o furto só do disco do banco, mas não contra quem invade o servidor. Use um cofre de chaves.
3. **Inventar um algoritmo.** Parecer complicado para quem criou não prova que resiste a outros. Use bibliotecas conhecidas.
4. **Confundir codificação com cifra.** Base64 não tem chave e qualquer pessoa desfaz.

## Computadores quânticos
Um computador quântico grande o bastante conseguiria quebrar o RSA e as curvas elípticas. Ele não existe hoje. Mas alguém pode gravar tráfego cifrado agora e abri-lo no futuro. Para dados que precisam de sigilo por décadas, isso já é uma preocupação.

Por isso, o NIST publicou em 2024 o **ML-KEM** (FIPS 203), feito para resistir a esse tipo de máquina. Navegadores já o combinam com o X25519: se um dos dois falhar, o outro ainda protege. O AES com chave de 256 bits é considerado seguro nesse cenário.

## No seu dia a dia
- Ative a cifra do disco: BitLocker ou Criptografia do Dispositivo no Windows, FileVault no Mac. Celulares atuais já vêm com ela, ligada à senha de tela.
- Guarde a chave de recuperação fora do aparelho. Sem ela, os dados podem se perder para sempre.
- Para enviar um arquivo sigiloso, use um compactador com AES, como o 7-Zip, e passe a senha por outro canal.
