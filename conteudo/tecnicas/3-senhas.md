## Força bruta
O atacante escolhe uma conta e testa senhas até acertar. Contra um serviço na internet, um programa faz isso automaticamente, começando pelas mais comuns.

**Por que o alvo costuma ser `root` ou `admin`:** o nome já é conhecido, então falta descobrir só a senha.

**A velocidade depende do lugar.** Em um site, cada tentativa passa pela rede e pode ser bloqueada. Contra um hash roubado, não há limite. Essa diferença explica por que quatro números bastam no caixa eletrônico, que bloqueia após poucos erros, e não protegem um arquivo.

**O bloqueio de conta tem um efeito colateral:** qualquer pessoa pode errar de propósito para impedir o seu acesso. Um atraso crescente entre tentativas costuma ser melhor.

Um servidor exposto recebe tentativas o tempo todo. O que merece atenção é **falha seguida de sucesso** da mesma origem. A aula [de Linux sobre registros](#fundamentos-linux-3) mostra como procurar.

## Password spraying
Sistemas costumam bloquear uma conta depois de cinco erros. O atacante contorna isso invertendo a ordem: testa **uma** senha em todas as contas, espera e testa outra.

Em uma empresa com 500 pessoas, é provável que alguém use o nome da empresa com o ano. Uma única é suficiente para ele entrar.

| | Força bruta | Spraying |
| --- | --- | --- |
| Contas | Uma | Muitas |
| Senhas por conta | Muitas | Uma ou duas |
| Bloqueio por conta | Funciona | Não percebe |
| Onde aparece | Na conta | Na origem ou no horário |

Atacantes também distribuem as tentativas por muitos endereços. Nesse caso, observe o total de falhas da empresa inteira: um aumento repentino, com uma falha em cada conta, chama a atenção.

A medida mais eficaz é **impedir a senha fraca na criação**, comparando com uma lista de senhas comuns e com o nome da empresa.

## Credential stuffing
O atacante não adivinha nada. Ele usa pares de e-mail e senha **verdadeiros**, vazados de outro site, e testa em muitos serviços. Funciona porque muita gente repete a senha.

**Por que uma senha forte não ajuda aqui:** se ela vazou de uma loja mal protegida, o criminoso já a tem inteira. O que protege é ela não abrir mais nada.

**Como aparece para quem administra um site:** muitas contas diferentes, uma tentativa em cada, com uma pequena parte de acertos. As contas existem de fato, o que não ocorre na força bruta com nomes inventados.

**Medidas:**

- comparar senhas novas com bases de vazamentos;
- pedir segundo fator quando o acesso vem de aparelho desconhecido;
- avisar o usuário a cada novo acesso.

Para uso pessoal, comece pela [ordem de troca](#golpes-senhas): e-mail, bancos e o resto aos poucos.

## Quebra offline de hash
Sites cuidadosos guardam um **hash** da senha, e não a senha. Quem rouba essa tabela não consegue reverter o cálculo, mas pode testar palpites no próprio computador: calcula o hash de cada palavra de uma lista e compara.

O tempo depende de duas coisas:

1. **a função usada:** MD5 e SHA-256 são rápidas, e uma placa de vídeo testa bilhões por segundo. Argon2id e bcrypt são lentas de propósito;
2. **a senha:** uma comum cai em qualquer função.

O **salt**, um valor diferente por conta, impede que o mesmo cálculo sirva para todos.

**Uso legítimo:** com autorização, a empresa testa os próprios hashes para achar senhas fracas e pedir a troca.

Se a base vazou, conte com o tempo contra você: force a troca de todas as senhas e avise as pessoas, principalmente quem repete a senha em outro lugar. Veja a aula [de senhas guardadas](#fundamentos-criptografia-3).

## Keylogger
É um registrador de teclas. Existe como **programa**, geralmente parte de um malware, e como **dispositivo**, um pequeno adaptador entre o teclado e o computador.

Nenhuma senha forte resiste, porque é copiada enquanto você digita. O que reduz o dano é o segundo fator e, melhor ainda, a chave de acesso, que não é digitada.

**Em computador público,** como o de uma lan house ou hotel, considere que tudo o que digitar pode ser lido. Não entre no banco nem no e-mail. Se não houver alternativa, troque a senha depois, em um aparelho seu.

**Inspeção física:** olhe a parte de trás da máquina. O cabo do teclado deve ir direto ao computador.

**Teclado virtual** ajuda contra o dispositivo físico, mas muitos programas também capturam a tela e os cliques. Não considere uma proteção completa.
