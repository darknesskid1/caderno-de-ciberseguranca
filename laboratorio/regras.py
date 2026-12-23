#!/usr/bin/env python3
"""Quatro regras de detecção simples sobre um auth.log. Uso: python3 regras.py linux-auth.log linux-avaliacao.log
Material do módulo Defesa e monitoramento. Os registros são de um laboratório isolado, com dados fictícios."""
import re
import sys
from collections import defaultdict
from datetime import datetime

LINHA = re.compile(r'^(\S+) (\S+) (\w+)\[\d+\]: (.*)$')
LOGIN = re.compile(r'^(Failed|Accepted) password for (?:invalid user )?(\S+) from (\S+)')


def eventos(arquivo):
    """Normaliza: cada linha vira um evento com os mesmos campos."""
    for linha in open(arquivo, encoding='utf-8'):
        m = LINHA.match(linha)
        if not m:
            continue
        hora, maquina, programa, texto = m.groups()
        base = {'hora': datetime.fromisoformat(hora), 'maquina': maquina}
        login = LOGIN.match(texto)
        if login:
            yield {**base, 'tipo': 'login', 'ok': login[1] == 'Accepted', 'conta': login[2], 'origem': login[3]}
        elif programa == 'useradd' and texto.startswith('new user'):
            yield {**base, 'tipo': 'conta', 'conta': re.search(r'name=([^,]+)', texto)[1], 'origem': '-'}


def avaliar(lista):
    alertas = []
    por_conta, por_origem, falhas = defaultdict(int), defaultdict(set), defaultdict(int)
    avisou = set()

    def alerta(regra, e, motivo):
        alertas.append((e['hora'], regra, e['maquina'], e['conta'], e['origem'], motivo))

    for e in lista:
        maquina = e['maquina']
        if e['tipo'] == 'conta':
            alerta('R4 conta criada', e, 'nova conta no sistema')
        elif not e['ok']:
            por_conta[maquina, e['conta']] += 1
            por_origem[maquina, e['origem']].add(e['conta'])
            falhas[maquina, e['origem'], e['conta']] += 1
            if por_conta[maquina, e['conta']] == 6:
                alerta('R1 falhas por conta', e, 'mais de 5 falhas na mesma conta')
            if len(por_origem[maquina, e['origem']]) == 4 and (maquina, e['origem']) not in avisou:
                avisou.add((maquina, e['origem']))
                alerta('R2 contas por origem', e, 'falhas em 4 contas da mesma origem')
        elif falhas[maquina, e['origem'], e['conta']]:
            n = falhas[maquina, e['origem'], e['conta']]
            alerta('R3 sucesso após falha', e, f'{n} falha(s) antes do sucesso')
    return alertas


if __name__ == '__main__':
    todos = sorted((e for a in sys.argv[1:] for e in eventos(a)), key=lambda e: e['hora'])
    print(len(todos), 'eventos')
    for hora, regra, maquina, conta, origem, motivo in avaliar(todos):
        print(f'{hora:%H:%M:%S}  {regra:22} {maquina:6} {conta:9} {origem:14} {motivo}')
