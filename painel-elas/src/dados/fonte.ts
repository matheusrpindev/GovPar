import type { FonteDeDados } from './FonteDeDados'
import { criarFonteExemplo } from './fonteExemplo'
import { criarFontePlanilha } from './fontePlanilha'

/**
 * Ponto único que escolhe a fonte de dados, a partir de VITE_FONTE_DADOS.
 * Nenhuma tela importa uma fonte específica: todas usam `fonte` daqui.
 */
function criarFonte(tipo: string | undefined): FonteDeDados {
  switch (tipo) {
    case undefined:
    case '':
    case 'exemplo':
      return criarFonteExemplo()
    case 'planilha':
      return criarFontePlanilha()
    default:
      throw new Error(`VITE_FONTE_DADOS="${tipo}" não é válido. Use "exemplo" ou "planilha".`)
  }
}

export const fonte: FonteDeDados = criarFonte(import.meta.env.VITE_FONTE_DADOS)
