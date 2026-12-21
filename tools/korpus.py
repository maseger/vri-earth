# Direction, Ideas, text and design by MS, editing and generation by AI.
import json,re,os
def walk(o,p=()):
    if isinstance(o,str):
        yield p,o
    elif isinstance(o,list):
        for i,x in enumerate(o): yield from walk(x,p+(i,))
    elif isinstance(o,dict):
        for k,x in o.items(): yield from walk(x,p+(k,))
def korpus(lang):
    base='data' if lang=='sv' else 'data/en'
    out={}
    for f in ['rum','koken','kalender','andetag','verktygen']:
        fp=f'{base}/{f}.json'
        if not os.path.exists(fp): continue
        for p,s in walk(json.load(open(fp))):
            s=re.sub(r'<[^>]+>','',s)
            if len(s)>=40: out[(f,)+p]=s
    return out
