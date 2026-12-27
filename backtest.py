"""Pitchara model lab: walk-forward backtest of a simpler, recency-weighted model and a market-anchored blend.

Rules: every prediction uses only matches played before that date. Settings are tuned on the TRAIN seasons only and
judged on the TEST seasons, which the tuning never saw. Output: backtest_out.json and backtest_out.txt.
"""
import json, math, sys, datetime, time
from collections import defaultdict
import numpy as np
from scipy.optimize import minimize
from update import fetch_text, parse, _num

BASE = "https://www.football-data.co.uk/"
LGS = {"E0": "Premier League", "E1": "Championship", "D1": "Bundesliga", "SP1": "La Liga", "I1": "Serie A", "F1": "Ligue 1",
       "N1": "Eredivisie", "P1": "Primeira Liga", "SC0": "Scottish Premiership", "B1": "Belgian Pro League", "T1": "Super Lig", "G1": "Greek Super League"}
SEASONS = ["%02d%02d" % (y % 100, (y + 1) % 100) for y in range(2012, 2027)]   # 1213 ... 2627
TRAIN = {"1314", "1415", "1516", "1617", "1718", "1819"}                        # 1213 is warm-up only
TEST = {"1920", "2021", "2122", "2223", "2324", "2425", "2526", "2627"}
T0 = datetime.datetime(2000, 1, 1)

def odds(r):
    for names in (("AvgH", "AvgD", "AvgA"), ("BbAvH", "BbAvD", "BbAvA"), ("B365H", "B365D", "B365A")):
        try:
            o = [float(r[n]) for n in names]
            if min(o) > 1.0:
                t = sum(1 / x for x in o); return [1 / x / t for x in o]
        except Exception:
            pass
    return None

def load():
    data = defaultdict(list)
    for s in SEASONS:
        for d in LGS:
            try:
                rows = parse(fetch_text("%smmz4281/%s/%s.csv" % (BASE, s, d)))
            except Exception as e:
                print("skip", s, d, e); continue
            for r in rows:
                try:
                    hg, ag = int(r["FTHG"]), int(r["FTAG"])
                except Exception:
                    continue
                sh = (_num(r, "HS"), _num(r, "HST"), _num(r, "AS"), _num(r, "AST"))
                data[d].append(dict(s=s, d=d, t=(r["_d"] - T0).days, h=r["HomeTeam"], a=r["AwayTeam"], hg=hg, ag=ag, sh=sh, mk=odds(r)))
            time.sleep(0.3)
    for d in data:
        data[d].sort(key=lambda m: m["t"])
    print({d: len(v) for d, v in data.items()})
    return data

def pm(lh, la, rho, n=8):
    a = [math.exp(-lh)]; b = [math.exp(-la)]
    for i in range(1, n): a.append(a[-1] * lh / i); b.append(b[-1] * la / i)
    H = D = A = 0.0
    for i in range(n):
        for j in range(n):
            v = a[i] * b[j]
            if i < 2 and j < 2:
                if i == 0 and j == 0: v *= max(1 - lh * la * rho, 0.01)
                elif i == 0 and j == 1: v *= 1 + lh * rho
                elif i == 1 and j == 0: v *= 1 + la * rho
                else: v *= max(1 - rho, 0.01)
            if i > j: H += v
            elif i == j: D += v
            else: A += v
    t = H + D + A; return H / t, D / t, A / t

