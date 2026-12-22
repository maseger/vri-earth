#!/usr/bin/env python3
# Direction, Ideas, text and design by MS, editing and generation by AI.
"""Bygger data/relationer.json och data/en/relationer.json ur sajtens egna texter.
En relation = en mening i böckernas text på sajten där två saker nämns tillsammans.
Kör från repo-roten: python3 tools/bygg-relationer.py"""
import json,re,sys,os,collections
sys.path.insert(0,os.path.dirname(__file__))
from korpus import korpus
# id, grupp, svensk etikett, engelsk etikett, svensk regex, engelsk regex
V=[
('dammen','plats','Dammen','The pond',r'\bdamm(en|ens)\b',r'\bponds?\b'),
('angen','plats','Ängen','The meadow',r'\bäng(en|ens)\b',r'\bmeadows?\b'),
('skogstradgarden','plats','Skogsträdgården','The forest garden',r'skogsträdgård',r'forest garden'),
('orangeriet','plats','Orangeriet','The orangery',r'orangeri',r'orangery'),
('vaxthuset','plats','Växthuset','The greenhouse',r'växthus',r'greenhouse'),
('tipin','plats','Tipin','The tipi',r'\btipi',r'\btipi'),
('torpet','plats','Torpet','The cottage',r'\btorp(et|ets)\b',r'\bcottage'),
('verkstaden','plats','Verkstaden','The workshop',r'\bverkstad(en|ens)\b',r'\bworkshop\b'),
('cafeet','plats','Caféet','The café',r'\bcafé',r'\bcafé'),
('bastun','plats','Bastun','The sauna',r'\bbastu',r'\bsauna'),
('langbordet','plats','Långbordet','The long table',r'långbord',r'long table'),
('elden','plats','Elden','The fire',r'\beld(en|ens)\b|eldstad',r'\bfire\b|fireplace|hearth'),
('komposten','plats','Komposten','The compost',r'kompost',r'compost'),
('drivbanken','plats','Drivbänken','The cold frame',r'drivbänk',r'cold frames?'),
('stenmuren','plats','Stenmuren','The stone wall',r'stenmur',r'stone wall'),
('grodor','liv','Grodor','Frogs',r'\bgrod(a|an|or|orna)\b',r'\bfrogs?\b'),
('snoken','liv','Snoken','The grass snake',r'\bsnok',r'grass snake'),
('faglar','liv','Fåglar','Birds',r'\bfåg(el|eln|lar|larna)\b',r'\bbirds?\b'),
('trollslandor','liv','Trollsländor','Dragonflies',r'trollsländ',r'dragonfl'),
('fjarilar','liv','Fjärilar','Butterflies',r'fjäril',r'butterfl|\bmoths?\b|tortoiseshell'),
('humlor','liv','Humlor och bin','Bumblebees and bees',r'\bhuml(a|an|or|orna)\b|\bbin(a|as)?\b',r'bumblebee|\bbees?\b'),
('igelkotten','liv','Igelkotten','The hedgehog',r'igelkott',r'hedgehog'),
('fladdermoss','liv','Fladdermöss','Bats',r'fladderm',r'\bbats?\b'),
('svamp','liv','Svamp','Fungi',r'\bsvamp',r'fung|mushroom'),
('applen','liv','Äpplena','The apples',r'\bäpp(le|el|len)',r'\bapples?\b'),
('eken','liv','Eken','The oak',r'\bek(en|ens|ar|arna)\b',r'\boaks?\b'),
('hassel','liv','Hassel','Hazel',r'\bhassel',r'\bhazel'),
('vass','liv','Vassen','The reeds',r'\bvass(en|ens)\b',r'\breeds?\b'),
('nasslor','liv','Nässlor','Nettles',r'nässl',r'nettle'),
('tomater','liv','Tomater','Tomatoes',r'tomat',r'tomato'),
('rabarber','liv','Rabarber','Rhubarb',r'rabarber',r'rhubarb'),
('potatis','liv','Potatis','Potatoes',r'potatis',r'potato'),
('vitlok','liv','Vitlök','Garlic',r'vitlök',r'garlic'),
('bonor','liv','Bönor','Beans',r'\bbön(a|an|or|orna)\b',r'\bbeans?\b'),
('ekstolpar','material','Ekstolparna','The oak posts',r'ekstolp',r'oak posts?'),
('kalksten','material','Kalkstenen','The limestone',r'kalksten',r'limestone'),
('tegel','material','Teglet','The bricks',r'\btegel',r'\bbricks?\b'),
('fonster','material','Fönstren','The windows',r'fönst',r'\bwindows?\b'),
('lera','material','Leran','The clay',r'\bler(a|an|ans)\b',r'\bclay\b'),
('ull','material','Ullen','The wool',r'\bull(en|ens)?\b',r'\bwool\b'),
('ved','material','Veden','The firewood',r'\bved(en|ens)?\b',r'firewood|\blogs\b'),
('keramik','material','Keramiken','The ceramics',r'keramik',r'ceramic|pottery|\bkiln'),
('snickeri','material','Snickeriet','The joinery',r'snickeri',r'joinery|carpentry|woodwork'),
('vav','material','Väven','The weaving',r'\bväv',r'\bweav|\bloom\b'),
('smedjan','material','Smedjan','The forge',r'smedj',r'\bforge\b|smithy'),
('brod','mat','Brödet','The bread',r'\bbröd',r'\bbread'),
('honung','mat','Honungen','The honey',r'honung',r'honey'),
('must','mat','Musten','The apple juice',r'\bmust(en|ens)?\b',r'apple juice|\bmust\b|\bjuice\b'),
('soppa','mat','Soppan','The soup',r'\bsopp(a|an|or)\b',r'\bsoups?\b'),
('ost','mat','Osten','The cheese',r'\bost(en|ens|ar)?\b',r'\bcheese'),
('vatten','himmel','Vattnet','The water',r'\bvatt(en|net|nets)\b',r'\bwater\b'),
('jorden','himmel','Jorden','The soil',r'\bjord(en|ens)\b',r'\bsoil\b'),
('manen','himmel','Månen','The moon',r'\bmån(e|en|ens)\b|fullmån|nymån',r'\bmoon'),
('solen','himmel','Solen','The sun',r'\bsol(en|ens)\b',r'\bsun\b'),
('stjarnor','himmel','Stjärnorna','The stars',r'stjärn',r'\bstars?\b'),
('snon','himmel','Snön','The snow',r'\bsnö(n|ns)?\b',r'\bsnow\b'),
('tystnaden','himmel','Tystnaden','The silence',r'tystnad',r'silence'),
('morkret','himmel','Mörkret','The dark',r'\bmörk(er|ret|rets)\b',r'\bdark(ness)?\b'),
('midsommar','hogtid','Midsommar','Midsummer',r'midsommar',r'midsummer'),
('valborg','hogtid','Valborg','Walpurgis',r'valborg',r'walpurgis'),
('slattern','hogtid','Slåttern','The haymaking',r'slåtter',r'haymaking|hay-making|mowing'),
('allhelgona','hogtid','Allhelgona','All Saints',r'allhelgona',r"all saints|all hallows"),
('kyndelsmass','hogtid','Kyndelsmäss','Candlemas',r'kyndelsmäss',r'candlemas'),
('vintersolstandet','hogtid','Vintersolståndet','The winter solstice',r'vintersolstånd',r'winter solstice'),
('barn','hogtid','Barnen','The children',r'\bbarn(en|ens)?\b',r'\bchild(ren)?\b'),
('gaster','hogtid','Gästerna','The guests',r'\bgäst(er|erna|en)?\b',r'\bguests?\b'),
]
RUM=[('solglanta','Solglänta','Solglänta'),('verkstaderna','Verkstäderna','The Workshops'),('motesplatsen','Mötesplatsen','The Meeting Place'),
('koken','Köken','The Kitchens'),('boendet','Boendet','Accommodation'),('cafeet-och-shopen','Caféet och Shopen','The Café and the Shop'),
('odlingen','Odlingen','The Garden'),('verktygen','Verktygen','The Tools'),('andligheten','Andligheten','The Spirit'),
('kalenderaret','Kalenderåret','The Calendar Year'),('arets-andetag','Årets andetag','The Year’s Breath')]
V_SV={v[0]:'(?:'+v[4]+')' for v in V}
def rum_of(path):
    f=path[0]
    if f=='rum': return {'cafeet':'cafeet-och-shopen'}.get(path[1],path[1])
    return {'koken':'koken','kalender':'kalenderaret','andetag':'arets-andetag','verktygen':'verktygen'}[f]
