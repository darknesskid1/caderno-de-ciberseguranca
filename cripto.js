// Módulo Criptografia, no mesmo formato de redes.js. Medições e assinaturas geradas em laboratório em 23/12/2026.
// Os arquivos de laboratorio/assinatura não podem mudar: a versão 2.4.1 falha na verificação de propósito.
TRILHA.push({
"id": "criptografia",
"nome": "Criptografia",
"nivel": "Intermediário",
"pre": "Redes, pela parte de TLS.",
"desc": "Escolher a cifra, conferir arquivos, guardar senhas e julgar certificados.",
"novo": 1,
"aulas": [
[
"Cifrar: simétrica, assimétrica e o modo certo",
"<p>Cifrar é transformar um texto com uma <b>chave</b>, de forma que só quem tem a chave certa consiga voltar. O método é público. O segredo está só na chave.</p>\n<table><thead><tr><th></th><th>Simétrica</th><th>Assimétrica</th></tr></thead><tbody><tr><td>Chaves</td><td>a mesma para cifrar e decifrar</td><td>um par: pública e privada</td></tr><tr><td>Exemplo</td><td>AES, ChaCha20</td><td>RSA, X25519, Ed25519</td></tr><tr><td>Ponto forte</td><td>rápida para grande volume</td><td>combinar segredo e assinar sem encontro prévio</td></tr><tr><td>Dificuldade</td><td>como entregar a chave</td><td>lenta, e exige confiar na chave pública</td></tr></tbody></table>\n<p><b>Medimos a diferença.</b> No nosso servidor, o AES-128-GCM cifrou cerca de 10.000 MB por segundo. A RSA de 2048 bits decifrou cerca de 0,5 MB por segundo. Por isso o TLS usa a assimétrica só no começo, para combinar uma chave, e a simétrica para os dados.</p>\n<p><b>O modo de uso decide.</b> O AES trabalha com blocos de 16 bytes. No modo <b>ECB</b>, blocos iguais geram saídas iguais, e o desenho dos dados aparece. No modo <b>GCM</b>, entra um número único por mensagem, o <i>nonce</i>, e o resultado traz uma etiqueta que acusa alteração.</p>\n<p><b>Três erros comuns.</b> Repetir o nonce com a mesma chave, o que quebra o GCM. Guardar a chave ao lado dos dados cifrados. Criar um algoritmo próprio.</p>\n<p><b>E o computador quântico?</b> Um grande o bastante quebraria RSA e X25519, e não existe hoje. Mas dados gravados agora poderiam ser abertos no futuro. Por isso o NIST publicou em 2024 o ML-KEM, na FIPS 203, já usado em conjunto com o X25519 em navegadores.</p>",
"Por que o TLS usa criptografia simétrica para os dados?",
[
"Porque dispensa o uso de chaves",
"Porque confirma a identidade do site",
"Porque é mais rápida em grande volume"
],
2,
"A parte assimétrica cuida da identidade e do acordo de chaves. O volume fica com a simétrica.",
{
"obj": "Explicar por que dois sistemas com AES podem ter proteção muito diferente.",
"antes": "Redes, aula 4, pela parte de TLS.",
"tempo": "30 min",
"nota": "Resultado real, gerado em 23/12/2026 no nosso laboratório. Dados e nomes são fictícios. A chave do teste não é secreta.",
"ex": {
"t": "O salário que não precisou ser decifrado",
"d": "Quatro registros de 16 bytes, com salários, cifrados com a mesma chave AES de dois jeitos. O que dá para descobrir sem a chave?",
"ev": {
"linhas": [
"texto original      modo ECB",
"SALARIO=04500,00    dd874e43089a4ec774b02d4ea7b32669",
"SALARIO=04500,00    dd874e43089a4ec774b02d4ea7b32669",
"SALARIO=09800,00    609c4baa69615384032d12dbb098bd81",
"SALARIO=04500,00    dd874e43089a4ec774b02d4ea7b32669",
"",
"texto original      modo GCM, nonce dc2d19ac11b9ee3899cab9db",
"SALARIO=04500,00    6cc7c6691bab1760cd7d7771c86dbda2",
"SALARIO=04500,00    c1cee2beef785aaf79cc631d6d9abe76",
"SALARIO=09800,00    d1821b1d5ad54b6295e29166ab0709de",
"SALARIO=04500,00    36bbc89d27ac3cd6300bb1dcb48f91f5",
"etiqueta            f0ac24ce49ae85240336f3145e6e9fcb"
],
"cab": "",
"tit": ""
},
"passos": [
[
"Repetição no ECB",
"As linhas 1, 2 e 4 são idênticas. Sem a chave, já se sabe que três pessoas ganham o mesmo e uma ganha diferente.",
1,
4
],
[
"Basta conhecer uma",
"Se eu trabalho lá e sei o meu salário, descubro quem ganha igual a mim. Nenhuma chave foi quebrada.",
1,
4
],
[
"No GCM, tudo muda",
"Os mesmos textos geram quatro saídas sem relação. O nonce e a posição entram na conta.",
7,
10
],
[
"A etiqueta",
"São 16 bytes calculados sobre toda a mensagem. Ela acusa qualquer alteração.",
11,
11
],
[
"Teste de alteração",
"Mudamos um único bit do texto cifrado em GCM. A decifragem recusou tudo, com erro de etiqueta inválida. O ECB não tem como perceber a troca.",
7,
11
],
[
"A lição",
"“Usamos AES” não responde se os dados estão protegidos. Pergunte o modo, onde fica a chave e como o nonce é gerado.",
0,
11
]
]
},
"pr": [
{
"q": "Um banco de dados cifrado com AES-256 guarda a chave no mesmo servidor, em um arquivo de texto. O que isso protege?",
"ops": [
[
"Tudo, porque AES-256 nunca foi quebrado",
"Ninguém precisa quebrar o que pode abrir com a chave."
],
[
"Nada, em nenhuma situação",
"Se apenas o backup cifrado vazar, ainda protege."
],
[
"Só a integridade",
"A integridade depende do modo. O problema aqui é a guarda da chave."
],
[
"Quase nada contra quem invade o servidor. Ajuda se só o disco ou o backup for roubado, sem a chave",
"A cifra é forte, e a chave está ao lado. Use um cofre de chaves, com acesso registrado.",
1
]
]
},
{
"q": "Um arquivo tem 96 bytes. Quantos blocos o AES processa, sem contar preenchimento?",
"certo": [
"6",
"seis"
],
"dicas": {
"12": "12 seria com blocos de 8 bytes. O bloco do AES tem 16.",
"3": "3 seria com blocos de 32 bytes. O AES-256 tem chave de 32 bytes, mas o bloco continua com 16.",
"96": "96 são os bytes. Divida pelo tamanho do bloco."
},
"padrao": "O bloco do AES tem sempre 16 bytes, com qualquer tamanho de chave.",
"w": "96 ÷ 16 = 6. O tamanho da chave muda, 128, 192 ou 256 bits, e o do bloco não.",
"ph": "número"
},
{
"q": "Ana quer mandar um arquivo grande que só Bia consiga abrir. Elas nunca combinaram uma senha. Qual é o caminho?",
"ops": [
[
"Cifrar o arquivo com a chave privada de Ana",
"Qualquer um com a chave pública de Ana abriria. Isso se aproxima de uma assinatura."
],
[
"Cifrar o arquivo com uma chave simétrica nova e proteger essa chave com a chave pública de Bia",
"É a cifra híbrida, usada em PGP, S/MIME e, com outra forma de acordo, no TLS.",
1
],
[
"Cifrar o arquivo todo com RSA e a chave pública de Bia",
"A RSA cifra poucos bytes por vez e é lenta. Não foi feita para arquivos."
],
[
"Mandar a senha no mesmo e-mail do arquivo",
"Quem ler o e-mail tem os dois."
]
]
},
{
"q": "Por que empresas já trocam a forma de combinar chaves, se não existe computador quântico capaz de quebrá-la?",
"ops": [
[
"Porque a RSA já foi quebrada",
"Com chaves de 2048 bits ou mais, não há quebra pública conhecida."
],
[
"Porque o AES deixou de ser seguro",
"O AES-256 continua adequado mesmo no cenário quântico conhecido."
],
[
"Porque dados capturados hoje podem ser guardados e abertos no futuro",
"É o cenário de “gravar agora, decifrar depois”. Importa para o que precisa ficar em segredo por muitos anos.",
1
],
[
"Porque fica mais rápido",
"A mensagem fica maior. O motivo é a segurança futura."
]
]
}
],
"fontes": [
[
"NIST SP 800-38D, modo GCM",
"https://csrc.nist.gov/pubs/sp/800/38/d/final"
],
[
"NIST FIPS 203, ML-KEM",
"https://csrc.nist.gov/pubs/fips/203/final"
],
[
"RFC 8446, TLS 1.3",
"https://www.rfc-editor.org/rfc/rfc8446.html"
]
]
}
],
[
"Hash: a impressão digital de um arquivo",
"<p>Uma função de <b>hash</b> recebe qualquer quantidade de dados e devolve um resumo de tamanho fixo. O SHA-256 devolve sempre 256 bits, ou 64 caracteres em hexadecimal, para uma palavra ou para um filme.</p>\n<p><b>Quatro propriedades</b></p>\n<ul><li><b>Mesma entrada, mesma saída</b>, em qualquer computador.</li><li><b>Sem volta:</b> do resumo não se calcula o original. Dá para testar palpites, e isso importa na aula 3.</li><li><b>Efeito avalanche:</b> mudar uma letra muda cerca de metade dos bits.</li><li><b>Colisão impraticável:</b> ninguém deve conseguir dois arquivos com o mesmo resumo. MD5 e SHA-1 já perderam essa propriedade.</li></ul>\n<p><b>O que o hash prova.</b> Que dois arquivos são iguais. Só isso. Ele não diz quem fez o arquivo, nem se é seguro.</p>\n<p><b>De onde veio o hash de comparação?</b> Se o arquivo e o hash estão na mesma página, quem trocar um troca o outro. O hash precisa vir por um caminho diferente, ou estar assinado, o que é tema da aula 4.</p>\n<p><b>HMAC: hash com chave.</b> Quando dois sistemas compartilham uma chave, o HMAC combina a chave com a mensagem. Quem não tem a chave não consegue calcular o valor. É o que protege, por exemplo, avisos de pagamento entre sistemas.</p>",
"Você baixou um arquivo, e o SHA-256 difere do publicado. O que concluir?",
[
"O arquivo não é idêntico ao publicado",
"O arquivo é maior que o original",
"O arquivo certamente contém vírus"
],
0,
"Pode ser erro no download, outra versão ou alteração maliciosa. Não use até esclarecer.",
{
"obj": "Calcular um hash, comparar com segurança e explicar o que a comparação não garante.",
"antes": "Aula 1 deste módulo.",
"tempo": "25 min",
"nota": "Resultado real, gerado em 23/12/2026 no nosso laboratório. Dados e nomes são fictícios. Calcule você também, sem quebra de linha no final do texto.",
"ex": {
"t": "Um dígito, 135 bits",
"d": "Duas ordens de pagamento que diferem em um único dígito. Compare os resumos.",
"ev": {
"linhas": [
"Pagar R$ 1.000,00 a Paula",
"eb401106416bec77dcd8b1b11a6d67d85746df8e73cd4d20ca1da20ccc301317",
"",
"Pagar R$ 9.000,00 a Paula",
"5cb90a9e386adedc8587c96e9750402ee5840d08eb3eb7aa2e4cc43dbfc96311",
"",
"bits diferentes: 135 de 256"
],
"cab": "",
"tit": ""
},
"passos": [
[
"Mesmo tamanho",
"Os dois resumos têm 64 caracteres. O tamanho não revela nada sobre o texto.",
1,
4
],
[
"Nada em comum",
"Trocar 1 por 9 mudou tudo. Não existe “quase igual” em hash. Ou confere, ou não confere.",
0,
4
],
[
"Efeito avalanche",
"135 dos 256 bits mudaram, perto da metade. É o que se espera de uma boa função.",
6,
6
],
[
"O que isso garante",
"Se você guardou o primeiro resumo, percebe a troca do valor.",
1,
4
],
[
"O que não garante",
"Se a ordem e o resumo viajam juntos, quem altera a ordem recalcula o resumo. Para isso existem o HMAC e a assinatura.",
3,
4
]
]
},
"pr": [
{
"q": "Calcule o SHA-256 da palavra cadeado, em minúsculas, sem quebra de linha. Quais são os 6 primeiros caracteres? No Linux ou no Mac: printf cadeado | shasum -a 256. No PowerShell: Get-FileHash -InputStream ([IO.MemoryStream]::new([Text.Encoding]::UTF8.GetBytes(\"cadeado\"))).",
"certo": [
"f794a6"
],
"dicas": {
"64b37e": "Você incluiu uma quebra de linha no final. É o que o echo faz. Use printf.",
"f4873b": "Esse é o MD5. O exercício pede SHA-256."
},
"padrao": "Confira se a palavra está em minúsculas, sem espaço e sem quebra de linha.",
"w": "A resposta com echo seria outra, 64b37e, por causa de um único caractere invisível. É a causa mais comum de hash que “não bate”.",
"ph": "6 caracteres"
},
{
"q": "O site do fabricante foi invadido. O programa e o SHA-256 ao lado foram trocados. O que acontece quando você confere?",
"ops": [
[
"O hash não confere, e você percebe",
"Só não conferiria se o invasor esquecesse de trocar o hash."
],
[
"O hash confere, e o arquivo é malicioso",
"Os dois vieram da mesma fonte comprometida. A conferência mostra só que o download não corrompeu.",
1
],
[
"O navegador avisa",
"O navegador não compara esse valor com nada."
],
[
"O antivírus compara o hash com o original",
"Ele procura ameaças conhecidas. Um arquivo novo pode passar."
]
]
},
{
"q": "Um sistema usa MD5 para detectar se uma cópia de backup corrompeu por defeito no disco. É aceitável?",
"ops": [
[
"Não, o MD5 nem calcula mais direito",
"O cálculo funciona. O problema é a resistência a ataque."
],
[
"Sim, em qualquer situação",
"Contra alguém mal-intencionado, dois arquivos diferentes podem ter o mesmo MD5."
],
[
"Sim, porque o MD5 é uma cifra",
"Hash não é cifra. Não há chave nem volta."
],
[
"Para erro acidental, funciona. Contra alteração de propósito, não. Prefira SHA-256",
"A fraqueza do MD5 é a colisão criada de propósito. Como a troca custa pouco, SHA-256 resolve os dois casos.",
1
]
]
},
{
"q": "Um sistema recebe avisos de “pagamento aprovado” pela internet. O que garante que o aviso veio do banco e não mudou?",
"ops": [
[
"HMAC do aviso, com uma chave que só os dois conhecem, conferido a cada recebimento",
"Sem a chave, ninguém gera um valor válido. Some um horário ou número único, para impedir a repetição.",
1
],
[
"SHA-256 do aviso, enviado junto",
"Quem forja o aviso calcula o hash dele."
],
[
"O aviso vir no formato certo",
"O formato costuma ser público, na documentação."
],
[
"Um endereço de recebimento difícil de adivinhar",
"Endereços vazam em registros e códigos. Não substitui a verificação."
]
]
}
],
"fontes": [
[
"NIST FIPS 180-4, SHA-2",
"https://csrc.nist.gov/pubs/fips/180-4/upd1/final"
],
[
"RFC 2104, HMAC",
"https://www.rfc-editor.org/rfc/rfc2104.html"
],
[
"SHAttered, colisão real em SHA-1",
"https://shattered.io/"
]
]
}
],
[
"Senhas guardadas: lento de propósito",
"<p>Um sistema não precisa saber a sua senha. Precisa apenas conferir se você a digitou certo. Por isso, guarda um hash. Se consegue mandar a sua senha antiga por e-mail, ela está guardada do jeito errado.</p>\n<p><b>Por que o SHA-256 não serve aqui.</b> Ele é rápido, e isso é ruim. Quem rouba a tabela testa palpites: calcula o hash de cada senha provável e compara. Rapidez ajuda quem ataca.</p>\n<p><b>Funções próprias para senha.</b> Argon2id e bcrypt têm custo ajustável. O Argon2id também exige memória, o que atrapalha placas de vídeo. A OWASP recomenda para ele, no mínimo, 19 MiB de memória, 2 passagens e paralelismo 1. O bcrypt fica para sistemas antigos, com custo 10 ou mais.</p>\n<p><b>Salt.</b> É um valor aleatório por usuário, guardado junto do hash. Não é secreto. Com ele, senhas iguais têm hashes diferentes, e cada conta precisa ser atacada separadamente.</p>\n<p><b>O que o hash lento não resolve.</b> “123456” cai em qualquer função, porque está entre os primeiros palpites. A guia atual do NIST, a SP 800-63B-4, pede no mínimo 15 caracteres quando a senha é o único fator e proíbe exigir troca periódica ou mistura obrigatória de símbolos. Manda comparar com listas de senhas vazadas.</p>",
"Para que serve o salt?",
[
"Para permitir recuperar a senha",
"Para que senhas iguais gerem hashes diferentes",
"Para acelerar o login do usuário"
],
1,
"O salt não precisa ser secreto. Ele impede o ataque a todos os usuários de uma só vez.",
{
"obj": "Avaliar uma tabela de senhas vazada e estimar quanto tempo cada método compra.",
"antes": "Aula 2 deste módulo.",
"tempo": "30 min",
"nota": "Resultado real, gerado em 23/12/2026 no nosso laboratório. Dados e nomes são fictícios. Medido em um núcleo de processador de servidor, em Python. Uma placa de vídeo é muito mais rápida no SHA-256. O que importa é a proporção.",
"ex": {
"t": "A mesma senha, três destinos",
"d": "Primeiro, uma tabela com SHA-1 sem salt. Depois, as mesmas pessoas com bcrypt. Por fim, a velocidade de cada função na mesma máquina.",
"ev": {
"linhas": [
"conta  SHA-1 sem salt",
"ana    c1be4b6fddd3f6cea8d8c87a43f576421b7ccec5",
"bia    b40efe5fb613bc5a79c8ad2d3a76be99a11f3048",
"caio   c1be4b6fddd3f6cea8d8c87a43f576421b7ccec5",
"davi   5cec175b165e3d5e62c9e13ce848ef6feac81bff",
"",
"conta  bcrypt, custo 12",
"ana    $2b$12$idvHKy5PAPDoXOGa7jT82.MA1HCLuwuPsZ2G8MtAF6B6Hukp10eym",
"caio   $2b$12$36YIKbouSavg3OP8wCmq4.tDIv.3ysGVdwnRqtuV3mDlOun7DAC9G",
"",
"palpites por segundo, um núcleo",
"SHA-256                       1.762.521",
"Argon2id (19 MiB, 2, 1)              37",
"bcrypt, custo 12                      4"
],
"cab": "",
"tit": ""
},
"passos": [
[
"Duas linhas iguais",
"Ana e Caio têm a mesma senha. A tabela conta isso sem ninguém quebrar nada. Descobrir uma é descobrir as duas.",
1,
3
],
[
"Com bcrypt, a igualdade some",
"A senha continua a mesma. O salt, os 22 caracteres depois de $2b$12$, é diferente em cada conta.",
7,
8
],
[
"O custo está escrito",
"O 12 é o custo. Cada ponto a mais dobra o trabalho. Quando o computador fica mais rápido, você aumenta.",
7,
8
],
[
"Compare as velocidades",
"São 1,7 milhão de palpites por segundo contra 37. Para quem faz login, 27 milésimos de segundo não incomodam.",
11,
12
],
[
"Em tempo",
"Todas as senhas de 8 letras minúsculas são cerca de 209 bilhões. Nesta máquina: 33 horas com SHA-256 e cerca de 180 anos com Argon2id.",
11,
13
],
[
"A ressalva",
"Ninguém testa tudo em ordem. Começa pelas mais usadas. Senha óbvia cai em segundos mesmo com Argon2id.",
11,
13
]
]
},
"pr": [
{
"q": "Você herdou um sistema com SHA-1 sem salt e 50 mil usuários. Qual é a migração mais segura?",
"ops": [
[
"Trocar o hash só quando cada pessoa fizer login",
"Contas paradas ficam em SHA-1 para sempre."
],
[
"Decifrar os SHA-1 e gerar de novo",
"Não há como decifrar um hash."
],
[
"Envolver já os hashes antigos com Argon2id e trocar pelo hash direto no próximo login de cada pessoa",
"Protege todos hoje, inclusive quem nunca mais entrar. É o caminho descrito pela OWASP.",
1
],
[
"Acrescentar um salt à coluna, sem mexer nos hashes",
"O salt precisa entrar no cálculo. Guardado ao lado, não muda nada."
]
]
},
{
"q": "No teste, o Argon2id fez 37 palpites por segundo. Quantos segundos leva, nessa máquina, uma lista com as 3.700 senhas mais comuns?",
"certo": [
"100"
],
"dicas": {
"37": "37 é a velocidade. Divida o tamanho da lista por ela.",
"1000": "3.700 ÷ 37 = 100.",
"136900": "Você multiplicou. Divida.",
"10": "3.700 ÷ 37 = 100."
},
"padrao": "Divida o tamanho da lista pela velocidade.",
"w": "Menos de dois minutos por conta. O hash lento não salva senha comum. Por isso o sistema deve recusar senhas vazadas no cadastro.",
"ph": "segundos"
},
{
"q": "Qual regra de senha segue a orientação atual do NIST?",
"ops": [
[
"8 caracteres com maiúscula, número e símbolo, trocados a cada 90 dias",
"Leva a Senha@2026 e depois Senha@2027. A norma proíbe exigir essas duas coisas."
],
[
"No máximo 12 caracteres, para não sobrecarregar",
"Limite baixo impede frases longas. A norma pede aceitar senhas longas."
],
[
"Pergunta secreta com o nome da mãe",
"É informação que muita gente sabe. A norma não aceita."
],
[
"Pelo menos 15 caracteres se for o único fator, sem exigir símbolos, comparando com uma lista de senhas vazadas",
"E sem troca periódica. A troca é obrigatória quando há sinal de comprometimento.",
1
]
]
},
{
"q": "Em um vazamento, 40 contas têm o mesmo hash bcrypt, com o mesmo salt. O que houve?",
"ops": [
[
"São 40 contas da mesma pessoa",
"Mesmo assim, cada uma deveria ter seu salt."
],
[
"O sistema usa um salt fixo, em vez de um por usuário",
"Com o salt repetido, senhas iguais voltam a ter hashes iguais, e um palpite testa todas de uma vez.",
1
],
[
"É coincidência",
"O salt do bcrypt tem 128 bits. A chance de repetir é desprezível."
],
[
"O bcrypt não usa salt",
"Usa, e guarda dentro do próprio texto do hash."
]
]
}
],
"fontes": [
[
"OWASP, armazenamento de senhas",
"https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html"
],
[
"NIST SP 800-63B-4, senhas",
"https://pages.nist.gov/800-63-4/sp800-63b.html"
],
[
"RFC 9106, Argon2",
"https://www.rfc-editor.org/rfc/rfc9106.html"
]
]
}
],
[
"Assinatura e certificado: quem garante",
"<p>O hash responde “é igual?”. A <b>assinatura digital</b> responde “quem fez e se mudou depois”. Quem assina usa a chave <b>privada</b>. Qualquer pessoa confere com a chave <b>pública</b>.</p>\n<p>Sobra uma pergunta: essa chave pública é mesmo de quem diz ser? O <b>certificado</b> liga uma chave a um nome, com a assinatura de uma autoridade certificadora. O navegador confia em uma lista de autoridades e segue a corrente até chegar a uma delas.</p>\n<p><b>O que o navegador verifica em um certificado</b></p>\n<table><thead><tr><th>Verificação</th><th>Falha típica</th></tr></thead><tbody><tr><td>O nome é o do endereço que você abriu</td><td>certificado de outro site</td></tr><tr><td>Está no prazo</td><td>esqueceram de renovar</td></tr><tr><td>A corrente chega a uma autoridade confiável</td><td>certificado feito pelo próprio dono</td></tr><tr><td>Não foi revogado</td><td>chave privada vazou</td></tr></tbody></table>\n<p><b>O cadeado não diz que o site é honesto.</b> Diz que a conexão é cifrada e que o nome confere. Um golpista registra <i>banco-atendimento.example</i> e obtém um certificado válido para esse nome em minutos.</p>\n<p><b>Prazos mais curtos.</b> Desde março de 2026, um certificado público vale no máximo 200 dias. Serão 100 em março de 2027 e 47 em março de 2029. A renovação precisa ser automática.</p>",
"Qual chave é usada para assinar?",
[
"A pública de quem recebe",
"A pública de quem assina",
"A privada de quem assina"
],
2,
"Só o dono tem a chave privada. Qualquer um pode conferir com a pública.",
{
"obj": "Interpretar erros reais de certificado e decidir quando dá para seguir.",
"antes": "Aulas 1 e 2 deste módulo. Redes, aula 4.",
"tempo": "30 min",
"nota": "Resultado real, gerado em 23/12/2026 no nosso laboratório. Dados e nomes são fictícios. A autoridade certificadora é nossa, criada para o teste.",
"ex": {
"t": "Quatro certificados para o mesmo portal",
"d": "Verificamos quatro certificados como se fossem de portal.empresa.example. Só um passou.",
"ev": {
"linhas": [
"$ openssl verify -CAfile ca.pem -verify_hostname portal.empresa.example ...",
"",
"1  portal.empresa.example",
"   OK",
"",
"2  atualiza.fornecedor-br.example",
"   error 62: hostname mismatch",
"",
"3  portal.empresa.example",
"   error 18: self-signed certificate",
"",
"4  portal.empresa.example, verificado 200 dias depois",
"   error 10: certificate has expired"
],
"cab": "",
"tit": ""
},
"passos": [
[
"O que passou",
"Nome certo, prazo certo, assinado por uma autoridade em que confiamos.",
2,
3
],
[
"Nome que não confere",
"O certificado é legítimo, mas de outro endereço. Pode ser erro de configuração. Pode ser alguém no meio do caminho, apresentando o certificado que tem.",
5,
6
],
[
"Assinado por si mesmo",
"O nome está certo, e quem garante é o próprio dono. Qualquer pessoa cria um igual em um minuto. Serve em laboratório, e não para o público.",
8,
9
],
[
"Vencido",
"É o mesmo certificado do item 1, verificado depois do prazo. O dono pode ser legítimo. Mas certificados vencidos saem das listas de revogação, então uma chave vazada não seria acusada.",
11,
12
],
[
"Para quem usa o site",
"Nos três erros, a orientação é a mesma: não digite senha nem cartão. Entre em contato por outro meio.",
5,
12
],
[
"Para quem cuida do site",
"O 62 pede o certificado certo. O 18 pede uma autoridade pública. O 10 pede renovação automática e alerta.",
5,
12
]
]
},
"pr": [
{
"q": "Você recebe um contrato assinado digitalmente, e a verificação falha. Qual conclusão está correta?",
"ops": [
[
"O contrato é falso, com certeza",
"Um programa que regrava o PDF também quebra a assinatura."
],
[
"Pode ignorar se o texto parece certo",
"Uma mudança pequena, como um valor, é justamente o que a assinatura detecta."
],
[
"O arquivo mudou depois da assinatura, ou a chave usada não corresponde. Peça de novo por outro canal",
"A falha não diz qual das duas coisas. Trate como não confiável até esclarecer.",
1
],
[
"O contrato está cifrado",
"Assinar não esconde o conteúdo."
]
]
},
{
"q": "Um site com cadeado pede os dados do seu cartão. O que o cadeado garante?",
"ops": [
[
"A loja existe e é honesta",
"Nenhum certificado comum verifica honestidade."
],
[
"A conexão é cifrada e o nome do site é o que está na barra de endereço",
"Falta você conferir se esse nome é mesmo o da loja.",
1
],
[
"O site não tem vírus",
"O certificado não examina o conteúdo."
],
[
"O seu dinheiro volta em caso de golpe",
"Isso depende do banco e da lei."
]
]
},
{
"q": "Uma empresa tem certificados com prazo máximo. Em janeiro de 2027, um certificado novo pode valer no máximo quantos dias?",
"certo": [
"200"
],
"dicas": {
"100": "100 passa a valer em março de 2027.",
"47": "47 só em março de 2029.",
"398": "398 era o limite até março de 2026.",
"365": "O limite era 398 e caiu para 200 em março de 2026.",
"90": "90 é a prática de algumas autoridades, e não o limite."
},
"padrao": "Veja as datas no texto da aula.",
"w": "A redução para 100 vem em 15 de março de 2027. Renovar à mão já não é viável com muitos sites.",
"ph": "dias"
},
{
"q": "A chave privada do site da empresa apareceu em um repositório público. Qual é a sequência correta?",
"ops": [
[
"Apagar o arquivo do repositório",
"A chave já pode ter sido copiada. Robôs procuram chaves o tempo todo."
],
[
"Esperar o certificado vencer",
"Até lá, a chave funciona nas mãos de outra pessoa."
],
[
"Trocar a senha do repositório",
"Não muda a chave exposta."
],
[
"Gerar chave nova, emitir e instalar outro certificado, revogar o antigo e investigar desde quando vazou",
"Apagar do repositório não basta: o histórico e as cópias continuam. Com a chave, alguém pode se passar pelo site.",
1
]
]
}
],
"fontes": [
[
"RFC 8032, Ed25519",
"https://www.rfc-editor.org/rfc/rfc8032.html"
],
[
"RFC 5280, Certificados X.509",
"https://www.rfc-editor.org/rfc/rfc5280.html"
],
[
"CA/Browser Forum, SC-081v3, prazos dos certificados",
"https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/"
]
]
}
],
[
"Avaliação: a atualização 2.4.1",
"<p>Um arquivo cujo hash confere, uma assinatura que falha e uma tabela de senhas. Oito perguntas e um parecer. Avalia cifra, hash, senhas e certificados.</p>",
"",
[],
0,
"",
{
"av": 1,
"obj": "Decidir se uma atualização é confiável e o que fazer com uma base de senhas exposta.",
"antes": "As quatro aulas do módulo.",
"tempo": "40 min",
"cena": "<p>O fornecedor de um sistema publicou a versão 2.4.1. A equipe baixou o arquivo e a lista de hashes da mesma página. A chave pública do fornecedor está com a empresa desde 2024, entregue em mãos no contrato.</p><p>No mesmo dia, uma tabela de contas do portal do fornecedor apareceu em um fórum. Os arquivos são de laboratório, e você pode conferir as assinaturas no seu computador.</p>",
"arq": [
"laboratorio/assinatura/atualizacao-2.4.1.txt",
"Baixar a atualização 2.4.1",
"Para refazer tudo: <a href=\"laboratorio/assinatura/atualizacao-2.4.1.sig\" download>assinatura 2.4.1</a>, <a href=\"laboratorio/assinatura/atualizacao-2.4.0.txt\" download>versão 2.4.0</a>, <a href=\"laboratorio/assinatura/atualizacao-2.4.0.sig\" download>assinatura 2.4.0</a> e <a href=\"laboratorio/assinatura/fornecedor.pub\" download>chave pública</a>."
],
"ev": [
{
"linhas": [
"na página do fornecedor",
"d6c5d7af99e76572d3fcb97b597a883dcee63e11af7556df82f1ee85257e1e21  atualizacao-2.4.1.txt",
"",
"$ sha256sum atualizacao-2.4.1.txt",
"d6c5d7af99e76572d3fcb97b597a883dcee63e11af7556df82f1ee85257e1e21"
],
"cab": "",
"tit": "1. Hash publicado e hash calculado"
},
{
"linhas": [
"$ openssl pkeyutl -verify -pubin -inkey fornecedor.pub -rawin \\",
"    -in atualizacao-2.4.0.txt -sigfile atualizacao-2.4.0.sig",
"Signature Verified Successfully",
"",
"$ openssl pkeyutl -verify -pubin -inkey fornecedor.pub -rawin \\",
"    -in atualizacao-2.4.1.txt -sigfile atualizacao-2.4.1.sig",
"Signature Verification Failure"
],
"cab": "",
"tit": "2. Conferência das assinaturas"
},
{
"linhas": [
"2.4.0  Servidor de atualizacao: atualiza.fornecedor.example",
"2.4.1  Servidor de atualizacao: atualiza.fornecedor-br.example"
],
"cab": "",
"tit": "3. Diferença entre as versões"
},
{
"linhas": [
"atualiza.fornecedor-br.example",
"emitido em 23/12/2026, válido até 23/03/2027",
"corrente válida, nome confere"
],
"cab": "",
"tit": "4. Certificado do endereço novo"
},
{
"linhas": [
"conta  hash (40 caracteres hexadecimais)",
"ana    c1be4b6fddd3f6cea8d8c87a43f576421b7ccec5",
"bia    b40efe5fb613bc5a79c8ad2d3a76be99a11f3048",
"caio   c1be4b6fddd3f6cea8d8c87a43f576421b7ccec5",
"davi   5cec175b165e3d5e62c9e13ce848ef6feac81bff"
],
"cab": "",
"tit": "5. Tabela publicada no fórum"
}
],
"qs": [
{
"q": "O hash calculado é igual ao publicado. O que isso prova?",
"aula": 2,
"w": "O arquivo e o hash vieram da mesma página. Quem troca um troca o outro.",
"ops": [
"Que o fornecedor fez o arquivo",
"Que o arquivo é seguro",
"Que o arquivo baixado é igual ao que gerou o hash daquela página",
"Que a página não foi alterada"
],
"c": 2
},
{
"q": "Por que a assinatura vale mais que o hash neste caso?",
"aula": 4,
"w": "A confiança vem de um canal que o invasor da página não controla. Se a chave tivesse sido baixada hoje da mesma página, valeria tão pouco quanto o hash.",
"ops": [
"Porque o Ed25519 é mais longo que o SHA-256",
"Porque a chave pública veio por outro caminho, em mãos, em 2024",
"Porque a assinatura cifra o arquivo",
"Porque o OpenSSL é oficial"
],
"c": 1
},
{
"q": "A verificação da 2.4.0 deu certo com a mesma chave. Para que serve essa informação?",
"aula": 4,
"w": "É o teste de controle. Sem ele, a falha poderia ser erro seu ou chave errada.",
"ops": [
"Mostra que a chave e o procedimento estão corretos, e isola o problema na 2.4.1",
"Prova que a 2.4.1 também é boa",
"Não serve para nada",
"Mostra que a chave privada vazou"
],
"c": 0
},
{
"q": "O endereço novo tem certificado válido. O que concluir?",
"aula": 4,
"w": "O certificado liga uma chave a um nome. Não diz que o nome é do fornecedor. E foi emitido hoje.",
"ops": [
"O endereço é do fornecedor",
"O arquivo é legítimo",
"O certificado foi falsificado",
"Alguém controla esse nome e obteve um certificado para ele. Nada além disso"
],
"c": 3
},
{
"q": "Quais contas da tabela têm a mesma senha? Responda com os dois nomes, em ordem alfabética, separados por “e”.",
"aula": 3,
"w": "Hashes idênticos. Sem salt, senhas iguais aparecem iguais.",
"certo": [
"anaecaio",
"ana,caio",
"anacaio",
"ana/caio"
],
"ph": "nome e nome"
},
{
"q": "O hash da tabela tem 40 caracteres hexadecimais. Quantos bits são?",
"aula": 2,
"w": "Cada caractere hexadecimal vale 4 bits. 160 bits é o tamanho do SHA-1. O tamanho sugere a função, mas não prova.",
"certo": [
"160",
"160bits"
],
"ph": "número"
},
{
"q": "O que o fornecedor deve fazer com as senhas?",
"aula": 3,
"w": "Todas as contas estão expostas a palpites rápidos. SHA-256 também é rápido. E quem repetiu a senha em outro serviço precisa saber.",
"ops": [
"Cifrar a tabela com AES",
"Invalidar as senhas de todos, avisar, e passar a guardar com Argon2id e salt por conta",
"Pedir só a Ana e Caio que troquem",
"Trocar SHA-1 por SHA-256"
],
"c": 1
},
{
"q": "Qual é a decisão sobre a 2.4.1?",
"aula": 4,
"w": "A assinatura falhou, e o endereço mudou. Apagar perde a evidência. Responder ao e-mail do aviso pode ser falar com o invasor.",
"ops": [
"Instalar, porque o hash confere",
"Instalar em uma máquina só, para testar",
"Não instalar, guardar o arquivo com hash e falar com o fornecedor por telefone já conhecido",
"Apagar o arquivo e esperar a próxima versão"
],
"c": 2
}
],
"modelo": "<p><b>Fato.</b> O SHA-256 do arquivo 2.4.1 é igual ao publicado na página. A assinatura da 2.4.1 não confere com a chave pública recebida em 2024. A da 2.4.0 confere com a mesma chave. A 2.4.1 troca o servidor de atualização por fornecedor-br.example, cujo certificado foi emitido em 23/12/2026. Na tabela do fórum, as contas ana e caio têm o mesmo hash.</p><p><b>Interpretação.</b> É provável que o arquivo tenha sido alterado depois de assinado, e que a página tenha sido alterada também. O endereço novo pode ser de quem fez a alteração. As senhas parecem guardadas em SHA-1 sem salt.</p><p><b>Lacuna.</b> Se o fornecedor errou ao publicar ou foi invadido. Se alguém já instalou a versão. Se a tabela é autêntica e se tem relação com a página.</p><p><b>Próximos passos.</b> Não instalar. Preservar o arquivo, a assinatura e a página, com hash e horário. Procurar o endereço novo nos registros de rede. Avisar o fornecedor pelo telefone do contrato. Trocar as senhas usadas no portal dele e em qualquer outro serviço onde se repitam.</p>"
}
]
]
});
