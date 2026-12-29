// Quita el grano del trazado de rayos: filtro à-trous guiado por color de material, orientación y distancia (al estilo SVGF).
// La luz se separa del color del material, se suaviza solo dentro de cada superficie y se vuelve a multiplicar: vetas y cantos no se tocan.
// La luz se traza a la mitad de resolución que la imagen: vetas, cantos y contornos salen de la guía, a resolución completa, y cada píxel
// toma la luz de los píxeles trazados de su misma superficie. Así la imagen tiene cuatro veces más puntos que rayos hay que lanzar.
import * as THREE from 'three';

const COMUN = `
  uniform sampler2D tGeo; ivec2 tam; varying vec2 vUv;
  float lum(vec3 c){ return dot(c, vec3(.2126,.7152,.0722)); }
  vec3 nor(vec4 g){ return vec3(g.xy, sqrt(max(0., 1. - dot(g.xy, g.xy)))); }
  float clase(vec4 g){ return g.z <= 0. ? 2. : floor(g.w); }                // 0 mate, 1 espejo, 2 fondo, 3 luz encendida. Con .5 de más, píxel a caballo entre dos superficies
  float mismo(vec4 a, vec4 b, float grad, float d){                       // 1 = misma superficie
    if (b.z <= 0. || clase(a) != clase(b)) return 0.;
    return (fract(b.w) > .25 ? .02 : 1.) * pow(max(0., dot(nor(a), nor(b))), 40.) * exp(-abs(a.z - b.z) / (min(grad, .06) * d + .004 * a.z));
  }
  // Un canto fino puede no tener ningún píxel limpio: entonces toma la luz de una superficie limpia de al lado, y solo al final la de un píxel mezclado
  float vecino(vec4 a, vec4 b, float grad, float d){ if (b.z <= 0. || clase(b) > .5) return 0.; return mismo(a, b, grad, d) + (fract(b.w) > .25 ? 1e-6 : 1e-3) * (.02 + max(0., dot(nor(a), nor(b)))) * exp(-abs(a.z - b.z) / (.03 * a.z)); }`;
const pase = (uniforms, main) => new THREE.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: COMUN + main });
const TOPE = [1, .5, .35, .25, .2];                        // cada vuelta ya llega con menos grano: se le permite mezclar menos, y así no se borran sombras ni manchas de sol
const u = v => ({ value: v }), brilla = m => m.emissiveIntensity > 3 && !m.emissiveMap && m.emissive.r > 0;      // lo encendido se pinta con su propio brillo