def meningar(s): return [m.strip() for m in re.split(r'(?<=[.!?…”"])\s+(?=[A-ZÅÄÖ”"“])',s) if m.strip()]
# meningar som inte handlar om platsen eller där ordet betyder något annat
UTE=re.compile(r'lingam|aymara|sött år|Andern|the Andes|Todos Santos|Kina\b|China|kinesisk|Chinese|julstjärn|Christmas star|stjärnfall|shooting star|folktro|folk belief|folklore|mytolog|mytholog|Amazonas|the Amazon|på jorden\b|jordens (halv)?skugga|varv runt solen|morgonstjärn|julgran|blek gäst|Svampmånen',re.I)
SVAG=re.compile(r'^(?:(?i:den|det|de|där|sedan|då|här|it|they|there|then)\b|[a-zåäö])')
def bygg(report=False):
    sv=korpus('sv'); en=korpus('en')
    rx={v[0]:(re.compile(v[4],re.I),re.compile(v[5],re.I)) for v in V}
    cnt=collections.Counter(); rumcnt=collections.defaultdict(collections.Counter)
    pair=collections.defaultdict(list); sett=set(); settpar=set(); om=collections.defaultdict(list); rumtxt=collections.defaultdict(list)
    for path,txt in sv.items():
        r=rum_of(path); ens=meningar(en.get(path,''))
        svm=meningar(txt)
        if len(svm)==len(ens):
            for si,m in enumerate(svm):
                if 50<=len(m)<=230 and '|' not in m and not SVAG.search(m) and not UTE.search(m) and 40<=len(ens[si])<=270: rumtxt[r].append((path,si,m,ens[si]))
        for si,m in enumerate(svm):
            if UTE.search(m): continue
            hit=[i for i,(a,b) in rx.items() if a.search(m)]
            if 50<=len(m)<=220 and not SVAG.search(m) and '|' not in m and not re.match(r'\S+ \S+ (det|den|dem)\b',m):
                for i in hit:
                    e=[q for q in ens if rx[i][1].search(q) and 40<=len(q)<=260 and not UTE.search(q)]
                    if e: om[i].append((m,sorted(e,key=lambda q:abs(len(q)-len(m)))[0],r,len(hit),bool(re.match(r'\W*'+V_SV[i],m,re.I))))
            if m not in sett:
                sett.add(m)
                for i in hit: cnt[i]+=1; rumcnt[i][r]+=1
            if 40<=len(m)<=230 and len(hit)>1 and m not in settpar:
                settpar.add(m)
                for x in range(len(hit)):
                    for y in range(x+1,len(hit)):
                        a,b=hit[x],hit[y]
                        e=[q for q in ens if rx[a][1].search(q) and rx[b][1].search(q) and 40<=len(q)<=260 and not UTE.search(q)]
                        if not e: continue
                        pair[tuple(sorted((a,b)))].append((path,si,m,r,sorted(e,key=lambda q:abs(len(q)-len(m)))[0]))
    return sv,en,rx,cnt,rumcnt,pair,om,rumtxt
