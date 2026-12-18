"""Sound for the collage film: the voice-over, effects cued automatically from the film's own events, and a quiet bed
chosen by each scene's mood. Everything is synthesized here - no downloads. build(meta, voice_path, out_wav)."""
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
SR = 48000

def build(meta, voice, out_wav, music=True):
    DUR = float(meta["dur"]); N = int(SR * DUR); rs = np.random.RandomState(3)
    sfx = np.zeros((N, 2), np.float32); mus = np.zeros((N, 2), np.float32)
    def add(buf, x, t, g=1.0, pan=0.0):
        i = int(t * SR)
        if i >= N or i < 0: return
        x = x[: N - i]; l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
        buf[i:i + len(x), 0] += x * g * l * 1.414; buf[i:i + len(x), 1] += x * g * r * 1.414
    def env(n, a=0.005, d=0.2):
        t = np.arange(n) / SR; return np.minimum(t / a, 1.0) * np.exp(-t / d)
    def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], btype="band", fs=SR, output="sos"), x).astype(np.float32)
    def lp(x, f): return sosfilt(butter(2, f, btype="low", fs=SR, output="sos"), x).astype(np.float32)
    def hp(x, f): return sosfilt(butter(2, f, btype="high", fs=SR, output="sos"), x).astype(np.float32)
    def pop(f=520, d=0.07):
        n = int(SR * 0.16); t = np.arange(n) / SR
        return (np.sin(2 * np.pi * np.cumsum(f * (1 + 0.9 * np.exp(-t / 0.018))) / SR) * env(n, 0.002, d)).astype(np.float32)
    def flick():
        n = int(SR * 0.09); return bp(rs.randn(n).astype(np.float32), 1800, 7000) * env(n, 0.001, 0.02) * 0.9
    def thud(f=85, d=0.13):
        n = int(SR * 0.4); t = np.arange(n) / SR
        body = np.sin(2 * np.pi * np.cumsum(f * (1 + 1.6 * np.exp(-t / 0.02))) / SR) * env(n, 0.001, d)
        return (body + bp(rs.randn(n).astype(np.float32), 900, 5000) * env(n, 0.001, 0.022) * 0.5).astype(np.float32)
    def whoosh(d=0.38, lo=300, hi=3800, up=True):
        n = int(SR * d); x = rs.randn(n).astype(np.float32); t = np.linspace(0, 1, n); out = np.zeros(n, np.float32); K = 8
        for k in range(K):
            c = lo * (hi / lo) ** ((k + .5) / K); out += bp(x, c * 0.7, min(c * 1.4, SR / 2 - 100)) * np.exp(-((t if up else 1 - t) - (k + .5) / K) ** 2 / 0.03)
        return out * np.sin(np.pi * t) ** 1.4 * 0.7
    def scribble(d):
        d = max(0.1, min(d, 1.4)); n = int(SR * d); t = np.arange(n) / SR; x = bp(rs.randn(n).astype(np.float32), 1500, 6500)
        am = 0.55 + 0.45 * np.sin(2 * np.pi * 17 * t + rs.rand() * 6) * np.sin(2 * np.pi * 3.1 * t)
        return x * am * np.minimum(1, np.minimum(t / 0.02, (d - t) / 0.03)) * 0.5
    def bell(f, d=0.5):
        n = int(SR * 0.9); t = np.arange(n) / SR
        return ((np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.76 * t) + 0.25 * np.sin(2 * np.pi * f * 5.4 * t)) * env(n, 0.001, d) * 0.5).astype(np.float32)
    def tick():
        n = int(SR * 0.03); return hp(rs.randn(n).astype(np.float32), 3500) * env(n, 0.0005, 0.006) * 0.8
    def riser(d=2.2):
        n = int(SR * d); t = np.linspace(0, 1, n); x = rs.randn(n).astype(np.float32); o = np.zeros(n, np.float32)
        for k in range(10):
            c = 250 * (30 ** ((k + .5) / 10)); o += bp(x, c * .8, min(c * 1.3, 20000)) * np.exp(-(t - (k + .5) / 10) ** 2 / 0.02)
        return (o * 0.5 + np.sin(2 * np.pi * np.cumsum(120 + 500 * t ** 2) / SR) * 0.25) * t ** 1.6
    def boom():
        n = int(SR * 1.4); t = np.arange(n) / SR
        return (np.sin(2 * np.pi * np.cumsum(48 * (1 + 2.2 * np.exp(-t / 0.05))) / SR) * env(n, 0.002, 0.45) + lp(rs.randn(n).astype(np.float32), 500) * env(n, 0.002, 0.25) * 0.5).astype(np.float32)
    def scratch():
        n = int(SR * 0.42); t = np.arange(n) / SR; f = 900 * np.exp(-t * 5.5) + 60
        x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.4 + bp(rs.randn(n).astype(np.float32), 400, 3000) * 0.5
        return lp(x.astype(np.float32), 3500) * np.minimum(1, (0.42 - t) / 0.1) * np.minimum(1, t / 0.005)

    # ---------- object accents: the picture tells the ear what arrived ----------
    def tone(f0, f1, d, g=.5, wave="sin"):
        n = int(SR * d); t = np.arange(n) / SR; ph = 2 * np.pi * np.cumsum(f0 * (f1 / f0) ** (t / d)) / SR
        w = np.sin(ph) if wave == "sin" else np.sign(np.sin(ph)) * .5
        return (w * env(n, 0.004, d * .45) * g).astype(np.float32)
    def heartbeat():
        return np.concatenate([thud(55, .09), np.zeros(int(SR * .02), np.float32), thud(48, .12)[: int(SR * .3)]])
    def siren():
        n = int(SR * .9); t = np.arange(n) / SR; f = np.where((t * 2.4) % 1 < .5, 960, 720)
        return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, np.minimum(t / .03, (.9 - t) / .1)) * .28).astype(np.float32)
    def zap():
        n = int(SR * .35); t = np.arange(n) / SR
        return (np.sign(np.sin(2 * np.pi * np.cumsum(2400 * np.exp(-t * 9) + 80) / SR)) * .25 + hp(rs.randn(n).astype(np.float32), 2000) * .4) * env(n, .001, .09)
    def squelch():
        n = int(SR * .3); t = np.arange(n) / SR
        return (np.sin(2 * np.pi * np.cumsum(140 + 90 * np.sin(2 * np.pi * 18 * t)) / SR) * env(n, .005, .12) * .6).astype(np.float32)
    def clang():
        n = int(SR * 1.0); t = np.arange(n) / SR
        return (sum(np.sin(2 * np.pi * f * t) * a for f, a in ((523, .5), (1371, .3), (2213, .2), (3170, .12))) * env(n, .001, .35) * .5).astype(np.float32)
    def rustle():
        n = int(SR * .35); t = np.arange(n) / SR
        return bp(rs.randn(n).astype(np.float32), 1200, 6000) * (0.5 + .5 * np.sin(2 * np.pi * 23 * t)) * np.sin(np.pi * t / .35) * .35
    def shutter():
        return np.concatenate([tick() * 1.4, np.zeros(int(SR * .05), np.float32), tick() * 1.1])
    def plip():
        return tone(1400, 520, .12, .45)
    def fanfare():
        o = np.zeros(int(SR * .9), np.float32)
        for k, f in enumerate((523, 659, 784, 1047)):
            x = bell(f, .35)[: int(SR * .6)]; i = int(SR * .06 * k); o[i:i + len(x)] += x[: len(o) - i] * .5
        return o
    def blip(): return np.concatenate([tone(600, 1500, .09, .35), tone(1500, 2400, .07, .3)])
    def tictoc(): return np.concatenate([tick(), np.zeros(int(SR * .22), np.float32), tick() * .7, np.zeros(int(SR * .22), np.float32), tick()])
    def buzz(): return tone(150, 140, .35, .35, "sq")
    ACC = {}
    for names, fn, g in ((("heart",), heartbeat, .8), (("ambulance",), siren, .7), (("lightning", "battery"), zap, .6), (("virus", "bacteria"), squelch, .7),
                         (("sword", "shield", "castle"), clang, .45), (("book", "books", "scroll", "oldmap", "calendar"), rustle, .7), (("camera",), shutter, .8),
                         (("drop", "rain"), plip, .7), (("crown", "trophy", "temple", "gift", "stamp_ok"), fanfare, .5),
                         (("atom", "dna", "flask", "testtube", "beaker", "cell", "microscope", "satellite", "robot", "chip", "planet", "telescope", "magnet"), blip, .55),
                         (("clock", "hourglass"), tictoc, .8), (("stamp_no", "warning"), buzz, .6), (("coin", "coin1", "coins", "sack", "piggy"), lambda: np.concatenate([bell(2093, .3)[:int(SR*.12)], bell(2637, .4)]), .25),
                         (("rocket", "plane", "car", "bus", "train"), lambda: whoosh(.7, 200, 2500), .5), (("fire",), lambda: whoosh(.6, 400, 6000) * .8 + np.concatenate([tick() * (i % 2 + .3) for i in range(20)])[: int(SR * .6)], .6)):
        for nme in names: ACC[nme] = (fn, g)
    acc_last = -9; acc_cache = {}
    def accent(e):
        nonlocal acc_last
        sp = e.get("spr"); k = e["kind"]
        if not sp or sp not in ACC or k not in ("pop", "slap", "rise", "from", "flip", "fade", "cut") or e["t"] - acc_last < .3: return
        fn, g = ACC[sp]
        if sp not in acc_cache: acc_cache[sp] = fn().astype(np.float32)
        add(sfx, acc_cache[sp], float(e["t"]) + .04, g, max(-.8, min(.8, (e.get("x", 960) - 960) / 1100))); acc_last = e["t"]

    # ---------- effects straight from the film's event list ----------
    last = {}; run = {"flip": [-9, 0], "pop": [-9, 0]}; recent = []
    for e in sorted(meta["events"], key=lambda q: q["t"]):
        t, k = float(e["t"]), e["kind"]; pan = max(-.8, min(.8, (e.get("x", 960) - 960) / 1100)); big = e.get("big"); du = float(e.get("dur") or 0)
        if t < 0 or t >= DUR: continue
        if k == "cam": continue
        if t - last.get(k, -9) < 0.045: continue            # do not stack identical hits
        recent = [x for x in recent if t - x < 0.06]
        if len(recent) >= 3 and not k.startswith(("scene", "sfx")): continue
        last[k] = t; recent.append(t)
        accent(e)
        if k in ("pop", "flip"):
            r = run["flip" if k == "flip" else "pop"]; r[1] = r[1] + 1 if t - r[0] < 0.45 else 0; r[0] = t
            add(sfx, pop((440 if k == "flip" else 520) * 2 ** (min(r[1], 14) / 12)), t + (0.0 if k == "pop" else 0.0), .42, pan)
        elif k == "slap": add(sfx, thud(78 if big else 96, .09), t, .6 if big else .45, pan); add(sfx, flick(), t, .45, pan)
        elif k == "from": add(sfx, whoosh(d=.3), t - .05, .4, pan) if big else add(sfx, flick(), t + .2, .5, pan)
        elif k == "rise": add(sfx, thud(60, .22), t, .75, pan); add(sfx, whoosh(d=.45), t, .45, pan)
        elif k in ("out_to", "out_fly"): add(sfx, flick(), t, .5, pan)
        elif k == "move" and du >= 0.4: add(sfx, whoosh(d=min(.8, du), lo=200, hi=2000), t, .33, pan)
        elif k == "move": add(sfx, flick(), t, .3, pan)
        elif k == "say": add(sfx, tick(), t, .4, pan)
        elif k == "count":
            for i in range(max(2, int(du / 0.085))): add(sfx, tick(), t + i * 0.085, .5, pan)
            add(sfx, bell(1760, .5), t + du, .22, pan)
        elif k == "draw": add(sfx, scribble(du or .3), t, .5, pan)
        elif k == "grab": add(sfx, flick(), t, .6, pan)
        elif k == "confetti":
            add(sfx, pop(660), t, .5, pan); add(sfx, pop(880), t + .12, .35, pan)
            for i in range(14): add(sfx, flick(), t + .05 + i * .06, .18, rs.uniform(-.6, .6))
        elif k in ("scene_left", "scene_up"): add(sfx, whoosh(d=.45), max(0, t - .1), .65, 0)
        elif k == "scene_cut" and t > 0.05: add(sfx, thud(60, .25), t, .8, 0)
        elif k == "sfx_boom": add(sfx, boom(), t, .9, 0)
        elif k == "sfx_scratch": add(sfx, scratch(), max(0, t - .04), .8, 0)
        elif k == "sfx_riser": add(sfx, riser(), t, .5, 0)
        elif k == "sfx_kaching": add(sfx, bell(2093, .5), t, .35, pan); add(sfx, bell(2637, .6), t + .1, .35, pan)
        elif k == "sfx_bell": add(sfx, bell(1320, .3), t, .28, pan)
        elif k == "sfx_whistle":
            n = int(SR * 1.3); tt = np.arange(n) / SR
            add(sfx, (np.sin(2 * np.pi * np.cumsum(700 * np.exp(-tt * 1.1)) / SR) * np.sin(np.pi * tt / 1.3) * 0.22).astype(np.float32), t, 1, pan)

    # ---------- bed: one preset per mood ----------
    def pluck(f, d=0.28, bright=0.5):
        n = int(SR * 0.9); t = np.arange(n) / SR
        x = np.sin(2 * np.pi * f * t) + bright * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t / 0.06) + 0.3 * bright * np.sin(2 * np.pi * 3 * f * t) * np.exp(-t / 0.03)
        return (x * env(n, 0.003, d)).astype(np.float32)
    def bass(f, d=0.22):
        n = int(SR * 0.6); t = np.arange(n) / SR; return (np.tanh(1.6 * np.sin(2 * np.pi * f * t)) * env(n, 0.004, d)).astype(np.float32)
    def pad(fs, d):
        n = int(SR * d); t = np.arange(n) / SR; x = np.zeros(n, np.float32)
        for f in fs:
            for dt in (-0.4, 0, 0.5): x += np.sin(2 * np.pi * (f + dt) * t + rs.rand() * 6).astype(np.float32)
        return lp(x, 900) * np.minimum(1, np.minimum(t / 0.5, (d - t) / 0.8)).astype(np.float32) / (3 * len(fs))
    M = lambda m: 440 * 2 ** ((m - 69) / 12)
    def section(t0, t1, bpm, bassline, arp, pg=.20, bg=.30, shk=.05, swing=0.0, padnotes=None, padg=.10):
        e = 60 / bpm / 2; k = 0; t = t0
        while t < t1 - 0.05:
            b = bassline[k % len(bassline)]; a = arp[k % len(arp)]; tt = t + (swing * e if k % 2 else 0)
            if b is not None: add(mus, bass(M(b)), tt, bg, 0)
            if a is not None: add(mus, pluck(M(a)), tt, pg, [-.35, .35][k % 2])
            if shk and k % 2: add(mus, hp(rs.randn(int(SR * .05)).astype(np.float32), 6000) * env(int(SR * .05), .002, .012), tt, shk, .3)
            k += 1; t = t0 + k * e
        if padnotes:
            tb = t0; bar = e * 8; j = 0
            while tb < t1 - .2:
                d = min(bar + .6, t1 - tb + .3); add(mus, pad([M(x) for x in padnotes[j % len(padnotes)]], d), tb, padg); tb += bar; j += 1
    MOODS = {
     "sneaky": dict(bpm=96, bassline=[38, None, None, 38, None, 41, None, None, 36, None, None, 36, None, 43, None, 45], arp=[None, 62, 65, None, 69, None, 65, None, None, 60, 64, None, 67, None, 64, 61], pg=.16, bg=.34, shk=.04, padnotes=[[50, 57, 62], [48, 55, 60]], padg=.07),
     "bright": dict(bpm=104, bassline=[41, None, 48, None, 41, None, 48, 45, 46, None, 53, None, 46, None, 48, 50, 38, None, 45, None, 38, None, 45, 41, 43, None, 48, None, 36, None, 43, 40],
                    arp=[65, 69, 72, 69, 77, 72, 69, 72, 65, 70, 74, 70, 77, 74, 70, 74, 65, 69, 74, 69, 77, 74, 69, 74, 67, 70, 72, 70, 76, 72, 67, 72], pg=.15, bg=.28, shk=.05, swing=.12),
     "tense": dict(bpm=92, bassline=[38, None, None, None, 38, None, None, 36, 34, None, None, None, 34, None, 33, None], arp=[None, 65, None, 69, None, 65, 62, None, None, 62, None, 65, None, 62, 58, None], pg=.15, bg=.32, shk=.06, padnotes=[[50, 53, 57], [46, 50, 53]], padg=.08),
     "dark": dict(bpm=92, bassline=[38, 38, None, 38, None, 38, 41, None, 36, 36, None, 36, None, 36, 33, None], arp=[None, None, 74, None, 69, None, None, 65, None, None, 72, None, 67, None, None, 64], pg=.13, bg=.34, shk=.05, padnotes=[[50, 57, 62, 65], [48, 55, 60, 64]], padg=.10),
     "warm": dict(bpm=100, bassline=[41, None, 48, None, 45, None, 48, None, 46, None, 53, None, 48, None, 52, None], arp=[65, 72, 69, 72, 69, 76, 72, 76, 70, 77, 74, 77, 72, 79, 76, 79], pg=.14, bg=.28, shk=.04, swing=.1, padnotes=[[53, 57, 60], [58, 62, 65]], padg=.07)}
    def fade(buf, t0, t1, a, b):
        i0, i1 = max(0, int(t0 * SR)), min(N, int(t1 * SR))
        if i1 > i0: buf[i0:i1] *= np.linspace(a, b, i1 - i0)[:, None].astype(np.float32)
    if music:
        secs = []
        for s in meta["scenes"]:
            m = s.get("mood") or "bright"
            if secs and secs[-1][2] == m: secs[-1][1] = s["b"]
            else: secs.append([s["a"], s["b"], m])
        fh = meta.get("finalHit")
        for a, b, m in secs:
            if m not in MOODS: mus[int(a * SR):int(b * SR)] = 0; continue
            end = min(b, fh) if (fh and a < fh <= b) else b
            seg0 = int(a * SR); section(a, end - 0.05, **MOODS[m])
            fade(mus, end - 0.2, end, 1, 0); mus[int(end * SR):int(min(b, DUR) * SR)] *= 0 if end < b else 1
        if fh:
            for k, m in enumerate([41, 53, 57, 60, 65, 69]): add(mus, pluck(M(m), 1.2, .4), fh + k * .015, .22, -.5 + k * .2)
            add(mus, pad([M(53), M(57), M(60), M(65)], min(2.1, max(.5, DUR - fh))), fh, .14)
        fade(mus, DUR - 0.7, DUR, 1, 0)
    fade(sfx, DUR - 0.3, DUR, 1, 0)
    for buf, g in ((mus, .22), (sfx, .12)):                # cheap stereo room
        d = int(.083 * SR); w = buf.copy(); buf[d:, 0] += w[:-d, 1] * g; buf[d:, 1] += w[:-d, 0] * g

    # ---------- voice + mix ----------
    vo = np.zeros(N, np.float32)
    if voice:
        v, vsr = sf.read(voice, dtype="float32")
        if v.ndim > 1: v = v.mean(axis=1)
        v = hp(resample_poly(v, SR, vsr).astype(np.float32), 70)
        v = v / (np.sqrt(np.mean(v[np.abs(v) > 0.01] ** 2)) + 1e-9) * 0.14; v = np.tanh(v * 1.5) / 1.5
        vo[:min(N, len(v))] = v[:N]
        e = np.abs(vo); win = int(.12 * SR); e = np.convolve(e, np.ones(win) / win, mode="same"); duck = 1 - 0.45 * np.clip(e / 0.05, 0, 1)
        mix = vo[:, None] + mus * 0.42 * duck[:, None] + sfx * 0.30 * (0.7 + 0.3 * duck[:, None])
    else:
        mix = mus * 0.8 + sfx * 0.55
    pk = float(np.abs(mix).max()); mix = mix / max(1.0, pk / 0.97)
    sf.write(out_wav, mix, SR, subtype="PCM_16")
    r = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
    return ("voice %.0f dB, bed %.0f dB, effects %.0f dB" % (r(vo), r(mus * 0.42), r(sfx * 0.30))) if voice else "no voice (bed + effects only)"
