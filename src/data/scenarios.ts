import {
  BadgeDefinition,
  CaseItem,
  LevelDefinition,
  MatrixQuadrant,
  ScenarioDefinition,
  ScenarioId,
} from '../types/game';

export interface QuadrantConcept {
  id: MatrixQuadrant;
  title: string;
  shortTitle: string;
  realText: string;
  predText: string;
  definition: string;
  everydayExample: string;
  whyItHappens: string;
  isSuccess: boolean;
}

export const QUADRANT_CONCEPTS: QuadrantConcept[] = [
  {
    id: 'TP',
    title: 'Verdadero Positivo (TP)',
    shortTitle: 'Verdadero Positivo',
    realText: 'Real: Positivo',
    predText: 'Predicción: Positivo',
    definition: 'El modelo predice positivo y la realidad efectivamente es positiva.',
    everydayExample:
      'Una alarma de humo suena cuando realmente hay un incendio en la cocina.',
    whyItHappens:
      'El modelo captó correctamente las señales clave de la clase positiva y tomó la decisión acertada.',
    isSuccess: true,
  },
  {
    id: 'FP',
    title: 'Falso Positivo (FP)',
    shortTitle: 'Falso Positivo',
    realText: 'Real: Negativo',
    predText: 'Predicción: Positivo',
    definition: 'El modelo predice positivo, pero en la realidad el caso es negativo.',
    everydayExample:
      'La alarma de humo suena con fuerza porque se quemó un poco de pan tostado, sin que exista incendio.',
    whyItHappens:
      'Ocurre una "falsa alarma": el modelo se vuelve demasiado sensible ante señales parecidas a un evento positivo.',
    isSuccess: false,
  },
  {
    id: 'TN',
    title: 'Verdadero Negativo (TN)',
    shortTitle: 'Verdadero Negativo',
    realText: 'Real: Negativo',
    predText: 'Predicción: Negativo',
    definition: 'El modelo predice negativo y la realidad efectivamente es negativa.',
    everydayExample:
      'Todo está tranquilo en casa y la alarma de humo permanece en silencio.',
    whyItHappens:
      'El modelo reconoce la normalidad del caso y evita generar interrupciones o alertas innecesarias.',
    isSuccess: true,
  },
  {
    id: 'FN',
    title: 'Falso Negativo (FN)',
    shortTitle: 'Falso Negativo',
    realText: 'Real: Positivo',
    predText: 'Predicción: Negativo',
    definition: 'El modelo predice negativo, pero en la realidad el caso sí era positivo.',
    everydayExample:
      'Hay fuego real en una habitación, pero el detector no suena porque tenía poca sensibilidad.',
    whyItHappens:
      'Es una "omisión": el caso positivo tenía señales sutiles o atípicas que el modelo no logró detectar a tiempo.',
    isSuccess: false,
  },
];

export const SCENARIOS: Record<ScenarioId, ScenarioDefinition> = {
  banca: {
    id: 'banca',
    name: 'Banca: Detección de Fraude',
    shortName: 'Banca',
    tagline: 'Protege tarjetas de crédito identificando operaciones fraudulentas.',
    description:
      'Un sistema bancario analiza compras en tiempo real para decidir si aprueba la operación (Negativo) o la bloquea por sospecha de fraude (Positivo).',
    positiveLabel: 'Fraude',
    negativeLabel: 'Legítima',
    positiveActionLabel: 'Fraude (Positivo)',
    negativeActionLabel: 'Legítima (Negativo)',
    fpBusinessImpact:
      'Un Falso Positivo bloquea la tarjeta de un cliente honesto en medio de un viaje o compra importante, generando frustración y pérdida de confianza.',
    fnBusinessImpact:
      'Un Falso Negativo permite que un defraudador vacíe la cuenta o realice compras robadas, causando pérdidas económicas directas al banco y al usuario.',
    metricExamples: {
      accuracy:
        'Porcentaje total de transacciones (fraudulentas y legítimas) que el banco clasificó correctamente.',
      precision:
        'De todas las tarjetas que el sistema bloqueó por sospecha, ¿qué porcentaje eran realmente fraude?',
      recall:
        'De todos los fraudes reales que ocurrieron, ¿qué porcentaje logró frenar el modelo a tiempo?',
      f1: 'Equilibrio entre no molestar a clientes honestos (Precision) y no dejar escapar fraudes reales (Recall).',
    },
  },
  marketing: {
    id: 'marketing',
    name: 'Marketing: Predicción de Compra',
    shortName: 'Marketing',
    tagline: 'Identifica qué clientes responderán a una campaña promocional.',
    description:
      'El equipo comercial evalúa perfiles de usuarios para predecir si comprarán una suscripción premium (Positivo) o no comprarán (Negativo).',
    positiveLabel: 'Comprará',
    negativeLabel: 'No comprará',
    positiveActionLabel: 'Comprará (Positivo)',
    negativeActionLabel: 'No comprará (Negativo)',
    fpBusinessImpact:
      'Un Falso Positivo envía descuentos exclusivos o llamadas comerciales a personas sin interés real, desperdiciando presupuesto publicitario.',
    fnBusinessImpact:
      'Un Falso Negativo omite a un comprador potencial listo para adquirir el producto, perdiendo ingresos y conversiones valiosas.',
    metricExamples: {
      accuracy:
        'Proporción total de clientes cuya decisión de compra o no compra fue acertada.',
      precision:
        'De todas las personas a las que enviamos la campaña, ¿cuántas realmente compraron?',
      recall:
        'De todos los compradores potenciales en la base de datos, ¿a cuántos logramos contactar?',
      f1: 'Balance entre optimizar el gasto de campaña (Precision) y capturar el máximo de ventas posibles (Recall).',
    },
  },
  salud: {
    id: 'salud',
    name: 'Salud: Diagnóstico de Riesgo',
    shortName: 'Salud',
    tagline: 'Detecta pacientes con alto riesgo clínico para atención temprana.',
    description:
      'Un algoritmo de apoyo médico analiza signos y antecedentes para estimar si un paciente presenta riesgo de enfermedad (Positivo) o está sano (Negativo).',
    positiveLabel: 'Con riesgo',
    negativeLabel: 'Sin riesgo',
    positiveActionLabel: 'Con riesgo (Positivo)',
    negativeActionLabel: 'Sin riesgo (Negativo)',
    fpBusinessImpact:
      'Un Falso Positivo genera ansiedad innecesaria en un paciente sano y costos adicionales en exámenes médicos confirmatorios.',
    fnBusinessImpact:
      'Un Falso Negativo es crítico en medicina: un paciente con riesgo real recibe el alta sin tratamiento oportuno, poniendo en peligro su salud.',
    metricExamples: {
      accuracy:
        'Porcentaje global de pacientes evaluados correctamente entre sanos y en riesgo.',
      precision:
        'De los pacientes derivados a estudios especializados, ¿qué porcentaje realmente presentaba riesgo?',
      recall:
        'De todos los pacientes que realmente tienen riesgo, ¿a cuántos detectó el sistema? (Métrica vital en salud).',
      f1: 'Compromiso entre evitar alarmas médicas innecesarias y no dejar ningún paciente enfermo sin atención.',
    },
  },
  ecommerce: {
    id: 'ecommerce',
    name: 'Comercio Electrónico: Abandono de Carrito',
    shortName: 'E-commerce',
    tagline: 'Anticipa qué compradores abandonarán su pedido antes de pagar.',
    description:
      'Una tienda online analiza la sesión de compra para predecir si el cliente abandonará el carrito (Positivo) o finalizará el pago (Negativo).',
    positiveLabel: 'Abandonará',
    negativeLabel: 'Completará compra',
    positiveActionLabel: 'Abandonará (Positivo)',
    negativeActionLabel: 'Completará (Negativo)',
    fpBusinessImpact:
      'Un Falso Positivo regala un cupón de descuento a quien ya iba a pagar el precio completo, reduciendo el margen de ganancia.',
    fnBusinessImpact:
      'Un Falso Negativo deja ir a un comprador indeciso sin ofrecerle ayuda o envío gratis, perdiendo la venta.',
    metricExamples: {
      accuracy:
        'Porcentaje de sesiones donde la tienda predijo correctamente si habría abandono o compra.',
      precision:
        'De los usuarios que recibieron cupón de retención, ¿qué porcentaje realmente iba a abandonar?',
      recall:
        'De todos los clientes que abandonaron el carrito, ¿a cuántos logró detectar el modelo antes de que cerraran la pestaña?',
      f1: 'Balance entre cuidar la rentabilidad de los márgenes y rescatar la mayor cantidad de pedidos.',
    },
  },
};

