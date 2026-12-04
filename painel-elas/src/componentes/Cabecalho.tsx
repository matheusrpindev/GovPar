import type { ReactNode } from 'react'
import logoGovPar from '../assets/marca/govpar-negativo.svg'
import type { Modo } from '../config/modo'
import { formatarData } from '../lib/formatacao'

interface Props {
  modo: Modo
  /** Data ISO da última atualização da execução selecionada. */
  atualizadoEm?: string
  /** Seletor de execução. */
  children?: ReactNode
}

export function Cabecalho({ modo, atualizadoEm, children }: Props) {
  return (
    <header className="relative overflow-hidden bg-marca text-white">
      <div aria-hidden="true" className="reticula pointer-events-none absolute inset-y-0 right-0 w-2/3" />
      <div className="relative mx-auto max-w-6xl px-4 pt-6 pb-7 sm:px-6 sm:pt-8">
        {/* O logo oficial não é alterado; o respiro em volta segue a área de proteção do manual. */}
        <img src={logoGovPar} alt="GovPar – Instituto Governos & Parcerias" className="h-9 w-auto sm:h-10" />

        <div className="mt-7 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium tracking-wide text-sobre-marca-suave uppercase">
              Painel de indicadores{modo === 'interno' && ' · visão interna'}
            </p>
            <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">Elas no Comando</h1>
            <p className="mt-2 max-w-xl text-sobre-marca-suave">
              Programa de empreendedorismo feminino. Compare o previsto no plano de trabalho com o realizado em
              cada execução.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:items-end">
            {children}
            <p className="text-sm text-sobre-marca-suave">
              Atualizado em{' '}
              <time dateTime={atualizadoEm} className="font-medium text-white">
                {atualizadoEm ? formatarData(atualizadoEm) : '—'}
              </time>
            </p>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="h-1 bg-amarelo" />
      <div aria-hidden="true" className="h-1 bg-verde" />
    </header>
  )
}
