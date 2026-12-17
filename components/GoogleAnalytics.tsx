import Script from 'next/script'
import { GA_ID } from '@/lib/analytics'

/**
 * Carga GA4 solo en el deploy de producción de Vercel, para no mezclar
 * visitas de desarrollo ni de previews con las reales.
 * Las navegaciones internas (App Router) las registra la medición mejorada
 * de GA4 ("cambios de página según el historial del navegador").
 */
export default function GoogleAnalytics() {
  if (process.env.VERCEL_ENV !== 'production') return null

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
      </Script>
    </>
  )
}
