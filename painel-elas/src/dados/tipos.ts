/** Tipos que espelham as duas abas da planilha, mais a lista de execuções. */

export const SITUACOES = [
  'alcancada',
  'nao_alcancada',
  'alterada',
  'em_execucao',
  'a_verificar',
] as const

export type Situacao = (typeof SITUACOES)[number]

/** Uma linha da aba de metas (previsto x realizado). */
export interface Meta {
  /** Ex.: "Nova Iguaçu/RJ" */
  execucao: string
  /** Ex.: "Mentoria" */
  etapa: string
  /** Ex.: "Mentoria individual" */
  indicador: string
  previsto: number | null
  realizado: number | null
  /** Ex.: "mulheres", "planos", "%" */
  unidade: string
  situacao: Situacao
  /** Data máxima de execução da meta, em ISO (AAAA-MM-DD). */
  dataLimite?: string
  /** Obrigatória quando a situação é "alterada" ou "nao_alcancada". */
  justificativa?: string
  /** Referência ao aval do financiador. */
  anuencia?: string
  evidenciaUrl?: string
}

/** Uma linha da aba de acompanhamento semanal. */
export interface RegistroSemanal {
  execucao: string
  /** Data ISO (AAAA-MM-DD) da segunda-feira da semana. */
  semana: string
  /** Ex.: "Cursistas ativas", "Frequência média (%)" */
  indicador: string
  valor: number
}

/** Uma execução do programa (uma cidade). */
export interface Execucao {
  nome: string
  /** Data ISO (AAAA-MM-DD) da última atualização dos dados. */
  atualizadoEm: string
}

/** Campos que nunca saem no modo público. */
export type CampoSensivel = 'situacao' | 'dataLimite' | 'justificativa' | 'anuencia' | 'evidenciaUrl'

/** A meta como aparece no modo público: só os números. */
export type MetaPublica = Omit<Meta, CampoSensivel>

/** O que o painel recebe para desenhar uma execução, já filtrado pelo modo. */
export type DadosDoPainel =
  | { modo: 'publico'; metas: MetaPublica[]; semanal: RegistroSemanal[] }
  | { modo: 'interno'; metas: Meta[]; semanal: RegistroSemanal[] }