if __name__=='__main__':
    sv,en,rx,cnt,rumcnt,pair,om,rumtxt=bygg()
    if '--stat' in sys.argv:
        for v in V: print(v[0],cnt[v[0]],dict(rumcnt[v[0]].most_common(3)), sum(1 for p in pair if v[0] in p))
        print(len(pair),'par'); 
        pass
        encnt={v[0]:sum(1 for t in en.values() if rx[v[0]][1].search(t)) for v in V}
        print({k:v for k,v in encnt.items() if v<3})

import math,random
GRP=[('rum','Rum','Rooms'),('plats','Platser','Places'),('liv','Liv','Life'),('material','Material och hantverk','Materials and craft'),
     ('mat','Mat','Food'),('himmel','Himmel, jord och vatten','Sky, soil and water'),('hogtid','Högtider och gäster','Feasts and guests')]
SKIP={'ull','vav'}
def valj(cnt,rumcnt,pair):
    ids=[v[0] for v in V if v[0] not in SKIP]
    deg=collections.Counter(); edges=[]
    cand=sorted(((len(l),p) for p,l in pair.items() if p[0] in ids and p[1] in ids),key=lambda x:(-x[0],x[1]))
    for w,(a,b) in cand:
        if w<2: break
        if (deg[a]>=6 and deg[b]>=6) or deg[a]>=9 or deg[b]>=9: continue
        edges.append((a,b,w)); deg[a]+=1; deg[b]+=1
    for w,(a,b) in cand:
        if w>=2: continue
        if (deg[a]==0 or deg[b]==0) and deg[a]<6 and deg[b]<6:
            edges.append((a,b,w)); deg[a]+=1; deg[b]+=1
    ids=[i for i in ids if deg[i]>0]
    return ids,edges
def layout(nodes,edges,seed=7):
    random.seed(seed); n=len(nodes); ix={k:i for i,k in enumerate(nodes)}
    P=[]
    for i in range(n):
        z=1-2*(i+.5)/n; r=math.sqrt(1-z*z); a=i*math.pi*(3-math.sqrt(5)); P.append([r*math.cos(a),z,r*math.sin(a)])
    random.shuffle(P)
    E=[(ix[a],ix[b],w) for a,b,w in edges if a in ix and b in ix]
    for it in range(900):
        F=[[0,0,0] for _ in range(n)]; t=0.06*(1-it/900)+0.004
        for i in range(n):
            for j in range(i+1,n):
                d=[P[i][k]-P[j][k] for k in range(3)]; L=math.sqrt(sum(x*x for x in d))+1e-6
                f=0.022/(L*L)
                for k in range(3): F[i][k]+=d[k]/L*f; F[j][k]-=d[k]/L*f
        for a,b,w in E:
            d=[P[b][k]-P[a][k] for k in range(3)]; L=math.sqrt(sum(x*x for x in d))+1e-6
            f=0.30*min(w,6)**.5*max(0,L-0.42)
            for k in range(3): F[a][k]+=d[k]/L*f; F[b][k]-=d[k]/L*f
        for i in range(n):
            for k in range(3): P[i][k]+=max(-t,min(t,F[i][k]))
            L=math.sqrt(sum(x*x for x in P[i])); P[i]=[x/L for x in P[i]]
    return P
