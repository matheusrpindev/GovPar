import { formatarPercentual } from '../lib/formatacao'
import type { Progresso } from '../lib/progresso'

/** Barra de previsto x realizado. Sempre acompanhada do percentual escrito. */
export function BarraDeProgresso({ progresso, rotulo }: { progresso: Progresso; rotulo: string }) {
  const semDado = progresso.percentual === null
  return (
    <div className="flex items-center gap-3">
      <div
        role="progressbar"
        aria-label={rotulo}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progresso.largura}
        aria-valuetext={semDado ? 'Sem dado' : `${formatarPercentual(progresso.percentual)} do previsto`}
        className="h-2 min-w-16 flex-1 overflow-hidden rounded-full bg-trilha"
      >
        <div className="h-full rounded-full bg-progresso" style={{ width: `${progresso.largura}%` }} />
      </div>
      <span className="w-12 shrink-0 text-right text-sm font-medium tabular-nums">
        {formatarPercentual(progresso.percentual)}
      </span>
    </div>
  )
}
