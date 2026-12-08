import type { ReactNode } from 'react'
import type { IdDaSecao } from '../config/secoes'
import type { Meta } from '../dados/tipos'
import { metasComAlteracao, metasSemEvidencia, semJustificativa } from '../lib/metas'
import { Icone } from './Icone'

interface Props {
  metas: Meta[]
  /** As seções de pendências (alterações e evidências). */
  children: ReactNode
}

/**
 * Moldura de destaque do modo interno: resume o que precisa de ação da
 * equipe e envolve as seções de pendências, logo depois da visão geral.
 */
export function BlocoDePendencias({ metas, children }: Props) {
  const semJustificar = metas.filter(semJustificativa).length
  const alteradas = metasComAlteracao(metas).length
  const semEvidencia = metasSemEvidencia(metas).length
  const temPendencia = semJustificar + semEvidencia > 0

  return (
    <div
      role="group"
      aria-label="Pendências desta execução"
      className={`overflow-hidden rounded-2xl border-2 ${
        temPendencia ? 'border-amarelo bg-pendencia-fundo' : 'border-verde bg-alcancada-fundo'
      }`}
    >
      <div className={`flex items-center gap-3 px-4 py-4 sm:px-6 ${temPendencia ? 'bg-amarelo' : 'bg-verde text-white'}`}>
        <Icone nome={temPendencia ? 'alerta' : 'check'} className="size-8" />
        <div>
          <p className="font-titulo text-xl font-extrabold sm:text-2xl">
            {temPendencia ? 'Pendências desta execução' : 'Sem pendências nesta execução'}
          </p>
          <p className="text-sm font-medium">
            {temPendencia
              ? 'Itens que precisam de ação da equipe.'
              : 'Todas as alterações estão justificadas e todas as metas têm evidência.'}
          </p>
        </div>
      </div>

      <div className="space-y-10 p-4 sm:p-6">
        <ul className="grid gap-3 sm:grid-cols-3">
          <Contador valor={semJustificar} rotulo="sem justificativa" destino="alteracoes" pendencia />
          <Contador valor={semEvidencia} rotulo="sem link de evidência" destino="evidencias" pendencia />
          <Contador valor={alteradas} rotulo="alteradas ou não alcançadas" destino="alteracoes" />
        </ul>
        {children}
      </div>
    </div>
  )
}

interface PropsDoContador {
  valor: number
  rotulo: string
  destino: IdDaSecao
  /** Quando verdadeiro, um valor acima de zero é algo a resolver. */
  pendencia?: boolean
}

function Contador({ valor, rotulo, destino, pendencia = false }: PropsDoContador) {
  const emAberto = pendencia && valor > 0
  return (
    <li>
      <a
        href={`#${destino}`}
        className={`flex h-full items-center gap-4 rounded-xl bg-superficie p-4 ${
          emAberto ? 'border-2 border-laranja' : 'border border-borda'
        }`}
      >
        <span className="text-5xl font-semibold">{valor}</span>
        <span className="font-medium">
          {valor === 1 ? 'meta' : 'metas'} {rotulo}
          {pendencia && (
            <span className="mt-1 flex items-center gap-1.5 text-sm text-tinta-suave">
              <Icone nome={emAberto ? 'alerta' : 'check'} className={`size-4 ${emAberto ? 'text-alterada' : 'text-alcancada'}`} />
              {emAberto ? 'Resolver' : 'Em dia'}
            </span>
          )}
        </span>
      </a>
    </li>
  )
}
