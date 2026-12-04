import { Fragment } from 'react'
import { BarraDeProgresso } from '../componentes/BarraDeProgresso'
import { EtiquetaSituacao } from '../componentes/EtiquetaSituacao'
import { Cartao, EstadoVazio, Secao } from '../componentes/Secao'
import type { MetaPublica, Situacao } from '../dados/tipos'
import { formatarNumero } from '../lib/formatacao'
import { agruparPorEtapa } from '../lib/metas'
import { calcularProgresso } from '../lib/progresso'

/** No modo público as metas chegam sem a situação. */
type MetaDaTabela = MetaPublica & { situacao?: Situacao }

interface Props {
  metas: MetaDaTabela[]
  mostrarSituacao: boolean
}

export function PrevistoRealizado({ metas, mostrarSituacao }: Props) {
  const grupos = agruparPorEtapa(metas)

  return (
    <Secao id="previsto-realizado" descricao="Todas as metas do plano de trabalho, agrupadas por etapa.">
      {metas.length === 0 ? (
        <EstadoVazio>Nenhuma meta cadastrada para esta execução.</EstadoVazio>
      ) : (
        <>
          <TabelaDeMetas grupos={grupos} mostrarSituacao={mostrarSituacao} />
          <ListaDeMetas grupos={grupos} mostrarSituacao={mostrarSituacao} />
        </>
      )}
    </Secao>
  )
}

interface PropsDosGrupos {
  grupos: Array<[string, MetaDaTabela[]]>
  mostrarSituacao: boolean
}

function rotuloDaBarra(meta: MetaDaTabela): string {
  return `${meta.indicador}: realizado em relação ao previsto`
}

/** Telas médias e grandes: tabela. */
function TabelaDeMetas({ grupos, mostrarSituacao }: PropsDosGrupos) {
  const colunas = mostrarSituacao ? 5 : 4
  return (
    <Cartao className="hidden overflow-hidden md:block">
      <table className="w-full text-left">
        <thead className="border-b border-borda text-sm text-tinta-suave">
          <tr>
            <th scope="col" className="px-5 py-3 font-medium">Indicador</th>
            <th scope="col" className="px-3 py-3 text-right font-medium">Previsto</th>
            <th scope="col" className="px-3 py-3 text-right font-medium">Realizado</th>
            <th scope="col" className="w-1/4 px-5 py-3 font-medium">Progresso</th>
            {mostrarSituacao && <th scope="col" className="px-5 py-3 font-medium">Situação</th>}
          </tr>
        </thead>
        <tbody>
          {grupos.map(([etapa, metasDaEtapa]) => (
            <Fragment key={etapa}>
              <tr className="border-b border-borda bg-fundo">
                <th scope="colgroup" colSpan={colunas} className="px-5 py-2 font-titulo text-sm font-bold">
                  {etapa}
                </th>
              </tr>
              {metasDaEtapa.map((meta) => (
                <tr key={meta.indicador} className="border-b border-grade last:border-b-0">
                  <th scope="row" className="px-5 py-3 font-normal">
                    {meta.indicador}
                    <span className="block text-sm text-tinta-suave">{meta.unidade}</span>
                  </th>
                  <td className="px-3 py-3 text-right tabular-nums">{formatarNumero(meta.previsto)}</td>
                  <td className="px-3 py-3 text-right font-medium tabular-nums">{formatarNumero(meta.realizado)}</td>
                  <td className="px-5 py-3">
                    <BarraDeProgresso
                      progresso={calcularProgresso(meta.previsto, meta.realizado)}
                      rotulo={rotuloDaBarra(meta)}
                    />
                  </td>
                  {mostrarSituacao && (
                    <td className="px-5 py-3">{meta.situacao && <EtiquetaSituacao situacao={meta.situacao} />}</td>
                  )}
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </Cartao>
  )
}

/** Celular: uma ficha por meta, sem rolagem lateral. */
function ListaDeMetas({ grupos, mostrarSituacao }: PropsDosGrupos) {
  return (
    <div className="space-y-5 md:hidden">
      {grupos.map(([etapa, metasDaEtapa]) => (
        <div key={etapa}>
          <h3 className="mb-2 text-sm font-bold">{etapa}</h3>
          <Cartao>
            <ul className="divide-y divide-grade">
              {metasDaEtapa.map((meta) => (
                <li key={meta.indicador} className="p-4">
                  <p className="font-medium">{meta.indicador}</p>
                  <p className="mt-1 text-sm text-tinta-suave">
                    <span className="font-medium text-tinta">{formatarNumero(meta.realizado)}</span> realizado · previsto{' '}
                    <span className="font-medium text-tinta">{formatarNumero(meta.previsto)}</span> {meta.unidade}
                  </p>
                  <div className="mt-3">
                    <BarraDeProgresso
                      progresso={calcularProgresso(meta.previsto, meta.realizado)}
                      rotulo={rotuloDaBarra(meta)}
                    />
                  </div>
                  {mostrarSituacao && meta.situacao && (
                    <div className="mt-3">
                      <EtiquetaSituacao situacao={meta.situacao} />
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </Cartao>
        </div>
      ))}
    </div>
  )
}
