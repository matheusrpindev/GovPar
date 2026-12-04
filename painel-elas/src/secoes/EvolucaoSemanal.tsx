import { lazy, Suspense, useState } from 'react'
import { Cartao, EstadoVazio, Secao } from '../componentes/Secao'
import type { RegistroSemanal } from '../dados/tipos'
import { formatarData, formatarDiaMes, formatarNumero } from '../lib/formatacao'
import { ehPercentual, indicadoresSemanais, serieDoIndicador } from '../lib/semanal'

// A biblioteca de gráficos é pesada: só é baixada quando o gráfico aparece.
const GraficoDeLinha = lazy(() =>
  import('../componentes/GraficoDeLinha').then((modulo) => ({ default: modulo.GraficoDeLinha })),
)

export function EvolucaoSemanal({ registros }: { registros: RegistroSemanal[] }) {
  const indicadores = indicadoresSemanais(registros)
  const [escolhido, setEscolhido] = useState<string>()
  const [comoTabela, setComoTabela] = useState(false)

  // Se o indicador escolhido não existe nesta execução, volta para o primeiro.
  const indicador = escolhido && indicadores.includes(escolhido) ? escolhido : indicadores[0]

  if (!indicador) {
    return (
      <Secao id="evolucao-semanal">
        <EstadoVazio>Ainda não há registros semanais para esta execução.</EstadoVazio>
      </Secao>
    )
  }

  const serie = serieDoIndicador(registros, indicador)
  const primeiro = serie[0]
  const ultimo = serie[serie.length - 1]
  const percentual = ehPercentual(indicador)
  const sufixo = percentual ? '%' : ''
  const titulo = indicador.replace(/\s*\(%\)/, '')

  return (
    <Secao id="evolucao-semanal" descricao="Acompanhe um indicador semana a semana.">
      <div role="group" aria-label="Indicador" className="mb-4 flex flex-wrap gap-2">
        {indicadores.map((nome) => {
          const ativo = nome === indicador
          return (
            <button
              key={nome}
              type="button"
              aria-pressed={ativo}
              onClick={() => setEscolhido(nome)}
              className={`rounded-full border px-4 py-2 text-sm font-medium ${
                ativo
                  ? 'border-marca bg-marca text-white'
                  : 'border-borda bg-superficie text-tinta hover:border-tinta-suave'
              }`}
            >
              {nome}
            </button>
          )
        })}
      </div>

      <Cartao className="p-4 sm:p-5">
        <figure>
          <figcaption className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h3 className="font-texto font-semibold">{titulo}</h3>
              {primeiro && ultimo && (
                <p className="text-sm text-tinta-suave">
                  Valor por semana, de {formatarDiaMes(primeiro.semana)} a {formatarData(ultimo.semana)}
                </p>
              )}
            </div>
            {ultimo && (
              <p className="sm:text-right">
                <span className="text-3xl font-semibold">
                  {formatarNumero(ultimo.valor)}
                  {sufixo}
                </span>
                <span className="block text-sm text-tinta-suave">na semana de {formatarDiaMes(ultimo.semana)}</span>
              </p>
            )}
          </figcaption>

          {comoTabela ? (
            <TabelaSemanal serie={serie} titulo={titulo} sufixo={sufixo} />
          ) : (
            <Suspense fallback={<div className="h-[280px]" />}>
              <GraficoDeLinha pontos={serie} sufixo={sufixo} percentual={percentual} />
            </Suspense>
          )}
        </figure>

        <button
          type="button"
          onClick={() => setComoTabela((atual) => !atual)}
          className="mt-3 text-sm font-medium text-verde-escuro underline underline-offset-4"
        >
          {comoTabela ? 'Ver como gráfico' : 'Ver como tabela'}
        </button>
      </Cartao>
    </Secao>
  )
}

function TabelaSemanal({ serie, titulo, sufixo }: { serie: RegistroSemanal[]; titulo: string; sufixo: string }) {
  return (
    <table className="w-full max-w-sm text-left text-sm">
      <thead className="border-b border-borda text-tinta-suave">
        <tr>
          <th scope="col" className="py-2 font-medium">Semana de</th>
          <th scope="col" className="py-2 text-right font-medium">{titulo}</th>
        </tr>
      </thead>
      <tbody>
        {serie.map((registro) => (
          <tr key={registro.semana} className="border-b border-grade last:border-b-0">
            <th scope="row" className="py-2 font-normal">{formatarData(registro.semana)}</th>
            <td className="py-2 text-right tabular-nums">
              {formatarNumero(registro.valor)}
              {sufixo}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
