"""Pitchara weekly update. Downloads football-data.co.uk files, runs the model, writes data.json."""
import csv, io, json, math, os, random, datetime, time, re, html, sys, unicodedata, urllib.error, urllib.request
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime
from collections import defaultdict

BASE = "https://www.football-data.co.uk/"
LEAGUES = {
 "pl": dict(name="Premier League", f="E0", ng=38.0, prom=33.0, nrel=3, seed=7, lmode="fixed", nm={},
   codes={"Arsenal":"ARS","Aston Villa":"AVL","Bournemouth":"BOU","Brentford":"BRE","Brighton":"BHA","Chelsea":"CHE","Coventry":"COV","Crystal Palace":"CRY","Everton":"EVE","Fulham":"FUL","Hull":"HUL","Ipswich":"IPS","Leeds":"LEE","Liverpool":"LIV","Man City":"MCI","Man United":"MUN","Newcastle":"NEW","Nott'm Forest":"NFO","Sunderland":"SUN","Tottenham":"TOT"},
   hist=[["2016/17, first version","0.949","0.907"],["2017/18, improved version","0.955","0.941"]], histTitle="Tested on earlier seasons",
   histNote="Each version\u2019s settings were fixed before it saw the season shown. The market scored better both times."),
 "sp": dict(name="La Liga", f="SP1", ng=38.0, prom=33.0, nrel=3, seed=11, lmode="fixed",
   nm={"Ath Madrid":"Atl\u00e9tico Madrid","Ath Bilbao":"Athletic Club","Vallecano":"Rayo Vallecano","Espanol":"Espanyol","Sociedad":"Real Sociedad","La Coruna":"Deportivo","Santander":"Racing Santander","Betis":"Real Betis","Celta":"Celta Vigo","Alaves":"Alav\u00e9s","Malaga":"M\u00e1laga"},
   codes={"Alav\u00e9s":"ALA","Athletic Club":"ATH","Atl\u00e9tico Madrid":"ATM","Barcelona":"BAR","Real Betis":"BET","Celta Vigo":"CEL","Deportivo":"DEP","Elche":"ELC","Espanyol":"ESP","Getafe":"GET","Levante":"LEV","M\u00e1laga":"MAL","Osasuna":"OSA","Rayo Vallecano":"RAY","Real Madrid":"RMA","Real Sociedad":"RSO","Racing Santander":"RAC","Sevilla":"SEV","Valencia":"VAL","Villarreal":"VIL"},
   hist0=["2025/26 full season, no prior","0.994","0.964"], histTitle="Checks on La Liga",
   histNote="The settings were tuned on Premier League data, not La Liga. The market scored better in both checks."),
 "it": dict(name="Serie A", f="I1", ng=38.0, prom=33.0, nrel=3, seed=13, lmode="fixed", nm={},
   codes={"Atalanta":"ATA","Bologna":"BOL","Cagliari":"CAG","Como":"COM","Fiorentina":"FIO","Frosinone":"FRO","Genoa":"GEN","Inter":"INT","Juventus":"JUV","Lazio":"LAZ","Lecce":"LEC","Milan":"MIL","Monza":"MON","Napoli":"NAP","Parma":"PAR","Roma":"ROM","Sassuolo":"SAS","Torino":"TOR","Udinese":"UDI","Venezia":"VEN"},
   hist0=["2025/26 full season, no prior","1.022","0.980"], histTitle="Checks on Serie A",
   histNote="The settings were tuned on Premier League data. Serie A has been close to the market over a short run, but the full-season check had the market clearly ahead, so treat this as a small sample."),
 "de": dict(name="Bundesliga", f="D1", ng=34.0, prom=29.5, nrel=2, seed=17, lmode="prev",
   nm={"Ein Frankfurt":"Eintracht Frankfurt","FC Koln":"K\u00f6ln","M'gladbach":"Gladbach","Hamburg":"Hamburger SV"},
   codes={"Augsburg":"AUG","Bayern Munich":"BAY","Dortmund":"BVB","Eintracht Frankfurt":"SGE","Elversberg":"ELV","K\u00f6ln":"KOE","Freiburg":"FRE","Hamburger SV":"HSV","Hoffenheim":"HOF","Leverkusen":"LEV","Gladbach":"BMG","Mainz":"MAI","Paderborn":"PAD","RB Leipzig":"RBL","Schalke 04":"S04","Stuttgart":"VFB","Union Berlin":"UNI","Werder Bremen":"BRE"},
   hist0=["2025/26 full season, no prior","0.997","0.953"], histTitle="Checks on the Bundesliga",
   histNote="The settings were tuned on Premier League data. The goal level comes from last season\u2019s average and the 34-game season is allowed for. The market scored better in both checks. The relegation chance counts the bottom two only, not the play-off place."),
 "fr": dict(name="Ligue 1", f="F1", ng=34.0, prom=29.5, nrel=2, seed=19, lmode="prev", nm={},
   codes={"Angers":"ANG","Auxerre":"AUX","Brest":"BRE","Le Havre":"HAV","Le Mans":"LMN","Lens":"LEN","Lille":"LIL","Lorient":"LOR","Lyon":"LYO","Marseille":"MAR","Monaco":"MON","Nice":"NIC","Paris FC":"PFC","Paris SG":"PSG","Rennes":"REN","Strasbourg":"STR","Toulouse":"TOU","Troyes":"TRO"},
   histTitle="Check on Ligue 1",
   histNote="Ligue 1 was added later, so there is only the check on this season so far. The settings were tuned on Premier League data and are copied from the Bundesliga, which also has 18 clubs and 34 games. The goal level comes from last season\u2019s average. The relegation chance counts the bottom two only, not the play-off place. Treat this as a small sample."),
   "nl": dict(name="Eredivisie", f="N1", ng=34.0, prom=29.5, nrel=2, seed=23, lmode="prev",
 nm={"For Sittard":"Fortuna Sittard","Go Ahead Eagles":"Go Ahead Eagles","Nijmegen":"NEC Nijmegen","Sp Rotterdam":"Sparta Rotterdam","Zwolle":"PEC Zwolle","Den Haag":"ADO Den Haag","PSV Eindhoven":"PSV"},
   codes={"ADO Den Haag":"ADO","Ajax":"AJA","AZ Alkmaar":"AZ","Cambuur":"CAM","Excelsior":"EXC","Feyenoord":"FEY","Fortuna Sittard":"FOR","Go Ahead Eagles":"GAE","Groningen":"GRO","Heerenveen":"HEE","NEC Nijmegen":"NEC","PEC Zwolle":"ZWO","PSV":"PSV","Sparta Rotterdam":"SPA","Telstar":"TEL","Twente":"TWE","Utrecht":"UTR","Willem II":"WIL"},
   histTitle="Check on Eredivisie",
   histNote="Eredivisie was added later, so there is only the check on this season so far. The settings were tuned on Premier League data and use the 18-club, 34-game format with last season's goal level. The relegation chance counts the bottom two only, not the play-off place. Treat this as a small sample."), "pt": dict(name="Primeira Liga", f="P1", ng=34.0, prom=29.5, nrel=2, seed=29, lmode="prev",
   nm={"Sp Lisbon":"Sporting CP","Sp Braga":"Braga","Guimaraes":"Vitória SC","Estrela":"Estrela Amadora","Nacional":"CD Nacional","Maritimo":"Marítimo","Pacos Ferreira":"Paços de Ferreira"},
   codes={"Alverca":"ALV","Arouca":"ARO","Benfica":"BEN","Braga":"BRA","Casa Pia":"CAS","CD Nacional":"NAC","Estoril":"EST","Estrela Amadora":"EAM","Famalicão":"FAM","Gil Vicente":"GIL","Marítimo":"MAR","Moreirense":"MOR","Paços de Ferreira":"PAC","Porto":"POR","Rio Ave":"RIO","Santa Clara":"SAN","Sporting CP":"SCP","Vitória SC":"VSC"},
   histTitle="Check on Primeira Liga",
   histNote="Primeira Liga was added later, so there is only the check on this season so far. The settings were tuned on Premier League data and use the 18-club, 34-game format with last season's goal level. The relegation chance counts the bottom two only, not the play-off place. Treat this as a small sample."), "en2": dict(name="Championship", f="E1", ng=46.0, prom=40.0, nrel=3, seed=31, lmode="prev",
   nm={"QPR":"Queens Park Rangers","Sheffield Weds":"Sheffield Wednesday","Sheffield United":"Sheffield United","West Brom":"West Bromwich Albion","Blackburn":"Blackburn Rovers","Preston":"Preston North End","Bristol City":"Bristol City","Norwich":"Norwich City","Stoke":"Stoke City","Swansea":"Swansea City","Cardiff":"Cardiff City","Derby":"Derby County","Luton":"Luton Town","Oxford":"Oxford United","Plymouth":"Plymouth Argyle","Portsmouth":"Portsmouth","Millwall":"Millwall","Middlesbrough":"Middlesbrough","Watford":"Watford","Burnley":"Burnley","Leicester":"Leicester City","Southampton":"Southampton","Wolves":"Wolverhampton","Birmingham":"Birmingham City","Wrexham":"Wrexham","Charlton":"Charlton Athletic","Stockport":"Stockport County"},
   codes={"Birmingham City":"BIR","Blackburn Rovers":"BLB","Bristol City":"BRI","Burnley":"BUR","Cardiff City":"CAR","Charlton Athletic":"CHA","Derby County":"DER","Leicester City":"LEI","Luton Town":"LUT","Middlesbrough":"MID","Millwall":"MIL","Norwich City":"NOR","Oxford United":"OXF","Plymouth Argyle":"PLY","Portsmouth":"POR","Preston North End":"PNE","Queens Park Rangers":"QPR","Sheffield United":"SHU","Sheffield Wednesday":"SHW","Southampton":"SOU","Stockport County":"STK","Stoke City":"STO","Swansea City":"SWA","Watford":"WAT","West Bromwich Albion":"WBA","Wolverhampton":"WOL","Wrexham":"WRX"},
   histTitle="Check on Championship",
   histNote="Championship was added later, so there is only the check on this season so far. The settings were tuned on Premier League data and use the 24-club, 46-game format with last season's goal level. The relegation chance counts the bottom three. Treat this as a small sample."),
 "sc": dict(name="Scottish Premiership", f="SC0", src="main", ng=0, prom=0, nrel=1, seed=29, lmode="prev", season=False, nm={}, codes={},
   histTitle="Check on the Scottish Premiership",
   histNote="Added later, so there is only the check on this season so far. The settings were tuned on Premier League data. The league splits into two groups after 33 games, so the season predictor is switched off here; the match predictions are not affected."),
 "be": dict(name="Belgian Pro League", f="B1", src="main", ng=0, prom=0, nrel=2, seed=31, lmode="prev", season=True, nm={}, codes={},
   histTitle="Check on the Belgian Pro League",
   histNote="Added later, so there is only the check on this season so far. The settings were tuned on Premier League data. The season predictor assumes the single 18-club table in use this season and counts the bottom two as relegated."),
 "tr": dict(name="Turkish S\u00fcper Lig", f="T1", src="main", ng=0, prom=0, nrel=3, seed=37, lmode="prev", season=True, nm={}, codes={},
   histTitle="Check on the S\u00fcper Lig",
   histNote="Added later, so there is only the check on this season so far. The settings were tuned on Premier League data. The relegation chance counts the bottom three."),
 "gr": dict(name="Greek Super League", f="G1", src="main", ng=0, prom=0, nrel=0, seed=41, lmode="prev", season=False, nm={}, codes={},
   histTitle="Check on the Greek Super League",
   histNote="Added later, so there is only the check on this season so far. The settings were tuned on Premier League data. The league splits into play-off groups, so the season predictor is switched off here; the match predictions are not affected."),
 "ch": dict(name="Swiss Super League", f="SWZ", src="new", ng=0, prom=0, nrel=0, seed=43, lmode="prev", season=False, country="Switzerland", nm={}, codes={},
   histTitle="Check on the Swiss Super League",
   histNote="Added later, so there is only the check on this season so far. This league\u2019s data has no shots, so the model uses goals only, and the market it is compared with is the closing-odds average. The league splits into two groups, so the season predictor is switched off."),
 "at": dict(name="Austrian Bundesliga", f="AUT", src="new", ng=0, prom=0, nrel=0, seed=47, lmode="prev", season=False, country="Austria", nm={}, codes={},
   histTitle="Check on the Austrian Bundesliga",
   histNote="Added later, so there is only the check on this season so far. This league\u2019s data has no shots, so the model uses goals only, and the market it is compared with is the closing-odds average. The league splits into two groups, so the season predictor is switched off."),
 "po": dict(name="Ekstraklasa", f="POL", src="new", ng=0, prom=0, nrel=3, seed=53, lmode="prev", season=True, country="Poland", nm={}, codes={},
   histTitle="Check on the Ekstraklasa",
   histNote="Added later, so there is only the check on this season so far. This league\u2019s data has no shots, so the model uses goals only, and the market it is compared with is the closing-odds average. The relegation chance counts the bottom three."),
 "br": dict(name="Brazil S\u00e9rie A", f="BRA", src="new", ng=0, prom=0, nrel=4, seed=59, lmode="prev", season=True, cal=True, country="Brazil", nm={}, codes={},
   histTitle="Check on Brazil S\u00e9rie A",
   histNote="A calendar-year league: it appears when the season starts and hides after it ends. This league\u2019s data has no shots, so the model uses goals only, and the market it is compared with is the closing-odds average. The relegation chance counts the bottom four."),
 "ar": dict(name="Argentina Liga Profesional", f="ARG", src="new", ng=0, prom=0, nrel=0, seed=61, lmode="prev", season=False, cal=True, country="Argentina", nm={}, codes={},
   histTitle="Check on the Argentine league",
   histNote="A calendar-year league: it appears when the season starts and hides after it ends. This league\u2019s data has no shots, so the model uses goals only, and the market it is compared with is the closing-odds average. The season is played in groups with a knockout phase, so the season predictor is switched off."),
 "us": dict(name="MLS", f="USA", src="new", ng=0, prom=0, nrel=0, seed=67, lmode="prev", season=False, cal=True, country="USA", nm={}, codes={},
   histTitle="Check on MLS",
   histNote="A calendar-year league: it appears when the season starts and hides after it ends. This league\u2019s data has no shots, so the model uses goals only, and the market it is compared with is the closing-odds average. Two conferences and playoffs mean the season predictor is switched off."),
}
P = dict(w=0.6, c=0.16, k=8, hf=1.16, db=0.16)   # frozen stats-only model settings
# Headline probabilities: the bookmaker average (margin removed), re-scaled with coefficients fitted on 2013-2019 and checked on
# ~30,000 matches from 2019 onward (backtest.py, backtest_out.txt). The stats-only model added no information on top of the odds.
RECAL = dict(a=1.1329, cH=0.0138, cD=0.0412)