export const LEVELS: Record<'nivel1' | 'nivel2' | 'nivel3', LevelDefinition> = {
  nivel1: {
    id: 'nivel1',
    numberLabel: 'Nivel 1',
    title: 'Principiante',
    subtitle: 'Clase real visible y guía paso a paso',
    description:
      'Aprende cómo interactúa tu predicción con la realidad. Verás la clase real en cada tarjeta y explicaciones completas después de cada movimiento.',
    xpPerCorrect: 25,
    showRealClassDirectly: true,
    allowHintButton: false,
    immediateFeedback: true,
    caseCount: 6,
  },
  nivel2: {
    id: 'nivel2',
    numberLabel: 'Nivel 2',
    title: 'Analista',
    subtitle: 'Casos combinados con pista opcional',
    description:
      'Evalúa evidencias reales con casos límite que generan Falsos Positivos y Falsos Negativos. Puedes consultar la pista si lo necesitas.',
    xpPerCorrect: 35,
    showRealClassDirectly: false,
    allowHintButton: true,
    immediateFeedback: true,
    caseCount: 8,
  },
  nivel3: {
    id: 'nivel3',
    numberLabel: 'Nivel 3',
    title: 'Experto',
    subtitle: 'Más casos y sin pistas en tarjeta',
    description:
      'Analiza 10 escenarios complejos guiándote únicamente por las señales del caso. Obtén el máximo puntaje XP por precisión.',
    xpPerCorrect: 50,
    showRealClassDirectly: false,
    allowHintButton: false,
    immediateFeedback: true,
    caseCount: 10,
  },
};

export const FINAL_LEVEL_DEF: LevelDefinition = {
  id: 'final',
  numberLabel: 'Reto Final',
  title: 'Desafío Final',
  subtitle: '10 clasificaciones sin pistas inmediatas',
  description:
    'Demuestra todo lo aprendido: clasifica 10 casos consecutivos sin retroalimentación ni pistas hasta el veredicto final.',
  xpPerCorrect: 60,
  showRealClassDirectly: false,
  allowHintButton: false,
  immediateFeedback: false,
  caseCount: 10,
};

export const BADGES: BadgeDefinition[] = [
  {
    id: 'primer_acierto',
    name: 'Primer acierto',
    description: 'Identifica correctamente tu primer resultado en la matriz.',
    iconKey: 'award',
  },
  {
    id: 'experto_tp',
    name: 'Experto en TP',
    description: 'Acumula 5 Verdaderos Positivos (TP) acertados.',
    iconKey: 'target',
  },
  {
    id: 'detector_errores',
    name: 'Detector de errores',
    description: 'Experimenta e interpreta al menos 1 Falso Positivo y 1 Falso Negativo.',
    iconKey: 'search',
  },
  {
    id: 'racha_imparable',
    name: 'Racha imparable',
    description: 'Alcanza una racha de 5 clasificaciones correctas seguidas.',
    iconKey: 'flame',
  },
  {
    id: 'explorador_negocios',
    name: 'Explorador de negocios',
    description: 'Completa retos en al menos 2 contextos reales diferentes.',
    iconKey: 'briefcase',
  },
  {
    id: 'maestro_matriz',
    name: 'Maestro de la matriz',
    description: 'Completa el Desafío Final o supera el Nivel 3 Experto.',
    iconKey: 'brain',
  },
];

