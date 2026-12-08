import type { Meta, Situacao } from '../dados/tipos'
import { urlSegura } from './url'

export const ROTULO_DA_SITUACAO: Record<Situacao, string> = {
  alcancada: 'Alcançada',
  nao_alcancada: 'Não alcançada',
  alterada: 'Alterada',
  em_execucao: 'Em execução',
  a_verificar: 'A verificar',
}

/** Agrupa pela etapa, mantendo a ordem em que as etapas aparecem nos dados. */
export function agruparPorEtapa<T extends { etapa: string }>(metas: T[]): Array<[string, T[]]> {
  const grupos = new Map<string, T[]>()
  for (const meta of metas) {
    const grupo = grupos.get(meta.etapa)
    if (grupo) grupo.push(meta)
    else grupos.set(meta.etapa, [meta])
  }
  return [...grupos.entries()]
}

/** Situações que exigem justificativa. */
export function exigeJustificativa(situacao: Situacao): boolean {
  return situacao === 'alterada' || situacao === 'nao_alcancada'
}

export function semJustificativa(meta: Meta): boolean {
  return exigeJustificativa(meta.situacao) && !meta.justificativa
}

/** Metas alteradas ou não alcançadas, com as que estão sem justificativa primeiro. */
export function metasComAlteracao(metas: Meta[]): Meta[] {
  return metas
    .filter((meta) => exigeJustificativa(meta.situacao))
    .sort((a, b) => Number(semJustificativa(b)) - Number(semJustificativa(a)))
}

/** Metas sem link de evidência. Um link fora do padrão http(s) conta como pendência. */
export function metasSemEvidencia(metas: Meta[]): Meta[] {
  return metas.filter((meta) => !urlSegura(meta.evidenciaUrl))
}