def recal(m):
    s = [RECAL["a"] * math.log(m[0]) + RECAL["cH"], RECAL["a"] * math.log(m[1]) + RECAL["cD"], RECAL["a"] * math.log(m[2])]
    mx = max(s); e = [math.exp(x - mx) for x in s]; t = sum(e); return [x / t for x in e]

AGENTS = ["Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36", "Mozilla/5.0 Pitchara"]

def fetch_text(url, tries=3):
    last = "unknown error"
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": AGENTS[i % len(AGENTS)]})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read().decode("utf-8-sig", errors="replace")
        except urllib.error.HTTPError as e:
            last = "HTTP %s" % e.code
            if e.code == 404:
                break
        except Exception as e:
            last = "%s: %s" % (type(e).__name__, e)
        time.sleep(3)
    raise RuntimeError(last)

def parse(text):
    out = []
    for r in csv.DictReader(io.StringIO(text)):
        if not r.get("HomeTeam") or not r.get("FTHG"):
            continue
        dt = None
        for f in ("%d/%m/%Y", "%d/%m/%y"):
            try:
                dt = datetime.datetime.strptime(r["Date"], f); break
            except Exception:
                pass
        if dt is None:
            continue
        r["_d"] = dt; out.append(r)
    out.sort(key=lambda r: r["_d"]); return out

