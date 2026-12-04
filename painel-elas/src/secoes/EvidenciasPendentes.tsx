import { EtiquetaSituacao } from '../componentes/EtiquetaSituacao'
import { Cartao, EstadoVazio, Secao } from '../componentes/Secao'
import type { Meta } from '../dados/tipos'
import { metasSemEvidencia } from '../lib/metas'
import { urlSegura } from '../lib/url'

export function EvidenciasPendentes({ metas }: { metas: Meta[] }) {
  // Um link fora do padrão http(s) conta como pendência.
  const pendentes = metasSemEvidencia(metas.map((meta) => ({ ...meta, evidenciaUrl: urlSegura(meta.evidenciaUrl) })))

  return (
    <Secao
      id="evidencias"
      restrita
      descricao={`${pendentes.length} de ${metas.length} metas estão sem link de evidência.`}
    >
      {pendentes.length === 0 ? (
        <EstadoVazio>Todas as metas desta execução têm link de evidência.</EstadoVazio>
      ) : (
        <Cartao>
          <ul className="divide-y divide-grade">
            {pendentes.map((meta) => (
              <li key={meta.indicador} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3">
                <div>
                  <p className="font-medium">{meta.indicador}</p>
                  <p className="text-sm text-tinta-suave">{meta.etapa}</p>
                </div>
                <EtiquetaSituacao situacao={meta.situacao} />
              </li>
            ))}
          </ul>
        </Cartao>
      )}
    </Secao>
  )
}
