// Laboratório avançado: índice. O texto de cada aula fica em avancado-aulas/<id>.js e é carregado só quando a pessoa abre.
// Para marcar uma aula como pronta, troque pronta:0 por pronta:1 (ou remova o campo) e crie o arquivo avancado-aulas/<id>.js.
// Os ids viram endereço (/avancado/<id>/): só letras minúsculas e números, e nunca mude um id já publicado.
const AVANCADO={
partes:[
{id:"lab",nome:"1. Montar o laboratório",resumo:"Um ambiente só seu, isolado da internet e da sua rede de casa, onde testar é legal e seguro.",aulas:[
{id:"labvm",nome:"Máquina virtual: um computador dentro do seu",tempo:"25 min",resumo:"O que é virtualizar, por que todo estudo começa aqui e como instalar o VirtualBox."},
{id:"labkali",nome:"Instalar o Kali e conferir o download",tempo:"30 min",resumo:"Baixar o Kali pela fonte oficial, conferir o hash e a assinatura e criar a máquina."},
{id:"labrede",nome:"A rede isolada do laboratório",tempo:"25 min",resumo:"Ligar as máquinas entre si sem deixá-las falar com a internet nem com a sua casa."},
{id:"labterminal",nome:"O terminal sem medo",tempo:"35 min",resumo:"Mover-se pelo sistema, ler permissões, encadear comandos e entender o que é root."},
{id:"labalvos",nome:"Alvos feitos para estudar",tempo:"30 min",resumo:"Subir Metasploitable, DVWA e Juice Shop: máquinas propositalmente vulneráveis, legais de atacar."},
{id:"labmetodo",nome:"Autorização, as fases e a lei",tempo:"25 min",resumo:"O que separa um teste de um crime, as fases de um trabalho e o art. 154-A do Código Penal."}
]},
{id:"recon",nome:"2. Reconhecimento",resumo:"Descobrir o que existe antes de tocar em qualquer coisa.",aulas:[
{id:"reconpassivo",nome:"Reconhecimento passivo e OSINT",tempo:"",resumo:"O que dá para saber sem enviar um pacote ao alvo.",pronta:0},
{id:"recondns",nome:"DNS por dentro: dig, whois e dnsrecon",tempo:"",resumo:"Nomes, zonas e o que eles entregam.",pronta:0},
{id:"reconnmap",nome:"nmap: achar máquinas e portas",tempo:"",resumo:"A varredura que abre todo trabalho, lida linha por linha.",pronta:0},
{id:"reconservicos",nome:"nmap a fundo: versões e scripts",tempo:"",resumo:"Descobrir o serviço exato e usar os scripts do NSE.",pronta:0}
]},
{id:"web",nome:"3. Aplicações web",resumo:"O lugar onde mais se encontra, e mais se defende.",aulas:[
{id:"webmapa",nome:"Mapear um site: whatweb, nikto e diretórios",tempo:"",resumo:"Entender a aplicação antes de testar.",pronta:0},
{id:"webdvwa",nome:"Injeção de SQL na mão, no DVWA",tempo:"",resumo:"Como funciona, passo a passo, e por que acontece.",pronta:0},
{id:"websqlmap",nome:"sqlmap com autorização",tempo:"",resumo:"A ferramenta que automatiza, usada com responsabilidade.",pronta:0},
{id:"webjuice",nome:"Juice Shop e o OWASP Top 10",tempo:"",resumo:"As dez falhas mais comuns, em um alvo moderno.",pronta:0}
]},
{id:"senha",nome:"4. Senhas",resumo:"Como senhas são guardadas, quebradas e protegidas.",aulas:[
{id:"senhahash",nome:"Hashes: identificar e quebrar com john e hashcat",tempo:"",resumo:"O que é um hash e por que uma senha fraca cai em segundos.",pronta:0},
{id:"senhaservico",nome:"hydra contra os serviços do laboratório",tempo:"",resumo:"Teste de senha em serviço de rede, e os seus limites.",pronta:0},
{id:"senhadefesa",nome:"A defesa: política de senha e segundo fator",tempo:"",resumo:"O que torna tudo isto inútil para o atacante.",pronta:0}
]},
{id:"rede",nome:"5. Rede e tráfego",resumo:"Ver o que passa no fio e entender o que o protege.",aulas:[
{id:"redecaptura",nome:"Capturar tráfego: tcpdump e tshark",tempo:"",resumo:"Gravar e ler pacotes pela linha de comando.",pronta:0},
{id:"redemitm",nome:"ARP spoofing no laboratório",tempo:"",resumo:"O desvio clássico de rede local e por que o TLS o derrota.",pronta:0}
]},
{id:"wifi",nome:"6. Redes sem fio",resumo:"Como o Wi-Fi é protegido e onde ele falha.",aulas:[
{id:"wifimonitor",nome:"Modo monitor e captura do handshake",tempo:"",resumo:"O que a placa precisa fazer e o que é capturado.",pronta:0},
{id:"wifihandshake",nome:"aircrack-ng em uma captura de laboratório",tempo:"",resumo:"Testar a senha de uma rede sua, a partir do arquivo.",pronta:0}
]},
{id:"exp",nome:"7. Exploração",resumo:"Transformar uma falha conhecida em acesso, em alvo autorizado.",aulas:[
{id:"expmsf",nome:"Metasploit: estrutura e um exploit no laboratório",tempo:"",resumo:"Módulos, opções e o que acontece de verdade.",pronta:0},
{id:"expbusca",nome:"Achar e ler um exploit com segurança",tempo:"",resumo:"searchsploit, CVE e por que ler o código antes de rodar.",pronta:0},
{id:"exppos",nome:"Depois do acesso, e como a defesa vê",tempo:"",resumo:"O que o atacante procura e o rastro que deixa.",pronta:0}
]},
{id:"peric",nome:"8. Forense e engenharia reversa",resumo:"Ler o que um arquivo, uma memória ou um programa escondem.",aulas:[
{id:"forarquivo",nome:"Esconderijos em arquivos: file, binwalk, exiftool",tempo:"",resumo:"O que há dentro de um arquivo além do que ele aparenta.",pronta:0},
{id:"formemoria",nome:"Memória viva: Volatility",tempo:"",resumo:"O que uma cópia da memória revela sobre uma máquina.",pronta:0},
{id:"revbin",nome:"Engenharia reversa básica: strings, ltrace, radare2",tempo:"",resumo:"Primeiro olhar dentro de um programa.",pronta:0}
]},
{id:"fim",nome:"9. Fechar o trabalho",resumo:"O que transforma um estudo em algo útil para quem defende.",aulas:[
{id:"relatorio",nome:"O relatório: do achado ao conserto",tempo:"",resumo:"Escrever para que a falha seja corrigida, não só encontrada.",pronta:0}
]},
{id:"mapa",nome:"Mapa das ferramentas",resumo:"Todas as ferramentas desta trilha, por função, com a aula de cada uma.",aulas:[
{id:"ferramentas",nome:"Todas as ferramentas, por função",tempo:"",resumo:"Uma tabela para achar a ferramenta certa e a aula que a ensina.",pronta:0}
]}
],
textos:{}};
