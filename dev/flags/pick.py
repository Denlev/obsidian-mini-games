import json, os, sys
root = sys.argv[1]
UN = """af al dz ad ao ag ar am au at az bs bh bd bb by be bz bj bt bo ba bw br bn bg bf bi cv kh cm ca cf td cl cn co km cg cd cr ci hr cu cy cz dk dj dm do ec eg sv gq er ee sz et fj fi fr ga gm ge de gh gr gd gt gn gw gy ht hn hu is in id ir iq ie il it jm jp jo kz ke ki kp kr kw kg la lv lb ls lr ly li lt lu mg mw my mv ml mt mh mr mu mx fm md mc mn me ma mz mm na nr np nl nz ni ne ng mk no om pk pw pa pg py pe ph pl pt qa ro ru rw kn lc vc ws sm st sa sn rs sc sl sg sk si sb so za ss es lk sd sr se ch sy tj tz th tl tg to tt tn tr tm tv ug ua ae gb us uy uz vu ve vn ye zm zw va ps""".split()
data = {c['code']: c for c in json.load(open(os.path.join(root, 'country.json')))}
miss = [c for c in UN if c not in data]
print('count', len(UN), 'missing', miss)
from collections import Counter
print(Counter(data[c].get('continent') for c in UN if c in data))
tot = sum(os.path.getsize(os.path.join(root, 'flags/4x3', c + '.svg')) for c in UN)
print('raw bytes', tot)
big = sorted(UN, key=lambda c: -os.path.getsize(os.path.join(root, 'flags/4x3', c + '.svg')))[:12]
print([(c, os.path.getsize(os.path.join(root, 'flags/4x3', c + '.svg'))) for c in big])
json.dump({c: data[c].get('continent') for c in UN}, open('continents.json', 'w'))
