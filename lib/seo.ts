import type { Metadata } from 'next'

// ──────────────────────────────────────────────────────────────────────
// Vista previa al compartir links (WhatsApp, Facebook, LinkedIn, X)
// Next reemplaza (no combina) el `openGraph` del layout cuando una página
// define el suyo: toda página con openGraph propio debe esparcir OG_BASE.
// ──────────────────────────────────────────────────────────────────────

/** JPG 1200×630 (WhatsApp no siempre muestra WebP); mantener < 300 KB */
export const OG_IMAGE = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  type: 'image/jpeg',
  alt: 'FiltrAR — Bombillas para mate por mayor en Argentina',
}

export const OG_BASE = {
  type: 'website',
  locale: 'es_AR',
  siteName: 'FiltrAR Bombillas',
  images: [OG_IMAGE],
} satisfies NonNullable<Metadata['openGraph']>
