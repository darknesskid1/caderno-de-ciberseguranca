## Do que trata esta aula
Uma empresa gera milhões de linhas de registro por dia. Ninguém consegue ler tudo. Esta aula explica como uma equipe transforma esse volume em poucos avisos úteis e por que uma regra bem escrita pode, ainda assim, deixar um ataque passar.

## O que é um SOC
**SOC** é a sigla em inglês para centro de operações de segurança. É a equipe, e não um programa, que acompanha os sistemas e reage a problemas. Pode ter dezenas de pessoas em turnos ou ser um serviço contratado.

O trabalho lembra o de uma central de monitoramento de alarmes: sensores enviam sinais, um sistema filtra, e uma pessoa decide se manda alguém verificar.

## Do registro à decisão
| Etapa | O que acontece | O que pode dar errado |
| --- | --- | --- |
| Coletar | Cada máquina envia os registros | Uma para de enviar e ninguém percebe |
| Normalizar | Formatos diferentes ganham os mesmos campos | Horários em fusos misturados |
| Correlacionar | Uma regra relaciona eventos | A regra observa o campo errado |
| Alertar | Uma pessoa é avisada | Avisos demais, e a equipe passa a ignorar |

**Normalizar** merece um exemplo. O Linux escreve `from 192.168.10.40`, o Windows usa um campo chamado `Endereço de Rede de Origem` e o firewall escreve `src=192.168.10.40`. Para uma regra comparar os três, todos precisam virar um campo só, como `origem`.

## As ferramentas
- **SIEM:** reúne registros de várias fontes, permite pesquisar e aplica regras. Exemplos: Wazuh, Splunk, Microsoft Sentinel, Elastic.
- **EDR:** instalado em cada computador, observa processos e arquivos e pode isolar a máquina.
- **IDS:** observa o tráfego de rede e avisa.
- **IPS:** faz o mesmo e também bloqueia.

Nenhuma delas funciona bem apenas instalada. Todas dependem de ajuste ao ambiente.

## Uma regra é uma pergunta
Veja duas regras sobre falhas de senha:

- **Regra A:** mais de 5 falhas na **mesma conta** em 10 minutos.
- **Regra B:** falhas em 4 **contas diferentes** vindas da mesma origem em 10 minutos.

Um atacante testa uma única senha em 50 contas. Cada conta tem só uma falha, então a regra A não dispara. A regra B dispara na quarta conta. Já um ataque com 200 senhas em uma conta só dispara a A, e não a B.

Nenhuma é melhor. Elas respondem a perguntas diferentes, e um ambiente precisa de ambas.

Uma regra pode ser escrita assim, em um formato simplificado:

```
regra: tentativa em varias contas
fonte: registros de acesso
condicao: resultado = falha
agrupar por: origem
disparar quando: contas distintas >= 4 em 10 minutos
ignorar: origem = servidor da equipe de testes
```

Existe um formato aberto para compartilhar regras entre ferramentas, o **Sigma**.

## Escolhendo o limite
Um limite baixo gera muitos avisos falsos. Um limite alto deixa passar. Para escolher:

1. aplique a regra aos registros do último mês e conte quantas vezes ela teria disparado;
2. aplique a um ataque conhecido ou simulado e veja se dispara, e **quando**;
3. ajuste e anote o motivo do valor escolhido.

O "quando" importa. Uma regra que dispara dez minutos depois da invasão ajuda menos do que uma que dispara durante a tentativa.

## O que significa a falta de alertas
Uma regra ficou seis meses sem disparar. Existem três explicações:

1. não houve ataque daquele tipo;
2. a regra não cobre o que ocorreu;
3. o registro deixou de chegar.

Olhando de fora, as três parecem iguais. O teste periódico com um caso conhecido separa a segunda. Para a terceira, crie um alerta de **ausência**: se uma máquina que envia registros a cada minuto fica uma hora em silêncio, alguém precisa verificar. Um invasor pode ter desligado o envio.

## Por onde começar em uma empresa pequena
1. Ligue os registros de acesso ao e-mail e aos sistemas principais.
2. Envie cópias para um lugar em que o administrador comum não apague.
3. Crie poucas regras: entrada de país incomum, conta de administrador criada, regra nova de encaminhamento de e-mail, antivírus desativado.
4. Defina quem recebe o aviso e o que essa pessoa faz.

Um aviso que chega a uma caixa que ninguém lê não protege.

## Erros comuns
- Coletar tudo sem saber para quê. O custo sobe e ninguém olha.
- Copiar regras prontas sem testar no próprio ambiente.
- Medir a equipe pela quantidade de alertas fechados. Isso incentiva fechar rápido, e não investigar.
