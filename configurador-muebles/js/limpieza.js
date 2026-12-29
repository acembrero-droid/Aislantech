// Quita el grano del trazado de rayos: filtro à-trous guiado por color de material, orientación y distancia (al estilo SVGF).
// La luz se separa del color del material, se suaviza solo dentro de cada superficie y se vuelve a multiplicar: vetas y cantos no se tocan.
import * as THREE from 'three';

const COMUN = `
  uniform sampler2D tGeo; ivec2 tam; varying vec2 vUv;
  float lum(vec3 c){ return dot(c, vec3(.2126,.7152,.0722)); }
  vec3 nor(vec4 g){ return vec3(g.xy, sqrt(max(0., 1. - dot(g.xy, g.xy)))); }
  float mismo(vec4 a, vec4 b, float grad, float d){                       // 1 = misma superficie
    if (b.z <= 0. || a.w != b.w) return 0.;
    return pow(max(0., dot(nor(a), nor(b))), 40.) * exp(-abs(a.z - b.z) / (min(grad, .06) * d + .004 * a.z));
  }`;
const pase = (uniforms, main) => new THREE.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: COMUN + main });
const u = v => ({ value: v });

export class Limpieza {
  constructor(r) {
    this.r = r; const op = { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false };
    this.alb = new THREE.WebGLRenderTarget(1, 1, { ...op, depthBuffer: true, samples: 4 }); this.geo = new THREE.WebGLRenderTarget(1, 1, { ...op, depthBuffer: true }); this.a = new THREE.WebGLRenderTarget(1, 1, op); this.b = new THREE.WebGLRenderTarget(1, 1, op);
    this.basicos = new WeakMap(); const g = e => new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: 'varying vec3 n; varying float z; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); z = -p.z; n = normalMatrix * normal; gl_Position = projectionMatrix * p; }', fragmentShader: `varying vec3 n; varying float z; void main(){ vec3 m = normalize(n); if (m.z < 0.) m = -m; gl_FragColor = vec4(m.xy, z, ${e}); }` });
    this.mate = g('0.'); this.espejo = g('1.');
    this.p1 = pase({ tPT: u(null), tAlb: u(null), tGeo: u(this.geo.texture) }, `uniform sampler2D tPT, tAlb;
      vec3 luz(ivec2 p){ return max(vec3(0.), texelFetch(tPT, p, 0).rgb) / max(texelFetch(tAlb, p, 0).rgb, vec3(.02)); }
      void main(){ tam = textureSize(tPT, 0); ivec2 p = ivec2(gl_FragCoord.xy); vec4 g = texelFetch(tGeo, p, 0); vec3 c = luz(p); float gr = max(fwidth(g.z), 1e-4);
        if (g.z <= 0. || g.w > .5) { gl_FragColor = vec4(c, 0.); return; }
        float s = 0., s2 = 0., w = 0.;
        for (int y = -3; y <= 3; y++) for (int x = -3; x <= 3; x++) { if (x == 0 && y == 0) continue; ivec2 q = clamp(p + ivec2(x, y), ivec2(0), tam - 1); float k = mismo(g, texelFetch(tGeo, q, 0), gr, length(vec2(x, y))), l = min(lum(luz(q)), 50.); s += l * k; s2 += l * l * k; w += k; }
        float v = 0., l = lum(c); if (w > 3.) { s /= w; s2 /= w; v = max(0., s2 - s * s); float tope = s + 2. * sqrt(v); if (l > tope) c *= tope / l; } else v = l * l;
        gl_FragColor = vec4(min(c, vec3(100.)), v); }`);
    this.p2 = pase({ tLuz: u(null), tGeo: u(this.geo.texture), paso: u(1), tope: u(1) }, `uniform sampler2D tLuz; uniform int paso; uniform float tope;
      void main(){ tam = textureSize(tLuz, 0); ivec2 p = ivec2(gl_FragCoord.xy); vec4 g = texelFetch(tGeo, p, 0), c = texelFetch(tLuz, p, 0); float gr = max(fwidth(g.z), 1e-4);
        if (g.z <= 0. || g.w > .5) { gl_FragColor = c; return; }
        float v = 0., vw = 0.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { float k = (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.); v += k * texelFetch(tLuz, clamp(p + ivec2(x, y), ivec2(0), tam - 1), 0).a; vw += k; }
        float l = lum(c.rgb), sd = min(4. * sqrt(v / vw), tope * (l + .05)) + 1e-4; vec4 s = vec4(c.rgb, c.a) * .140625; float w = .140625, w2 = w;
        for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { if (x == 0 && y == 0) continue; ivec2 q = p + ivec2(x, y) * paso; if (any(lessThan(q, ivec2(0))) || any(greaterThanEqual(q, tam))) continue;
          vec4 e = texelFetch(tLuz, q, 0); float h = (x == 0 ? .375 : abs(x) == 1 ? .25 : .0625) * (y == 0 ? .375 : abs(y) == 1 ? .25 : .0625);
          float k = h * mismo(g, texelFetch(tGeo, q, 0), gr, length(vec2(x, y)) * float(paso)) * exp(-abs(lum(e.rgb) - l) / sd); s += vec4(e.rgb * k, e.a * k * k); w += k; }
        gl_FragColor = vec4(s.rgb / w, s.a / (w * w)); }`);
    this.p3 = pase({ tLuz: u(null), tAlb: u(null), tGeo: u(null) }, `uniform sampler2D tLuz, tAlb; void main(){ ivec2 p = ivec2(gl_FragCoord.xy); gl_FragColor = vec4(texelFetch(tLuz, p, 0).rgb * max(texelFetch(tAlb, p, 0).rgb, vec3(.02)), 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`);
    this.tri = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.p1); this.tri.frustumCulled = false; this.esc = new THREE.Scene(); this.esc.add(this.tri); this.cam = new THREE.Camera(); this.listo = false;
  }
  /** Tras cambiar el color de un material. */
  olvida(m) { this.basicos.get(m)?.dispose(); this.basicos.delete(m); this.listo = false; }
  tamano(w, h) { if (this.a.width === w && this.a.height === h) return; for (const t of [this.alb, this.geo, this.a, this.b]) t.setSize(w, h); this.listo = false; }
  dibuja(m, t) { this.tri.material = m; this.r.setRenderTarget(t); this.r.render(this.esc, this.cam); }
  /** Color de material y geometría de lo que ve la cámara; basta con repetirlo al mover la cámara o cambiar la escena. */
  guia(escena, camara) {
    const r = this.r, mallas = [], fondo = escena.background, t0 = r.getRenderTarget(), col = new THREE.Color(), al = r.getClearAlpha(); r.getClearColor(col); escena.traverseVisible(o => { if (o.isMesh) mallas.push([o, o.material]); }); escena.background = null;
    for (const [o, m] of mallas) { let b = this.basicos.get(m); if (!b) { b = new THREE.MeshBasicMaterial({ color: m.color, map: m.map, side: m.side }); this.basicos.set(m, b); } o.material = b; }
    r.setClearColor(0xffffff, 1); r.setRenderTarget(this.alb); r.clear(); r.render(escena, camara);
    for (const [o, m] of mallas) o.material = m.metalness > .5 && m.roughness < .1 ? this.espejo : this.mate; r.setClearColor(0, 0); r.setRenderTarget(this.geo); r.clear(); r.render(escena, camara);
    for (const [o, m] of mallas) o.material = m; escena.background = fondo; r.setClearColor(col, al); r.setRenderTarget(t0); this.listo = true;
  }
  /** Filtra la acumulación `tex` con `n` pasadas hechas y la pinta en pantalla. */
  filtra(tex, n) {
    const r = this.r, t0 = r.getRenderTarget(); this.p1.uniforms.tPT.value = tex; this.p1.uniforms.tAlb.value = this.alb.texture; this.dibuja(this.p1, this.a); let [x, y] = [this.a, this.b];
    for (const paso of [1, 2, 4, 8, 16]) { this.p2.uniforms.tLuz.value = x.texture; this.p2.uniforms.paso.value = paso; this.p2.uniforms.tope.value = 5 / Math.sqrt(Math.max(1, n)); this.dibuja(this.p2, y); [x, y] = [y, x]; }
    this.fin = x; r.setRenderTarget(t0);
  }
  pinta() { this.p3.uniforms.tLuz.value = this.fin.texture; this.p3.uniforms.tAlb.value = this.alb.texture; this.dibuja(this.p3, null); }
}