const BANCA_CASES: CaseItem[] = [
  {
    id: 'banca-1',
    scenarioId: 'banca',
    code: 'TRX-101',
    title: 'Compra internacional de madrugada',
    description:
      'Cargo de $3,200 USD en electrónica a las 03:40 AM desde un país donde el titular nunca ha viajado.',
    signals: ['Monto 8x superior al promedio', 'IP extranjera nueva', '3 intentos fallidos previos'],
    realClass: 'positive',
    realLabel: 'Transacción fraudulenta',
    hint: 'Varias señales simultáneas de suplantación apuntan a fraude real.',
    explanationCorrect:
      '¡Verdadero Positivo (TP)! La transacción era fraudulenta y tu predicción la marcó como Fraude, protegiendo la cuenta.',
    explanationWrong:
      'Falso Negativo (FN): La transacción era realmente fraudulenta, pero la dejaste pasar como legítima.',
  },
  {
    id: 'banca-2',
    scenarioId: 'banca',
    code: 'TRX-102',
    title: 'Supermercado habitual del barrio',
    description:
      'Compra presencial con chip y PIN de $48 USD un martes a las 6:15 PM en el supermercado frecuente del cliente.',
    signals: ['Comercio recurrente', 'Tarjeta física con PIN', 'Ubicación habitual'],
    realClass: 'negative',
    realLabel: 'Transacción legítima',
    hint: 'Patrón cotidiano verificado con chip y PIN en comercio habitual.',
    explanationCorrect:
      '¡Verdadero Negativo (TN)! Era una compra legítima y la aprobaste sin molestar al cliente.',
    explanationWrong:
      'Falso Positivo (FP): Era una compra cotidiana legítima, pero activaste una falsa alarma de fraude.',
  },
  {
    id: 'banca-3',
    scenarioId: 'banca',
    code: 'TRX-103',
    title: 'Microcargos consecutivos en pruebas',
    description:
      'Cinco cobros de $1.00 USD en menos de dos minutos en plataformas digitales desconocidas antes de un intento de $1,900 USD.',
    signals: ['Patrón típico de validación de tarjeta robada', 'Comercios no habituales', 'Alta frecuencia'],
    realClass: 'positive',
    realLabel: 'Transacción fraudulenta',
    hint: 'Los bots suelen probar tarjetas robadas con microcargos rápidos.',
    explanationCorrect:
      '¡Verdadero Positivo (TP)! Detectaste el patrón clásico de prueba de tarjeta robada.',
    explanationWrong:
      'Falso Negativo (FN): Los microcargos en ráfaga eran fraude real y pasaron sin bloqueo.',
  },
  {
    id: 'banca-4',
    scenarioId: 'banca',
    code: 'TRX-104',
    title: 'Pago automático de suscripción mensual',
    description:
      'Cargo recurrente de $14.99 USD el día 5 de cada mes en el mismo servicio de streaming registrado hace 2 años.',
    signals: ['Cargo domiciliado histórico', 'Mismo monto exacto', 'Sin cambios de dispositivo'],
    realClass: 'negative',
    realLabel: 'Transacción legítima',
    hint: 'Cobro recurrente idéntico al historial de los últimos 24 meses.',
    explanationCorrect:
      '¡Verdadero Negativo (TN)! Identificaste correctamente un cobro recurrente legítimo.',
    explanationWrong:
      'Falso Positivo (FP): Bloqueaste una suscripción habitual de hace 2 años.',
  },
  {
    id: 'banca-5',
    scenarioId: 'banca',
    code: 'TRX-105',
    title: 'Cambio de contraseña y retiro inmediato',
    description:
      'Alguien cambió el correo de recuperación hace 4 minutos y ahora intenta transferir $2,500 USD a una billetera nueva.',
    signals: ['Cambio reciente de credenciales', 'Transferencia máxima inmediata', 'Dispositivo no reconocido'],
    realClass: 'positive',
    realLabel: 'Transacción fraudulenta',
    hint: 'Cambio de datos de seguridad seguido de vaciado inmediato es señal crítica de fraude.',
    explanationCorrect:
      '¡Verdadero Positivo (TP)! Frenaste a tiempo un robo de cuenta en curso.',
    explanationWrong:
      'Falso Negativo (FN): Un atacante tomó control de la cuenta y completó la transferencia fraudulenta.',
  },
  {
    id: 'banca-6',
    scenarioId: 'banca',
    code: 'TRX-106',
    title: 'Compra de pasaje aéreo con aviso de viaje',
    description:
      'Pago de $620 USD en aerolínea nacional desde la app bancaria con autenticación biométrica facial aprobada.',
    signals: ['Biometría facial verificada', 'Dispositivo habitual del cliente', 'Aerolínea oficial'],
    realClass: 'negative',
    realLabel: 'Transacción legítima',
    hint: 'Autenticación biométrica exitosa desde el teléfono registrado del titular.',
    explanationCorrect:
      '¡Verdadero Negativo (TN)! Compra de alto valor pero 100% verificada con biometría.',
    explanationWrong:
      'Falso Positivo (FP): Rechazaste el boleto de avión legítimo de un cliente autenticado.',
  },
  {
    id: 'banca-7',
    scenarioId: 'banca',
    code: 'TRX-107',
    title: 'Compra alta durante viaje avisado',
    description:
      'Cena y hotel de $490 USD en Madrid; el cliente notificó su viaje en la app la semana pasada y usó Apple Pay.',
    signals: ['Monto moderado-alto en el extranjero', 'Aviso de viaje activo', 'Token biométrico Apple Pay'],
    realClass: 'negative',
    realLabel: 'Transacción legítima',
    hint: 'Aunque sea en otro país, hay aviso de viaje y billetera biométrica.',
    explanationCorrect:
      '¡Verdadero Negativo (TN)! Supiste distinguir un viaje legítimo de un fraude internacional.',
    explanationWrong:
      'Falso Positivo (FP): Dejaste al cliente sin tarjeta en Madrid pese a haber avisado su viaje.',
  },
  {
    id: 'banca-8',
    scenarioId: 'banca',
    code: 'TRX-108',
    title: 'Pedido nocturno con dirección distinta',
    description:
      'Compra de $890 USD en relojería online desde una ciudad cercana, usando el navegador habitual pero enviando a un casillero nuevo.',
    signals: ['Navegador conocido', 'Envío a casillero recién creado', 'Horario inusual 02:50 AM'],
    realClass: 'positive',
    realLabel: 'Transacción fraudulenta',
    hint: 'Un casillero temporal en horario nocturno suele indicar sesión secuestrada.',
    explanationCorrect:
      '¡Verdadero Positivo (TP)! Detectaste que el envío a casillero ocultaba un fraude sutil.',
    explanationWrong:
      'Falso Negativo (FN): El navegador parecía normal, pero la cuenta había sido vulnerada.',
  },
  {
    id: 'banca-9',
    scenarioId: 'banca',
    code: 'TRX-109',
    title: 'Compra de regalo navideño de alto monto',
    description:
      'Gasto de $1,100 USD en tienda departamental local en diciembre, 4 veces mayor al promedio mensual del usuario.',
    signals: ['Monto inusualmente alto', 'Comercio físico local habitual', 'Fecha estacional de regalos'],
    realClass: 'negative',
    realLabel: 'Transacción legítima',
    hint: 'Un pico estacional en comercio local conocido suele ser compra genuina.',
    explanationCorrect:
      '¡Verdadero Negativo (TN)! Comprendiste que el contexto estacional explicaba el monto alto.',
    explanationWrong:
      'Falso Positivo (FP): Bloqueaste una compra navideña genuina por mirar solo el monto.',
  },
  {
    id: 'banca-10',
    scenarioId: 'banca',
    code: 'TRX-110',
    title: 'Recarga telefónica repetida en otro estado',
    description:
      'Tres recargas prepago de $60 USD en menos de 10 minutos a números distintos desde VPN activa.',
    signals: ['Uso de VPN ocultando ubicación', 'Múltiples líneas prepago', 'Compra rápida fraccionada'],
    realClass: 'positive',
    realLabel: 'Transacción fraudulenta',
    hint: 'Los montos medianos fraccionados con VPN buscan evadir alertas por monto máximo.',
    explanationCorrect:
      '¡Verdadero Positivo (TP)! Atrapaste un fraude fraccionado diseñado para pasar desapercibido.',
    explanationWrong:
      'Falso Negativo (FN): Al fraccionar los montos con VPN, el fraude superó el filtro.',
  },
];

