const ventajas = [
  {
    dato: '0',
    unidad: 'intermediarios',
    titulo: 'Precio de Fábrica',
    texto: 'Sin intermediarios. Comprás directo al fabricante y maximizás tu ganancia.',
  },
  {
    dato: '304',
    unidad: 'acero inoxidable',
    titulo: 'Calidad Garantizada',
    texto: 'Acero inoxidable 304 de primera calidad. Cero devoluciones de tus clientes.',
  },
  {
    dato: '10',
    unidad: 'días hábiles',
    titulo: 'Envíos a Todo el País',
    texto: (
      <>
        Enviamos por Correo Argentino o Vía Cargo. Preparamos tu pedido en{' '}
        <strong className="text-white">10 días hábiles</strong>.
      </>
    ),
  },
  {
    dato: '50',
    unidad: 'unidades',
    titulo: 'Mínimos Accesibles y Surtidos',
    texto: 'Compra mínima de solo 50 unidades que podés surtir con los modelos más vendidos a tu elección.',
  },
]

export default function VentajasMayoristas() {
  return (
    <section className="py-16 lg:py-24 border-t border-surface-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-titulo font-semibold">¿Por qué elegirnos?</h2>
          <p className="text-stone-400 mt-4 text-cuerpo">
            Somos fábrica. Eso significa mejores precios y márgenes para vos.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ventajas.map(({ dato, unidad, titulo, texto }) => (
            <div
              key={titulo}
              className="bg-surface-800/40 border border-surface-600/30 rounded-2xl p-6 card-glow transition-all"
            >
              <p className="text-titulo font-semibold tracking-tight text-white mb-4">
                {dato}
                <span className="text-stone-400 text-cuerpo font-normal tracking-normal ml-2">{unidad}</span>
              </p>
              <h3 className="text-cuerpo font-semibold text-white mb-2">{titulo}</h3>
              <p className="text-stone-400 text-cuerpo">{texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
