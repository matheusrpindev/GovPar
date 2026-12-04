import { useEffect, useState } from 'react'

export type Carga<T> =
  | { estado: 'carregando'; dados?: T }
  | { estado: 'pronto'; dados: T }
  | { estado: 'erro'; mensagem: string; dados?: undefined }

type Resultado<T> = { chave: string; dados: T } | { chave: string; mensagem: string }

/**
 * Executa uma função assíncrona e acompanha o resultado.
 * `chave` identifica a consulta: quando muda, a função roda de novo.
 * Enquanto a nova consulta carrega, os dados anteriores continuam
 * disponíveis, para a tela não piscar.
 */
export function useAssincrono<T>(chave: string, buscar: () => Promise<T>): Carga<T> {
  const [resultado, setResultado] = useState<Resultado<T>>()

  useEffect(() => {
    let cancelado = false
    buscar().then(
      (dados) => {
        if (!cancelado) setResultado({ chave, dados })
      },
      (erro: unknown) => {
        if (!cancelado) setResultado({ chave, mensagem: erro instanceof Error ? erro.message : String(erro) })
      },
    )
    return () => {
      cancelado = true
    }
    // `buscar` é recriada a cada renderização; quem define a consulta é a `chave`.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [chave])

  if (resultado?.chave !== chave) {
    return { estado: 'carregando', dados: resultado && 'dados' in resultado ? resultado.dados : undefined }
  }
  if ('mensagem' in resultado) return { estado: 'erro', mensagem: resultado.mensagem }
  return { estado: 'pronto', dados: resultado.dados }
}