def _num(r, k):
    try:
        return float(r[k])
    except (KeyError, ValueError, TypeError):
        return None

def _odds_ok(r):
    v = [_num(r, k) for k in ("AvgH", "AvgD", "AvgA")]
    return None not in v and min(v) > 1.0

NEW_BASE = BASE + "new/"

def parse_new(text, season):
    """football-data.co.uk /new/ files: one file, all seasons, closing odds only, no shots. Mapped to the main-file column names."""
    out = []
    for r in csv.DictReader(io.StringIO(text)):
        if (r.get("Season") or "").strip() != season or not r.get("Home") or (r.get("HG") or "") == "":
            continue
        dt = None
        for f in ("%d/%m/%Y", "%d/%m/%y"):
            try:
                dt = datetime.datetime.strptime(r["Date"], f); break
            except Exception:
                pass
        if dt is None:
            continue
        row = {"HomeTeam": r["Home"].strip(), "AwayTeam": r["Away"].strip(), "FTHG": r["HG"], "FTAG": r["AG"], "Date": r["Date"], "_d": dt}
        for k in "HDA":
            row["Avg" + k] = r.get("AvgC" + k) or r.get("Avg" + k) or ""
        out.append(row)
    out.sort(key=lambda r: r["_d"]); return out

def new_fixtures(text, C):
    out = []
    for r in csv.DictReader(io.StringIO(text)):
        if (r.get("Country") or "").strip().lower() != C["country"].lower():
            continue
        out.append({"Div": C["f"], "HomeTeam": (r.get("Home") or "").strip(), "AwayTeam": (r.get("Away") or "").strip(), "Date": r.get("Date", ""),
                    "Time": r.get("Time", ""), "AvgH": r.get("AvgH", ""), "AvgD": r.get("AvgD", ""), "AvgA": r.get("AvgA", "")})
    return out

