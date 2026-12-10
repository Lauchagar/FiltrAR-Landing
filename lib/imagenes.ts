import fs from 'fs'
import path from 'path'

// ──────────────────────────────────────────────────────────────────────
// Imágenes de productos — solo para uso en Server Components
// Convención: public/productos/PNNN/ (id de Baserow con padding 3),
// archivos 1.webp, 2.webp… El orden numérico define el orden del carrusel.
// ──────────────────────────────────────────────────────────────────────

/** Imagen que se muestra si un producto todavía no tiene carpeta de fotos */
export const IMAGEN_FALLBACK = '/productos/P001/1.webp'

export function getImagenesProducto(id: number): string[] {
  const carpeta = `P${String(id).padStart(3, '0')}`
  const dirPath = path.join(process.cwd(), 'public', 'productos', carpeta)
  try {
    const archivos = fs
      .readdirSync(dirPath)
      .filter((f) => !f.startsWith('.'))
      .sort((a, b) => {
        const na = parseInt(path.parse(a).name, 10)
        const nb = parseInt(path.parse(b).name, 10)
        if (!isNaN(na) && !isNaN(nb)) return na - nb
        return a.localeCompare(b)
      })
    if (archivos.length > 0) return archivos.map((f) => `/productos/${carpeta}/${f}`)
  } catch {
    // carpeta no existe
  }
  return [IMAGEN_FALLBACK]
}
