/**
 * Só aceita links http(s). Os links vêm da planilha, então qualquer outro
 * formato (como "javascript:") é descartado antes de virar um link clicável.
 */
export function urlSegura(url: string | undefined): string | undefined {
  if (!url) return undefined
  try {
    const { protocol } = new URL(url)
    return protocol === 'https:' || protocol === 'http:' ? url : undefined
  } catch {
    return undefined
  }
}
