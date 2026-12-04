import { CartaoIndicador } from '../componentes/CartaoIndicador'
import { EstadoVazio, Secao } from '../componentes/Secao'
import { INDICADORES_EM_DESTAQUE } from '../config/indicadores'
import type { MetaPublica } from '../dados/tipos'
import { normalizar } from '../lib/texto'

export function VisaoGeral({ metas }: { metas: MetaPublica[] }) {
  const destaques = INDICADORES_EM_DESTAQUE.flatMap((nome) => {
    const meta = metas.find((item) => normalizar(item.indicador) === normalizar(nome))
    return meta ? [meta] : []
  })

  return (
    <Secao id="visao-geral" descricao="Os números principais da execução: o que foi realizado diante do previsto.">
      {destaques.length === 0 ? (
        <EstadoVazio>Nenhum indicador principal cadastrado para esta execução.</EstadoVazio>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {destaques.map((meta) => (
            <CartaoIndicador key={meta.indicador} meta={meta} />
          ))}
        </div>
      )}
    </Secao>
  )
}
