# Validación de los IFC de prueba con ifcopenshell: esquema IFC4 (atributos, tipos, reglas WHERE),
# creación de la geometría de cada pieza, volumen y propiedades. Uso: python3 pruebas/ifc_validar.py <archivo.ifc> ...
import sys, logging
import ifcopenshell, ifcopenshell.validate, ifcopenshell.geom, ifcopenshell.util.element as ue
import numpy as np
fallos = 0
def ok(c, t):
    global fallos
    print(('OK   ' if c else 'FALLO ') + t)
    if not c: fallos += 1
def volumen(verts, faces):
    v = np.array(verts).reshape(-1, 3); f = np.array(faces).reshape(-1, 3)
    a, b, c = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]
    return abs(np.einsum('ij,ij->i', a, np.cross(b, c)).sum() / 6)
for ruta in sys.argv[1:]:
    print('==', ruta)
    f = ifcopenshell.open(ruta)
    ok(f.schema == 'IFC4', 'esquema ' + f.schema)
    log = ifcopenshell.validate.json_logger()
    ifcopenshell.validate.validate(f, log, express_rules=True)
    ok(not log.statements, f'validación de esquema y reglas EXPRESS: {len(log.statements)} incidencias')
    for s in log.statements[:8]: print('   ', str(s)[:300])
    st = ifcopenshell.geom.settings(); st.set('use-world-coords', True)
    cajones = f.by_type('IfcElementAssembly')
    for c in cajones:
        ps = ue.get_psets(c); p = ps['Pset_AislantechCajonTunel']
        partes = [r for rel in c.IsDecomposedBy for r in rel.RelatedObjects]
        malas, vol, xs = [], {}, []
        for pt in partes:
            try:
                sh = ifcopenshell.geom.create_shape(st, pt)
                v = sh.geometry.verts; vol[pt.Name] = volumen(v, sh.geometry.faces)          # m³
                xs.append(np.array(v).reshape(-1, 3) * 1000)  # ifcopenshell devuelve metros
            except Exception as e: malas.append(f'{pt.Name}: {e}')
        mats = {pt.Name: ue.get_material(pt).Name for pt in partes}
        ok(not malas, f"{c.Name}: geometría de {len(partes)} piezas" + (' · ' + '; '.join(malas) if malas else ''))
        ok(all(mats.values()), f"  material asignado a todas las piezas ({len(set(mats.values()))} materiales)")
        X = np.vstack(xs); mn, mx = X.min(0), X.max(0)
        print(f"   caja envolvente (mm): {np.round(mx - mn, 1)} · P {p['Profundidad']} H {p['Altura']} L {p['Longitud']}")
        alto = p.get('AltoTotalSeccion', p['Altura'])                 # con recrecido superior
        ok(abs((mx[1] - mn[1]) - p['Longitud'] - 1) < 0.6 and abs((mx[2] - mn[2]) - alto) < 0.6, f'  dimensiones Y (longitud + 2 × 0,5 del ángulo) y Z ({alto}) coherentes con el Pset')
        if 'AnchoTotalSeccion' in p:
            ok(abs((mx[0] - mn[0]) - p['AnchoTotalSeccion']) < 0.6, f"  ancho total con recrecidos {p['AnchoTotalSeccion']} = {mx[0] - mn[0]:.1f} mm  · {p['Recrecidos']}")
        q = ps.get('Qto_AislantechCajonTunel', {})
        veps = sum(v for n, v in vol.items() if mats[n].startswith('EPS') and not n.startswith('Recrecido'))
        ok(abs(veps - q['VolumenAislante']) / q['VolumenAislante'] < 0.002, f"  volumen EPS geometría {veps:.5f} m³ vs cantidad {q['VolumenAislante']:.5f} m³")
        vrec = sum(v for n, v in vol.items() if n.startswith('Recrecido'))
        if vrec or 'VolumenRecrecidos' in q:
            ok(abs(vrec - q.get('VolumenRecrecidos', 0)) / max(vrec, 1e-9) < 0.002, f"  volumen recrecidos geometría {vrec:.5f} m³ vs cantidad {q.get('VolumenRecrecidos', 0):.5f} m³")
        print('   Pset térmico:', ps.get('Pset_AislantechCajonTermico'))
        print('   lámina:', p['LaminaAcustica'], '· nombre:', c.Name)
        pp = ps.get('Pset_AislantechPersiana')
        if pp is not None:
            ok(pp.get('DiametroRollo', 0) > 0 and isinstance(pp.get('RolloCabeEnCamara'), bool) and pp.get('Estado'), f"  Pset persiana: {pp.get('SistemaLama')} Ø{pp.get('DiametroEje')} · rollo {pp.get('DiametroRollo')} · {pp.get('Estado')} · viento {pp.get('ClaseVientoRequerida', '—')} {pp.get('PresionViento', '')}")
        else:
            print('   sin Pset de persiana')
    for m in f.by_type('IfcMaterial'):
        th = [pp for mp in m.HasProperties for pp in mp.Properties if pp.Name == 'ThermalConductivity']
        ok(bool(th), f"material «{m.Name}» λ = {th[0].NominalValue.wrappedValue if th else '—'}")
print('FALLOS:', fallos) ; sys.exit(1 if fallos else 0)
