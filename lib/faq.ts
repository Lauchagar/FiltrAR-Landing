// ──────────────────────────────────────────────────────────────────────
// Preguntas frecuentes — fuente única para la sección de la home y para
// los datos estructurados FAQPage (JSON-LD). Respuestas en texto plano.
// ──────────────────────────────────────────────────────────────────────

export interface PreguntaFrecuente {
  pregunta: string
  respuesta: string
}

export const PREGUNTAS_FRECUENTES: PreguntaFrecuente[] = [
  {
    pregunta: '¿Cuál es el pedido mínimo?',
    respuesta:
      'El mínimo es de 50 unidades en total, y podés combinar los modelos que quieras.',
  },
  {
    pregunta: '¿Tienen precios especiales por cantidad?',
    respuesta:
      'Sí. A partir de 600 unidades tenemos precios especiales. Escribinos por WhatsApp y te pasamos la cotización.',
  },
  {
    pregunta: '¿Cómo se paga?',
    respuesta:
      'Por transferencia o en efectivo. Para confirmar el pedido se abona una seña del 30% del total.',
  },
  {
    pregunta: '¿Emiten factura?',
    respuesta: 'Sí, emitimos factura C.',
  },
  {
    pregunta: '¿Cuánto tarda en estar listo mi pedido?',
    respuesta:
      'Preparamos el pedido en 10 días hábiles desde que lo confirmás. Después, el tiempo de entrega depende del transporte y de tu localidad.',
  },
  {
    pregunta: '¿Hacen envíos? ¿Cuánto cuestan?',
    respuesta:
      'Sí, enviamos a todo el país por Correo Argentino o Vía Cargo. El costo del envío lo paga el comprador y depende del destino y del tamaño del pedido.',
  },
  {
    pregunta: '¿Puedo retirar el pedido en persona?',
    respuesta:
      'Sí. Podés retirarlo en Ramos Mejía, a pocas cuadras de la Universidad Nacional de La Matanza. Coordinamos el día y el horario por WhatsApp.',
  },
  {
    pregunta: '¿Qué pasa si una bombilla llega con fallas?',
    respuesta: 'Te la cambiamos. Todas las bombillas tienen garantía de 30 días.',
  },
  {
    pregunta: '¿Se pueden lavar en el lavavajillas? ¿Se desarman?',
    respuesta:
      'Sí, son aptas para lavavajillas. Algunos modelos además se pueden desarmar para limpiarlos a fondo: consultanos cuáles.',
  },
  {
    pregunta: '¿Hacen grabado o personalización con logo?',
    respuesta: 'Por ahora no hacemos grabado ni personalización.',
  },
]
