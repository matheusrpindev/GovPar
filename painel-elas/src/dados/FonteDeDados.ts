import type { Execucao, Meta, RegistroSemanal } from './tipos'

/**
 * Contrato único de leitura de dados do painel.
 *
 * As telas só conhecem esta interface. Para trocar a origem dos dados basta
 * criar outra implementação e registrá-la em `fonte.ts`.
 * Tudo é assíncrono para que a troca por uma chamada de rede não mude as telas.
 */
export interface FonteDeDados {
  /** "exemplo" liga a faixa de aviso no topo do painel. */
  readonly tipo: 'exemplo' | 'planilha'
  listarExecucoes(): Promise<Execucao[]>
  listarMetas(execucao: string): Promise<Meta[]>
  listarSemanal(execucao: string): Promise<RegistroSemanal[]>
}
