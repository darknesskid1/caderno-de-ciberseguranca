## Consulta WHOIS e DNS
Todo domínio na internet precisa ser registrado, e o registro é público em parte. O **WHOIS** responde quem registrou, por qual empresa e desde quando. O **DNS** responde para quais máquinas o nome aponta e quem recebe os e-mails.

Quem ataca usa isso para montar um mapa: serviços contratados, provedor de e-mail, subdomínios esquecidos. Quem se defende usa as mesmas consultas para avaliar um site suspeito.

O que olhar na resposta:

- **Data de criação.** Uma loja que diz ter dez anos e um domínio de três dias não combinam.
- **Titular.** Em domínios `.br`, o registro costuma mostrar o CNPJ. Compare com o do site.
- **Servidores de e-mail (MX)** e registros de texto (TXT), que revelam serviços usados.

Domínio novo não prova golpe, e domínio antigo não prova honestidade, porque pode ter sido comprado ou invadido. É uma pista para somar às outras.

## Busca avançada
Buscadores visitam páginas automaticamente e guardam o que encontram. Se um arquivo interno está em um endereço sem senha e algum link leva até ele, pode aparecer no resultado.

Operadores refinam a busca: `site:` limita a um domínio, `filetype:` a um tipo de arquivo, e aspas exigem a frase exata. São recursos comuns do buscador. O problema é o arquivo estar exposto, e não a busca.

**Verificando a sua organização:** pesquise o seu domínio com `filetype:xlsx`, `filetype:pdf` e palavras como "confidencial" ou "senha". Se encontrar algo:

1. coloque o arquivo atrás de login ou retire do ar;
2. peça a remoção do resultado ao buscador;
3. veja nos registros quem já baixou;
4. troque as senhas que estiverem no conteúdo.

O arquivo `robots.txt` só pede aos buscadores que não visitem uma pasta. Ele é público e, por isso, acaba indicando onde ela está.

## Metadados de arquivos
**Metadados** são dados sobre o arquivo, guardados dentro dele. Uma foto pode registrar modelo da câmera, horário e coordenadas. Um documento guarda autor, programa usado e, às vezes, o nome da pasta na rede da empresa.

Separadamente parecem inofensivos. Juntos, permitem descobrir nomes de usuário, versões de programas e a rotina de alguém.

**Para ver:** no Windows, botão direito, Propriedades, Detalhes. No laboratório, `exiftool`. Para fotos, o [raio-x](#raiox) deste site mostra sem enviar a imagem.

**Para remover:** no Windows, a mesma tela tem "Remover Propriedades e Informações Pessoais". No Word, use Arquivo, Informações, "Inspecionar Documento". Imprimir em PDF não garante a limpeza.

Metadados também servem à investigação, mas podem ser alterados. Um horário dentro do arquivo é um indício, que precisa ser confirmado por outra fonte.

## Redes sociais
Muito do que um golpista precisa já está publicado: cargo no LinkedIn, equipe em uma foto de confraternização, férias no Instagram. Vagas de emprego contam quais sistemas a empresa usa.

**Como isso vira ataque:** um perfil mostra que a diretora está em viagem. Outro mostra quem cuida dos pagamentos. O golpista escreve para essa pessoa em nome da diretora, cita a viagem e pede um pagamento urgente. Os detalhes corretos dão credibilidade.

**O que revisar nas fotos:** crachás, telas ao fundo, quadros com anotações, placas de carro, uniforme escolar das crianças.

**Para equipes:** em vez de proibir redes sociais, combine que pedidos de pagamento são sempre confirmados por outro canal. Assim, a informação publicada perde utilidade para o golpe.

## Bases de varredura
Serviços como Shodan e Censys tentam se conectar a endereços da internet inteira, o tempo todo, e guardam o que cada um responde: porta aberta, tipo de equipamento, versão do programa. Depois oferecem uma busca, como um catálogo.

Assim, quem quer encontrar câmeras de um modelo com falha não precisa procurar uma a uma. Consulta o catálogo. O dono da câmera não percebe, porque a consulta não toca no equipamento.

**Uso defensivo:** pesquise os endereços da sua empresa. Procure:

- painel de administração acessível de fora;
- área de trabalho remota (porta 3389);
- banco de dados sem senha;
- equipamento que ninguém reconhece.

O resultado pode estar desatualizado em dias ou semanas. Confirme antes de concluir que algo está aberto, e verifique de novo depois de fechar.

## Varredura de portas
Uma máquina oferece cada serviço em uma **porta** numerada, como as salas de um prédio. A varredura tenta bater em cada uma e anota o resultado:

| Resposta | Significado |
| --- | --- |
| Aberta | Há um programa atendendo |
| Fechada | A máquina respondeu que não há ninguém ali |
| Filtrada | Nada voltou. Um firewall provavelmente descartou |

Com `-sV`, o nmap também conversa com o serviço para tentar descobrir a versão. É uma estimativa e pode errar.

**Na sua rede:** faça a varredura das suas máquinas e compare com a lista do que deveria existir. A diferença entre as duas é o que precisa de atenção.

Varredura não é invasão, mas aparece nos registros do alvo e pode violar contratos ou regras do provedor. Faça só em equipamentos seus ou com autorização por escrito.
