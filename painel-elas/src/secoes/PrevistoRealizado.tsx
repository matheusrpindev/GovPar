import { Fragment } from 'react'
import { BarraDeProgresso } from '../componentes/BarraDeProgresso'
import { EtiquetaSituacao } from '../componentes/EtiquetaSituacao'
import { LinkDeEvidencia } from '../componentes/LinkDeEvidencia'
import { Cartao, EstadoVazio, Secao } from '../componentes/Secao'
import type { MetaPublica, Situacao } from '../dados/tipos'
import { formatarData, formatarNumero } from '../lib/formatacao'
import { agruparPorEtapa } from '../lib/metas'
import { calcularProgresso } from '../lib/progresso'

/** No modo público as metas chegam sem situação, data máxima e evidência. */
type MetaDaTabela = MetaPublica & { situacao?: Situacao; dataLimite?: string; evidenciaUrl?: string }

interface Props {
  metas: MetaDaTabela[]
  /** Visão interna: mostra também data máxima de execução, situação e link de evidências. */
  detalhada: boolean
}

export function PrevistoRealizado({ metas, detalhada }: Props) {
  const grupos = agruparPorEtapa(metas)

  return (
    <Secao id="previsto-realizado" descricao="Todas as metas do plano de trabalho, agrupadas por etapa.">
      {metas.length === 0 ? (
        <EstadoVazio>Nenhuma meta cadastrada para esta execução.</EstadoVazio>
      ) : (
        <>
          <TabelaDeMetas grupos={grupos} detalhada={detalhada} />
          <ListaDeMetas grupos={grupos} detalhada={detalhada} />
        </>
      )}
    </Secao>
  )
}

interface PropsDosGrupos {
  grupos: Array<[string, MetaDaTabela[]]>
  detalhada: boolean
}

function dataMaxima(meta: MetaDaTabela): string {
  return meta.dataLimite ? formatarData(meta.dataLimite) : '—'
}

function rotuloDaBarra(meta: MetaDaTabela): string {
  return `${meta.indicador}: realizado em relação ao previsto`
}

/** Telas largas: tabela. A visão detalhada tem mais colunas e só cabe em telas maiores. */
function TabelaDeMetas({ grupos, detalhada }: PropsDosGrupos) {
  const colunas = detalhada ? 7 : 4
  return (
    <Cartao className={`hidden overflow-hidden ${detalhada ? 'lg:block' : 'md:block'}`}>
      <table className="w-full text-left">
        <thead className="border-b border-borda text-sm text-tinta-suave">
          <tr>
            <th scope="col" className="px-5 py-3 font-medium">Indicador</th>
            <th scope="col" className="px-3 py-3 text-right font-medium">Previsto</th>
            <th scope="col" className="px-3 py-3 text-right font-medium">Realizado</th>
            <th scope="col" className={`px-5 py-3 font-medium ${detalhada ? 'w-1/6' : 'w-1/4'}`}>Progresso</th>
            {detalhada && (
              <>
                <th scope="col" className="px-3 py-3 font-medium">Data máxima de execução</th>
                <th scope="col" className="px-3 py-3 font-medium">Situação</th>
                <th scope="col" className="px-5 py-3 font-medium">Link evidências</th>
              </>
            )}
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
                  {detalhada && (
                    <>
                      <td className="px-3 py-3 whitespace-nowrap tabular-nums">{dataMaxima(meta)}</td>
                      <td className="px-3 py-3">{meta.situacao && <EtiquetaSituacao situacao={meta.situacao} />}</td>
                      <td className="px-5 py-3">
                        <LinkDeEvidencia url={meta.evidenciaUrl} indicador={meta.indicador} />
                      </td>
                    </>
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

/** Telas estreitas: uma ficha por meta, sem rolagem lateral. */
function ListaDeMetas({ grupos, detalhada }: PropsDosGrupos) {
  return (
    <div className={`space-y-5 ${detalhada ? 'lg:hidden' : 'md:hidden'}`}>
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
                  {detalhada && (
                    <>
                      <p className="mt-3 text-sm text-tinta-suave">
                        Data máxima de execução: <span className="font-medium text-tinta">{dataMaxima(meta)}</span>
                      </p>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        {meta.situacao && <EtiquetaSituacao situacao={meta.situacao} />}
                        <span className="flex items-center gap-2 text-sm text-tinta-suave">
                          Evidência:
                          <LinkDeEvidencia url={meta.evidenciaUrl} indicador={meta.indicador} />
                        </span>
                      </div>
                    </>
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
