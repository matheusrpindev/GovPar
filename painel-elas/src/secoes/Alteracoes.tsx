import { EtiquetaSituacao } from '../componentes/EtiquetaSituacao'
import { Icone } from '../componentes/Icone'
import { Cartao, EstadoVazio, Secao } from '../componentes/Secao'
import type { Meta } from '../dados/tipos'
import { formatarNumero } from '../lib/formatacao'
import { metasComAlteracao, semJustificativa } from '../lib/metas'

export function Alteracoes({ metas }: { metas: Meta[] }) {
  const alteradas = metasComAlteracao(metas)
  const pendentes = alteradas.filter(semJustificativa).length

  return (
    <Secao
      id="alteracoes"
      restrita
      descricao={
        alteradas.length === 0
          ? 'Metas alteradas ou não alcançadas, com a justificativa e a anuência do financiador.'
          : `${alteradas.length} ${alteradas.length === 1 ? 'meta alterada ou não alcançada' : 'metas alteradas ou não alcançadas'}, ${pendentes} sem justificativa.`
      }
    >
      {alteradas.length === 0 ? (
        <EstadoVazio>Nenhuma meta alterada ou não alcançada nesta execução.</EstadoVazio>
      ) : (
        <ul className="grid gap-4 lg:grid-cols-2">
          {alteradas.map((meta) => (
            <li key={meta.indicador}>
              <FichaDeAlteracao meta={meta} />
            </li>
          ))}
        </ul>
      )}
    </Secao>
  )
}

function FichaDeAlteracao({ meta }: { meta: Meta }) {
  const pendente = semJustificativa(meta)
  return (
    <Cartao className={`h-full p-5 ${pendente ? 'border-l-4 border-l-laranja' : ''}`}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="font-texto font-semibold">{meta.indicador}</h3>
          <p className="text-sm text-tinta-suave">
            {meta.etapa} · previsto {formatarNumero(meta.previsto)}, realizado {formatarNumero(meta.realizado)}{' '}
            {meta.unidade}
          </p>
        </div>
        <EtiquetaSituacao situacao={meta.situacao} />
      </div>

      <dl className="mt-4 space-y-3 text-sm">
        <div>
          <dt className="font-medium text-tinta-suave">Justificativa</dt>
          {pendente ? (
            <dd className="mt-1 flex items-center gap-2 rounded-lg bg-alterada-fundo px-3 py-2 font-medium">
              <Icone nome="alerta" className="size-4 text-alterada" />
              Sem justificativa registrada
            </dd>
          ) : (
            <dd className="mt-1">{meta.justificativa}</dd>
          )}
        </div>
        <div>
          <dt className="font-medium text-tinta-suave">Anuência do financiador</dt>
          <dd className="mt-1">{meta.anuencia ?? <span className="text-tinta-suave">Sem referência registrada</span>}</dd>
        </div>
      </dl>
    </Cartao>
  )
}
