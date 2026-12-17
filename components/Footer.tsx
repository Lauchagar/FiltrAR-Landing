import Link from 'next/link'

const WA_LINK =
  'https://wa.me/5491178238318?text=Hola!%20Quiero%20solicitar%20el%20cat%C3%A1logo%20de%20precios%20mayoristas'

export default function Footer() {
  return (
    <footer className="border-t border-surface-700/40 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 items-start mb-10">

          {/* Marca */}
          <div>
            <div className="mb-3">
              <img
                src="/logo_nuevo.webp"
                alt="FiltrAR"
                className="h-9 w-auto object-contain"
              />
            </div>
            <p className="text-stone-600 text-xs leading-relaxed max-w-[180px] mb-3">
              Fábrica y distribuidora mayorista de bombillas. Argentina.
            </p>
            <Link
              href="/nosotros"
              className="text-xs text-stone-500 hover:text-brand-400 font-medium transition-colors"
            >
              Sobre Nosotros →
            </Link>
          </div>

          {/* Contacto */}
          <div className="flex flex-col items-start sm:items-center gap-3">
            <p className="text-stone-500 text-xs uppercase tracking-widest font-semibold mb-1">Contacto</p>
            <a
              href="mailto:filtrargentinabombillas@gmail.com"
              className="inline-flex items-center gap-2 text-stone-400 hover:text-brand-400 text-sm transition-colors"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
              filtrargentinabombillas@gmail.com
            </a>
            <a
              href="tel:+5491178238318"
              className="inline-flex items-center gap-2 text-stone-400 hover:text-brand-400 text-sm transition-colors"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
              </svg>
              +54 9 11 7823-8318
            </a>
          </div>

          {/* CTA rápido */}
          <div className="flex flex-col items-start sm:items-end gap-3">
            <p className="text-stone-500 text-xs uppercase tracking-widest font-semibold mb-1">Mayoristas</p>
            <a
              href={WA_LINK}
              data-ubicacion="footer"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/25 text-[#25D366] text-sm font-semibold px-4 py-2 rounded-lg transition-all"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Pedí el catálogo
            </a>
            <p className="text-stone-600 text-xs">Mín. 50 unidades surtidas</p>
          </div>
        </div>

        <div className="border-t border-surface-700/40 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-stone-700 text-xs">&copy; 2026 FiltrAR. Todos los derechos reservados.</p>
          <span className="text-stone-700 text-xs font-medium tracking-wide">
            Venta exclusiva mayorista &middot; Industria Argentina
          </span>
        </div>
      </div>
    </footer>
  )
}
