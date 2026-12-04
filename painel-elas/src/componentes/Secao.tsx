import type { ReactNode } from 'react'
import { tituloDaSecao } from '../config/secoes'
import type { IdDaSecao } from '../config/secoes'

interface Props {
  id: IdDaSecao
  descricao?: ReactNode
  /** Marca a seção como exclusiva do modo interno. */
  restrita?: boolean
  children: ReactNode
}

export function Secao({ id, descricao, restrita = false, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-16">
      <div className="mb-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h2 id={`${id}-titulo`} className="text-xl font-bold sm:text-2xl">
            {tituloDaSecao(id)}
          </h2>
          {restrita && (
            <span className="rounded-full border border-borda px-2 py-0.5 text-xs font-medium text-tinta-suave">
              Uso interno
            </span>
          )}
        </div>
        {descricao && <p className="mt-1 text-tinta-suave">{descricao}</p>}
      </div>
      {children}
    </section>
  )
}

/** Caixa branca padrão do painel. */
export function Cartao({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-borda bg-superficie ${className}`}>{children}</div>
}

export function EstadoVazio({ children }: { children: ReactNode }) {
  return <Cartao className="p-6 text-center text-tinta-suave">{children}</Cartao>
}
