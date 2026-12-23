## Do que trata esta aula
Quando um fabricante publica a correção de uma falha, começa uma corrida: quem se defende precisa instalar, e quem ataca tenta explorar quem ainda não instalou. Esta aula explica o que a inteligência artificial mudou nisso e como decidir o que corrigir primeiro quando não dá para corrigir tudo.

## Os termos
- **Vulnerabilidade:** falha em um programa que alguém pode usar para fazer algo não permitido.
- **CVE:** número que identifica cada falha pública, como CVE-2025-32711.
- **Correção**, ou *patch*: atualização que resolve a falha.
- **Exploração:** uso da falha em um ataque.
- **Dia zero:** falha explorada antes de existir correção.

## Por que a correção ajuda também o atacante
Comparando o programa antigo com o corrigido, é possível localizar o que mudou e, a partir disso, entender a falha. É como observar um muro recém-remendado: o remendo mostra onde estava o buraco, e os vizinhos com muros iguais ainda não consertaram os deles.

Essa análise exigia um especialista e dias de trabalho. A IA encurta o caminho. O Google já descreveu um servidor de atacantes que fazia a comparação de forma automática. O mesmo relato observa que muitos dos ataques gerados por IA **não funcionavam**. A tecnologia acelera, mas não faz tudo sozinha.

## O que mostram os números
A empresa VulnCheck registrou 495 falhas com exploração conhecida no primeiro semestre de 2026:

- em **23%** delas, já havia sinal de exploração no dia da publicação ou antes;
- a **mediana** entre a publicação e o sinal de exploração foi de 80 dias, contra 120 em 2025.

Mediana é o valor do meio: metade dos casos foi mais rápida, e metade, mais lenta. Um cuidado com esses números: muitos indícios só aparecem meses depois, então a contagem de 2026 ainda vai mudar.

Duas conclusões valem juntas. Para parte das falhas, mesmo uma atualização rápida chega tarde, e é preciso **procurar sinais de invasão**. Para a maioria, ainda há tempo, desde que a fila esteja na ordem certa.

## Por que a nota de gravidade não basta
O **CVSS** dá uma nota de 0 a 10 à gravidade de uma falha. Ele não diz se alguém a está usando nem se o seu sistema está acessível. Uma falha 9,8 em um computador de testes sem internet pode esperar. Uma falha 7,5 na VPN da empresa, já usada em ataques, não.

Duas fontes gratuitas completam a informação:

- **KEV:** catálogo da CISA, agência dos Estados Unidos, com falhas comprovadamente exploradas.
- **EPSS:** estimativa da probabilidade de exploração nos próximos 30 dias.

## Quatro perguntas para ordenar
Desde junho de 2026, a diretiva BOD 26-04 da CISA usa este critério:

1. O sistema está **exposto à internet**?
2. A falha está no **KEV**?
3. O ataque pode ser **automatizado**?
4. O atacante obtém controle **total ou parcial**?

| Situação | Prazo na diretiva |
| --- | --- |
| No KEV, com controle total | 3 dias, e verificar se já houve invasão |
| A maior parte das demais do KEV | 14 dias |

Só os órgãos federais dos Estados Unidos são obrigados a cumpri-la. Qualquer equipe pode adotar o raciocínio.

## Quando ainda não há correção
1. Retire o sistema da internet ou restrinja quem pode acessá-lo.
2. Desative o recurso vulnerável, se for possível.
3. Aplique a medida temporária indicada pelo fabricante.
4. Aumente o registro e procure sinais de invasão.
5. Se o risco for alto e o serviço puder parar, desligue até a correção sair.

## Corrigir não expulsa quem já entrou
A atualização fecha a passagem. Se alguém entrou antes, a conta que criou, a sessão aberta e as senhas que copiou continuam funcionando. Depois de corrigir uma falha explorada, verifique:

- contas e chaves novas;
- acessos de origens incomuns desde **antes** da publicação;
- arquivos alterados e tarefas agendadas;
- conexões de saída que você não reconhece.

Copie os registros antes de reiniciar o equipamento, porque alguns os perdem ao desligar.

## Em casa
Para uma pessoa, a decisão é mais simples: ligue as atualizações automáticas do celular, do computador e do navegador. Atualize também o roteador, que muita gente esquece. E substitua aparelhos que o fabricante deixou de atualizar.

## Erros comuns
- Tratar todas as falhas "críticas" da mesma forma. Se tudo é urgente, nada recebe prioridade.
- Não saber quais sistemas estão expostos. Sem uma lista de equipamentos, não há como responder à primeira pergunta.
- Registrar a falha como resolvida sem confirmar que a atualização foi instalada em todas as máquinas.