const MARKETING_CASES: CaseItem[] = [
  {
    id: 'mkt-1',
    scenarioId: 'marketing',
    code: 'LEAD-201',
    title: 'Visitante recurrente en página de precios',
    description:
      'Entró 4 veces esta semana a la página de planes, descargó la guía comparativa y abrió los últimos 3 correos.',
    signals: ['4 visitas a Precios', 'Descargó guía de compra', 'Alta apertura de emails'],
    realClass: 'positive',
    realLabel: 'Comprará el producto',
    hint: 'Alta intención demostrada en página de precios y descarga de material.',
    explanationCorrect:
      '¡Verdadero Positivo (TP)! Identificaste a un comprador real listo para convertir.',
    explanationWrong:
      'Falso Negativo (FN): Dejaste pasar a un cliente muy interesado sin enviarle la oferta.',
  },
  {
    id: 'mkt-2',
    scenarioId: 'marketing',
    code: 'LEAD-202',
    title: 'Usuario que leyó un artículo y cerró',
    description:
      'Llegó desde un buscador a una entrada gratuita del blog hace 3 meses y no volvió a interactuar.',
    signals: ['1 sola visita histórica', 'Tiempo en sitio: 35 seg', 'No suscrito al boletín'],
    realClass: 'negative',
    realLabel: 'No comprará',
    hint: 'Visita única informativa sin señales de intención comercial.',
    explanationCorrect:
      '¡Verdadero Negativo (TN)! Ahorraste presupuesto al no perseguir un contacto frío.',
    explanationWrong:
      'Falso Positivo (FP): Gastaste campaña promocional en alguien sin interés comercial.',
  },
  {
    id: 'mkt-3',
    scenarioId: 'marketing',
    code: 'LEAD-203',
    title: 'Usuario con prueba gratuita activa al 90%',
    description:
      'Creó cuenta de prueba hace 10 días, invitó a 3 compañeros y ya configuró su proyecto principal.',
    signals: ['Uso diario durante prueba', 'Invitó a equipo', 'Consultó soporte por facturación'],
    realClass: 'positive',
    realLabel: 'Comprará el producto',
    hint: 'Preguntar por facturación durante uso activo es señal fortísima de compra.',
    explanationCorrect:
      '¡Verdadero Positivo (TP)! Acertaste en priorizar a un usuario altamente comprometido.',
    explanationWrong:
      'Falso Negativo (FN): Un usuario casi listo para pagar no recibió seguimiento comercial.',
  },
  {
    id: 'mkt-4',
    scenarioId: 'marketing',
    code: 'LEAD-204',
    title: 'Suscriptor que solo descarga plantillas gratis',
    description:
      'Lleva un año descargando recursos gratuitos sin haber visitado nunca la sección de planes pagos.',
    signals: ['0 visitas a precios', 'Solo clics en contenido gratis', 'Sin cuenta de prueba'],
    realClass: 'negative',
    realLabel: 'No comprará',
    hint: 'Consumo exclusivo de material gratuito sin explorar producto pago.',
    explanationCorrect:
      '¡Verdadero Negativo (TN)! Evitaste insistir comercialmente a un perfil meramente lector.',
    explanationWrong:
      'Falso Positivo (FP): Confundiste interés en descargas gratis con intención de compra.',
  },
  {
    id: 'mkt-5',
    scenarioId: 'marketing',
    code: 'LEAD-205',
    title: 'Asistente al webinar con pregunta de implementación',
    description:
      'Se quedó hasta el final de la demostración en vivo y preguntó por plazos de migración anual.',
    signals: ['Asistencia completa a demo', 'Pregunta de presupuesto', 'Cargo directivo'],
    realClass: 'positive',
    realLabel: 'Comprará el producto',
    hint: 'Preguntar por migración y presupuesto indica decisión avanzada.',
    explanationCorrect:
      '¡Verdadero Positivo (TP)! Excelente detección de un cliente listo para cerrar compra.',
    explanationWrong:
      'Falso Negativo (FN): Ignoraste una señal clara de compra tras la demostración.',
  },
  {
    id: 'mkt-6',
    scenarioId: 'marketing',
    code: 'LEAD-206',
    title: 'Correo corporativo que rebotó boletín',
    description:
      'Se registró para ver un video corto, no abrió ningún seguimiento y marcó baja de notificaciones.',
    signals: ['Canceló suscripción', 'Sin actividad reciente', 'Solo 1 sesión breve'],
    realClass: 'negative',
    realLabel: 'No comprará',
    hint: 'Desinterés explícito al cancelar notificaciones.',
    explanationCorrect:
      '¡Verdadero Negativo (TN)! Clasificaste bien que este contacto no comprará.',
    explanationWrong:
      'Falso Positivo (FP): Clasificaste como comprador a alguien que incluso pidió darse de baja.',
  },
  {
    id: 'mkt-7',
    scenarioId: 'marketing',
    code: 'LEAD-207',
    title: 'Curioso que hizo clic por error en anuncio',
    description:
      'Hizo clic en un anuncio de redes sociales, permaneció 4 minutos viendo casos de éxito pero cerró sin registrarse.',
    signals: ['1 visita desde anuncio', 'Sin registro ni email', 'Leyó 2 casos de éxito'],
    realClass: 'negative',
    realLabel: 'No comprará',
    hint: 'Interés moderado en redes sociales, pero sin dejar datos ni comparar precios.',
    explanationCorrect:
      '¡Verdadero Negativo (TN)! No sobreestimaste un clic casual de redes sociales.',
    explanationWrong:
      'Falso Positivo (FP): Una lectura breve de casos de éxito generó falsa expectativa de compra.',
  },
  {
    id: 'mkt-8',
    scenarioId: 'marketing',
    code: 'LEAD-208',
    title: 'Cliente antiguo que volvió tras 8 meses',
    description:
      'No abre emails promocionales, pero hoy inició sesión en su cuenta vieja y actualizó su tarjeta vencida.',
    signals: ['0 clics en emails', 'Reactivó sesión antigua', 'Actualizó método de pago'],
    realClass: 'positive',
    realLabel: 'Comprará el producto',
    hint: 'Actualizar la tarjeta vencida es la acción más directa antes de renovar.',
    explanationCorrect:
      '¡Verdadero Positivo (TP)! Notaste la señal clave en el método de pago.',
    explanationWrong:
      'Falso Negativo (FN): Por mirar que no abría emails, pasaste por alto que actualizó su tarjeta.',
  },
  {
    id: 'mkt-9',
    scenarioId: 'marketing',
    code: 'LEAD-209',
    title: 'Estudiante buscando tarea universitaria',
    description:
      'Descargó el documento técnico, visitó "Planes" 2 veces y preguntó si existe licencia gratuita educativa.',
    signals: ['Visitó Precios 2 veces', 'Correo universitario (.edu)', 'Pidió versión gratuita'],
    realClass: 'negative',
    realLabel: 'No comprará',
    hint: 'Busca licencia sin costo para estudio, no una compra comercial.',
    explanationCorrect:
      '¡Verdadero Negativo (TN)! Identificaste que buscaba acceso académico gratuito.',
    explanationWrong:
      'Falso Positivo (FP): Las visitas a precios te hicieron creer que pagaría el plan comercial.',
  },
  {
    id: 'mkt-10',
    scenarioId: 'marketing',
    code: 'LEAD-210',
    title: 'Comprador silencioso desde recomendación directa',
    description:
      'Entró mediante enlace de referido, pasó 12 minutos leyendo términos del servicio y creó usuario nuevo.',
    signals: ['Tráfico de referido confiable', 'Leyó Términos y Condiciones', 'Completó registro'],
    realClass: 'positive',
    realLabel: 'Comprará el producto',
    hint: 'Leer términos de servicio tras registro referido suele preceder al pago.',
    explanationCorrect:
      '¡Verdadero Positivo (TP)! Reconociste señales discretas pero muy firmes de compra.',
    explanationWrong:
      'Falso Negativo (FN): Sin necesidad de muchos correos previos, el referido sí iba a comprar.',
  },
];