def points(rows):
    pts = defaultdict(int)
    for r in rows:
        hg, ag = int(r["FTHG"]), int(r["FTAG"])
        pts[r["HomeTeam"]] += 3 if hg > ag else 1 if hg == ag else 0
        pts[r["AwayTeam"]] += 3 if ag > hg else 1 if hg == ag else 0
    return dict(pts)

def pois(l, n=10):
    p = [math.exp(-l)]
    for i in range(1, n): p.append(p[-1] * l / i)
    return p

def hda(lh, la):
    a, b = pois(lh), pois(la); h = d = x = 0.0
    for i in range(10):
        for j in range(10):
            v = a[i] * b[j]
            if i > j: h += v
            elif i == j: d += v
            else: x += v
    t = h + d + x; return h / t, d / t, x / t

def eff(r, side, w):
    g = float(r["FTHG" if side == "H" else "FTAG"])
    s = _num(r, "HS" if side == "H" else "AS"); sot = _num(r, "HST" if side == "H" else "AST")
    if s is None or sot is None:
        return g
    return w * g + (1 - w) * (0.30 * sot + 0.04 * max(s - sot, 0))

def mk3(h, d, a):
    t = 1 / h + 1 / d + 1 / a; return [1 / h / t, 1 / d / t, 1 / a / t]

