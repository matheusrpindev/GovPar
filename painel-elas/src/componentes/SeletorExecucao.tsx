import type { Execucao } from '../dados/tipos'

interface Props {
  execucoes: Execucao[]
  selecionada: string
  aoMudar: (nome: string) => void
}

export function SeletorExecucao({ execucoes, selecionada, aoMudar }: Props) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm text-sobre-marca-suave">Execução</span>
      <select
        value={selecionada}
        onChange={(evento) => aoMudar(evento.target.value)}
        className="w-full min-w-56 rounded-lg border border-white/30 bg-white px-3 py-2 text-base font-medium text-tinta sm:w-auto"
      >
        {execucoes.map((execucao) => (
          <option key={execucao.nome} value={execucao.nome}>
            {execucao.nome}
          </option>
        ))}
      </select>
    </label>
  )
}
