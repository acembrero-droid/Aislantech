import json, sys, subprocess
d = json.load(open('fc/tiempos.json')); fr = d['frames']; c = dict((k, t) for k, t in d['cortes'])
VEL = float(sys.argv[1]) if len(sys.argv) > 1 else 1.8
ini, fin = c['ini'], c['fin'] - 0.3          # se deja ~1,4 s de «calculando» antes del corte y 0,3 s antes del resultado
mi, mf = c['medio_ini'], c['medio_fin']
def remap(t):
    if t > ini: t = max(ini, t - (fin - ini)) if t >= fin else None
    if t is None: return None
    a, b = mi, mf - (fin - ini)
    if t <= a: return t
    if t <= b: return a + (t - a) / VEL
    return a + (b - a) / VEL + (t - b)
fr = [x for x in fr if not (c['archivos'] < x[1] <= c['archivos'] + 0.40)]   # fuera el «6/8» desvaneciéndose tras la escena DXF/BIM
t0 = fr[0][1]; pts = []
for f, t in fr:
    r = remap(t - t0 + t0) if False else remap(t)
    if r is not None: pts.append((f, r - t0))
A = remap(c['archivos']) - t0; V = json.load(open('vz/lista.json')); DV = len(V) / 30
pts = [(f, t if t <= A else t + DV) for f, t in pts] 
ins = [(f, A + i / 30) for i, f in enumerate(V)]
k = next(i for i, (f, t) in enumerate(pts) if t > A); pts = pts[:k] + ins + pts[k:]
print('escena DXF/BIM en', round(A, 1), 's, dura', round(DV, 1), 's')
# aceleración extra por tramos del vídeo final (a, b, factor), medidos sobre el montaje anterior
TRAMOS = [(27.8, 36.8, 2.0), (37.6, 45.1, 1.3), (58.3, 68.3, 1.3)]
def g(t):
    r = t
    for a_, b_, k in TRAMOS:
        if t > a_: r -= (min(t, b_) - a_) * (1 - 1 / k)
    return r
pts = [(f, g(t)) for f, t in pts]
# lista para el demuxer concat (duración = hasta el siguiente fotograma)
with open('lista.txt', 'w') as L:
    for i, (f, t) in enumerate(pts):
        dur = (pts[i + 1][1] - t) if i + 1 < len(pts) else max(0.5, g(remap(mf) - t0 + DV + 3.8) - t)   # el cierre se mantiene 4,6 s
        if dur <= 0: continue
        L.write(f"file '{f}'\nduration {dur:.4f}\n")
    L.write(f"file '{pts[-1][0]}'\n")
total = max(pts[-1][1] + 0.5, g(remap(mf) - t0 + DV + 3.8))
print('duración final', round(total, 1), 's')
fade_out = total - 0.6
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', 'lista.txt',
  '-vf', f'fps=30,format=yuv420p,fade=t=in:st=0:d=0.5,fade=t=out:st={fade_out:.2f}:d=0.6',
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-profile:v', 'high', '-level', '4.1', '-movflags', '+faststart', '-an',
  'cajon_tunel_linkedin.mp4'], check=True)