const SALUD_CASES: CaseItem[] = [
  {
    id: 'salud-1',
    scenarioId: 'salud',
    code: 'PAC-301',
    title: 'Paciente con síntomas persistentes y marcador alto',
    description:
      'Presenta fiebre sostenida por 5 días, fatiga severa y marcador inflamatorio muy por encima del rango normal.',
    signals: ['Marcador clínico 3x sobre umbral', 'Fiebre persistente', 'Antecedente familiar directo'],
    realClass: 'positive',
    realLabel: 'Paciente con riesgo',
    hint: 'Combinación clara de síntomas clínicos activos y biomarcador elevado.',
    explanationCorrect:
      '¡Verdadero Positivo (TP)! Derivaste a tiempo a un paciente que realmente necesitaba atención.',
    explanationWrong:
      'Falso Negativo (FN): Riesgo clínico grave al no detectar un cuadro positivo evidente.',
  },
  {
    id: 'salud-2',
    scenarioId: 'salud',
    code: 'PAC-302',
    title: 'Chequeo preventivo con valores óptimos',
    description:
      'Paciente asintomático de control anual con presión arterial, glucosa y análisis sanguíneos dentro de rango saludable.',
    signals: ['Análisis dentro de rango', 'Sin síntomas reportados', 'Signos vitales estables'],
    realClass: 'negative',
    realLabel: 'Paciente sin riesgo',
    hint: 'Todos los indicadores objetivos y síntomas están normales.',
    explanationCorrect:
      '¡Verdadero Negativo (TN)! Confirmaste adecuadamente que el paciente está fuera de riesgo.',
    explanationWrong:
      'Falso Positivo (FP): Generaste alarma médica y pruebas costosas en un paciente sano.',
  },
  {
    id: 'salud-3',
    scenarioId: 'salud',
    code: 'PAC-303',
    title: 'Alteración progresiva en últimos 3 controles',
    description:
      'Aunque aún siente molestias leves, su curva metabólica subió de forma constante en los últimos tres exámenes.',
    signals: ['Tendencia ascendente sostenida', '2 factores de riesgo asociados', 'Fatiga matutina'],
    realClass: 'positive',
    realLabel: 'Paciente con riesgo',
    hint: 'La tendencia progresiva sostenida alerta de riesgo temprano.',
    explanationCorrect:
      '¡Verdadero Positivo (TP)! Detección temprana exitosa antes de complicaciones.',
    explanationWrong:
      'Falso Negativo (FN): Por ver síntomas leves hoy, pasaste por alto la tendencia ascendente.',
  },
  {
    id: 'salud-4',
    scenarioId: 'salud',
    code: 'PAC-304',
    title: 'Deportista con pulso basal bajo en reposo',
    description:
      'Corredor de fondo en chequeo anual; frecuencia cardíaca de 48 lpm normal para su entrenamiento, resto de pruebas limpias.',
    signals: ['Bradicardia fisiológica de atleta', 'Prueba de esfuerzo excelente', 'Sin mareos ni dolor'],
    realClass: 'negative',
    realLabel: 'Paciente sin riesgo',
    hint: 'En atletas de resistencia, un pulso basal bajo con buena prueba de esfuerzo es sano.',
    explanationCorrect:
      '¡Verdadero Negativo (TN)! Interpretaste bien el contexto deportivo del paciente.',
    explanationWrong:
      'Falso Positivo (FP): Confundiste una adaptación atlética saludable con una patología.',
  },
  {
    id: 'salud-5',
    scenarioId: 'salud',
    code: 'PAC-305',
    title: 'Dolor atípico nocturno y pérdida de peso',
    description:
      'Reporta pérdida involuntaria de 5 kg en un mes junto con sudoración nocturna y anemia leve.',
    signals: ['Pérdida de peso inexplicable', 'Anemia nueva en examen', 'Sudoración nocturna'],
    realClass: 'positive',
    realLabel: 'Paciente con riesgo',
    hint: 'La tríada de baja de peso involuntaria + anemia + sudoración exige estudio urgente.',
    explanationCorrect:
      '¡Verdadero Positivo (TP)! Priorizaste un cuadro de alto riesgo que requería diagnóstico.',
    explanationWrong:
      'Falso Negativo (FN): Omitiste señales sistémicas importantes dejándolo sin seguimiento.',
  },
  {
    id: 'salud-6',
    scenarioId: 'salud',
    code: 'PAC-306',
    title: 'Control posvacunación sin complicaciones',
    description:
      'Molestia leve en el brazo durante 24 horas tras vacuna estacional; examen físico y temperatura normales al tercer día.',
    signals: ['Reacción local esperada', 'Temperatura normal 36.6°C', 'Sin signos de alarma'],
    realClass: 'negative',
    realLabel: 'Paciente sin riesgo',
    hint: 'Síntoma leve esperado y resuelto sin alteración de signos vitales.',
    explanationCorrect:
      '¡Verdadero Negativo (TN)! Tranquilizaste al paciente sin saturar urgencias.',
    explanationWrong:
      'Falso Positivo (FP): Clasificaste una reacción leve normal como un evento de riesgo.',
  },
  {
    id: 'salud-7',
    scenarioId: 'salud',
    code: 'PAC-307',
    title: 'Pico de presión tras caminata apresurada',
    description:
      'Llegó corriendo a la consulta con 138/88 mmHg; tras 10 minutos de reposo bajó a 118/76 mmHg y laboratorio normal.',
    signals: ['Presión normalizada en reposo', 'Sin antecedentes hipertensivos', 'Laboratorio limpio'],
    realClass: 'negative',
    realLabel: 'Paciente sin riesgo',
    hint: 'La medición repetida en reposo descartó hipertensión real.',
    explanationCorrect:
      '¡Verdadero Negativo (TN)! Consideraste la medición estabilizada en reposo.',
    explanationWrong:
      'Falso Positivo (FP): Te guiaste solo por la primera lectura tras caminar rápido.',
  },
  {
    id: 'salud-8',
    scenarioId: 'salud',
    code: 'PAC-308',
    title: 'Cuadro silencioso con biomarcador limítrofe',
    description:
      'Dice sentirse bien, pero su función renal cayó 18% respecto al año anterior y presenta microalbuminuria.',
    signals: ['Asintomático subjetivo', 'Descenso del 18% en filtrado', 'Microalbuminuria positiva'],
    realClass: 'positive',
    realLabel: 'Paciente con riesgo',
    hint: 'Muchas condiciones crónicas son silenciosas al inicio; mira los datos de laboratorio.',
    explanationCorrect:
      '¡Verdadero Positivo (TP)! Detectaste un riesgo silencioso gracias al laboratorio.',
    explanationWrong:
      'Falso Negativo (FN): Confiar en que "se siente bien" ocultó un deterioro clínico real.',
  },
  {
    id: 'salud-9',
    scenarioId: 'salud',
    code: 'PAC-309',
    title: 'Elevación leve temporal tras estrés laboral',
    description:
      'Tuvo insomnio esta semana y glucemia capilar de 104 mg/dL tras desayunar café dulce; hemoglobina glicosilada en 5.2%.',
    signals: ['HbA1c completamente normal (5.2%)', 'Ayuno no respetado', 'Sin historial previo'],
    realClass: 'negative',
    realLabel: 'Paciente sin riesgo',
    hint: 'La HbA1c refleja 3 meses reales y está en rango óptimo.',
    explanationCorrect:
      '¡Verdadero Negativo (TN)! Descartaste riesgo mirando el indicador de largo plazo.',
    explanationWrong:
      'Falso Positivo (FP): Una toma puntual sin ayuno provocó un diagnóstico erróneo.',
  },
  {
    id: 'salud-10',
    scenarioId: 'salud',
    code: 'PAC-310',
    title: 'Falta de aire leve al subir un piso',
    description:
      'Paciente mayor que atribuía su cansancio a la edad; saturación de oxígeno en 91% y ruido crepitante basal.',
    signals: ['Saturación 91% (baja)', 'Crepitantes en auscultación', 'Disnea de esfuerzo'],
    realClass: 'positive',
    realLabel: 'Paciente con riesgo',
    hint: 'Saturación en 91% requiere atención médica aunque el paciente minimice el síntoma.',
    explanationCorrect:
      '¡Verdadero Positivo (TP)! Identificaste hipoxia temprana clave para su cuidado.',
    explanationWrong:
      'Falso Negativo (FN): Normalizar el síntoma dejó sin atención a un paciente con baja oxigenación.',
  },
];

