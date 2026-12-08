import { EtiquetaSituacao } from '../componentes/EtiquetaSituacao'
import { Icone } from '../componentes/Icone'
import { Cartao, EstadoVazio, Secao } from '../componentes/Secao'
import type { Meta } from '../dados/tipos'
import { metasSemEvidencia } from '../lib/metas'

export function EvidenciasPendentes({ metas }: { metas: Meta[] }) {
  const pendentes = metasSemEvidencia(metas)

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
                <div className="flex items-center gap-3">
                  <Icone nome="alerta" className="size-5 text-alterada" />
                  <div>
                    <p className="font-medium">{meta.indicador}</p>
                    <p className="text-sm text-tinta-suave">{meta.etapa} · sem link de evidência</p>
                  </div>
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
