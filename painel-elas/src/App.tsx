import { ProtecaoDeRota } from './auth/ProtecaoDeRota'
import { BlocoDePendencias } from './componentes/BlocoDePendencias'
import { Cabecalho } from './componentes/Cabecalho'
import { FaixaDeAviso } from './componentes/FaixaDeAviso'
import { NavegacaoDeSecoes } from './componentes/NavegacaoDeSecoes'
import { Cartao } from './componentes/Secao'
import { SeletorExecucao } from './componentes/SeletorExecucao'
import { MODO } from './config/modo'
import { secaoVisivel } from './config/secoes'
import { fonte } from './dados/fonte'
import { useDadosDaExecucao, useExecucoes } from './hooks/useDadosDoPainel'
import { useParametroDeUrl } from './hooks/useParametroDeUrl'
import { Alteracoes } from './secoes/Alteracoes'
import { EvidenciasPendentes } from './secoes/EvidenciasPendentes'
import { EvolucaoSemanal } from './secoes/EvolucaoSemanal'
import { PrevistoRealizado } from './secoes/PrevistoRealizado'
import { VisaoGeral } from './secoes/VisaoGeral'

export default function App() {
  return (
    <ProtecaoDeRota>
      <Painel />
    </ProtecaoDeRota>
  )
}

function Painel() {
  const execucoes = useExecucoes()
  const [naUrl, selecionar] = useParametroDeUrl('execucao')

  const lista = execucoes.dados ?? []
  // Se a URL não traz uma execução válida, usa a primeira da lista.
  const execucao = lista.find((item) => item.nome === naUrl) ?? lista[0]
  const carga = useDadosDaExecucao(execucao?.nome)
  const dados = carga.dados
  const erro = execucoes.estado === 'erro' ? execucoes.mensagem : carga.estado === 'erro' ? carga.mensagem : null

  return (
    <>
      {fonte.tipo === 'exemplo' && <FaixaDeAviso modo={MODO} />}
      <Cabecalho modo={MODO} atualizadoEm={execucao?.atualizadoEm}>
        {execucao && <SeletorExecucao execucoes={lista} selecionada={execucao.nome} aoMudar={selecionar} />}
      </Cabecalho>
      <NavegacaoDeSecoes modo={MODO} />

      <main
        aria-busy={carga.estado === 'carregando'}
        className={`mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6 sm:py-10 ${
          carga.estado === 'carregando' && dados ? 'opacity-60' : ''
        }`}
      >
        {erro && (
          <Cartao className="p-6">
            <p className="font-semibold">Não foi possível carregar os dados.</p>
            <p className="mt-1 text-sm text-tinta-suave">{erro}</p>
          </Cartao>
        )}
        {!erro && !dados && <p className="text-tinta-suave">Carregando…</p>}

        {dados && (
          <>
            {secaoVisivel('visao-geral', MODO) && <VisaoGeral metas={dados.metas} />}
            {/* As pendências dependem de campos que só existem nos dados do modo interno. */}
            {dados.modo === 'interno' && (secaoVisivel('alteracoes', MODO) || secaoVisivel('evidencias', MODO)) && (
              <BlocoDePendencias metas={dados.metas}>
                {secaoVisivel('alteracoes', MODO) && <Alteracoes metas={dados.metas} />}
                {secaoVisivel('evidencias', MODO) && <EvidenciasPendentes metas={dados.metas} />}
              </BlocoDePendencias>
            )}
            {secaoVisivel('previsto-realizado', MODO) && (
              <PrevistoRealizado metas={dados.metas} detalhada={dados.modo === 'interno'} />
            )}
            {secaoVisivel('evolucao-semanal', MODO) && (
              <EvolucaoSemanal key={execucao?.nome} registros={dados.semanal} />
            )}
          </>
        )}
      </main>

      <footer className="border-t border-borda">
        <p className="mx-auto max-w-6xl px-4 py-6 text-sm text-tinta-suave sm:px-6">
          GovPar – Instituto Governos &amp; Parcerias · Programa Elas no Comando. Os números são agregados e não
          identificam nenhuma participante.
        </p>
      </footer>
    </>
  )
}
