import { PREGUNTAS_FRECUENTES } from '@/lib/faq'

const WA_CONSULTA =
  'https://wa.me/5491178238318?text=Hola!%20Tengo%20una%20consulta%20sobre%20las%20bombillas%20por%20mayor'

/** Datos estructurados FAQPage para buscadores, generados desde lib/faq.ts */
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: PREGUNTAS_FRECUENTES.map(({ pregunta, respuesta }) => ({
    '@type': 'Question',
    name: pregunta,
    acceptedAnswer: { '@type': 'Answer', text: respuesta },
  })),
}

export default function PreguntasFrecuentes() {
  return (
    <section id="preguntas-frecuentes" className="py-20 lg:py-28 border-t border-surface-700/50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">Preguntas frecuentes</h2>
          <p className="text-stone-500 mt-3 text-lg">Todo lo que necesitás saber antes de hacer tu pedido.</p>
        </div>

        <div className="space-y-3">
          {PREGUNTAS_FRECUENTES.map(({ pregunta, respuesta }) => (
            <details
              key={pregunta}
              className="group bg-surface-800/60 border border-surface-600/50 rounded-2xl open:border-brand-400/40 transition-colors"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                <h3 className="font-semibold text-white text-base sm:text-lg">{pregunta}</h3>
                <svg
                  className="w-5 h-5 shrink-0 text-brand-400 transition-transform group-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p className="px-5 sm:px-6 pb-5 sm:pb-6 -mt-1 text-stone-400 leading-relaxed">{respuesta}</p>
            </details>
          ))}
        </div>

        <p className="text-center text-stone-500 mt-10">
          ¿Tenés otra pregunta?{' '}
          <a
            href={WA_CONSULTA}
            data-ubicacion="faq"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-400 hover:text-brand-300 font-semibold underline-offset-4 hover:underline"
          >
            Escribinos por WhatsApp
          </a>
        </p>
      </div>
    </section>
  )
}
