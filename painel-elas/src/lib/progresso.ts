export interface Progresso {
  /** Percentual real (pode passar de 100). `null` quando falta previsto ou realizado. */
  percentual: number | null
  /** Largura da barra, de 0 a 100. */
  largura: number
}

/** Compara o realizado com o previsto. A barra nunca passa de 100%. */
export function calcularProgresso(previsto: number | null, realizado: number | null): Progresso {
  if (previsto === null || realizado === null || previsto <= 0) {
    return { percentual: null, largura: 0 }
  }
  const percentual = Math.round((realizado / previsto) * 100)
  return { percentual, largura: Math.min(Math.max(percentual, 0), 100) }
}
