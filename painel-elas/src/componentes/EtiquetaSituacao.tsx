import type { Situacao } from '../dados/tipos'
import { ROTULO_DA_SITUACAO } from '../lib/metas'
import { Icone } from './Icone'
import type { NomeDoIcone } from './Icone'

const APARENCIA: Record<Situacao, { icone: NomeDoIcone; fundo: string; cor: string }> = {
  alcancada: { icone: 'check', fundo: 'bg-alcancada-fundo', cor: 'text-alcancada' },
  nao_alcancada: { icone: 'x', fundo: 'bg-nao-alcancada-fundo', cor: 'text-nao-alcancada' },
  alterada: { icone: 'ajuste', fundo: 'bg-alterada-fundo', cor: 'text-alterada' },
  em_execucao: { icone: 'relogio', fundo: 'bg-em-execucao-fundo', cor: 'text-em-execucao' },
  a_verificar: { icone: 'duvida', fundo: 'bg-a-verificar-fundo', cor: 'text-a-verificar' },
}

/** A situação sempre aparece escrita; cor e ícone são só reforço. */
export function EtiquetaSituacao({ situacao }: { situacao: Situacao }) {
  const { icone, fundo, cor } = APARENCIA[situacao]
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-sm font-medium whitespace-nowrap text-tinta ${fundo}`}
    >
      <Icone nome={icone} className={`size-4 ${cor}`} />
      {ROTULO_DA_SITUACAO[situacao]}
    </span>
  )
}