def build(key, cur, prev, fixtures):
    C = LEAGUES[key]; nm = lambda t: C["nm"].get(t, t)
    cur = [r for r in cur if _odds_ok(r)]
    prior = points(prev); ng = C["ng"] or (2.0 * len(prev) / len(prior)); promoted_pts = C["prom"] or round(0.868 * ng, 1)
    L = (sum(int(r["FTHG"]) + int(r["FTAG"]) for r in prev) / (2 * len(prev))) if C["lmode"] == "prev" else 1.35
    mean = sum(prior.values()) / len(prior)
    z = lambda t: ((prior.get(t, promoted_pts) / ng) - (mean / ng)) / 0.40
    st = defaultdict(lambda: [0.0, 0.0, 0.0]); sh = defaultdict(lambda: [0, 0, 0, 0]); tab = defaultdict(lambda: [0] * 7)
    def rate(t):
        return ((st[t][0] + P["k"] * L * (1 + P["c"] * z(t))) / (st[t][2] + P["k"]),
                (st[t][1] + P["k"] * L * (1 - P["c"] * z(t))) / (st[t][2] + P["k"]))
    def predict(h, a):
        ah, dh = rate(h); aa, da = rate(a)
        lh = (ah * da / L) * P["hf"]; la = (aa * dh / L) / P["hf"]
        p = list(hda(lh, la)); p[1] *= 1 + P["db"]; s = sum(p)
        return [x / s for x in p], lh, la
    mr = []; mll = kll = ma = ka = 0
    # Predict every match on a date from the same pre-date team state.
    # Only after all predictions for that date are recorded do results update ratings.
    pos = 0
    while pos < len(cur):
        day = cur[pos]["_d"].date()
        end = pos
        while end < len(cur) and cur[end]["_d"].date() == day:
            end += 1
        batch = cur[pos:end]
        for r in batch:
            h, a = r["HomeTeam"], r["AwayTeam"]; p, _, _ = predict(h, a)
            hg, ag_ = int(r["FTHG"]), int(r["FTAG"]); o = "H" if hg > ag_ else "D" if hg == ag_ else "A"; i = {"H": 0, "D": 1, "A": 2}[o]
            m = mk3(float(r["AvgH"]), float(r["AvgD"]), float(r["AvgA"]))
            p = recal(m)
            mr.append([round(p[0] * 100, 1), round(p[1] * 100, 1), round(p[2] * 100, 1), round(m[0] * 100, 1), round(m[1] * 100, 1), round(m[2] * 100, 1), o])
            mll += -math.log(p[i]); kll += -math.log(m[i])
            ma += (max(range(3), key=lambda j: p[j]) == i); ka += (max(range(3), key=lambda j: m[j]) == i)
        # Batch update: no result from this date can influence another match on the same date.
        for r in batch:
            h, a = r["HomeTeam"], r["AwayTeam"]
            hg, ag_ = int(r["FTHG"]), int(r["FTAG"])
            eh, ea = eff(r, "H", P["w"]), eff(r, "A", P["w"])
            for t, fo, ag in ((h, eh, ea), (a, ea, eh)):
                s = st[t]; s[0] += fo; s[1] += ag; s[2] += 1
            for t, s_, sot, c in ((h, "HS", "HST", "HC"), (a, "AS", "AST", "AC")):
                v = [_num(r, s_), _num(r, sot), _num(r, c)]
                if None not in v:
                    x = sh[t]; x[0] += v[0]; x[1] += v[1]; x[2] += v[2]; x[3] += 1
            for t, gf, ga in ((h, hg, ag_), (a, ag_, hg)):
                x = tab[t]; x[4] += gf; x[5] += ga; x[6] += 3 if gf > ga else 1 if gf == ga else 0
        pos = end
    n = len(cur)
    rec = dict(n=n, ml=round(mll / n, 3), kl=round(kll / n, 3), ma=round(100 * ma / n, 1), ka=round(100 * ka / n, 1))
    teams = sorted(st)
    ts = {nm(t): ([round(sh[t][0] / sh[t][3], 1), round(sh[t][1] / sh[t][3], 1), round(sh[t][2] / sh[t][3], 1)] if sh[t][3] else [None, None, None])
                 + [round(rate(t)[0] / L * 100), round(L / rate(t)[1] * 100)] for t in teams}
    played = {(r["HomeTeam"], r["AwayTeam"]) for r in cur}
    up = []
    for x in fixtures:
        if x.get("Div") != C["f"]: continue
        h, a = x["HomeTeam"], x["AwayTeam"]
        if h not in st or a not in st or (h, a) in played: continue
        d = datetime.datetime.strptime(x["Date"], "%d/%m/%Y").strftime("%Y-%m-%d")
        p, lh, la = predict(h, a)
        row = [d, x["Time"], nm(h), nm(a), round(p[0] * 100, 1), round(p[1] * 100, 1), round(p[2] * 100, 1), round(lh, 2), round(la, 2)]
        try:
            m = mk3(float(x["AvgH"]), float(x["AvgD"]), float(x["AvgA"]))
            pf = recal(m); row[4:7] = [round(pf[0] * 100, 1), round(pf[1] * 100, 1), round(pf[2] * 100, 1)]
            row += [round(m[0] * 100, 1), round(m[1] * 100, 1), round(m[2] * 100, 1)]
        except Exception:
            pass
        up.append(row)
    up.sort(key=lambda u: (u[0], u[1]))
    probs = {(h, a): predict(h, a)[0] for h in teams for a in teams if h != a and (h, a) not in played}
    random.seed(C["seed"]); N = 4000 if C.get("season", True) else 0; cnt = {t: [0, 0, 0, 0] for t in teams}
    for _ in range(N):
        pts = {t: tab[t][6] for t in teams}
        for (h, a), p in probs.items():
            u = random.random()
            if u < p[0]: pts[h] += 3
            elif u < p[0] + p[1]: pts[h] += 1; pts[a] += 1
            else: pts[a] += 3
        o = sorted(teams, key=lambda t: (pts[t], tab[t][4] - tab[t][5], random.random()), reverse=True)
        cnt[o[0]][0] += 1
        for t in o[:4]: cnt[t][1] += 1
        for t in o[-C["nrel"]:]: cnt[t][2] += 1
        for t in teams: cnt[t][3] += pts[t]
    sim = {nm(t): [round(100 * c[0] / N, 1), round(100 * c[1] / N, 1), round(100 * c[2] / N, 1), int(c[3] / N)] for t, c in cnt.items()} if N else {}
    res = [[r["_d"].strftime("%Y-%m-%d"), nm(r["HomeTeam"]), nm(r["AwayTeam"]), int(r["FTHG"]), int(r["FTAG"])] for r in cur]
    gps = [sum(1 for r in cur if t in (r["HomeTeam"], r["AwayTeam"])) for t in teams]
    codes = dict(C["codes"])
    for t in sim:
        codes.setdefault(t, t.replace(" ", "")[:3].upper())
    hist = C.get("hist") or (([C["hist0"]] if C.get("hist0") else []) + [["This season so far, with prior", "%.3f" % rec["ml"], "%.3f" % rec["kl"]]])
    promoted = sorted(nm(t) for t in teams if t not in prior)
    return dict(name=C["name"], mw=("Next round \u00b7 times GMT" if up else "Next round not listed yet"), gp=(str(min(gps)) if min(gps) == max(gps) else "%d\u2013%d" % (min(gps), max(gps))),
                nrel=C["nrel"], promoted=promoted, hist=hist, histTitle=C["histTitle"], histNote=C["histNote"],
                mr=mr, ts=ts, res=res, up=up, sim=sim, rec=rec, codes=codes, season=bool(N))

