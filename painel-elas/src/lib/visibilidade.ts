import { METAS_PUBLICAS, SEMANAIS_PUBLICOS } from '../config/indicadores'
import type { Modo } from '../config/modo'
import type { DadosDoPainel, Meta, MetaPublica, RegistroSemanal } from '../dados/tipos'
import { estaNaLista } from './texto'

/**
 * Aplica o modo aos dados de uma execução.
 *
 * No modo público, ficam só os indicadores liberados e os campos sensíveis
 * (situação, data máxima, justificativa, anuência e evidência) são removidos.
 *
 * IMPORTANTE: com a planilha real, esta função precisa rodar NO SERVIDOR
 * (na Netlify Function), antes de responder ao navegador. Rodando no
 * navegador, como acontece com os dados de exemplo, ela só organiza a tela:
 * quem abrir as ferramentas do navegador enxerga tudo o que foi baixado.
 */
export function prepararParaModo(modo: Modo, metas: Meta[], semanal: RegistroSemanal[]): DadosDoPainel {
  if (modo === 'interno') return { modo, metas, semanal }

  return {
    modo,
    metas: metas.filter((meta) => estaNaLista(meta.indicador, METAS_PUBLICAS)).map(paraMetaPublica),
    semanal: semanal.filter((registro) => estaNaLista(registro.indicador, SEMANAIS_PUBLICOS)),
  }
}

function paraMetaPublica(meta: Meta): MetaPublica {
  const { execucao, etapa, indicador, previsto, realizado, unidade } = meta
  return { execucao, etapa, indicador, previsto, realizado, unidade }
}
