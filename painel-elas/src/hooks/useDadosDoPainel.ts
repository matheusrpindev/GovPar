import { MODO } from '../config/modo'
import { fonte } from '../dados/fonte'
import type { DadosDoPainel, Execucao } from '../dados/tipos'
import { prepararParaModo } from '../lib/visibilidade'
import { useAssincrono } from './useAssincrono'
import type { Carga } from './useAssincrono'

export function useExecucoes(): Carga<Execucao[]> {
  return useAssincrono('execucoes', () => fonte.listarExecucoes())
}

/** Metas e série semanal de uma execução, já filtradas pelo modo do painel. */
export function useDadosDaExecucao(execucao: string | undefined): Carga<DadosDoPainel | null> {
  return useAssincrono(`execucao:${execucao ?? ''}`, async () => {
    if (!execucao) return null
    const [metas, semanal] = await Promise.all([fonte.listarMetas(execucao), fonte.listarSemanal(execucao)])
    return prepararParaModo(MODO, metas, semanal)
  })
}
