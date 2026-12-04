import type { RegistroSemanal } from '../dados/tipos'

/** Nomes dos indicadores semanais, na ordem em que aparecem nos dados. */
export function indicadoresSemanais(registros: RegistroSemanal[]): string[] {
  return [...new Set(registros.map((registro) => registro.indicador))]
}

/** Registros de um indicador, da semana mais antiga para a mais recente. */
export function serieDoIndicador(registros: RegistroSemanal[], indicador: string): RegistroSemanal[] {
  return registros
    .filter((registro) => registro.indicador === indicador)
    .sort((a, b) => a.semana.localeCompare(b.semana))
}

/** Indicadores com "(%)" no nome são percentuais, de 0 a 100. */
export function ehPercentual(indicador: string): boolean {
  return indicador.includes('(%)')
}