export class Limpieza {
  constructor(r) {
    this.r = r; const op = { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false };
    this.alb = new THREE.WebGLRenderTarget(1, 1, { ...op, depthBuffer: true, samples: 4 }); this.geo = new THREE.WebGLRenderTarget(1, 1, { ...op, depthBuffer: true }); this.albL = new THREE.WebGLRenderTarget(1, 1, op); this.geoL = new THREE.WebGLRenderTarget(1, 1, op); this.a = new THREE.WebGLRenderTarget(1, 1, op); this.b = new THREE.WebGLRenderTarget(1, 1, op);
    this.basicos = new WeakMap(); const g = e => new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: 'varying vec3 n; varying float z; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); z = -p.z; n = normalMatrix * normal; gl_Position = projectionMatrix * p; }', fragmentShader: `varying vec3 n; varying float z; void main(){ vec3 m = normalize(n); if (m.z < 0.) m = -m; gl_FragColor = vec4(m.xy, z, ${e}); }` });
    this.mate = g('0.'); this.espejo = g('1.'); this.luz = g('3.');
    // De la guía completa a la trazada. Los rayos de un píxel se reparten en triángulo sobre 2 × 2 píxeles: el color medio lleva los mismos pesos.
    const R4 = 'for (int y = -1; y <= 2; y++) for (int x = -1; x <= 2; x++) { ivec2 q = clamp(p * 2 + ivec2(x, y), ivec2(0), tam - 1); float k = (x == -1 || x == 2 ? .25 : .75) * (y == -1 || y == 2 ? .25 : .75);';
    this.pA = pase({ tAlb: u(this.alb.texture), tGeo: u(null) }, `uniform sampler2D tAlb; void main(){ tam = textureSize(tAlb, 0); ivec2 p = ivec2(gl_FragCoord.xy); vec3 s = vec3(0.); ${R4} s += k * texelFetch(tAlb, q, 0).rgb; } gl_FragColor = vec4(s / 4., 1.); }`);
    this.pG = pase({ tGeo: u(this.geo.texture) }, `void main(){ tam = textureSize(tGeo, 0); ivec2 p = ivec2(gl_FragCoord.xy); vec4 g = texelFetch(tGeo, min(p * 2, tam - 1), 0); float gr = 0., raro = 0.;
      for (int i = 0; i < 2; i++) { ivec2 e = i == 0 ? ivec2(1, 0) : ivec2(0, 1); gr = max(gr, min(abs(g.z - texelFetch(tGeo, min(p * 2 + e, tam - 1), 0).z), abs(g.z - texelFetch(tGeo, max(p * 2 - e, ivec2(0)), 0).z))); }
      ${R4} vec4 h = texelFetch(tGeo, q, 0); if (clase(h) != clase(g) || g.z > 0. && mismo(g, h, gr * 1.5 + 1e-4, 3.) < .1) raro += k; } gl_FragColor = vec4(g.xyz, g.w + (raro > .2 ? .5 : 0.)); }`);
    this.p1 = pase({ tPT: u(null), tAlb: u(this.albL.texture), tGeo: u(this.geoL.texture) }, `uniform sampler2D tPT, tAlb;
      vec3 luz(ivec2 p){ return max(vec3(0.), texelFetch(tPT, p, 0).rgb) / max(texelFetch(tAlb, p, 0).rgb, vec3(.02)); }
      void main(){ tam = textureSize(tPT, 0); ivec2 p = ivec2(gl_FragCoord.xy); vec4 g = texelFetch(tGeo, p, 0); vec3 c = luz(p); float gr = max(fwidth(g.z), 1e-4);
        if (clase(g) > .5) { gl_FragColor = vec4(c, 0.); return; }
        float s = 0., s2 = 0., w = 0.; vec3 m = vec3(0.);
        for (int y = -3; y <= 3; y++) for (int x = -3; x <= 3; x++) { if (x == 0 && y == 0) continue; ivec2 q = clamp(p + ivec2(x, y), ivec2(0), tam - 1); float d = length(vec2(x, y)), k = fract(g.w) > .25 ? vecino(g, texelFetch(tGeo, q, 0), gr, d) * exp(-d * d * .2) : mismo(g, texelFetch(tGeo, q, 0), gr, d), l; vec3 e = luz(q); l = min(lum(e), 50.); m += e * min(1., l / max(lum(e), 1e-6)) * k; s += l * k; s2 += l * l * k; w += k; }
        float v = 0., l = lum(c); if (fract(g.w) > .25 && w > 1e-5) { c = m / w; s /= w; v = max(0., s2 / w - s * s); } else if (w > 3.) { s /= w; s2 /= w; v = max(0., s2 - s * s); float tope = s + 2. * sqrt(v); if (l > tope) c *= tope / l; } else v = l * l;
        gl_FragColor = vec4(min(c, vec3(100.)), v); }`);
    this.p2 = pase({ tLuz: u(null), tGeo: u(this.geoL.texture), paso: u(1), tope: u(1) }, `uniform sampler2D tLuz; uniform int paso; uniform float tope;
      void main(){ tam = textureSize(tLuz, 0); ivec2 p = ivec2(gl_FragCoord.xy); vec4 g = texelFetch(tGeo, p, 0), c = texelFetch(tLuz, p, 0); float gr = max(fwidth(g.z), 1e-4);
        if (clase(g) > .5) { gl_FragColor = c; return; }
        float v = 0., vw = 0., l = 0., lw = 0.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { ivec2 q = clamp(p + ivec2(x, y), ivec2(0), tam - 1); vec4 e = texelFetch(tLuz, q, 0); float k = (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.); v += k * e.a; vw += k; k = x == 0 && y == 0 ? 1. : mismo(g, texelFetch(tGeo, q, 0), gr, 1.5); l += k * lum(e.rgb); lw += k; }
        l /= lw;      // se compara con la media de su entorno: un píxel suelto muy claro o muy oscuro no se queda como mota
        float sd = min(4. * sqrt(v / vw), tope * (l + .05)) + 1e-4; float k0 = .140625 * exp(-abs(lum(c.rgb) - l) / sd) + 1e-4, w = k0; vec4 s = vec4(c.rgb * k0, c.a * k0 * k0);
        for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { if (x == 0 && y == 0) continue; ivec2 q = p + ivec2(x, y) * paso; if (any(lessThan(q, ivec2(0))) || any(greaterThanEqual(q, tam))) continue;
          vec4 e = texelFetch(tLuz, q, 0); float h = (x == 0 ? .375 : abs(x) == 1 ? .25 : .0625) * (y == 0 ? .375 : abs(y) == 1 ? .25 : .0625);
          float k = h * mismo(g, texelFetch(tGeo, q, 0), gr, length(vec2(x, y)) * float(paso)) * exp(-abs(lum(e.rgb) - l) / sd); s += vec4(e.rgb * k, e.a * k * k); w += k; }
        gl_FragColor = vec4(s.rgb / w, s.a / (w * w)); }`);
    this.p3 = pase({ tLuz: u(null), tAlb: u(this.alb.texture), tGeo: u(this.geo.texture), tGeoL: u(this.geoL.texture), des: u(new THREE.Vector2()), parte: u(1) }, `uniform sampler2D tLuz, tAlb, tGeoL; uniform vec2 des; uniform float parte;
      void main(){ tam = textureSize(tGeo, 0); ivec2 tl = textureSize(tLuz, 0), p = ivec2(gl_FragCoord.xy); vec4 g = texelFetch(tGeo, p, 0); float gr = max(fwidth(g.z) * 2., 1e-4), cl = clase(g), w = 0., wt = 0.; vec2 f = (vec2(p) + .5 + des) * .5 - .5; ivec2 b = ivec2(floor(f)); vec3 s = vec3(0.), t = vec3(0.);
        for (int y = -1; y <= 2; y++) for (int x = -1; x <= 2; x++) { ivec2 q = clamp(b + ivec2(x, y), ivec2(0), tl - 1); vec2 d = vec2(b + ivec2(x, y)) - f; vec4 h = texelFetch(tGeoL, q, 0); vec3 e = texelFetch(tLuz, q, 0).rgb; float k = exp(-1.6 * dot(d, d));
          t += e * k; wt += k; k = cl > .5 ? max(0., 1. - abs(d.x)) * max(0., 1. - abs(d.y)) * (clase(h) == cl ? 1. : 0.) : k * vecino(g, h, gr, length(d) + .5); s += e * k; w += k; }
        gl_FragColor = vec4((cl > 2.5 ? vec3(1.) : w > 1e-12 ? s / w : t / wt) * max(texelFetch(tAlb, p, 0).rgb, vec3(.02)), 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.a = parte; }`); this.p3.transparent = true; Object.assign(this.p3, { blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor });
    this.tri = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.p1); this.tri.frustumCulled = false; this.esc = new THREE.Scene(); this.esc.add(this.tri); this.cam = new THREE.Camera(); this.listo = false;
  }
  /** Tras cambiar el color de un material. */
  olvida(m) { this.basicos.get(m)?.dispose(); this.basicos.delete(m); this.listo = false; }
  /** `w` × `h`: lo que se traza. La guía va al doble. */
  tamano(w, h) { if (this.a.width === w && this.a.height === h) return; for (const t of [this.alb, this.geo]) t.setSize(w * 2, h * 2); for (const t of [this.albL, this.geoL, this.a, this.b]) t.setSize(w, h); this.listo = false; }
  dibuja(m, t) { this.tri.material = m; this.r.setRenderTarget(t); this.r.render(this.esc, this.cam); }
  /** Color de material y geometría de lo que ve la cámara; basta con repetirlo al mover la cámara o cambiar la escena. */
  guia(escena, camara) { this.escena = escena; this.camara = camara; this.retrata(); this.dibuja(this.pA, this.albL); this.dibuja(this.pG, this.geoL); this.r.setRenderTarget(null); this.listo = true; }
  retrata() {
    const { r, escena, camara } = this, mallas = [], fondo = escena.background, col = new THREE.Color(), al = r.getClearAlpha(); r.getClearColor(col); escena.traverseVisible(o => { if (o.isMesh) mallas.push([o, o.material]); }); escena.background = null;
    for (const [o, m] of mallas) { let b = this.basicos.get(m); if (!b || b.userData.k !== m.emissiveIntensity) { b = new THREE.MeshBasicMaterial(brilla(m) ? { color: m.emissive.clone().multiplyScalar(m.emissiveIntensity), side: m.side } : { color: m.color, map: m.map, side: m.side }); b.userData.k = m.emissiveIntensity; this.basicos.set(m, b); } o.material = b; }
    r.setClearColor(0xffffff, 1); r.setRenderTarget(this.alb); r.clear(); r.render(escena, camara);
    for (const [o, m] of mallas) o.material = brilla(m) ? this.luz : m.metalness > .5 && m.roughness < .1 ? this.espejo : this.mate; r.setClearColor(0, 0); r.setRenderTarget(this.geo); r.clear(); r.render(escena, camara);
    for (const [o, m] of mallas) o.material = m; escena.background = fondo; r.setClearColor(col, al);
  }
  /** Filtra la acumulación `tex` con `n` pasadas hechas y la pinta en pantalla. */
  filtra(tex, n) {
    const r = this.r, t0 = r.getRenderTarget(); this.p1.uniforms.tPT.value = tex; this.dibuja(this.p1, this.a); let [x, y] = [this.a, this.b];
    for (const paso of [1, 2, 4, 8, 16]) { this.p2.uniforms.tLuz.value = x.texture; this.p2.uniforms.paso.value = paso; this.p2.uniforms.tope.value = Math.max(.04, 4 / Math.sqrt(Math.max(1, n)) * TOPE[Math.log2(paso)]); this.dibuja(this.p2, y); [x, y] = [y, x]; }
    this.fin = x; r.setRenderTarget(t0);
  }
  /** Pinta la imagen. Con `tomas` > 1 suaviza los contornos: repite la composición moviendo la cámara fracciones de punto y hace la media; no lanza ni un rayo. */
  pinta(tomas = 1) {
    const q = this.p3.uniforms, c = this.camara, { width: w, height: h } = this.alb, r = this.r, auto = r.autoClear; q.tLuz.value = this.fin.texture; r.autoClear = false;
    for (let i = 0; i < tomas; i++) { if (tomas > 1) { const x = (i + .5) / tomas - .5, y = ((i * .618034 + .5) % 1) - .5; c.setViewOffset(w, h, x, y, w, h); this.retrata(); q.des.value.set(x, -y); } else q.des.value.set(0, 0); q.parte.value = 1 / (i + 1); this.dibuja(this.p3, null); }
    if (tomas > 1) { c.clearViewOffset(); this.retrata(); } r.autoClear = auto; r.setRenderTarget(null);
  }
}
