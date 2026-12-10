// ──────────────────────────────────────────────────────────────────────
// Tipos de la tabla Baserow (columnas exactas del negocio)
// ──────────────────────────────────────────────────────────────────────

/** Fila completa tal como la devuelve la API de Baserow */
export interface ProductoBaserow {
  id: number
  Nombre_Modelo: string
  Descripcion_Comercial: string
  Costo_Proveedor: number   // ⚠️ NUNCA exponer al frontend
  Precio_Venta: string | number
  Margen_Ganancia: number   // ⚠️ NUNCA exponer al frontend
}

/** Subconjunto seguro para exponer al browser */
export interface ProductoPublico {
  id: number
  nombre: string
  descripcion: string
  precio: number
}

/** Respuesta paginada de Baserow */
interface BaserowResponse {
  count: number
  results: ProductoBaserow[]
}

// ──────────────────────────────────────────────────────────────────────
// Función central de fetch — solo para uso en Server (API routes)
// ──────────────────────────────────────────────────────────────────────

/** Segundos que se reutiliza la respuesta de Baserow para mostrar el catálogo */
export const REVALIDATE_SEGUNDOS = 60

/**
 * Trae todos los productos desde Baserow usando las variables de entorno
 * del servidor. Nunca llamar desde un Client Component.
 *
 * Por defecto usa la caché de Next (se renueva cada REVALIDATE_SEGUNDOS), así
 * las páginas se sirven sin consultar Baserow en cada visita. Pasá
 * `{ fresco: true }` solo cuando hace falta el precio del instante exacto
 * (verificación del pedido).
 */
export async function fetchProductos(
  { fresco = false }: { fresco?: boolean } = {}
): Promise<ProductoBaserow[]> {
  const token = process.env.BASEROW_TOKEN
  const tableId = process.env.BASEROW_TABLE_ID

  if (!token || !tableId) {
    throw new Error('Faltan variables de entorno: BASEROW_TOKEN o BASEROW_TABLE_ID')
  }

  const url = `https://api.baserow.io/api/database/rows/table/${tableId}/?user_field_names=true&size=200`

  const res = await fetch(url, {
    headers: {
      Authorization: `Token ${token}`,
      'Content-Type': 'application/json',
    },
    ...(fresco
      ? { cache: 'no-store' as const }
      : { next: { revalidate: REVALIDATE_SEGUNDOS } }),
  })

  if (!res.ok) {
    throw new Error(`Error Baserow ${res.status}: ${await res.text()}`)
  }

  const data: BaserowResponse = await res.json()
  return data.results
}

// ──────────────────────────────────────────────────────────────────────
// Mapper: ProductoBaserow → ProductoPublico
// ──────────────────────────────────────────────────────────────────────

export function toPublico(p: ProductoBaserow): ProductoPublico {
  return {
    id: p.id,
    nombre: p.Nombre_Modelo,
    descripcion: p.Descripcion_Comercial,
    precio: Number(p.Precio_Venta),
  }
}
