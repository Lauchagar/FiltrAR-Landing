'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ProductoPublico } from '@/lib/baserow'
import { trackPedidoWhatsApp } from '@/lib/analytics'
import PriceModal, { type ItemActualizado } from './PriceModal'
import ImagenCarousel from './ImagenCarousel'

const MIN_UNIDADES = 50
const WA_NUMBER = '5491178238318'

function formatARS(n: number) {
  return n.toLocaleString('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 })
}

function buildWhatsAppURL(
  productos: ProductoPublico[],
  cantidades: Record<number, number>
): string {
  const lineas = productos
    .filter((p) => (cantidades[p.id] ?? 0) > 0)
    .map((p) => `- ${cantidades[p.id]}x ${p.nombre} (${formatARS(p.precio)} c/u)`)

  const total = productos.reduce(
    (acc, p) => acc + (cantidades[p.id] ?? 0) * p.precio,
    0
  )

  const texto = [
    'Hola! Quiero hacer el siguiente pedido mayorista:',
    '',
    ...lineas,
    '',
    `TOTAL ESTIMADO: ${formatARS(total)}`,
  ].join('\n')

  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(texto)}`
}

const WA_ICON = (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

interface Props {
  productos: ProductoPublico[]
  imagenes: Record<number, string[]>
}

export default function CatalogoCalculadora({ productos, imagenes }: Props) {
  const [cantidades, setCantidades] = useState<Record<number, number>>(
    () => Object.fromEntries(productos.map((p) => [p.id, 0]))
  )
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [modalItems, setModalItems] = useState<ItemActualizado[] | null>(null)
  const [productosActuales, setProductosActuales] = useState(productos)
  const [staticInView, setStaticInView] = useState(false)
  const [expandedIds, setExpandedIds] = useState<Set<number>>(new Set())
  const staticBarRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<Map<number, HTMLDivElement>>(new Map())

  useEffect(() => {
    const el = staticBarRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setStaticInView(entry.isIntersecting),
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Scroll al producto destacado (?p=<id>) y animar su borde.
  // Se lee de window.location (no de searchParams/useSearchParams) para que
  // /catalogo siga siendo estática con ISR y sin Suspense.
  useEffect(() => {
    const highlightId = Number(new URLSearchParams(window.location.search).get('p'))
    if (!highlightId) return
    const card = cardRefs.current.get(highlightId)
    if (!card) return
    const timeout = setTimeout(() => {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' })
      card.classList.add('card-highlight')
      card.addEventListener('animationend', () => card.classList.remove('card-highlight'), { once: true })
    }, 300)
    return () => clearTimeout(timeout)
  }, [])

  const toggleExpanded = useCallback((id: number) => {
    setExpandedIds((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }, [])

  const totalUnidades = useMemo(
    () => Object.values(cantidades).reduce((a, b) => a + b, 0),
    [cantidades]
  )
  const totalPrecio = useMemo(
    () => productosActuales.reduce((acc, p) => acc + (cantidades[p.id] ?? 0) * p.precio, 0),
    [productosActuales, cantidades]
  )
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('catalogo-unidades', { detail: totalUnidades }))
  }, [totalUnidades])

  const progreso = Math.min((totalUnidades / MIN_UNIDADES) * 100, 100)
  const faltanUnidades = Math.max(MIN_UNIDADES - totalUnidades, 0)
  const pedidoValido = totalUnidades >= MIN_UNIDADES

  const cambiarCantidad = useCallback((id: number, valor: number) => {
    setCantidades((prev) => ({ ...prev, [id]: Math.max(0, valor) }))
  }, [])

  const handlePedir = async () => {
    setEnviando(true)
    setError(null)

    const items = productosActuales
      .filter((p) => (cantidades[p.id] ?? 0) > 0)
      .map((p) => ({
        id: p.id,
        nombre: p.nombre,
        cantidad: cantidades[p.id],
        precioVisto: p.precio,
      }))

    try {
      const res = await fetch('/api/verificar-precio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items }),
      })
      const data = await res.json()

      if (!res.ok) {
        setError(data.error ?? 'Error al verificar el pedido.')
        return
      }

      if (data.ok) {
        enviarPorWhatsApp(productosActuales)
      } else {
        setModalItems(data.itemsActualizados)
      }
    } catch {
      setError('Error de red. Intentá de nuevo.')
    } finally {
      setEnviando(false)
    }
  }

  const handleAceptarNuevoPrecio = (itemsActualizados: ItemActualizado[]) => {
    const actualizados = productosActuales.map((p) => {
      const actualizado = itemsActualizados.find((i) => i.id === p.id)
      return actualizado ? { ...p, precio: actualizado.precioReal } : p
    })
    setProductosActuales(actualizados)
    setModalItems(null)
    enviarPorWhatsApp(actualizados)
  }

  // Abre WhatsApp con el pedido y lo registra en GA4 como oportunidad de venta
  function enviarPorWhatsApp(lista: ProductoPublico[]) {
    trackPedidoWhatsApp(lista.map((p) => ({ precio: p.precio, cantidad: cantidades[p.id] ?? 0 })))
    window.open(buildWhatsAppURL(lista, cantidades), '_blank')
  }

  const showFixed = totalUnidades > 0 && !staticInView

  const barraContenido = (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
      <div className="flex items-end justify-between sm:justify-start gap-4 sm:gap-8">
        <div>
          <p className="text-stone-300 text-nota">Total estimado</p>
          <p className="text-titulo font-semibold tracking-tight text-white">{formatARS(totalPrecio)}</p>
        </div>
        <div className="text-right sm:text-left">
          <p className={`text-nota sm:text-cuerpo text-balance font-semibold ${pedidoValido ? 'text-brand-300' : 'text-white'}`}>
            {pedidoValido
              ? `✓ ${totalUnidades} unidades, listo para pedir`
              : `Faltan ${faltanUnidades} u. para el mínimo de ${MIN_UNIDADES}`}
          </p>
          <p className="text-stone-300 text-nota hidden sm:block">Precio confirmado por el vendedor vía WhatsApp</p>
        </div>
      </div>

      <button
        onClick={handlePedir}
        disabled={!pedidoValido || enviando}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 shrink-0 bg-[#25D366] hover:bg-[#1fb855] disabled:bg-white/10 disabled:text-stone-300 disabled:cursor-not-allowed text-white font-semibold text-cuerpo px-6 py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-[#25D366]/25"
      >
        {enviando ? (
          <>
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            Verificando…
          </>
        ) : (
          <>
            {WA_ICON}
            Pedir por WhatsApp
          </>
        )}
      </button>
    </div>
  )

  const barraProgreso = (
    <div className="h-1 bg-white/15 rounded-full overflow-hidden mb-4">
      <div
        className={`h-full transition-all duration-500 rounded-full ${pedidoValido ? 'bg-brand-300' : 'bg-brand-400'}`}
        style={{ width: `${progreso}%` }}
      />
    </div>
  )

  return (
    <>
      {/* Grilla de productos */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {productosActuales.map((p, index) => {
          const cantidad = cantidades[p.id] ?? 0
          const imagenesProd = imagenes[p.id] ?? []
          const expanded = expandedIds.has(p.id)
          const descLarga = p.descripcion.length > 100
          const isAboveFold = index < 3
          return (
            <div
              key={p.id}
              ref={(el) => { if (el) cardRefs.current.set(p.id, el) }}
              className={`product-card zoom-por-unidades rounded-3xl overflow-hidden bg-surface-800 border transition-all duration-300 flex flex-col ${
                cantidad > 0 ? 'con-unidades border-brand-400/70' : 'border-transparent'
              }`}
            >
              {/* Imagen */}
              <div className="relative aspect-square sm:aspect-[4/5] overflow-hidden">
                <ImagenCarousel
                  imagenes={imagenesProd}
                  alt={p.nombre}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  priority={isAboveFold}
                  puntosArriba
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-800 to-transparent to-30% pointer-events-none" />
                {cantidad > 0 && (
                  <div className="absolute top-4 right-4 bg-brand-400 text-surface-950 text-nota font-semibold px-2 rounded-full z-10">
                    {cantidad} u.
                  </div>
                )}
              </div>

              {/* Info: el panel se monta sobre la foto sin tapar la bombilla */}
              <div className="relative -mt-16 sm:-mt-24 mx-4 mb-4 vidrio rounded-2xl p-4 flex flex-col flex-1">
                <h3 className="text-stone-300 text-cuerpo">{p.nombre}</h3>
                <p className="text-white text-titulo font-semibold tracking-tight">
                  {formatARS(p.precio)}
                  <span className="text-stone-300 text-nota font-normal tracking-normal ml-2">por unidad</span>
                </p>
                <div className="flex-1 mt-2">
                  <p className={`text-stone-300 text-nota ${expanded ? '' : 'line-clamp-2'}`}>
                    {p.descripcion}
                  </p>
                  {descLarga && (
                    <button
                      onClick={() => toggleExpanded(p.id)}
                      aria-expanded={expanded}
                      className="text-brand-300 hover:text-brand-200 text-nota py-2 transition-colors"
                    >
                      {expanded ? 'Ver menos ↑' : 'Ver más ↓'}
                    </button>
                  )}
                </div>

                {/* Subtotal + contador */}
                <div className="mt-4 pt-4 border-t border-white/15 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-stone-300 text-nota">{cantidad > 0 ? 'Subtotal' : 'Unidades'}</p>
                    {cantidad > 0 && (
                      <p className="text-white text-nota font-semibold">{formatARS(cantidad * p.precio)}</p>
                    )}
                  </div>

                  {/* Contador +/- */}
                  <div className="flex items-center border border-white/15 rounded-xl overflow-hidden shrink-0">
                    <button
                      onClick={() => cambiarCantidad(p.id, cantidad - 1)}
                      disabled={cantidad === 0}
                      className="w-10 h-12 flex items-center justify-center text-white hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed transition-all font-semibold text-cuerpo"
                      aria-label={`Restar ${p.nombre}`}
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min={0}
                      value={cantidad}
                      onFocus={(e) => e.target.select()}
                      onChange={(e) => cambiarCantidad(p.id, parseInt(e.target.value) || 0)}
                      className="w-12 h-12 text-center bg-white/5 text-white font-semibold text-cuerpo border-x border-white/15 focus:outline-none focus:bg-white/15"
                      aria-label={`Cantidad de ${p.nombre}`}
                    />
                    <button
                      onClick={() => cambiarCantidad(p.id, cantidad + 1)}
                      className="w-10 h-12 flex items-center justify-center text-white hover:bg-white/10 transition-all font-semibold text-cuerpo"
                      aria-label={`Sumar ${p.nombre}`}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Error */}
      {error && (
        <div className="mt-6 vidrio text-red-300 text-cuerpo p-4 rounded-2xl">
          {error}
        </div>
      )}

      {/* Resumen estático al final del grid — siempre renderizado para el observer */}
      <div
        ref={staticBarRef}
        className={`mt-8 vidrio rounded-3xl p-4 sm:p-6 transition-all duration-300 ${
          totalUnidades > 0 ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {barraProgreso}
        {barraContenido}
      </div>

      {/* Barra fija — visible cuando hay unidades Y el resumen estático no está en pantalla */}
      <div
        className={`fixed bottom-4 inset-x-4 z-40 transition-all duration-300 ${
          showFixed ? 'translate-y-0' : 'invisible translate-y-[calc(100%+2rem)]'
        }`}
      >
        <div className="max-w-7xl mx-auto vidrio rounded-3xl p-4">
          {barraProgreso}
          {barraContenido}
        </div>
      </div>

      {/* Modal */}
      {modalItems && (
        <PriceModal
          items={modalItems}
          onAceptar={handleAceptarNuevoPrecio}
          onCancelar={() => setModalItems(null)}
        />
      )}
    </>
  )
}
