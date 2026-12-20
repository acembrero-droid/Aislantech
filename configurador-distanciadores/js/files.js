// Descargas: en un servidor normal, descarga directa; dentro del visor de Claude,
// se usa su capacidad "downloads" (que no admite .dxf suelto: se empaqueta en ZIP).

const CRC = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(u8) {
  let c = 0xffffffff;
  for (let i = 0; i < u8.length; i++) c = CRC[(c ^ u8[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

// ZIP sin compresión (método 0)
export function zip(files) {
  const enc = new TextEncoder();
  const parts = [], central = [];
  let off = 0;
  for (const f of files) {
    const name = enc.encode(f.name);
    const data = typeof f.data === 'string' ? enc.encode(f.data) : f.data;
    const crc = crc32(data);
    const h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true);
    h.setUint16(8, 0, true); h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true);
    h.setUint16(26, name.length, true);
    parts.push(new Uint8Array(h.buffer), name, data);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true);
    c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true);
    c.setUint16(28, name.length, true); c.setUint32(42, off, true);
    central.push(new Uint8Array(c.buffer), name);
    off += 30 + name.length + data.length;
  }
  const csize = central.reduce((s, p) => s + p.length, 0);
  const e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true);
  e.setUint32(12, csize, true); e.setUint32(16, off, true);
  return new Blob([...parts, ...central, new Uint8Array(e.buffer)], { type: 'application/zip' });
}

let dlNs; // undefined = sin consultar; null = no disponible
async function claudeDownloads() {
  if (dlNs !== undefined) return dlNs;
  if (!window.claude?.use) return (dlNs = null);
  try { dlNs = await Promise.race([window.claude.use('downloads'), new Promise((r) => setTimeout(() => r(null), 4000))]); } catch { dlNs = null; }
  return dlNs;
}
export const insideClaude = () => !!window.claude?.use;

function anchor(name, blob) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}

// files: [{name, data(string), mime}] ; zipName para el visor de Claude
export async function saveFiles(files, zipName) {
  if (insideClaude()) {
    const dl = await claudeDownloads();
    if (!dl) throw new Error('Las descargas no están disponibles en esta vista. Abre la app en su propio servidor o en claude.ai.');
    const allowed = /\.(svg|txt|json|csv|zip|pdf|step|stp|stl)$/i;
    const single = files.length === 1 && allowed.test(files[0].name);
    try {
      if (single) await dl.save({ filename: files[0].name, data: files[0].data });
      else await dl.save({ filename: zipName, data: zip(files) });
      return single ? files[0].name : zipName;
    } catch (e) {
      if (e?.code === 'declined') throw new Error('Descarga cancelada.');
      throw new Error(e?.message || 'No se pudo descargar.');
    }
  }
  for (const f of files) anchor(f.name, new Blob([f.data], { type: f.mime || 'application/octet-stream' }));
  return files.map((f) => f.name).join(', ');
}