const ECOMMERCE_CASES: CaseItem[] = [
  {
    id: 'eco-1',
    scenarioId: 'ecommerce',
    code: 'CART-401',
    title: 'Inactividad en pantalla de costo de envío',
    description:
      'Agregó 3 productos, vio que el envío costaba $18 USD y lleva 4 minutos sin mover el cursor ni ingresar tarjeta.',
    signals: ['Sorpresa por costo de envío', '4 min detenido en Checkout', 'Movió cursor hacia cerrar pestaña'],
    realClass: 'positive',
    realLabel: 'Abandonará la compra',
    hint: 'El costo de envío inesperado y la pausa larga son la causa #1 de abandono.',
    explanationCorrect:
      '¡Verdadero Positivo (TP)! Detectaste el abandono inminente para activar un rescate oportuno.',
    explanationWrong:
      'Falso Negativo (FN): El usuario cerró la tienda molesto por el envío sin recibir ayuda.',
  },
  {
    id: 'eco-2',
    scenarioId: 'ecommerce',
    code: 'CART-402',
    title: 'Comprador recurrente con pago en 1 clic',
    description:
      'Inició sesión con su cuenta verificada, seleccionó su dirección guardada y ya abrió el botón de pago express.',
    signals: ['Cliente frecuente', 'Dirección y tarjeta guardadas', 'Flujo rápido en 40 seg'],
    realClass: 'negative',
    realLabel: 'Completará la compra',
    hint: 'Cliente registrado con método express avanza directo hacia la confirmación.',
    explanationCorrect:
      '¡Verdadero Negativo (TN)! No regalaste cupones innecesarios a quien ya iba a pagar.',
    explanationWrong:
      'Falso Positivo (FP): Ofreciste un descuento de rescate a un comprador seguro, perdiendo margen.',
  },
  {
    id: 'eco-3',
    scenarioId: 'ecommerce',
    code: 'CART-403',
    title: 'Dos intentos fallidos con cupón inválido',
    description:
      'Probó dos códigos promocionales expirados, recibió error y retrocedió del resumen de pago al carrito.',
    signals: ['Cupones rechazados', 'Retroceso en embudo', 'Alta sensibilidad al precio'],
    realClass: 'positive',
    realLabel: 'Abandonará la compra',
    hint: 'Retroceder tras un cupón inválido casi siempre termina en abandono.',
    explanationCorrect:
      '¡Verdadero Positivo (TP)! Anticipaste la salida por frustración con el cupón.',
    explanationWrong:
      'Falso Negativo (FN): El cliente se fue a buscar otra tienda al no validar su descuento.',
  },
  {
    id: 'eco-4',
    scenarioId: 'ecommerce',
    code: 'CART-404',
    title: 'Pedido de reposición mensual habitual',
    description:
      'Añadió sus cápsulas de café de todos los meses y eligió envío estándar gratuito por superar el mínimo.',
    signals: ['Recompra exacta', 'Envío gratuito alcanzado', 'Sin fricción en pasos'],
    realClass: 'negative',
    realLabel: 'Completará la compra',
    hint: 'Recompra rutinaria con envío gratis desbloqueado.',
    explanationCorrect:
      '¡Verdadero Negativo (TN)! Predijiste bien que completaría su pedido habitual.',
    explanationWrong:
      'Falso Positivo (FP): Diste incentivo extra en una compra recurrente ya asegurada.',
  },
  {
    id: 'eco-5',
    scenarioId: 'ecommerce',
    code: 'CART-405',
    title: 'Formulario obligatorio largo desde móvil',
    description:
      'Navega desde celular sin cuenta, lleva 3 errores de validación en el formulario de dirección y no avanza.',
    signals: ['Fricción alta en móvil', 'Errores repetidos de formulario', 'Registro obligatorio'],
    realClass: 'positive',
    realLabel: 'Abandonará la compra',
    hint: 'Los errores repetidos en formularios móviles disparan el abandono inmediato.',
    explanationCorrect:
      '¡Verdadero Positivo (TP)! Captaste la fricción crítica en el dispositivo móvil.',
    explanationWrong:
      'Falso Negativo (FN): El usuario abandonó frustrado por el formulario.',
  },
  {
    id: 'eco-6',
    scenarioId: 'ecommerce',
    code: 'CART-406',
    title: 'Compra con tarjeta regalo cargada',
    description:
      'Aplicó un saldo de tarjeta regalo que cubre el 100% del carrito y avanza hacia confirmar envío.',
    signals: ['Saldo gift card cubre total', 'Sin fricción de pago', 'Dirección completada'],
    realClass: 'negative',
    realLabel: 'Completará la compra',
    hint: 'Con saldo precargado cubriendo el 100%, la conversión es casi segura.',
    explanationCorrect:
      '¡Verdadero Negativo (TN)! Acertaste: completó su pedido sin necesitar incentivos.',
    explanationWrong:
      'Falso Positivo (FP): Predijiste abandono pese a tener la compra pagada con saldo regalo.',
  },
  {
    id: 'eco-7',
    scenarioId: 'ecommerce',
    code: 'CART-407',
    title: 'Pausa larga para buscar tarjeta física',
    description:
      'Cliente frecuente estuvo 2 minutos quieto en pantalla de tarjeta, pero acaba de escribir los primeros 8 dígitos.',
    signals: ['Cliente con 6 compras previas', 'Comenzó a teclear tarjeta', 'Envío gratis activo'],
    realClass: 'negative',
    realLabel: 'Completará la compra',
    hint: 'Ya empezó a ingresar los números de su tarjeta.',
    explanationCorrect:
      '¡Verdadero Negativo (TN)! Entendiste que la pausa era solo para buscar su billetera.',
    explanationWrong:
      'Falso Positivo (FP): Interrumpiste con un pop-up de descuento cuando ya estaba pagando.',
  },
  {
    id: 'eco-8',
    scenarioId: 'ecommerce',
    code: 'CART-408',
    title: 'Comparador activo en varias pestañas',
    description:
      'Llenó el carrito con 2 auriculares, copió el nombre del modelo al portapapeles y abrió pestañas externas.',
    signals: ['Copió título del producto', 'Cambio repetido de pestañas', 'No inició checkout'],
    realClass: 'positive',
    realLabel: 'Abandonará la compra',
    hint: 'Copiar el nombre del producto suele significar que está comparando precios afuera.',
    explanationCorrect:
      '¡Verdadero Positivo (TP)! Identificaste que estaba comparando precios en otra tienda.',
    explanationWrong:
      'Falso Negativo (FN): Compró en la competencia porque no detectaste su comparación.',
  },
  {
    id: 'eco-9',
    scenarioId: 'ecommerce',
    code: 'CART-409',
    title: 'Usuario revisando políticas de devolución',
    description:
      'Antes de pagar unas zapatillas abrió la pestaña de cambios de talla; regresó al carrito y eligió su número.',
    signals: ['Consultó garantía de cambios', 'Volvió al flujo de pago', 'Seleccionó envío express'],
    realClass: 'negative',
    realLabel: 'Completará la compra',
    hint: 'Consultar cambios y volver a elegir talla muestra decisión de compra.',
    explanationCorrect:
      '¡Verdadero Negativo (TN)! Supiste diferenciar una duda informativa de un abandono.',
    explanationWrong:
      'Falso Positivo (FP): Confundiste verificar la talla con intención de abandonar.',
  },
  {
    id: 'eco-10',
    scenarioId: 'ecommerce',
    code: 'CART-410',
    title: 'Fecha de entrega posterior al evento',
    description:
      'Buscó "vestido entrega rápida", vio en el último paso que llegaría en 6 días y regresó al catálogo.',
    signals: ['Entrega estimada tardía', 'Regresó del checkout', 'Quitó artículo del carrito'],
    realClass: 'positive',
    realLabel: 'Abandonará la compra',
    hint: 'Quitar el artículo tras ver el plazo de entrega confirma abandono inminente.',
    explanationCorrect:
      '¡Verdadero Positivo (TP)! Detectaste que el plazo de entrega bloqueó la compra.',
    explanationWrong:
      'Falso Negativo (FN): Salió de la tienda al ver la fecha sin ver opción de retiro en tienda.',
  },
];

const SCENARIO_POOLS: Record<ScenarioId, CaseItem[]> = {
  banca: BANCA_CASES,
  marketing: MARKETING_CASES,
  salud: SALUD_CASES,
  ecommerce: ECOMMERCE_CASES,
};

export function getCasesForRun(
  scenarioId: ScenarioId,
  levelId: 'nivel1' | 'nivel2' | 'nivel3' | 'final'
): CaseItem[] {
  const pool = SCENARIO_POOLS[scenarioId];
  if (levelId === 'nivel1') {
    return pool.slice(0, 6);
  }
  if (levelId === 'nivel2') {
    return pool.slice(0, 8);
  }
  if (levelId === 'nivel3') {
    return pool.slice(0, 10);
  }

  // Desafío Final: mezcla equilibrada y retadora (10 casos de los 4 escenarios, priorizando casos límite)
  return [
    BANCA_CASES[6],
    BANCA_CASES[7],
    BANCA_CASES[9],
    MARKETING_CASES[6],
    MARKETING_CASES[7],
    MARKETING_CASES[8],
    SALUD_CASES[6],
    SALUD_CASES[7],
    ECOMMERCE_CASES[6],
    ECOMMERCE_CASES[7],
  ];
}
