import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import { OG_BASE } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Sobre Nosotros | Fábrica de Bombillas desde 2010',
  description:
    'Conocé la historia de FiltrAR: empresa familiar argentina con más de 15 años de trayectoria fabricando y comercializando bombillas para mate de acero inoxidable 304.',
  alternates: {
    canonical: 'https://filtrargentina.cloud/nosotros',
  },
  openGraph: {
    ...OG_BASE,
    title: 'Sobre Nosotros | FiltrAR — Pasión por el Mate e Industria Argentina',
    description:
      'Empresa familiar con más de 15 años fabricando bombillas para mate de alta calidad. Conocé nuestra historia y compromiso con el país.',
    url: 'https://filtrargentina.cloud/nosotros',
  },
}

const WA_PRECIOS =
  'https://wa.me/5491178238318?text=Hola!%20Quiero%20conocer%20m%C3%A1s%20sobre%20sus%20productos%20y%20solicitar%20el%20cat%C3%A1logo%20mayorista'

const PILARES = [
  {
    titulo: 'Pasión por el Mate',
    descripcion:
      'El mate es el latido de nuestra cultura, una pasión que se transmite sorbo a sorbo. Diseñamos cada bombilla para honrar esta tradición ancestral.',
    icon: (
      <svg className="w-6 h-6 text-brand-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84 51.39 51.39 0 0 0-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342" />
      </svg>
    ),
  },
  {
    titulo: 'Industria Argentina',
    descripcion:
      'Somos una empresa comprometida con el desarrollo local, generando empleo y fortaleciendo la producción dentro de nuestro país.',
    icon: (
      <svg className="w-6 h-6 text-brand-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-9h1.5m-1.5 3h1.5m-1.5 3h1.5M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
      </svg>
    ),
  },
  {
    titulo: 'Compromiso con la Calidad',
    descripcion:
      'Utilizamos acero inoxidable 304 de primera calidad que nos permite crear productos excepcionales, higiénicos y extremadamente duraderos.',
    icon: (
      <svg className="w-6 h-6 text-brand-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    titulo: 'Diseño Funcional',
    descripcion:
      'Filtro avanzado diseñado para adaptarse a todos los tipos de yerba, incluso a las de molienda fina, garantizando una experiencia de mate limpia y fluida.',
    icon: (
      <svg className="w-6 h-6 text-brand-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.5H5.25A2.25 2.25 0 0 0 3 6.75v10.5a2.25 2.25 0 0 0 2.25 2.25h13.5A2.25 2.25 0 0 0 21 17.25V6.75a2.25 2.25 0 0 0-2.25-2.25Z" />
      </svg>
    ),
  },
]

const DATOS = [
  { etiqueta: 'Fundación', valor: '2010' },
  { etiqueta: 'Industria', valor: '100% argentina' },
  { etiqueta: 'Acero', valor: '304 inoxidable' },
]

export default function NosotrosPage() {
  return (
    <>
      <Navbar />
      <main className="luz-ambiental min-h-screen">
        {/* Encabezado: foto completa, el dato principal y los demás en vidrio */}
        <section className="relative isolate overflow-hidden pt-24 pb-16">
          <div className="hero-foto hero-foto-baja luz-foto absolute inset-0 -z-10 lg:left-1/4">
            <Image
              src="/productos/P004/2.webp"
              alt="Bombilla de acero inoxidable fabricada por FiltrAR sobre una mesa de madera"
              fill
              priority
              sizes="(min-width: 1024px) 75vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-stone-300 hover:text-brand-300 text-nota transition-colors mb-6"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Volver al inicio
            </Link>
            <h1 className="text-titulo font-semibold tracking-tight max-w-xl">
              Pasión por el mate, <span className="text-brand-300">compromiso</span> con la calidad.
            </h1>
            <div className="mt-8">
              <p className="text-stone-200 text-cuerpo">Fabricando bombillas hace</p>
              <p className="text-dato font-semibold tracking-tighter">
                +15<span className="text-titulo text-stone-300 tracking-tight ml-2">años</span>
              </p>
            </div>

            <div className="vidrio rounded-3xl p-6 lg:p-8 mt-16 lg:mt-24 grid lg:grid-cols-2 gap-6 lg:gap-16 lg:items-center">
              <dl className="grid grid-cols-3 divide-x divide-white/15 border-b lg:border-b-0 border-white/15 pb-6 lg:pb-0 lg:order-last">
                {DATOS.map(({ etiqueta, valor }) => (
                  <div key={etiqueta} className="px-2 sm:px-4 first:pl-0 last:pr-0">
                    <dt className="text-stone-300 text-nota">{etiqueta}</dt>
                    <dd className="text-white text-nota sm:text-cuerpo font-semibold">{valor}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-stone-200 text-cuerpo">
                En cada sorbo de mate se encuentra el alma de la cultura argentina: un ritual compartido que une generaciones y fortalece la tradición. Nuestras bombillas reflejan la esencia de un país que vive y respira mate.
              </p>
            </div>
          </div>
        </section>

        {/* Pilares / Valores */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="text-titulo font-semibold">Nuestros Pilares</h2>
              <p className="text-stone-300 text-cuerpo mt-4">
                Lo que nos define como fábrica y guía cada uno de nuestros procesos.
              </p>
            </div>

            {/* Un solo panel dividido, no cuatro tarjetas sueltas */}
            <div className="vidrio rounded-3xl overflow-hidden grid md:grid-cols-2">
              {PILARES.map(({ titulo, descripcion, icon }) => (
                <div key={titulo} className="-mt-px -ml-px border-t border-l border-white/15 p-6 lg:p-8">
                  <div className="flex items-center gap-4 mb-4">
                    {icon}
                    <h3 className="font-semibold text-white text-cuerpo">{titulo}</h3>
                  </div>
                  <p className="text-stone-300 text-cuerpo">{descripcion}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Historia y misión */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="space-y-6">
                <div>
                  <p className="text-brand-300 text-nota font-semibold">Nuestra historia</p>
                  <h2 className="text-titulo font-semibold mt-2">Sobre Nosotros</h2>
                </div>
                <p className="text-stone-300 text-cuerpo">
                  Somos una <strong className="text-white">empresa familiar con más de 15 años de trayectoria</strong>, dedicada a la fabricación de productos regionales de alta calidad desde el año 2010. Nos encargamos de la comercialización de nuestros productos, con el firme compromiso de llevar lo mejor de nuestra tradición a cada rincón del país.
                </p>
                <p className="text-stone-300 text-cuerpo">
                  A lo largo de los años, nos hemos enfocado en crear productos que no solo cumplen con los más altos estándares de calidad, sino que también reflejan el espíritu y la esencia de nuestra cultura. Buscamos ofrecer a negocios y emprendimientos soluciones confiables y de excelencia, para que puedan disfrutar de lo mejor del mercado.
                </p>
              </div>

              {/* La misión flota sobre la foto */}
              <div className="overflow-hidden rounded-3xl bg-surface-800">
                <div className="luz-foto relative isolate aspect-square sm:aspect-[6/5]">
                  <Image
                    src="/productos/P003/2.webp"
                    alt="Bombilla cuchara de acero inoxidable con anillo dorado"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-surface-800 to-transparent to-30%" />
                </div>
                <div className="relative z-10 -mt-12 mx-4 mb-4 vidrio rounded-2xl p-6 space-y-4">
                  <div>
                    <p className="text-brand-300 text-nota font-semibold">Nuestra misión</p>
                    <h3 className="text-titulo font-semibold mt-2">Mantener viva una costumbre tan nuestra</h3>
                  </div>
                  <p className="text-stone-200 text-cuerpo">
                    Nuestra misión es continuar fomentando la tradición del mate, un símbolo que nos representa a todos los argentinos, y fortalecer el vínculo con nuestra tierra a través de productos que mantienen viva esta costumbre.
                  </p>
                  <p className="text-stone-200 text-cuerpo">
                    Creemos firmemente que cada mate compartido es una conexión con nuestras raíces, y nos enorgullece ser parte de ese legado.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Mayoristas */}
        <section className="py-16 lg:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative isolate overflow-hidden rounded-3xl p-4 sm:p-12 lg:p-16">
              <div className="luz-foto absolute inset-0 -z-10">
                <Image
                  src="/productos/P006/1.webp"
                  alt=""
                  fill
                  sizes="(max-width: 896px) 100vw, 832px"
                  className="object-cover"
                />
              </div>
              <div className="vidrio rounded-3xl px-6 py-12 sm:p-12 text-center">
                <h2 className="text-titulo font-semibold text-balance">¿Tenés un comercio o querés emprender?</h2>
                <p className="text-stone-200 text-cuerpo mt-6 max-w-2xl mx-auto">
                  Sumate a los cientos de distribuidores y locales que confían en nuestras bombillas en todo el país. Mínimo de compra accesible desde 50 unidades surtidas.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mt-8">
                  <a
                    href={WA_PRECIOS}
                    data-ubicacion="nosotros"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-brand-400 hover:bg-brand-500 text-surface-950 font-semibold px-6 py-4 rounded-xl transition-all hover:shadow-xl hover:shadow-brand-400/25 hover:-translate-y-0.5 text-cuerpo"
                  >
                    Contactar por WhatsApp
                  </a>
                  <Link
                    href="/catalogo"
                    className="inline-flex items-center text-white hover:text-brand-300 font-semibold px-2 py-4 transition-colors text-cuerpo"
                  >
                    Ver catálogo de productos
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
