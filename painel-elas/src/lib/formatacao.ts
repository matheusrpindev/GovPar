const numero = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 })

/** 2500 -> "2.500". Vazio vira travessão. */
export function formatarNumero(valor: number | null): string {
  return valor === null ? '—' : numero.format(valor)
}

export function formatarPercentual(valor: number | null): string {
  return valor === null ? '—' : `${numero.format(valor)}%`
}

function partesDaData(iso: string): [string, string, string] {
  const [ano = '', mes = '', dia = ''] = iso.split('-')
  return [ano, mes, dia]
}

/** "2026-11-30" -> "30/11/2026". Não usa Date, para não sofrer com fuso horário. */
export function formatarData(iso: string): string {
  const [ano, mes, dia] = partesDaData(iso)
  return `${dia}/${mes}/${ano}`
}

/** "2026-11-30" -> "30/11". */
export function formatarDiaMes(iso: string): string {
  const [, mes, dia] = partesDaData(iso)
  return `${dia}/${mes}`
}