# ---------------------------------------------------------------- news (free RSS feeds)
NEWS_FEEDS = [("Sky Sports", "https://www.skysports.com/rss/11095"),
              ("BBC Sport", "https://feeds.bbci.co.uk/sport/football/rss.xml")]
NEWS_KEEP = 30          # articles saved into data.json
NEWS_MAX_AGE_DAYS = 10  # older items are dropped
LEAGUE_WORDS = {"pl": ["Premier League"], "sp": ["La Liga", "LaLiga"], "it": ["Serie A"], "de": ["Bundesliga"],
                "fr": ["Ligue 1"], "nl": ["Eredivisie"], "pt": ["Primeira Liga"], "en2": ["Championship"],
                "sc": ["Scottish Premiership"], "be": ["Pro League"], "tr": ["Super Lig"], "gr": ["Greek Super League"], "ch": ["Swiss Super League"],
                "at": ["Austrian Bundesliga"], "po": ["Ekstraklasa"], "br": ["Brasileirao"], "ar": ["Liga Profesional"], "us": ["MLS", "Major League Soccer"]}
# names as written in articles, for clubs whose name in data.json is short or different
CLUB_ALIASES = {
    "Man United": ["Manchester United", "Man Utd", "Man United"], "Man City": ["Manchester City", "Man City"],
    "Tottenham": ["Tottenham", "Spurs"], "Nott'm Forest": ["Nottingham Forest", "Nott'm Forest"],
    "Aston Villa": ["Aston Villa", "Villa"], "Wolverhampton": ["Wolverhampton", "Wolves"],
    "Athletic Club": ["Athletic Club", "Athletic Bilbao"], "Atlético Madrid": ["Atletico Madrid", "Atletico"],
    "Real Betis": ["Real Betis", "Betis"], "Celta Vigo": ["Celta Vigo", "Celta"], "Rayo Vallecano": ["Rayo Vallecano", "Rayo"],
    "Barcelona": ["Barcelona", "Barca"], "Inter": ["Inter Milan", "Internazionale"], "Milan": ["AC Milan"],
    "Bayern Munich": ["Bayern Munich", "Bayern"], "Dortmund": ["Borussia Dortmund", "Dortmund"],
    "Leverkusen": ["Bayer Leverkusen", "Leverkusen"], "Gladbach": ["Monchengladbach", "Gladbach"],
    "RB Leipzig": ["RB Leipzig", "Leipzig"], "Köln": ["FC Koln", "Koln", "Cologne"], "Hamburger SV": ["Hamburg"],
    "Werder Bremen": ["Werder Bremen", "Werder"], "Schalke 04": ["Schalke"],
    "Paris SG": ["Paris Saint-Germain", "Paris St Germain", "PSG"], "Sporting CP": ["Sporting CP", "Sporting Lisbon"],
}
TRANSFER_RE = re.compile(r"\b(transfers?|sign(?:s|ed|ing|ings)?|bids?|loans?|release clause|contract|join(?:s|ed)?|medical|January window|summer window)\b", re.I)
INJURY_RE = re.compile(r"\b(injur\w*|ruled out|sidelined|setback|surgery|hamstring|knock|doubtful|out for|fitness)\b", re.I)

