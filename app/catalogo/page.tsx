import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { fetchProductos, toPublico, type ProductoPublico } from '@/lib/baserow'
import { getImagenesProducto } from '@/lib/imagenes'
import { OG_BASE } from '@/lib/seo'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import CatalogoCalculadora from '@/components/CatalogoCalculadora'

export const metadata: Metadata = {
  title: 'Catálogo de Bombillas para Mate por Mayor',
  description:
    'Explorá todos los modelos de bombillas para mate disponibles en FiltrAR. Acero inoxidable 304, varios estilos y medidas. Armá tu pedido mayorista desde 50 unidades y recibilo en todo el país.',
  alternates: {
    canonical: 'https://filtrargentina.cloud/catalogo',
  },
  openGraph: {
    ...OG_BASE,
    title: 'Catálogo de Bombillas para Mate por Mayor | FiltrAR',
    description:
      'Todos los modelos de bombillas para mate de FiltrAR. Acero inoxidable 304. Pedido mínimo 50 unidades. Envíos a todo el país.',
    url: 'https://filtrargentina.cloud/catalogo',
  },
}

// ISR: la página se regenera como máximo cada 60 s (debe ser un literal).
// El producto resaltado (?p=<id>) se lee en el cliente para no volverla dinámica.
export const revalidate = 60

export default async function CatalogoPage() {
  let productos: ProductoPublico[] = []
  let error = false

  try {
    const raw = await fetchProductos()
    productos = raw.map(toPublico)
  } catch {
    error = true
  }

  const imagenes = Object.fromEntries(productos.map((p) => [p.id, getImagenesProducto(p.id)]))

  return (
    <>
      <Navbar />
      <main className="luz-ambiental relative isolate min-h-screen pt-24 pb-40">
        {/* Foto de fondo del encabezado: se funde con la luz de la página antes de la grilla */}
        <div className="hero-foto hero-foto-baja luz-foto absolute inset-x-0 top-0 h-[32rem] -z-10 lg:left-1/4">
          <Image
            src="/hero.webp"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 75vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="mb-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-stone-300 hover:text-brand-300 text-nota transition-colors mb-6"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Volver al inicio
            </Link>
            <h1 className="text-titulo font-semibold tracking-tight">
              Catálogo de <span className="text-brand-300">bombillas</span>
            </h1>
            <div className="mt-6">
              <p className="text-stone-200 text-cuerpo">Pedido mínimo</p>
              <p className="text-dato font-semibold tracking-tighter">
                50<span className="text-titulo text-stone-300 tracking-tight ml-2">unidades</span>
              </p>
            </div>
            <p className="text-stone-200 text-cuerpo mt-6 max-w-md">
              Sumá las unidades que quieras de cada modelo.
              {productos.length > 0 && (
                <>
                  {' '}
                  Tenés {productos.length} modelo{productos.length !== 1 ? 's' : ''} para combinar.
                </>
              )}
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="vidrio rounded-3xl p-6 text-center">
              <p className="text-red-400 text-cuerpo font-semibold">No se pudo cargar el catálogo.</p>
              <p className="text-stone-300 text-nota mt-2">Intentá de nuevo en unos segundos.</p>
            </div>
          )}

          {/* Grilla interactiva */}
          {!error && productos.length > 0 && (
            <CatalogoCalculadora productos={productos} imagenes={imagenes} />
          )}

          {!error && productos.length === 0 && (
            <div className="text-center py-16">
              <p className="text-stone-300 text-cuerpo">No hay productos en el catálogo.</p>
            </div>
          )}

        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
