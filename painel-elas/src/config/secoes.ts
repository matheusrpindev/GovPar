import type { Modo } from './modo'

/**
 * Seções do painel, na ordem da navegação, e em quais modos cada uma aparece.
 * Para mostrar ou esconder uma seção em um modo, altere só a lista `modos`.
 */
export const SECOES = [
  { id: 'visao-geral', titulo: 'Visão geral', modos: ['publico', 'interno'] },
  { id: 'alteracoes', titulo: 'Alterações e justificativas', modos: ['interno'] },
  { id: 'evidencias', titulo: 'Evidências pendentes', modos: ['interno'] },
  { id: 'previsto-realizado', titulo: 'Previsto x realizado', modos: ['publico', 'interno'] },
  { id: 'evolucao-semanal', titulo: 'Evolução semanal', modos: ['publico', 'interno'] },
] as const satisfies ReadonlyArray<{ id: string; titulo: string; modos: readonly Modo[] }>

export type IdDaSecao = (typeof SECOES)[number]['id']

export function secoesVisiveis(modo: Modo) {
  return SECOES.filter((secao) => (secao.modos as readonly Modo[]).includes(modo))
}

export function secaoVisivel(id: IdDaSecao, modo: Modo): boolean {
  return secoesVisiveis(modo).some((secao) => secao.id === id)
}

export function tituloDaSecao(id: IdDaSecao): string {
  return SECOES.find((secao) => secao.id === id)?.titulo ?? ''
}
