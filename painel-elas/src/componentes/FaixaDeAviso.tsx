import type { Modo } from '../config/modo'
import { Icone } from './Icone'

/** Faixa fixa no topo enquanto o painel usa dados de exemplo. */
export function FaixaDeAviso({ modo }: { modo: Modo }) {
  return (
    <div role="note" className="sticky top-0 z-20 bg-amarelo text-tinta">
      <p className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-2 text-center text-sm font-medium">
        <Icone nome="info" />
        <span>
          <strong className="font-bold">Dados de exemplo.</strong> Os valores são fictícios e servem só para
          demonstração.
          {modo === 'interno' && ' Protótipo da visão interna, ainda sem login.'}
        </span>
      </p>
    </div>
  )
}
