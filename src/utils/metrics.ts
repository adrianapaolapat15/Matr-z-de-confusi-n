import {
  ClassPolarity,
  ClassificationRecord,
  MatrixCounts,
  MatrixQuadrant,
  MetricsSummary,
  MetricValue,
} from '../types/game';

export function determineQuadrant(
  realClass: ClassPolarity,
  predictedClass: ClassPolarity
): MatrixQuadrant {
  if (realClass === 'positive' && predictedClass === 'positive') return 'TP';
  if (realClass === 'negative' && predictedClass === 'positive') return 'FP';
  if (realClass === 'negative' && predictedClass === 'negative') return 'TN';
  return 'FN';
}

export function isCorrectQuadrant(quadrant: MatrixQuadrant): boolean {
  return quadrant === 'TP' || quadrant === 'TN';
}

export function formatPct(val: number): string {
  return `${(val * 100).toFixed(1)}%`;
}

function makeDefinedMetric(value: number, numerator: number, denominator: number): MetricValue {
  return {
    value,
    formatted: formatPct(value),
    isDefined: true,
    numerator,
    denominator,
  };
}

function makeUndefinedMetric(reason: string, numerator: number, denominator: number): MetricValue {
  return {
    value: null,
    formatted: 'No definida',
    isDefined: false,
    undefinedReason: reason,
    numerator,
    denominator,
  };
}

export function calculateMetrics(counts: MatrixCounts): MetricsSummary {
  const { TP, FP, TN, FN } = counts;
  const total = TP + FP + TN + FN;
  const correctTotal = TP + TN;
  const errorTotal = FP + FN;

  const accuracy: MetricValue =
    total === 0
      ? makeUndefinedMetric('Aún no hay casos clasificados (denominador = 0).', 0, 0)
      : makeDefinedMetric(correctTotal / total, correctTotal, total);

  const oer: MetricValue =
    total === 0
      ? makeUndefinedMetric('Aún no hay casos clasificados (denominador = 0).', 0, 0)
      : makeDefinedMetric(errorTotal / total, errorTotal, total);

  const precDenom = TP + FP;
  const precision: MetricValue =
    precDenom === 0
      ? makeUndefinedMetric(
          'No definida porque TP + FP = 0 (el modelo no predijo ningún caso positivo).',
          TP,
          0
        )
      : makeDefinedMetric(TP / precDenom, TP, precDenom);

  const recDenom = TP + FN;
  const recall: MetricValue =
    recDenom === 0
      ? makeUndefinedMetric(
          'No definida porque TP + FN = 0 (no hubo casos realmente positivos).',
          TP,
          0
        )
      : makeDefinedMetric(TP / recDenom, TP, recDenom);

  let f1Score: MetricValue;
  if (!precision.isDefined || !recall.isDefined) {
    f1Score = makeUndefinedMetric(
      'No definida porque Precision o Recall no están definidas.',
      0,
      0
    );
  } else {
    const p = precision.value ?? 0;
    const r = recall.value ?? 0;
    if (p + r === 0) {
      f1Score = makeUndefinedMetric(
        'No definida porque Precision + Recall = 0 (denominador = 0).',
        0,
        0
      );
    } else {
      const f1Val = (2 * p * r) / (p + r);
      f1Score = {
        value: f1Val,
        formatted: formatPct(f1Val),
        isDefined: true,
        numerator: 2 * p * r,
        denominator: p + r,
      };
    }
  }

  // Interpretación automática (Precision vs Recall)
  let interpretationTitle = 'Sin datos suficientes';
  let interpretationBody =
    'Clasifica los casos del reto para generar un diagnóstico automático de tu modelo.';

  if (total > 0) {
    if (!precision.isDefined && !recall.isDefined) {
      interpretationTitle = 'Sin predicciones ni casos positivos';
      interpretationBody =
        'No se registraron casos positivos reales ni predicciones positivas; el modelo solo evaluó negativos.';
    } else if (!precision.isDefined) {
      interpretationTitle = 'El modelo nunca predijo Positivo';
      interpretationBody =
        'Como no realizaste ninguna predicción positiva (TP + FP = 0), la Precisión no está definida y el Recall es 0%. Incluso si la Accuracy parece alta, el modelo no detectó la clase positiva.';
    } else if (!recall.isDefined) {
      interpretationTitle = 'Sin casos reales positivos en la muestra';
      interpretationBody =
        'No hubo casos realmente positivos en este conjunto, por lo que el Recall no puede calcularse.';
    } else {
      const p = precision.value ?? 0;
      const r = recall.value ?? 0;

      if (p >= 0.75 && r >= 0.75) {
        interpretationTitle = 'Alta precisión y alto recall: desempeño equilibrado';
        interpretationBody =
          'El modelo identifica muy bien los casos positivos reales sin generar demasiadas falsas alarmas. Es confiable tanto cuando alerta como cuando descarta.';
      } else if (p >= 0.75 && r < 0.75) {
        interpretationTitle = 'Alta precisión y bajo recall: modelo conservador';
        interpretationBody =
          'Cuando el modelo predice positivo suele acertar, pero deja escapar varios casos positivos reales (Falsos Negativos). Conviene revisar los criterios de alerta.';
      } else if (p < 0.75 && r >= 0.75) {
        interpretationTitle = 'Baja precisión y alto recall: modelo muy sensible';
        interpretationBody =
          'El modelo detecta casi todos los casos positivos reales, pero genera varias falsas alarmas (Falsos Positivos) sobre casos negativos.';
      } else {
        interpretationTitle = 'Baja precisión y bajo recall: requiere calibración';
        interpretationBody =
          'El modelo comete errores frecuentes tanto en falsas alarmas (FP) como en omisiones (FN). Analiza qué señales distinguen mejor ambas clases.';
      }
    }
  }

  return {
    total,
    correctTotal,
    errorTotal,
    accuracy,
    precision,
    recall,
    f1Score,
    oer,
    interpretationTitle,
    interpretationBody,
  };
}

