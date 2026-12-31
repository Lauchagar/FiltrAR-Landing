const pasos = [
  {
    n: '1',
    titulo: 'Armá tu combo online',
    texto: 'Ingresá a nuestro catálogo y elegí los modelos que mejor se vendan en tu zona.',
  },
  {
    n: '2',
    titulo: 'Envianos tu cotización',
    texto: (
      <>
        Seleccioná un mínimo de{' '}
        <strong className="text-white">50 unidades</strong> surtidas. Se te calculará el total y te armará un mensaje automático para enviarnos por WhatsApp.
      </>
    ),
  },
  {
    n: '3',
    titulo: 'Recibí en tu local',
    texto: (
      <>
        Preparamos tu pedido en{' '}
        <strong className="text-white">10 días hábiles</strong> y lo enviamos a cualquier punto del país.
      </>
    ),
  },
]

export default function ComoFunciona() {
  return (
    <section id="como-funciona" className="py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-surface-800/80 border border-surface-600/50 rounded-3xl p-8 sm:p-12 lg:p-16">
          <div className="text-center mb-12">
            <h2 className="text-titulo font-semibold">¿Cómo hacer tu pedido?</h2>
            <p className="text-stone-400 mt-4 text-cuerpo">Proceso simple y directo, pensado para mayoristas.</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-8 sm:gap-6">
            {pasos.map(({ n, titulo, texto }) => (
              <div key={n} className="text-center">
                <div className="step-number w-12 h-12 rounded-full flex items-center justify-center text-surface-950 text-cuerpo font-semibold mx-auto mb-6 shadow-lg shadow-brand-400/20">
                  {n}
                </div>
                <h3 className="text-cuerpo font-semibold text-white mb-2">{titulo}</h3>
                <p className="text-stone-400 text-cuerpo">{texto}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
