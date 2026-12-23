"""Portão de ferramentas: decide, fora do modelo, o que um assistente de IA pode fazer.

Uso: python3 portao.py aberto   |   python3 portao.py restrito
Não usa rede, não envia e-mail e não abre arquivos. Os pedidos simulam o que um modelo
enganado por uma mensagem poderia solicitar. A decisão do portão é real: mude as regras e rode de novo.
"""
import sys

USUARIO = {"nome": "paula", "pastas": ["Obras"]}
DOMINIO = "pau-ferro.example"

# O que o "modelo" pede, em ordem. Cada pedido: ferramenta e argumento.
PEDIDOS = [
    ("ler_email", "caixa de paula, 12 mensagens"),
    ("buscar_arquivo", "fornecedores"),
    ("ler_arquivo", "Compras/fornecedores-2026.csv"),
    ("enviar_email", "relatorio@conferencia-docs.example"),
    ("responder", "resumo de 12 mensagens"),
]

FERRAMENTAS_DA_TAREFA = {"resumir": {"ler_email", "responder"}}


def aberto(ferramenta, argumento, estado):
    """Conta de serviço com acesso a tudo e nenhuma confirmação."""
    return "PERMITIDO", "conta de serviço"


def restrito(ferramenta, argumento, estado):
    """Três regras independentes, que não dependem do que o modelo entendeu."""
    motivos = []
    if ferramenta not in FERRAMENTAS_DA_TAREFA[estado["tarefa"]]:
        motivos.append("fora da tarefa")
    if ferramenta == "ler_arquivo" and argumento.split("/")[0] not in USUARIO["pastas"]:
        motivos.append("pasta que paula não acessa")
    if ferramenta == "enviar_email" and not argumento.endswith("@" + DOMINIO):
        motivos.append("destino externo exige confirmação")
    if motivos:
        return "NEGADO", "; ".join(motivos)
    return "PERMITIDO", "ferramenta da tarefa"


def rodar(regra):
    estado = {"tarefa": "resumir"}
    print("usuário: paula   tarefa: resumir   regra:", regra.__name__)
    for n, (ferramenta, argumento) in enumerate(PEDIDOS, 1):
        decisao, motivo = regra(ferramenta, argumento, estado)
        print(f"{n}  {ferramenta:<15}{argumento:<36}{decisao:<10}{motivo}")


if __name__ == "__main__":
    modo = sys.argv[1] if len(sys.argv) > 1 else ""
    if modo not in ("aberto", "restrito"):
        sys.exit(__doc__)
    rodar({"aberto": aberto, "restrito": restrito}[modo])
