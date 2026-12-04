/** Deixa o texto comparável: sem acentos, em minúsculas e sem espaços sobrando. */
export function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
}

/** Diz se o nome está na lista, comparando de forma normalizada. */
export function estaNaLista(nome: string, lista: readonly string[]): boolean {
  const alvo = normalizar(nome)
  return lista.some((item) => normalizar(item) === alvo)
}