def _fold(s):
    return "".join(c for c in unicodedata.normalize("NFKD", s) if not unicodedata.combining(c))

def _clean(s):
    s = re.sub(r"<[^>]+>", " ", html.unescape(s or ""))
    return re.sub(r"\s+", " ", s).strip()

def parse_news(xml_text, source, now):
    """RSS 2.0 items -> dicts (video items are kept and flagged). Skips anything without a title, link or date."""
    out = []
    root = ET.fromstring(xml_text.strip())
    for it in root.iter("item"):
        def g(tag):
            e = it.find(tag)
            return (e.text or "").strip() if e is not None else ""
        title, link, cat = _clean(g("title")), g("link"), g("category")
        if not title or not re.match(r"https?://", link):
            continue
        is_video = cat.lower() == "video" or "/av/" in link or "/video" in link.lower()
        try:
            dt = parsedate_to_datetime(g("pubDate"))
            dt = dt.astimezone(datetime.timezone.utc).replace(tzinfo=None) if dt.tzinfo else dt
        except Exception:
            continue
        if dt > now + datetime.timedelta(hours=1) or (now - dt).days > NEWS_MAX_AGE_DAYS:
            continue
        if "bbc." in link:
            link = link.split("?")[0]
        blurb = _clean(g("description"))
        if len(blurb) > 160:
            blurb = blurb[:157].rsplit(" ", 1)[0] + "..."
        img = ""
        for ch in it:
            t = ch.tag.rsplit("}", 1)[-1].lower()
            u = (ch.get("url") or "").strip()
            typ = (ch.get("type") or ch.get("medium") or "").lower()
            if u.startswith("http://"):
                u = "https://" + u[7:]
            if u.startswith("https://") and (t == "thumbnail" or (t in ("enclosure", "content") and (typ.startswith("image") or typ == ""
                                              and re.search(r"\.(jpe?g|png|webp)(\?|$)", u, re.I)))):
                img = u
                if t == "thumbnail":
                    continue
                break
        a = {"title": title, "blurb": blurb, "url": link, "source": source, "time": dt.strftime("%Y-%m-%dT%H:%M:%SZ")}
        if img:
            a["img"] = img
        if is_video:
            a["video"] = True
        out.append(a)
    return out

def club_patterns(leagues):
    pats = []
    for lk, lg in leagues.items():
        for club in (lg.get("codes") or {}):
            forms = {_fold(f) for f in [club] + CLUB_ALIASES.get(club, []) if len(f) >= 3}
            rx = re.compile(r"(?<![A-Za-z])(?:%s)(?![A-Za-z])" % "|".join(re.escape(f) for f in sorted(forms, key=len, reverse=True)))
            pats.append((lk, club, rx))
    return pats

def tag_article(a, pats):
    text = _fold(a["title"] + " " + a["blurb"])
    leagues, clubs = [], []
    for lk, club, rx in pats:
        if rx.search(text):
            if club not in clubs:
                clubs.append(club)
            if lk not in leagues:
                leagues.append(lk)
    for lk, words in LEAGUE_WORDS.items():
        if lk not in leagues and any(w in text for w in words):
            leagues.append(lk)
    topics = [k for k, rx in (("transfer", TRANSFER_RE), ("injury", INJURY_RE)) if rx.search(text)]
    a["leagues"], a["clubs"], a["topics"] = leagues, clubs[:3], topics
    return a

def build_news(get, leagues, now, say=print):
    items = []
    for source, url in NEWS_FEEDS:
        try:
            got = parse_news(get(url), source, now)
            say("news %s: %d articles" % (source, len(got)))
            items += got
        except Exception as e:
            say("news %s failed (%s: %s)" % (source, type(e).__name__, e))
    seen, uniq = set(), []
    for a in sorted(items, key=lambda x: x["time"], reverse=True):
        k = (a["url"], re.sub(r"\W+", "", a["title"].lower()))
        if a["url"] in seen or k[1] in seen:
            continue
        seen.add(a["url"]); seen.add(k[1]); uniq.append(a)
    pats = club_patterns(leagues)
    return [tag_article(a, pats) for a in uniq[:NEWS_KEEP]]

def news_only(get=None, out_path="data.json", now=None):
    """Refresh just the news in an existing data.json (the model data is left alone)."""
    get = get or fetch_text
    now = now or datetime.datetime.utcnow()
    with open(out_path, encoding="utf-8") as f:
        doc = json.load(f)
    news = build_news(get, doc.get("leagues", {}), now)
    if not news:
        print("no news fetched, keeping the old news"); return
    doc["news"], doc["news_asof"] = news, now.strftime("%Y-%m-%dT%H:%M:%SZ")
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(doc, f, ensure_ascii=False, separators=(",", ":"))
    print("wrote %d articles to %s" % (len(news), out_path))

