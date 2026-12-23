## Qual é o problema
Muita gente usa a mesma senha em vários lugares. Quando um desses lugares é invadido, a senha vazada abre todos os outros. O criminoso não precisa atacar o seu banco. Basta que uma loja pequena, onde você comprou uma vez, tenha guardado mal os dados.

## Como uma senha é descoberta
1. **Vazamento.** Um site é invadido e a lista de e-mails e senhas é copiada. Sites cuidadosos não guardam a senha, e sim um resultado de cálculo chamado **hash**, que não pode ser desfeito diretamente. Mas senhas fracas são descobertas por tentativa: o criminoso calcula o hash de milhões de senhas comuns e compara.
2. **Teste automático em outros sites.** Um programa pega cada par de e-mail e senha vazado e tenta entrar em centenas de serviços. Em inglês, chama-se *credential stuffing*.
3. **Adivinhação.** Nome do filho, time, data de nascimento e `123456` são as primeiras tentativas.
4. **Página falsa.** Você mesmo digita a senha em um site que imita o verdadeiro.
5. **Programa espião.** Um programa instalado sem querer copia as senhas salvas no navegador.

A mesma senha forte em dez sites resolve o item 3, mas não os itens 1 e 2. Por isso **senha diferente em cada lugar** importa mais do que uma senha complicada.

## O que faz uma senha ser forte
O que mais conta é o **tamanho**. Cada letra a mais multiplica o número de combinações.

| Senha | Combinações possíveis | Comentário |
| --- | --- | --- |
| 6 números | 1 milhão | Um programa testa todas em um instante, se não houver bloqueio |
| 8 letras minúsculas | 209 bilhões | Pouco para um computador com placa de vídeo |
| 16 letras minúsculas ao acaso | mais de 43 sextilhões | Fora do alcance por tentativa |

A conta só vale para senhas escolhidas **ao acaso**. `Flamengo2024!` tem 13 caracteres, mas segue um padrão que os programas testam cedo: palavra, ano e sinal.

As recomendações atuais do NIST, o instituto de padrões dos Estados Unidos, seguem essa ideia: senhas longas, sem obrigação de misturar símbolos e sem troca periódica. A troca é necessária quando há sinal de vazamento.

## Gerenciador de senhas
É um aplicativo que cria e guarda uma senha diferente para cada site. Você decora só a senha dele, chamada de senha mestra.

**Não é perigoso guardar tudo em um lugar?** É uma troca, e ela compensa para quase todo mundo. As senhas ficam cifradas com a senha mestra. O risco de uma senha repetida vazar é muito maior do que o de alguém quebrar um cofre bem protegido.

Há uma vantagem pouco conhecida: o gerenciador preenche a senha só no **endereço verdadeiro**. Se ele não oferecer a senha em uma página que parece a do banco, o endereço provavelmente é falso.

Opções: o gerenciador do próprio celular (Google ou Apple), ou aplicativos como Bitwarden e KeePassXC. Um caderno guardado em casa também é melhor do que repetir senhas. O risco dele é outro: quem frequenta a casa.

## Como criar a senha mestra
Escolha quatro ou cinco palavras sem relação entre si, sorteadas e não inventadas a partir da sua vida. Abra um livro em páginas aleatórias, por exemplo. O resultado fica como `girafa-torneira-violeta-pastel-norte`. É longo, fácil de lembrar e difícil de adivinhar. Não use este exemplo, porque ele está publicado.

## Por onde começar
Trocar tudo de uma vez cansa. Siga esta ordem:

1. **E-mail principal.** Ele recebe os links de "esqueci minha senha" de todas as outras contas. Quem entra nele entra em tudo.
2. **Bancos e gov.br.**
3. **WhatsApp e redes sociais.**
4. **O resto**, aos poucos, quando você for usar cada site.

Em cada um, ative também [a verificação em duas etapas](#golpes-duas-etapas).

## Perguntas comuns
**Como sei se a minha senha vazou?** Os gerenciadores do Google e da Apple avisam. O site [Have I Been Pwned](https://haveibeenpwned.com/) mostra em quais vazamentos o seu e-mail aparece. Nunca digite a sua senha em um site que promete verificar vazamento.

**Salvar a senha no navegador é ruim?** É melhor do que repetir. Mas programas espiões procuram esse lugar primeiro. O CERT.br recomenda não salvar ali as contas mais importantes.

## Se digitou a senha em um site falso
Siga [estes passos](#socorro-senha), começando pelo e-mail.

## Fontes
- [CERT.br, fascículo de autenticação](https://cartilha.cert.br/guardiao/fasciculo-autenticacao-egc.pdf)
- [NIST SP 800-63B-4, em inglês](https://pages.nist.gov/800-63-4/sp800-63b.html)