def run(ms, P):
    """Walk-forward over one league. Returns list of (index, probs, rest_h, rest_a)."""
    tau, k, hf, rho, u, w, tauL = P["tau"], P["k"], P["hf"], P["rho"], P["u"], P["w"], 500.0
    st = {}; last = {}; Lg = [1.35 * 5, 5.0, 0]  # decayed league goals per team-game
    out = []
    pos = 0
    while pos < len(ms):
        day = ms[pos]["t"]; end = pos
        while end < len(ms) and ms[end]["t"] == day: end += 1
        fL = math.exp(-(day - Lg[2]) / tauL) if Lg[2] else 1.0
        L = (Lg[0] * fL) / (Lg[1] * fL)
        def rd(t):
            s = st.get(t)
            if s is None: return 0.0, 0.0, 0.0, True
            f = math.exp(-(day - s[3]) / tau); return s[0] * f, s[1] * f, s[2] * f, False
        for i in range(pos, end):
            m = ms[i]; hs, ha = rd(m["h"]), rd(m["a"])
            def ar(x):
                uu = u if x[3] else 1.0
                return (x[0] + k * L * uu) / (x[2] + k), (x[1] + k * L / uu) / (x[2] + k)
            ah, dh = ar(hs); aa, da = ar(ha)
            lh = ah * da / L * hf; la = aa * dh / L / hf
            p = pm(lh, la, rho)
            rh = min(day - last.get(m["h"], day - 7), 14); ra = min(day - last.get(m["a"], day - 7), 14)
            out.append((i, p, rh, ra))
        for i in range(pos, end):
            m = ms[i]; hg, ag = float(m["hg"]), float(m["ag"])
            hs_, hst, as_, ast = m["sh"]
            if w < 1 and None not in m["sh"]:
                eh = w * hg + (1 - w) * (0.30 * hst + 0.04 * max(hs_ - hst, 0)); ea = w * ag + (1 - w) * (0.30 * ast + 0.04 * max(as_ - ast, 0))
            else:
                eh, ea = hg, ag
            for t, fo, fa in ((m["h"], eh, ea), (m["a"], ea, eh)):
                s = st.get(t)
                if s is None: s = [0.0, 0.0, 0.0, day]
                f = math.exp(-(day - s[3]) / tau)
                st[t] = [s[0] * f + fo, s[1] * f + fa, s[2] * f + 1, day]
                last[t] = day
            Lg = [Lg[0] * math.exp(-(day - Lg[2]) / tauL) + hg + ag if Lg[2] else Lg[0] + hg + ag,
                  Lg[1] * math.exp(-(day - Lg[2]) / tauL) + 2 if Lg[2] else Lg[1] + 2, day]
        pos = end
    return out

def assemble(data, P):
    rows = []
    for d, ms in data.items():
        for (i, p, rh, ra) in run(ms, P):
            m = ms[i]
            y = 0 if m["hg"] > m["ag"] else 1 if m["hg"] == m["ag"] else 2
            rows.append((m["s"], d, m["t"], p, m["mk"], y, rh, ra))
    return rows

def ll(rows, sel):
    v = [-math.log(max(p[y], 1e-9)) for (s, d, t, p, mk, y, rh, ra) in rows if sel(s)]
    return sum(v) / len(v) if v else float("nan")

def tune(data):
    P = dict(tau=300.0, k=8.0, hf=1.16, rho=-0.05, u=0.85, w=1.0)
    grid = dict(tau=[120, 200, 300, 450, 800, 5000], k=[3, 5, 8, 12, 18], hf=[1.08, 1.12, 1.16, 1.20, 1.25], rho=[0.0, -0.04, -0.08, -0.12, -0.16],
                u=[1.0, 0.92, 0.85, 0.78, 0.7], w=[1.0, 0.8, 0.6, 0.4])
    best = ll(assemble(data, P), lambda s: s in TRAIN); print("start", best, P)
    for rnd in range(2):
        for key, vals in grid.items():
            for v in vals:
                Q = dict(P); Q[key] = float(v)
                x = ll(assemble(data, Q), lambda s: s in TRAIN)
                if x < best - 1e-5: best, P = x, Q
            print(rnd, key, P[key], round(best, 5), flush=True)
    return P, best

def stack_fit(rows, sel, use_mkt=True, use_mod=True, use_rest=True):
    """Conditional logit: score_k = a*ln(market_k) + b*ln(model_k) + bias_k + g*rest*[+1 home,-1 away]."""
    R = [r for r in rows if sel(r[0]) and r[4] is not None]
    M = np.log(np.array([r[4] for r in R])); Q = np.log(np.array([r[3] for r in R])); y = np.array([r[5] for r in R])
    X = np.array([max(min((r[6] - r[7]) / 7.0, 2.0), -2.0) for r in R])
    def probs(th, M, Q, X):
        a, b, cH, cD, g = th
        S = a * M * use_mkt + b * Q * use_mod
        S[:, 0] += cH + g * X * use_rest; S[:, 1] += cD; S[:, 2] -= g * X * use_rest
        S -= S.max(1, keepdims=True); E = np.exp(S); return E / E.sum(1, keepdims=True)
    def f(th):
        p = probs(th, M, Q, X); return -np.mean(np.log(p[np.arange(len(y)), y] + 1e-12)) + 1e-4 * (th[4] ** 2)
    r = minimize(f, np.array([1.0 if use_mkt else 0, 0.1 if use_mod else 0, 0, 0, 0.0]), method="Nelder-Mead", options=dict(maxiter=4000, xatol=1e-4, fatol=1e-8))
    return r.x, probs

