# Convierte el DXF y el IFC descargados (en bim/) en los datos que dibuja el visor: bim/dxf.json y bim/ifc_mallas.json
# Uso: python3 extraer_datos.py   (requiere ezdxf e ifcopenshell)
import glob, json, os, ezdxf, ifcopenshell, ifcopenshell.geom, ifcopenshell.util.element as ue
from ezdxf import path as P
B = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'bim')
dxf = glob.glob(os.path.join(B, '*.dxf'))[0]; ifc = glob.glob(os.path.join(B, '*.ifc'))[0]
d = ezdxf.readfile(dxf); m = d.modelspace(); cap = {}; textos = []
for e in m:
    L = e.dxf.layer
    if e.dxftype() == 'TEXT':
        al = e.get_align_enum().name; p = e.dxf.align_point if al != 'LEFT' else e.dxf.insert
        textos.append({'c': L, 't': e.dxf.text, 'x': p[0], 'y': p[1], 'h': e.dxf.height, 'al': al, 'r': e.dxf.get('rotation', 0)})
    else:
        cap.setdefault(L, []).append([(round(v.x, 2), round(v.y, 2)) for v in P.make_path(e).flattening(0.15)])
json.dump({'capas': cap, 'textos': textos, 'col': {l.dxf.name: l.color for l in d.layers}, 'n': len(m)}, open(os.path.join(B, 'dxf.json'), 'w'), ensure_ascii=False)
f = ifcopenshell.open(ifc); s = ifcopenshell.geom.settings(); s.set('use-world-coords', True)
it = ifcopenshell.geom.iterator(s, f); mallas = []
if it.initialize():
    while True:
        sh = it.get(); g = sh.geometry; el = f.by_guid(sh.guid); mats = [x.Name for x in (ue.get_materials(el) or [])]
        mallas.append({'n': el.Name, 'm': mats[0] if mats else '', 'v': [round(x, 5) for x in g.verts], 'f': list(g.faces)})
        if not it.next(): break
json.dump(mallas, open(os.path.join(B, 'ifc_mallas.json'), 'w'))
print('capas DXF:', sorted(cap)); print('piezas IFC:', [x['n'] for x in mallas])
for nombre, ps in ue.get_psets(f.by_type('IfcElementAssembly')[0]).items():
    print(nombre, {k: v for k, v in ps.items() if k != 'id'})