def season_codes(today):
    start = today.year if today.month >= 7 else today.year - 1
    return [(start, "%02d%02d" % (start % 100, (start + 1) % 100)), (start - 1, "%02d%02d" % ((start - 1) % 100, start % 100))]

def log_preds(result, today, path="pred_log.json"):
    """Keep the last pre-match snapshot of every fixture (probabilities, odds, expected goals) so injuries and lineups can be tested later."""
    try:
        with open(path, encoding="utf-8") as f: lg = json.load(f)
    except Exception:
        lg = {}
    day = today.strftime("%Y-%m-%d")
    for key, L in result.items():
        for u in L.get("up", []):
            if u[0] < day: continue
            lg["%s|%s|%s|%s" % (key, u[0], u[2], u[3])] = u[4:]
    with open(path, "w", encoding="utf-8") as f:
        json.dump(lg, f, ensure_ascii=False, separators=(",", ":"), sort_keys=True)

def main(get=fetch_text, today=None, out_path="data.json"):
    today = today or datetime.datetime.utcnow()
    log = []
    def say(m):
        print(m); log.append(m)
    try:
        with open(out_path, encoding="utf-8") as f:
            old_doc = json.load(f)
    except Exception:
        old_doc = {}
    old = old_doc.get("leagues", {})
    try:
        fixtures = list(csv.DictReader(io.StringIO(get(BASE + "fixtures.csv"))))
        say("fixtures.csv: %d rows" % len(fixtures))
    except Exception as e:
        say("fixtures.csv not available: %s" % e); fixtures = []
    try:
        nfix_text = get(BASE + "new_league_fixtures.csv")
    except Exception as e:
        say("new_league_fixtures.csv not available: %s" % e); nfix_text = ""
    (s0, c0), (s1, c1) = season_codes(today)
    label = "%d/%02d" % (s0, (s0 + 1) % 100)
    result = {}
    for key, C in LEAGUES.items():
        cur = None; fx = fixtures
        try:
            if C.get("src") == "new":
                txt = get(NEW_BASE + C["f"] + ".csv")
                cs, ps = (str(today.year), str(today.year - 1)) if C.get("cal") else ("%d/%d" % (s0, s0 + 1), "%d/%d" % (s1, s1 + 1))
                cur, prev = parse_new(txt, cs), parse_new(txt, ps)
                fx = new_fixtures(nfix_text, C) if nfix_text else []
            else:
                cur = parse("%s" % get("%smmz4281/%s/%s.csv" % (BASE, c0, C["f"])))
                prev = parse(get("%smmz4281/%s/%s.csv" % (BASE, c1, C["f"])))
        except Exception as e:
            say("%s: download failed (%s)" % (C["name"], e)); cur = None
        if cur is not None and C.get("cal"):
            # summer leagues: hidden in the off-season, shown once every club has played and until 14 days after the last match
            tc = {r["HomeTeam"] for r in cur} | {r["AwayTeam"] for r in cur}
            if not cur or (today - cur[-1]["_d"]).days > 14 or len(cur) < 10 or len(tc) < 0.85 * len(points(prev)):
                say("%s: off-season or not under way yet, hidden" % C["name"]); continue
        if not cur or len(cur) < 10:
            if cur is not None:
                say("%s: only %d matches in the %s file, too early to model" % (C["name"], len(cur), label))
            if key in old and not (C.get("cal") and old[key].get("res") and (today - datetime.datetime.strptime(old[key]["res"][-1][0], "%Y-%m-%d")).days > 14):
                result[key] = old[key]; say("%s: kept the previous data" % C["name"])
            else:
                say("%s: skipped" % C["name"])
            continue
        try:
            result[key] = build(key, cur, prev, fx)
        except Exception as e:
            say("%s: model failed (%s: %s)" % (C["name"], type(e).__name__, e))
            if key in old:
                result[key] = old[key]; say("%s: kept the previous data" % C["name"])
            continue
        result[key]["season"] = str(today.year) if C.get("cal") else label
        say("%s: %d matches, %d upcoming, season %s" % (C["name"], len(cur), len(result[key]["up"]), result[key]["season"]))
    if not result:
        raise SystemExit("No league could be built, keeping the old data.json")
    try:
        news = build_news(get, result, today, say)
    except Exception as e:
        say("news failed (%s: %s)" % (type(e).__name__, e)); news = []
    if news:
        news_asof = today.strftime("%Y-%m-%dT%H:%M:%SZ")
    else:
        news, news_asof = old_doc.get("news", []), old_doc.get("news_asof", "")
        say("news: kept the previous headlines")
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump({"asof": datetime.datetime.utcnow().strftime("%Y-%m-%d %H:%M UTC"), "log": log, "news_asof": news_asof, "news": news, "leagues": result}, f, ensure_ascii=False, separators=(",", ":"))
    print("wrote", out_path)
    try:
        log_preds(result, today, os.path.join(os.path.dirname(os.path.abspath(out_path)), "pred_log.json"))
    except Exception as e:
        say("prediction log skipped (%s)" % e)

if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "news":
        news_only()
    else:
        main()
