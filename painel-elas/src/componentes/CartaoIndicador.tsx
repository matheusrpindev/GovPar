import type { MetaPublica } from '../dados/tipos'
import { formatarNumero } from '../lib/formatacao'
import { calcularProgresso } from '../lib/progresso'
import { BarraDeProgresso } from './BarraDeProgresso'
import { Cartao } from './Secao'

/** Cartão da visão geral: realizado em destaque, previsto e percentual. */
export function CartaoIndicador({ meta }: { meta: MetaPublica }) {
  const progresso = calcularProgresso(meta.previsto, meta.realizado)
  return (
    <Cartao className="flex h-full flex-col p-4 sm:p-5">
      <h3 className="font-texto text-sm font-medium text-tinta-suave">{meta.indicador}</h3>
      <p className="mt-2 text-3xl font-semibold sm:text-4xl">{formatarNumero(meta.realizado)}</p>
      <p className="mt-1 mb-4 text-sm text-tinta-suave">
        Previsto: <span className="font-medium text-tinta">{formatarNumero(meta.previsto)}</span> {meta.unidade}
        {meta.realizado === null && ' · ainda sem registro'}
      </p>
      <div className="mt-auto">
        <BarraDeProgresso progresso={progresso} rotulo={`${meta.indicador}: realizado em relação ao previsto`} />
      </div>
    </Cartao>
  )
}