def evaluate(rows, th, probs, sel, label):
    R = [r for r in rows if sel(r[0]) and r[4] is not None]
    M = np.log(np.array([r[4] for r in R])); Q = np.log(np.array([r[3] for r in R])); y = np.array([r[5] for r in R])
    X = np.array([max(min((r[6] - r[7]) / 7.0, 2.0), -2.0) for r in R])
    p = probs(th, M, Q, X); mk = np.array([r[4] for r in R]); md = np.array([r[3] for r in R]); ix = np.arange(len(y))
    lb = -np.log(p[ix, y] + 1e-12); lm = -np.log(mk[ix, y]); lo = -np.log(md[ix, y])
    diff = lb - lm
    res = dict(label=label, n=len(y), market=float(lm.mean()), model_raw=float(lo.mean()), blend=float(lb.mean()), blend_minus_market=float(diff.mean()),
               se=float(diff.std() / math.sqrt(len(y))), acc_market=float((mk.argmax(1) == y).mean()), acc_blend=float((p.argmax(1) == y).mean()), acc_model=float((md.argmax(1) == y).mean()))
    seasons = defaultdict(list)
    for r, dv in zip(R, diff): seasons[(r[0], r[1])].append(dv)
    res["league_seasons_blend_beats_market"] = int(sum(1 for v in seasons.values() if sum(v) < 0)); res["league_seasons"] = len(seasons)
    bl = defaultdict(list)
    for r, dv in zip(R, diff): bl[r[1]].append(dv)
    res["by_league"] = {LGS[k]: round(float(sum(v) / len(v)), 4) for k, v in bl.items()}
    return res, p

def main():
    data = load()
    P, trbest = tune(data)
    rows = assemble(data, P)
    out = dict(params=P, train_model_logloss=trbest)
    out["test_model_raw_logloss"] = ll(rows, lambda s: s in TEST)
    for name, kw in (("model_only_recalibrated", dict(use_mkt=False)), ("market_only_recalibrated", dict(use_mod=False)), ("blend_no_rest", dict(use_rest=False)), ("blend", dict())):
        th, probs = stack_fit(rows, lambda s: s in TRAIN, **kw)
        ev, _ = evaluate(rows, th, probs, lambda s: s in TEST, name)
        ev["theta_a_mkt_b_model_cH_cD_g_rest"] = [round(float(x), 4) for x in th]
        out[name] = ev
    # final production coefficients: fit on train+test (all seasons), reported separately
    th, probs = stack_fit(rows, lambda s: s in TRAIN | TEST)
    out["production_theta"] = [round(float(x), 5) for x in th]
    json.dump(out, open("backtest_out.json", "w"), indent=1)
    L = ["Pitchara backtest, test seasons %s" % ",".join(sorted(TEST)), "tuned settings: %s" % P, ""]
    for k in ("model_only_recalibrated", "market_only_recalibrated", "blend_no_rest", "blend"):
        e = out[k]; L.append("%-26s n=%d market %.4f | model(raw) %.4f | this %.4f | this-market %+.4f (se %.4f) | beats market in %d/%d league-seasons | acc market %.1f%% this %.1f%%" % (
            k, e["n"], e["market"], e["model_raw"], e["blend"], e["blend_minus_market"], e["se"], e["league_seasons_blend_beats_market"], e["league_seasons"], 100 * e["acc_market"], 100 * e["acc_blend"]))
    L.append(""); L.append("blend minus market by league (negative = better than market): %s" % out["blend"]["by_league"])
    L.append("blend coefficients a_market,b_model,cH,cD,g_rest: %s" % out["blend"]["theta_a_mkt_b_model_cH_cD_g_rest"])
    open("backtest_out.txt", "w").write("\n".join(L) + "\n"); print("\n".join(L))

if __name__ == "__main__":
    main()
