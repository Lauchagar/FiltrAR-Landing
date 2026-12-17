// ──────────────────────────────────────────────────────────────────────
// Google Analytics 4
// El script se carga solo en producción de Vercel (ver components/GoogleAnalytics).
// En local y en previews `window.gtag` no existe y los eventos se ignoran.
// ──────────────────────────────────────────────────────────────────────

/** ID de medición de GA4 (es público, va en el HTML) */
export const GA_ID = 'G-0J5FXF41WT'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function trackEvento(nombre: string, params: Record<string, unknown> = {}) {
  window.gtag?.('event', nombre, params)
}

/**
 * Clic en cualquier link de WhatsApp (pedir catálogo, consultas).
 * `ubicacion` sale del atributo data-ubicacion del link (navbar, hero, footer…).
 * El pedido armado en el catálogo no pasa por acá: usa trackPedidoWhatsApp.
 */
export function trackContactoWhatsApp(ubicacion: string, texto: string) {
  trackEvento('contacto_whatsapp', { ubicacion, texto })
}

interface LineaPedido {
  precio: number
  cantidad: number
}

/**
 * Pedido enviado por WhatsApp desde el catálogo.
 * Usa el evento recomendado de GA4 `generate_lead` (oportunidad de venta).
 */
export function trackPedidoWhatsApp(lineas: LineaPedido[]) {
  const conUnidades = lineas.filter((l) => l.cantidad > 0)
  trackEvento('generate_lead', {
    currency: 'ARS',
    value: conUnidades.reduce((acc, l) => acc + l.precio * l.cantidad, 0),
    lead_source: 'catalogo_whatsapp',
    unidades: conUnidades.reduce((acc, l) => acc + l.cantidad, 0),
    modelos: conUnidades.length,
  })
}
