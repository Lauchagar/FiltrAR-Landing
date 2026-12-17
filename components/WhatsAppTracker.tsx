'use client'

import { useEffect } from 'react'
import { trackContactoWhatsApp } from '@/lib/analytics'

/**
 * Registra en GA4 `contacto_whatsapp` cada vez que se toca un link a wa.me.
 * Escucha en document (delegación) para cubrir links de Server Components sin
 * convertirlos en Client Components. Cada link indica dónde está con
 * `data-ubicacion`; si falta, se registra como "otro".
 */
export default function WhatsAppTracker() {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href*="wa.me/"]')
      if (!(link instanceof HTMLAnchorElement)) return
      trackContactoWhatsApp(
        link.dataset.ubicacion ?? 'otro',
        (link.textContent?.trim() || link.getAttribute('aria-label') || '').slice(0, 100)
      )
    }
    // Fase de captura: se registra aunque otro handler corte la propagación
    document.addEventListener('click', handler, true)
    return () => document.removeEventListener('click', handler, true)
  }, [])

  return null
}
