import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatarDiaMes, formatarNumero } from '../lib/formatacao'

export interface Ponto {
  /** Data ISO da segunda-feira da semana. */
  semana: string
  valor: number
}

interface Props {
  pontos: Ponto[]
  /** Texto colocado depois do valor, como "%". */
  sufixo?: string
  /** Fixa o eixo de 0 a 100, para percentuais. */
  percentual?: boolean
}

const EIXO = { fontSize: 12, fill: 'var(--color-tinta-suave)' }

/** Gráfico de linha de uma única série semanal. */
export function GraficoDeLinha({ pontos, sufixo = '', percentual = false }: Props) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={pontos} margin={{ top: 12, right: 16, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} stroke="var(--color-grade)" />
        <XAxis
          dataKey="semana"
          tickFormatter={formatarDiaMes}
          tick={EIXO}
          tickLine={false}
          axisLine={{ stroke: 'var(--color-borda)' }}
          tickMargin={8}
          minTickGap={16}
        />
        <YAxis
          width={44}
          tick={EIXO}
          tickLine={false}
          axisLine={false}
          allowDecimals={false}
          domain={percentual ? [0, 100] : [0, 'auto']}
          tickFormatter={(valor: number) => `${formatarNumero(valor)}${sufixo}`}
        />
        <Tooltip
          cursor={{ stroke: 'var(--color-tinta-suave)', strokeWidth: 1 }}
          isAnimationActive={false}
          content={({ active, payload, label }) => {
            const valor = payload?.[0]?.value
            if (!active || typeof valor !== 'number') return null
            return (
              <div className="rounded-lg border border-borda bg-superficie px-3 py-2 shadow-md">
                <p className="text-base font-semibold text-tinta">
                  {formatarNumero(valor)}
                  {sufixo}
                </p>
                <p className="text-xs text-tinta-suave">Semana de {formatarDiaMes(String(label))}</p>
              </div>
            )
          }}
        />
        <Line
          dataKey="valor"
          type="linear"
          stroke="var(--color-serie)"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          dot={{ r: 4, fill: 'var(--color-serie)', stroke: 'var(--color-superficie)', strokeWidth: 2 }}
          activeDot={{ r: 6, fill: 'var(--color-serie)', stroke: 'var(--color-superficie)', strokeWidth: 2 }}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
