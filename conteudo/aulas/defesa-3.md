## Do que trata esta aula
O incidente está confirmado. A equipe quer interromper o dano, e também precisa entender como ele aconteceu. As duas necessidades entram em conflito, porque ações apressadas destroem informações. Esta aula mostra uma ordem de trabalho que atende às duas e explica as obrigações com dados pessoais no Brasil.

## Uma comparação
Em um princípio de incêndio, a prioridade é salvar pessoas e conter o fogo. Depois, a perícia procura a causa. Se alguém limpar o local antes, a causa pode nunca ser descoberta e o incêndio pode se repetir. Na resposta a incidentes vale a mesma lógica: conter primeiro, preservando o que for possível.

## As funções da resposta
| Função | Pergunta |
| --- | --- |
| Detectar | O que está acontecendo e até onde foi? |
| Responder | Como conter, coletar, comunicar e remover? |
| Recuperar | Como voltar a operar com segurança? |
| Melhorar | O que muda para não se repetir? |

A referência mais usada é a publicação **SP 800-61 Rev. 3**, do NIST, de abril de 2025. Ela organiza a resposta pelas funções do modelo CSF 2.0 e trata governança, identificação e proteção como preparação. Muitos cursos ainda ensinam o ciclo da versão de 2012, que foi substituída.

## O que coletar primeiro
Algumas informações somem em segundos e outras duram anos. A **RFC 3227** recomenda coletar das mais voláteis para as menos:

1. memória, processos em execução e conexões de rede;
2. arquivos temporários;
3. disco;
4. registros enviados a outros servidores e cópias de segurança.

A **memória** guarda senhas em uso, chaves, programas que não estão no disco e o conteúdo de conexões. Ao desligar a máquina, ela se perde. Por isso, "desligue tudo" costuma ser um conselho ruim.

## Conter sem destruir
**Isolar da rede** é, na maioria dos casos, a primeira contenção. O invasor perde o acesso, e a máquina continua ligada, com a memória intacta. Pode ser feito pelo EDR, por uma rede separada no switch ou retirando o cabo.

Há um risco previsto na própria RFC: alguns programas maliciosos apagam provas quando percebem que perderam a rede. Se for possível, colete o essencial antes de isolar.

**Quando não esperar.** Se arquivos estão sendo cifrados agora, cada minuto custa mais dados. Interrompa imediatamente, mesmo que se perca informação. A regra é comparar o dano em andamento com o valor do que seria coletado.

**Conter não é só a máquina.** Lembre-se de contas (encerrar sessões e trocar senhas), chaves de acesso, regras de e-mail e acessos de fornecedores.

## Preservar com registro
**Cadeia de custódia** é o histórico de cada item coletado. Ela permite provar que o material analisado é o mesmo que foi retirado:

| Item | Quem | Quando | Como | SHA-256 | Guardado em |
| --- | --- | --- | --- | --- | --- |
| memoria-web01.raw | R. Lima | 23/12, 18h02 (BRT) | Ferramenta X, versão 2.1 | 4be1... | Cofre 3, disco A |

Trabalhe sempre em uma cópia. O original fica guardado. O hash, calculado na coleta e conferido depois, mostra se algo mudou.

## Remover e recuperar
1. Descubra a **porta de entrada** antes de limpar. Restaurar um backup com a mesma falha aberta repete o incidente.
2. Verifique a **data** do backup. Se a invasão começou há três semanas, a cópia da semana passada pode estar comprometida.
3. Prefira reinstalar a tentar limpar uma máquina em que o invasor foi administrador.
4. Volte aos poucos e monitore com atenção redobrada.

## Dados pessoais e a ANPD
Se o incidente pode causar **risco ou dano relevante** a pessoas, a LGPD exige comunicação à ANPD e aos titulares. A Resolução CD/ANPD nº 15, de 2024, define:

- **prazo de três dias úteis**, contado de quando a organização sabe que o incidente afetou dados pessoais;
- registro do incidente por pelo menos **cinco anos**, mesmo quando não houve comunicação.

Se faltarem informações, comunique o que se sabe e complemente depois. A decisão sobre comunicar deve envolver a pessoa encarregada pelos dados e o jurídico. Esta aula não substitui essa orientação.

## O que preparar antes
Em um incidente, ninguém decide bem sob pressão sem preparo. Deixe pronto, também em papel:

1. telefones da equipe, do fornecedor de internet, do jurídico e da seguradora;
2. quem pode autorizar desligar um sistema importante;
3. um canal de comunicação fora do e-mail da empresa, que pode estar invadido;
4. ferramentas de coleta em um dispositivo separado;
5. um exercício simulado por ano, no mínimo.

## Erros comuns
- Formatar a máquina no primeiro impulso.
- Discutir o incidente pelo e-mail comprometido.
- Desconectar só o computador onde o alerta apareceu, sem procurar os demais.
- Encerrar quando o sistema volta, sem reunião para registrar o que aprender.