ANV=collections.Counter()
def basta(l):
    def score(x):
        path,si,m,r,q=x; s=abs(len(m)-120)+400*ANV[m]+(1000 if SVAG.search(m) else 0)
        if r in('kalenderaret','arets-andetag'): s+=25
        return s
    return sorted(l,key=score)[0]
def main():
    sv,en,rx,cnt,rumcnt,pair,om,rumtxt=bygg()
    ids,edges=valj(cnt,rumcnt,pair)
    rumtot=collections.Counter()
    for path,txt in sv.items(): rumtot[rum_of(path)]+=len(meningar(txt))
    hem={}
    for i in ids:
        hem[i]=max(rumcnt[i].items(),key=lambda kv:(kv[1]/rumtot[kv[0]],kv[1]))[0]
    rum_ids=[r[0] for r in RUM if any(h==r[0] for h in hem.values())]
    nodes=rum_ids+ids
    stomme=edges
    edges=sorted(((a,b,len(l)) for (a,b),l in pair.items() if a in ids and b in ids),key=lambda e:(-e[2],e[0],e[1]))
    alla=edges+[(i,hem[i],1) for i in ids]
    P=layout(nodes,[(a,b,w) for a,b,w in stomme]+[(i,hem[i],0.6) for i in ids])
    ix={k:i for i,k in enumerate(nodes)}; vd={v[0]:v for v in V}; rd={r[0]:r for r in RUM}
    besk={}
    for i in ids:
        sett2=set(); ut=[]
        for m,q,r,nh,forst in sorted(om[i],key=lambda x:(not x[4], x[2]!=hem[i], x[3], abs(len(x[0])-130))):
            if m in sett2: continue
            sett2.add(m); ut.append((m,q,r))
            if len(ut)==3: break
        besk[i]=ut
    for r in rum_ids:
        c=sorted(rumtxt[r],key=lambda x:(0 if 'forord' in x[0] else 1 if x[0][-1]==0 or (len(x[0])>1 and x[0][-2:]==(0,)) else 2))
        ut=[]; sett2=set()
        for path,si,m,q in c:
            if m in sett2: continue
            sett2.add(m); ut.append((m,q,r))
            if len(ut)==2: break
        besk[r]=ut
    miss=0; val={}
    for a,b,w in sorted(edges,key=lambda e:len(pair[tuple(sorted((e[0],e[1])))])):
        v=basta(pair[tuple(sorted((a,b)))]); ANV[v[2]]+=1; val[(a,b)]=v
    for lang in('sv','en'):
        li=0 if lang=='sv' else 1
        N=[]
        for k in nodes:
            p=[round(x,4) for x in P[ix[k]]]
            d=[[b[li],b[2]] for b in besk.get(k,[])]
            if k in rd: N.append({'id':k,'g':'rum','t':rd[k][1+li],'c':sum(1 for h in hem.values() if h==k),'p':p,'om':d})
            else: N.append({'id':k,'g':vd[k][1],'t':vd[k][2+li],'c':cnt[k],'p':p,'h':hem[k],'om':d})
        Eo=[]
        for a,b,w in edges:
            path,si,m,r,qe=val[(a,b)]
            qs=[[m if lang=='sv' else qe,r]]; sett3={m}
            for x in sorted(pair[tuple(sorted((a,b)))],key=lambda x:(bool(SVAG.search(x[2])),abs(len(x[2])-120))):
                if x[2] in sett3: continue
                sett3.add(x[2]); qs.append([x[2] if lang=='sv' else x[4],x[3]])
                if len(qs)==3: break
            Eo.append([ix[a],ix[b],w,qs])
        out={'grp':[[g[0],g[1+li]] for g in GRP if any(n['g']==g[0] for n in N)],'rum':{r[0]:r[1+li] for r in RUM},'n':N,'e':Eo}
        fp=('data/' if lang=='sv' else 'data/en/')+'relationer.json'
        json.dump(out,open(fp,'w'),ensure_ascii=False,separators=(',',':'))
        print(fp,len(N),'noder',len(Eo),'relationer',os.path.getsize(fp),'byte')
    print('engelska citat som saknas:',miss)
if __name__=='__main__' and '--stat' not in sys.argv: main()
