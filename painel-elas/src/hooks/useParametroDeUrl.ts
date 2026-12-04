import { useCallback, useEffect, useState } from 'react'

function ler(nome: string): string | null {
  return new URLSearchParams(window.location.search).get(nome)
}

/**
 * Guarda um valor na URL (ex.: ?execucao=Nova Iguaçu/RJ), para que o link
 * possa ser compartilhado e os botões voltar/avançar do navegador funcionem.
 */
export function useParametroDeUrl(nome: string): [string | null, (valor: string) => void] {
  const [valor, setValor] = useState(() => ler(nome))

  useEffect(() => {
    const aoNavegar = () => setValor(ler(nome))
    window.addEventListener('popstate', aoNavegar)
    return () => window.removeEventListener('popstate', aoNavegar)
  }, [nome])

  const definir = useCallback(
    (novo: string) => {
      const url = new URL(window.location.href)
      url.searchParams.set(nome, novo)
      window.history.pushState(null, '', url)
      setValor(novo)
    },
    [nome],
  )

  return [valor, definir]
}
