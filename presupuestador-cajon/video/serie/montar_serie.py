"""Monta un vídeo de la serie a partir de los fotogramas de grabar_serie.cjs.
Uso: python3 montar_serie.py carpeta_fotogramas salida.mp4 [duración_máxima_s=29]
- Quita las esperas marcadas (corte_ini … corte_fin: el cálculo térmico), dejando ~1,2 s de «calculando».
- Portada y cierre a velocidad normal; si el total pasa del máximo, acelera solo la parte central (como mucho × 1,6)."""
import json, sys, subprocess, os
D, SAL = sys.argv[1], sys.argv[2]; MAX = float(sys.argv[3]) if len(sys.argv) > 3 else 29.0
d = json.load(open(os.path.join(D, 'tiempos.json'))); fr = d['frames']; cortes = d['cortes']
c = {}
for k, t in cortes: c.setdefault(k, []).append(t)
mi, mf = c['medio_ini'][0], c['medio_fin'][0]
quitar = [(a, b - 0.3) for a, b in zip(c.get('corte_ini', []), c.get('corte_fin', []))]
def sin_cortes(t):
    r = t
    for a, b in quitar:
        if a < t < b: return None
        if t >= b: r -= (b - a)
    return r
T0 = fr[0][1]; fin_grab = fr[-1][1]
mi_, mf_, fg_ = sin_cortes(mi) - T0, sin_cortes(mf) - T0, sin_cortes(fin_grab) - T0
CIERRE = 2.6
intro, medio = mi_, mf_ - mi_
k = max(1.0, medio / (MAX - intro - CIERRE - 0.1))
if k > 1.6: print(f'AVISO: la parte central necesita × {k:.2f}; se limita a × 1,6 y el vídeo pasará de {MAX} s'); k = min(k, 1.6)
def final(t):
    if t <= mi_: return t
    if t <= mf_: return mi_ + (t - mi_) / k
    return mi_ + medio / k + (t - mf_)
pts = []; dentro = None
for f, t in fr:
    r = sin_cortes(t)
    if r is None: dentro = (f, t); continue
    if dentro:   # el screencast solo emite al cambiar la imagen: el último fotograma del corte es lo que se ve al salir de él
        a = next(a for a, b in quitar if a < dentro[1] < b); pts.append((dentro[0], final(sin_cortes(a) - T0))); dentro = None
    pts.append((f, final(r - T0)))
total = mi_ + medio / k + CIERRE
pts = [x for x in pts if x[1] <= total]
lista = os.path.join(D, 'lista.txt')
with open(lista, 'w') as L:
    for i, (f, t) in enumerate(pts):
        dur = (pts[i + 1][1] - t) if i + 1 < len(pts) else max(0.1, total - t)
        if dur <= 0: continue
        L.write(f"file '{os.path.abspath(f)}'\nduration {dur:.4f}\n")
    L.write(f"file '{os.path.abspath(pts[-1][0])}'\n")
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lista,
  '-vf', f'fps=30,format=yuv420p,fade=t=in:st=0:d=0.4,fade=t=out:st={total - 0.5:.2f}:d=0.5', '-t', f'{total:.2f}',
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-profile:v', 'high', '-level', '4.1', '-movflags', '+faststart', '-an', SAL], check=True)
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', SAL], capture_output=True, text=True).stdout)
print(f'{os.path.basename(SAL)}: {dur:.1f} s (parte central × {k:.2f}; quitados {sum(b - a for a, b in quitar):.1f} s de espera)')
