/**
 * Modo do painel: decide quais seções e quais dados aparecem.
 *
 * - "publico": só indicadores de impacto, sem login.
 * - "interno": todos os indicadores, inclusive os sensíveis.
 *
 * O valor vem de VITE_MODO e é fixado no build. Qualquer valor ausente ou
 * inválido cai em "publico", que é o modo mais restrito.
 */
export type Modo = 'publico' | 'interno'

export const MODO_PADRAO: Modo = 'publico'

export function lerModo(valor: string | undefined): Modo {
  if (valor === 'publico' || valor === 'interno') return valor
  if (valor) {
    console.warn(`VITE_MODO="${valor}" não é válido; usando "${MODO_PADRAO}".`)
  }
  return MODO_PADRAO
}

export const MODO: Modo = lerModo(import.meta.env.VITE_MODO)
