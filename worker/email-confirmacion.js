// ============================================================================
//  EMAIL DE CONFIRMACIÓN DE PEDIDO – Presupuestador de EPS grafitado
//  Módulo para el Cloudflare Worker "aislantech-payment".
//
//  Cumple el art. 98.7 TRLGDCU: confirmación en soporte duradero con la
//  información precontractual (art. 97) y las condiciones generales adjuntas
//  en PDF (un simple enlace no se considera soporte duradero: TJUE C-49/11).
//
//  INTEGRACIÓN (ver worker/README.md):
//   1. Al recibir el pedido (POST /api/order), guarda los datos con
//      pedidoDesdeFormData(formData, numeroPedido) (p. ej. en KV o D1).
//   2. Cuando Redsys notifique el pago AUTORIZADO (Ds_Response 0000-0099 y
//      firma verificada), recupera el pedido y llama a:
//         await enviarConfirmacionPedido(env, pedido, { autorizacion: Ds_AuthorisationCode })
//   3. Secret necesario en el Worker:  RESEND_API_KEY
//      (wrangler secret put RESEND_API_KEY). Nunca lo pongas en este archivo.
// ============================================================================

const EMPRESA = {
  nombre: 'Aislantes Técnicos del Mediterraneo S.L.',
  marca: 'Aislantech',
  nif: 'B27624477',
  domicilio: "Carrer Santa Teresa, 14 Fase A 1, 08393 Caldes d'Estrac (Barcelona)",
  registro: 'Registro Mercantil de Barcelona, Hoja B-599241',
  email: 'info@aislantech.es',
  telefono: '623 976 341',
  web: 'https://www.aislantech.es',
};

// Remitente: el dominio aislantech.es debe estar verificado en Resend.
const FROM = 'Aislantech <pedidos@aislantech.es>';
const COPIA_INTERNA = 'info@aislantech.es';
const URL_CONDICIONES_PDF = 'https://www.aislantech.es/condiciones-contratacion.pdf';
const URL_CONDICIONES = 'https://www.aislantech.es/condiciones-contratacion.html';
const URL_PRIVACIDAD = 'https://www.aislantech.es/politica-privacidad.html';
const PLAZO_ENTREGA = 'de 3 a 5 días laborables desde la confirmación del pago (máximo 2 semanas) para material en stock';

// ---------------------------------------------------------------------------
//  Construir el objeto pedido a partir del FormData que envía la web
// ---------------------------------------------------------------------------
export function pedidoDesdeFormData(formData, numero) {
  const cliente = JSON.parse(formData.get('cliente') || '{}');
  const items = JSON.parse(formData.get('items') || '[]');
  return {
    numero,
    fecha: new Date().toISOString(),
    cliente,
    items: items.map((i) => ({
      descripcion: String(i.descripcion || ''),
      cantidad: Number(i.cantidad) || 0,
      precioUnitario: Number(i.precioUnitario) || 0,
      subtotal: Number(i.subtotal) || 0,
    })),
    preparacion: Number(formData.get('preparacion')) || 0,
    portes: Number(formData.get('portes')) || 0,
    baseImponible: Number(formData.get('baseImponible')) || 0,
    ivaPorcentaje: Number(formData.get('ivaPorcentaje')) || 21,
    iva: Number(formData.get('iva')) || 0,
    total: Number(formData.get('total')) || 0,
    versionCondiciones: cliente.versionCondiciones || '',
  };
}

// ---------------------------------------------------------------------------
//  Envío con Resend
// ---------------------------------------------------------------------------
export async function enviarConfirmacionPedido(env, pedido, pago = {}) {
  const { asunto, html, texto } = construirEmailConfirmacion(pedido, pago);
  const resp = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: FROM,
      to: [pedido.cliente.email],
      bcc: [COPIA_INTERNA],
      reply_to: EMPRESA.email,
      subject: asunto,
      html,
      text: texto,
      attachments: [
        { filename: `Condiciones-contratacion-Aislantech-${pedido.versionCondiciones || 'vigente'}.pdf`, path: URL_CONDICIONES_PDF },
      ],
    }),
  });
  if (!resp.ok) {
    throw new Error(`Resend ${resp.status}: ${await resp.text()}`);
  }
  return resp.json();
}

// ---------------------------------------------------------------------------
//  Plantilla (HTML + texto plano)
// ---------------------------------------------------------------------------
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const eur = (n) => `${Number(n).toFixed(2).replace('.', ',')} €`;
const fechaES = (iso) => new Date(iso).toLocaleString('es-ES', { timeZone: 'Europe/Madrid', dateStyle: 'long', timeStyle: 'short' });

