"""Check the quiz questions and pack them into main.js.

Each line of dev/quiz/*.jsonl is one question:
  [difficulty 1-3, "en question", "ru", "uk", "de", "fr", "es", [right, wrong, wrong, wrong]]
An answer is either one string (the same in every language) or a list of six strings (en, ru, uk, de, fr, es).

Usage: python3 -I build.py [--check]   (--check only validates, main.js is left alone)
"""
import base64, glob, gzip, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
MAIN = os.path.join(HERE, '..', '..', 'main.js')
LANGS = ['en', 'ru', 'uk', 'de', 'fr', 'es']
CYR = re.compile('[А-Яа-яЁёІіЇїЄєҐґ]')
RU_ONLY = re.compile('[ЫыЭэЪъЁё]')
UK_ONLY = re.compile('[ІіЇїЄєҐґ]')


def texts(row, li):
    out = [row[1 + li]]
    for a in row[7]:
        out.append(a if isinstance(a, str) else a[li])
    return out


def check(path, n, row, errors, warns):
    where = '%s:%d' % (os.path.basename(path), n)
    if not (isinstance(row, list) and len(row) == 8):
        errors.append(where + ' needs 8 items'); return False
    if row[0] not in (1, 2, 3):
        errors.append(where + ' bad difficulty')
    ans = row[7]
    if not (isinstance(ans, list) and len(ans) == 4):
        errors.append(where + ' needs 4 answers'); return False
    for a in ans:
        if isinstance(a, list) and (len(a) != 6 or not all(isinstance(x, str) and x.strip() for x in a)):
            errors.append(where + ' answer list needs 6 strings: %r' % (a,)); return False
        if not isinstance(a, (str, list)) or (isinstance(a, str) and not a.strip()):
            errors.append(where + ' empty answer'); return False
    for li, lang in enumerate(LANGS):
        t = texts(row, li)
        if not all(isinstance(x, str) and x.strip() for x in t):
            errors.append('%s %s empty text' % (where, lang)); continue
        if len(set(x.strip().lower() for x in t[1:])) != 4:
            errors.append('%s %s answers repeat: %r' % (where, lang, t[1:]))
        q = t[0]
        if not q.rstrip().endswith('?'):
            warns.append('%s %s question has no "?": %s' % (where, lang, q))
        joined = ' '.join(t)
        if lang in ('ru', 'uk') and not CYR.search(q):
            errors.append('%s %s is not Cyrillic: %s' % (where, lang, q))
        if lang not in ('ru', 'uk') and CYR.search(joined):
            errors.append('%s %s has Cyrillic: %s' % (where, lang, joined))
        if lang == 'ru' and UK_ONLY.search(joined):
            errors.append('%s ru has Ukrainian letters: %s' % (where, joined))
        if lang == 'uk' and RU_ONLY.search(joined):
            errors.append('%s uk has Russian letters: %s' % (where, joined))
    return True


def main():
    rows, errors, warns, seen = [], [], [], {}
    for path in sorted(glob.glob(os.path.join(HERE, '*.jsonl'))):
        for n, line in enumerate(open(path, encoding='utf-8'), 1):
            line = line.strip()
            if not line:
                continue
            try:
                row = json.loads(line)
            except ValueError as e:
                errors.append('%s:%d bad JSON: %s' % (os.path.basename(path), n, e)); continue
            if not check(path, n, row, errors, warns):
                continue
            key = re.sub(r'\W+', ' ', row[1].lower()).strip()
            if key in seen:
                errors.append('%s:%d repeats %s: %s' % (os.path.basename(path), n, seen[key], row[1]))
                continue
            seen[key] = '%s:%d' % (os.path.basename(path), n)
            rows.append(row)
    for w in warns[:40]:
        print('warn', w)
    for e in errors:
        print('ERROR', e)
    by = {d: sum(1 for r in rows if r[0] == d) for d in (1, 2, 3)}
    print('questions', len(rows), 'by difficulty', by, 'errors', len(errors), 'warnings', len(warns))
    if errors:
        sys.exit(1)
    if '--check' in sys.argv:
        return
    raw = json.dumps(rows, ensure_ascii=False, separators=(',', ':')).encode('utf-8')
    b64 = base64.b64encode(gzip.compress(raw, 9, mtime=0)).decode()
    src = open(MAIN, encoding='utf-8').read()
    start, end = '/* QUIZ_PACK:start */', '/* QUIZ_PACK:end */'
    a, b = src.index(start), src.index(end)
    src = src[:a] + start + "\nconst QUIZ_PACK = '" + b64 + "';\n" + src[b:]
    open(MAIN, 'w', encoding='utf-8').write(src)
    print('packed', len(raw), 'bytes ->', len(b64), 'base64')


main()
