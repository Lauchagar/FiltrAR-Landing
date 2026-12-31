'use client'

import { useEffect } from 'react'

export interface ItemActualizado {
  id: number
  nombre: string
  cantidad: number
  precioVisto: number
  precioReal: number
}

interface PriceModalProps {
  items: ItemActualizado[]
  onAceptar: (itemsActualizados: ItemActualizado[]) => void
  onCancelar: () => void
}

function formatARS(n: number) {
  return n.toLocaleString('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 })
}

export default function PriceModal({ items, onAceptar, onCancelar }: PriceModalProps) {
  // Bloquear scroll del body mientras el modal está abierto
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const totalAnterior = items.reduce((acc, i) => acc + i.cantidad * i.precioVisto, 0)
  const totalNuevo    = items.reduce((acc, i) => acc + i.cantidad * i.precioReal,  0)

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onCancelar}
      />

      {/* Panel */}
      <div className="relative w-full max-w-lg vidrio rounded-3xl p-6 sm:p-8">
        {/* Header */}
        <div className="mb-6">
          <div>
            <h2 className="text-titulo font-semibold tracking-tight text-white">Los precios cambiaron</h2>
            <p className="text-stone-300 text-cuerpo mt-2">
              Algunos precios se actualizaron mientras armabas tu pedido. Revisá los cambios antes de continuar.
            </p>
          </div>
        </div>

        {/* Tabla de diferencias */}
        <div className="divide-y divide-white/15 border-y border-white/15 mb-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="py-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-white text-cuerpo font-semibold">{item.nombre}</span>
                <span className="text-stone-300 text-nota">{item.cantidad} u.</span>
              </div>
              <div className="flex items-center gap-2 mt-2 text-nota">
                <span className="text-stone-300 line-through">{formatARS(item.precioVisto)} c/u</span>
                <svg className="w-4 h-4 text-brand-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
                <span className="text-brand-300 font-semibold">{formatARS(item.precioReal)} c/u</span>
              </div>
            </div>
          ))}
        </div>

        {/* Totales */}
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-stone-300 text-nota">Total anterior</p>
            <p className="text-stone-300 text-cuerpo line-through">{formatARS(totalAnterior)}</p>
          </div>
          <div>
            <p className="text-stone-300 text-nota">Nuevo total</p>
            <p className="text-white text-titulo font-semibold tracking-tight">{formatARS(totalNuevo)}</p>
          </div>
        </div>

        {/* Acciones */}
        <div className="flex flex-col-reverse gap-2">
          <button
            onClick={onCancelar}
            className="text-stone-300 hover:text-white font-semibold px-6 py-4 transition-colors text-cuerpo"
          >
            Cancelar
          </button>
          <button
            onClick={() => onAceptar(items)}
            className="bg-brand-400 hover:bg-brand-500 text-surface-950 font-semibold px-6 py-4 rounded-xl transition-all text-cuerpo hover:shadow-lg hover:shadow-brand-400/25"
          >
            Aceptar nuevo precio y pedir por WhatsApp
          </button>
        </div>
      </div>
    </div>
  )
}
