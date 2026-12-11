import json, math, os, re, sys, gzip, base64
import xml.etree.ElementTree as ET
SVG = 'http://www.w3.org/2000/svg'; XL = 'http://www.w3.org/1999/xlink'
ET.register_namespace('', SVG); ET.register_namespace('xlink', XL)
root = sys.argv[1]; TOL = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0
codes = json.load(open('continents.json'))
NUM = re.compile(r'[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?')

def tscale(t):
    s = 1.0
    for name, args in re.findall(r'(\w+)\s*\(([^)]*)\)', t or ''):
        v = [float(x) for x in NUM.findall(args)]
        if name == 'scale': s *= math.sqrt(abs(v[0] * (v[1] if len(v) > 1 else v[0])))
        elif name == 'matrix': s *= math.sqrt(abs(v[0] * v[3] - v[1] * v[2]))
    return s

def fmt(x, d):
    x = round(x, d)
    if x == 0: return '0'
    s = ('%.' + str(d) + 'f') % x
    if '.' in s: s = s.rstrip('0').rstrip('.')
    if s.startswith('0.'): s = s[1:]
    elif s.startswith('-0.'): s = '-' + s[2:]
    return s

def join(nums):
    out = ''
    for n in nums:
        if out and not (n.startswith('-') or (n.startswith('.') and ('.' in re.split(r'[-\s]', out)[-1]))):
            out += ' '
        out += n
    return out

ARGS = {'m': 2, 'l': 2, 'h': 1, 'v': 1, 'c': 6, 's': 4, 'q': 4, 't': 2, 'a': 7, 'z': 0}

def shrink_path(d, dec):
    toks = re.findall(r'[MmLlHhVvCcSsQqTtAaZz]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?', d)
    i = 0; cx = cy = 0.0; ox = oy = 0.0   # exact current point
    px = py = 0.0; spx = spy = 0.0       # output (rounded) current point
    sx = sy = 0.0; res = []; cmd = None
    q = 10 ** -dec
    def r(v): return round(v / q) * q
    while i < len(toks):
        if re.match(r'[A-Za-z]', toks[i]): cmd = toks[i]; i += 1
        lc = cmd.lower(); rel = cmd.islower(); n = ARGS[lc]
        if lc == 'z':
            res.append(('z', [])); cx, cy = sx, sy; px, py = spx, spy; continue
        a = [float(x) for x in toks[i:i + n]]; i += n
        if lc == 'm' or lc == 'l' or lc == 't':
            x, y = (a[0] + cx, a[1] + cy) if rel else (a[0], a[1])
            dx, dy = r(x - px), r(y - py)
            res.append((lc, [dx, dy])); cx, cy = x, y; px += dx; py += dy
            if lc == 'm': sx, sy, spx, spy = cx, cy, px, py; cmd = 'l' if rel else 'L'
        elif lc == 'h':
            x = a[0] + cx if rel else a[0]; dx = r(x - px); res.append(('h', [dx])); cx = x; px += dx
        elif lc == 'v':
            y = a[0] + cy if rel else a[0]; dy = r(y - py); res.append(('v', [dy])); cy = y; py += dy
        elif lc in 'csq':
            pts = [(a[k] + cx, a[k + 1] + cy) if rel else (a[k], a[k + 1]) for k in range(0, n, 2)]
            out = []
            for (x, y) in pts[:-1]: out += [r(x - px), r(y - py)]
            ex, ey = pts[-1]; dx, dy = r(ex - px), r(ey - py); out += [dx, dy]
            res.append((lc, out)); cx, cy = ex, ey; px += dx; py += dy
        elif lc == 'a':
            ex, ey = (a[5] + cx, a[6] + cy) if rel else (a[5], a[6])
            dx, dy = r(ex - px), r(ey - py)
            res.append(('a', [r(a[0]), r(a[1]), a[2], int(a[3]), int(a[4]), dx, dy])); cx, cy = ex, ey; px += dx; py += dy
    # serialise; the first m is absolute (from 0,0 it is the same numbers)
    s = ''; last = None
    for k, (c, v) in enumerate(res):
        nums = [fmt(x, dec) if not (c == 'a' and j in (2, 3, 4)) else fmt(x, 3) for j, x in enumerate(v)]
        body = join(nums)
        if k == 0 and c == 'm': c = 'M'
        if c == last and c not in ('m', 'M', 'z'):
            s += ('' if body.startswith('-') else ' ') + body
        else:
            s += c + body
        last = 'L' if c == 'M' else 'l' if c == 'm' else c
    return s

def walk(el, scale, in_defs, stats):
    tag = el.tag.split('}')[-1]
    scale *= tscale(el.get('transform'))
    if tag in ('defs', 'symbol', 'pattern', 'marker'): in_defs = True
    if tag == 'path' and el.get('d') and not in_defs:
        dec = max(0, math.ceil(math.log10(scale / TOL)) if scale > 0 else 2)
        old = el.get('d'); new = shrink_path(old, dec)
        if len(new) < len(old): el.set('d', new); stats[0] += len(old) - len(new)
    for ch in el: walk(ch, scale, in_defs, stats)

out = {}; saved = 0
for c in codes:
    tree = ET.parse(os.path.join(root, 'flags/4x3', c + '.svg')); svg = tree.getroot()
    svg.attrib.pop('id', None)
    vb = [float(x) for x in svg.get('viewBox').split()]
    stats = [0]; walk(svg, 640 / vb[2], False, stats); saved += stats[0]
    s = ET.tostring(svg, encoding='unicode')
    s = re.sub(r'>\s+<', '><', s).strip(); s = re.sub(r'\s+', ' ', s)
    if 'xlink:' not in s.replace('xmlns:xlink', ''): s = s.replace(' xmlns:xlink="%s"' % XL, '')
    out[c] = s
raw = json.dumps(out, separators=(',', ':'), ensure_ascii=False).encode()
gz = gzip.compress(raw, 9); b64 = base64.b64encode(gz).decode()
print('TOL', TOL, 'saved in paths', saved, 'json', len(raw), 'gzip', len(gz), 'base64', len(b64))
open('flags.small.json', 'wb').write(raw); open('flags.small.b64.txt', 'w').write(b64)
