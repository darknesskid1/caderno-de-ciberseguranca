## Do que trata esta aula
Quando se fala em segurança digital, a primeira imagem costuma ser a de um segredo roubado. Mas um sistema pode falhar de outras formas: a informação pode estar **errada** ou pode não estar **disponível** na hora em que alguém precisa dela. A área organiza essas falhas em três propriedades, que formam a base de quase todo o resto.

## Um exemplo do dia a dia
Pense no prontuário de um paciente em uma clínica.

- Se um desconhecido lê o prontuário, a clínica perdeu a **confidencialidade**.
- Se alguém troca o tipo sanguíneo registrado, perdeu a **integridade**.
- Se o sistema cai no meio de uma consulta, perdeu a **disponibilidade**.

O prontuário é o mesmo nos três casos, mas o dano e a solução são diferentes. Por isso vale separar.

## As três propriedades
| Propriedade | Pergunta que ela responde | Quando se perde |
| --- | --- | --- |
| **Confidencialidade** | Só vê quem tem autorização? | Prontuários vazados |
| **Integridade** | A informação está correta e só foi alterada por quem podia? | Boleto com a conta trocada |
| **Disponibilidade** | Funciona quando preciso? | Hospital sem sistema |

Em inglês, as iniciais formam a sigla **CIA**: *confidentiality, integrity, availability*. Você vai encontrá-la em provas, normas e vagas. Não tem relação com a agência americana.

## O que protege cada uma
Cada propriedade tem proteções próprias. Uma proteção boa para uma pode não ajudar em nada a outra.

- **Confidencialidade:** controle de acesso, que define quem pode abrir o quê, e **criptografia**, que embaralha os dados para que só quem tem a chave consiga ler.
- **Integridade:** registro de quem alterou, aprovação por duas pessoas e **hash**, um cálculo que muda quando o arquivo muda. O módulo Criptografia explica como.
- **Disponibilidade:** cópia de segurança, equipamento reserva, energia de emergência e manutenção.

Um exemplo de confusão comum: criptografar o banco de dados protege a confidencialidade. Se o servidor pegar fogo, a criptografia não traz os dados de volta. Quem faz isso é o backup.

## Quando uma atrapalha a outra
Exigir três confirmações para abrir um prontuário dificulta o acesso indevido. A mesma exigência pode atrasar uma emergência. Proteger mais um lado muitas vezes custa no outro.

Não existe uma configuração que deixe as três no máximo. O trabalho é decidir **qual pesa mais em cada sistema**:

| Sistema | O que costuma pesar mais | Motivo |
| --- | --- | --- |
| Site de notícias | Integridade e disponibilidade | O conteúdo já é público, mas não pode ser adulterado nem sair do ar |
| Resultado de exame de saúde | Confidencialidade e integridade | Expor causa dano, e um resultado errado também |
| Controle de uma máquina industrial | Integridade e disponibilidade | Uma ordem errada ou uma parada pode ferir pessoas |
| Conversa com um advogado | Confidencialidade | O sigilo é o centro da relação |

## Como classificar um incidente
Use três perguntas, sempre sobre o **efeito**, e não sobre a técnica do ataque:

1. Alguém viu o que não podia?
2. Alguma informação ficou errada ou foi alterada sem autorização?
3. Alguém deixou de conseguir usar o serviço?

Pode haver mais de um "sim". Um **ransomware**, programa que embaralha os arquivos e cobra resgate, tira a disponibilidade na hora. Muitos grupos copiam os dados antes, para ameaçar publicar. Nesse caso, a confidencialidade também foi perdida, mesmo que isso só apareça dias depois.

Um incidente também não precisa de um criminoso. Um funcionário que apaga uma pasta por engano causa perda de disponibilidade. Um cadastro digitado errado é um problema de integridade.

## Erros comuns
- **Tratar segurança como sinônimo de sigilo.** Isso deixa de fora backup, conferência de dados e planos para queda.
- **Esquecer a integridade.** Um sistema fora do ar chama atenção no mesmo minuto. Um dado errado pode ser usado por meses antes de alguém perceber.
- **Guardar o backup no mesmo lugar.** Uma cópia no mesmo servidor protege contra um arquivo apagado por engano, mas não contra defeito do disco, incêndio ou ransomware.

## Como aplicar
Escolha um sistema que você usa, no trabalho, na escola ou em casa, e responda por escrito:

1. O que acontece se todos puderem ver estas informações?
2. O que acontece se uma delas estiver errada e ninguém perceber?
3. O que acontece se o sistema parar por um dia? E por uma semana?

A resposta mais grave mostra onde começar a investir.