export function construirEmailConfirmacion(pedido, pago = {}) {
  const c = pedido.cliente || {};
  const asunto = `Confirmación de tu pedido ${pedido.numero} – Aislantech`;

  const filasItems = pedido.items.map((i) => `
        <tr>
          <td style="padding:8px;border-bottom:1px solid #e5e5e5;">${esc(i.descripcion)}</td>
          <td style="padding:8px;border-bottom:1px solid #e5e5e5;text-align:center;">${i.cantidad}</td>
          <td style="padding:8px;border-bottom:1px solid #e5e5e5;text-align:right;">${eur(i.precioUnitario)}</td>
          <td style="padding:8px;border-bottom:1px solid #e5e5e5;text-align:right;">${eur(i.subtotal)}</td>
        </tr>`).join('');

  const filaTotal = (txt, val, fuerte) => `
        <tr>
          <td colspan="3" style="padding:6px 8px;text-align:right;${fuerte ? 'font-weight:700;font-size:16px;color:#333;' : ''}">${txt}</td>
          <td style="padding:6px 8px;text-align:right;${fuerte ? 'font-weight:700;font-size:16px;color:#333;' : ''}">${val}</td>
        </tr>`;

  const h2 = (t) => `<h2 style="font-size:16px;color:#3E3E3E;margin:28px 0 10px;border-left:4px solid #EDD00E;padding-left:10px;">${t}</h2>`;

  const html = `<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(asunto)}</title></head>
<body style="margin:0;padding:0;background:#f5f5f5;font-family:Arial,Helvetica,sans-serif;color:#555;font-size:14px;line-height:1.5;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f5;padding:20px 0;"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fff;border-radius:8px;overflow:hidden;">
  <tr><td style="background:#3E3E3E;padding:22px 28px;">
    <span style="font-size:22px;font-weight:700;color:#fff;">AISLAN</span><span style="font-size:22px;font-weight:800;color:#EDD00E;">TECH</span>
  </td></tr>
  <tr><td style="padding:28px;">
    <h1 style="font-size:20px;color:#333;margin:0 0 8px;">¡Gracias por tu pedido, ${esc(c.nombre)}!</h1>
    <p style="margin:0 0 4px;">Hemos recibido tu pago y tu pedido queda confirmado.</p>
    <p style="margin:0;"><strong>Pedido:</strong> ${esc(pedido.numero)} · <strong>Fecha:</strong> ${esc(fechaES(pedido.fecha))}</p>

    ${h2('Detalle del pedido')}
    <p style="margin:0 0 8px;">Perfiles de <strong>EPS grafitado</strong> fabricados a medida según tus archivos DXF. Longitud por pieza: 2.000 mm. Tolerancia de fabricación: ±1 mm sobre las cotas mostradas en el visor.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:13px;">
      <tr style="background:#FFF8DC;color:#3E3E3E;">
        <th style="padding:8px;text-align:left;">Perfil</th><th style="padding:8px;">Cant.</th>
        <th style="padding:8px;text-align:right;">Precio unit. (sin IVA)</th><th style="padding:8px;text-align:right;">Subtotal (sin IVA)</th>
      </tr>${filasItems}
      ${filaTotal('Preparación de pedido', eur(pedido.preparacion))}
      ${filaTotal('Portes (España peninsular)', eur(pedido.portes))}
      ${filaTotal('Base imponible', eur(pedido.baseImponible))}
      ${filaTotal(`IVA (${pedido.ivaPorcentaje} %)`, eur(pedido.iva))}
      ${filaTotal('Total pagado (IVA incluido)', eur(pedido.total), true)}
    </table>
    <p style="margin:10px 0 0;font-size:13px;">Pago con tarjeta mediante la pasarela segura de Redsys${pago.autorizacion ? ` · Código de autorización: ${esc(pago.autorizacion)}` : ''}.</p>

    ${h2('Entrega')}
    <p style="margin:0;"><strong>${esc(c.nombre)}</strong><br>${esc(c.direccion)}<br>Tel. ${esc(c.telefono)}</p>
    <p style="margin:8px 0 0;">Plazo de entrega: ${PLAZO_ENTREGA}. Si el material no estuviera en stock, te avisaremos por email del plazo antes de fabricar. Al recibirlo, revisa el embalaje y anota cualquier daño en el albarán del transportista.</p>
    ${c.facturacion ? `<p style="margin:8px 0 0;"><strong>Datos de facturación:</strong> ${esc(c.facturacion)}</p>` : ''}

    ${h2('Derecho de desistimiento')}
    <p style="margin:0;">Al tratarse de productos fabricados conforme a tus especificaciones (archivo DXF), <strong>no existe derecho de desistimiento</strong> (art. 103.c del Real Decreto Legislativo 1/2007), tal como aceptaste al realizar el pedido.</p>

    ${h2('Garantía y reclamaciones')}
    <p style="margin:0;">Si eres consumidor, dispones de la <strong>garantía legal de conformidad de 3 años</strong> desde la entrega. Para cualquier incidencia, queja o reclamación escríbenos a <a href="mailto:${EMPRESA.email}" style="color:#B8860B;">${EMPRESA.email}</a> o llama al ${EMPRESA.telefono}. Tienes a tu disposición hojas oficiales de queja/reclamación; solicítalas y te las enviaremos. Aislantech no está adherida a ningún sistema de arbitraje de consumo; puedes acudir a la Agència Catalana del Consum (consum.cat).</p>

    ${h2('Condiciones de contratación')}
    <p style="margin:0;">Adjuntamos en PDF las <strong>Condiciones Generales de Contratación</strong>${pedido.versionCondiciones ? ` (versión ${esc(pedido.versionCondiciones)})` : ''} que aceptaste al hacer el pedido. Consérvalas. También están en <a href="${URL_CONDICIONES}" style="color:#B8860B;">${URL_CONDICIONES}</a>.</p>
  </td></tr>
  <tr><td style="background:#333;color:rgba(255,255,255,0.75);padding:20px 28px;font-size:11px;line-height:1.5;">
    <strong style="color:#fff;">${EMPRESA.nombre}</strong> · NIF ${EMPRESA.nif}<br>
    ${EMPRESA.domicilio}<br>${EMPRESA.registro}<br>
    ${EMPRESA.email} · ${EMPRESA.telefono} · <a href="${EMPRESA.web}" style="color:#EDD00E;">www.aislantech.es</a><br><br>
    Tratamos tus datos para gestionar este pedido (ejecución del contrato) y cumplir nuestras obligaciones legales. Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad en ${EMPRESA.email}. Más información en nuestra <a href="${URL_PRIVACIDAD}" style="color:#EDD00E;">Política de Privacidad</a>. Este es un email transaccional sobre tu compra; no te enviaremos publicidad.
  </td></tr>
</table>
</td></tr></table>
</body></html>`;

  const texto = [
    `¡Gracias por tu pedido, ${c.nombre}!`,
    `Pedido: ${pedido.numero} · Fecha: ${fechaES(pedido.fecha)}`,
    '',
    'DETALLE DEL PEDIDO – Perfiles de EPS grafitado a medida (piezas de 2.000 mm, tolerancia ±1 mm)',
    ...pedido.items.map((i) => `- ${i.cantidad} × ${i.descripcion}: ${eur(i.precioUnitario)}/ud, subtotal ${eur(i.subtotal)} (sin IVA)`),
    `Preparación de pedido: ${eur(pedido.preparacion)}`,
    `Portes (España peninsular): ${eur(pedido.portes)}`,
    `Base imponible: ${eur(pedido.baseImponible)}`,
    `IVA (${pedido.ivaPorcentaje} %): ${eur(pedido.iva)}`,
    `TOTAL PAGADO (IVA incluido): ${eur(pedido.total)}`,
    pago.autorizacion ? `Código de autorización Redsys: ${pago.autorizacion}` : null,
    '',
    `ENTREGA: ${c.nombre}, ${c.direccion}, tel. ${c.telefono}. Plazo de entrega: ${PLAZO_ENTREGA}.`,
    c.facturacion ? `Facturación: ${c.facturacion}` : null,
    '',
    'DESISTIMIENTO: no aplicable a productos fabricados según las especificaciones del cliente (art. 103.c RDL 1/2007).',
    `GARANTÍA: garantía legal de conformidad de 3 años (consumidores). Reclamaciones: ${EMPRESA.email} / ${EMPRESA.telefono}. Hojas oficiales de reclamación disponibles a petición.`,
    `CONDICIONES: adjuntas en PDF${pedido.versionCondiciones ? ` (versión ${pedido.versionCondiciones})` : ''}. También en ${URL_CONDICIONES}`,
    '',
    `${EMPRESA.nombre} · NIF ${EMPRESA.nif} · ${EMPRESA.domicilio} · ${EMPRESA.registro}`,
    `Protección de datos: ${URL_PRIVACIDAD}`,
  ].filter((l) => l !== null).join('\n');

  return { asunto, html, texto };
}