export function generatePersonalizedFeedback(records: ClassificationRecord[]): string[] {
  if (records.length === 0) return [];
  const fpRecords = records.filter((r) => r.quadrant === 'FP');
  const fnRecords = records.filter((r) => r.quadrant === 'FN');
  const tpCount = records.filter((r) => r.quadrant === 'TP').length;
  const tnCount = records.filter((r) => r.quadrant === 'TN').length;

  const tips: string[] = [];

  if (fpRecords.length === 0 && fnRecords.length === 0) {
    tips.push(
      `Excelente criterio: lograste ${tpCount} Verdaderos Positivos y ${tnCount} Verdaderos Negativos sin ningún error de clasificación.`
    );
    return tips;
  }

  if (fpRecords.length > 0) {
    tips.push(
      `Generaste ${fpRecords.length} Falso${fpRecords.length > 1 ? 's' : ''} Positivo${fpRecords.length > 1 ? 's' : ''} (FP): clasificaste como positivos casos que en realidad eran negativos (por ejemplo, "${fpRecords[0].caseItem.title}"). En estos casos conviene verificar señales de respaldo antes de activar una alerta.`
    );
  }

  if (fnRecords.length > 0) {
    tips.push(
      `Cometiste ${fnRecords.length} Falso${fnRecords.length > 1 ? 's' : ''} Negativo${fnRecords.length > 1 ? 's' : ''} (FN): dejaste pasar casos que sí eran positivos (como "${fnRecords[0].caseItem.title}"). Presta especial atención a los indicadores sutiles de riesgo para no perder sensibilidad (Recall).`
    );
  }

  if (fpRecords.length > fnRecords.length) {
    tips.push(
      'Tendencia detectada: fuiste más propenso a las falsas alarmas (FP) que a las omisiones. Reducir los FP elevará directamente tu Precisión.'
    );
  } else if (fnRecords.length > fpRecords.length) {
    tips.push(
      'Tendencia detectada: dejaste escapar más casos positivos (FN) de los que sobre-alertaste. Detectar esos casos elevará directamente tu Recall.'
    );
  } else {
    tips.push(
      'Balance de errores: tuviste la misma cantidad de falsas alarmas (FP) y omisiones (FN). Practica identificar las señales clave de cada escenario.'
    );
  }

  return tips;
}
