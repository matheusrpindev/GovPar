import { describe, expect, it } from 'vitest'
import type { Meta, RegistroSemanal } from '../dados/tipos'
import { formatarData, formatarDiaMes, formatarNumero, formatarPercentual } from './formatacao'
import { agruparPorEtapa, metasComAlteracao, metasSemEvidencia, semJustificativa } from './metas'
import { calcularProgresso } from './progresso'
import { ehPercentual, indicadoresSemanais, serieDoIndicador } from './semanal'
import { estaNaLista, normalizar } from './texto'
import { urlSegura } from './url'
import { prepararParaModo } from './visibilidade'

function meta(parcial: Partial<Meta>): Meta {
  return {
    execucao: 'Teste/UF',
    etapa: 'Etapa',
    indicador: 'Indicador',
    previsto: 10,
    realizado: 5,
    unidade: 'itens',
    situacao: 'em_execucao',
    ...parcial,
  }
}

describe('calcularProgresso', () => {
  it('calcula o percentual', () => {
    expect(calcularProgresso(200, 150)).toEqual({ percentual: 75, largura: 75 })
  })
  it('trava a barra em 100% mas mantém o percentual real', () => {
    expect(calcularProgresso(200, 214)).toEqual({ percentual: 107, largura: 100 })
  })
  it('não calcula sem previsto ou sem realizado', () => {
    expect(calcularProgresso(null, 5).percentual).toBeNull()
    expect(calcularProgresso(10, null).percentual).toBeNull()
    expect(calcularProgresso(0, 5).percentual).toBeNull()
  })
})

describe('formatação', () => {
  it('usa o padrão brasileiro', () => {
    expect(formatarNumero(2500)).toBe('2.500')
    expect(formatarNumero(null)).toBe('—')
    expect(formatarPercentual(107)).toBe('107%')
    expect(formatarData('2026-11-30')).toBe('30/11/2026')
    expect(formatarDiaMes('2026-11-30')).toBe('30/11')
  })
})

describe('texto', () => {
  it('compara ignorando acentos, maiúsculas e espaços', () => {
    expect(normalizar('  Formalizações  (MEI) ')).toBe('formalizacoes (mei)')
    expect(estaNaLista('formalizacoes (mei)', ['Formalizações (MEI)'])).toBe(true)
    expect(estaNaLista('Cartazes', ['Folders'])).toBe(false)
  })
})

describe('metas', () => {
  it('agrupa por etapa na ordem dos dados', () => {
    const grupos = agruparPorEtapa([meta({ etapa: 'B' }), meta({ etapa: 'A' }), meta({ etapa: 'B' })])
    expect(grupos.map(([etapa, itens]) => [etapa, itens.length])).toEqual([['B', 2], ['A', 1]])
  })
  it('identifica o que está sem justificativa', () => {
    expect(semJustificativa(meta({ situacao: 'alterada' }))).toBe(true)
    expect(semJustificativa(meta({ situacao: 'nao_alcancada', justificativa: 'Motivo' }))).toBe(false)
    expect(semJustificativa(meta({ situacao: 'alcancada' }))).toBe(false)
  })
  it('lista alterações com as pendentes primeiro', () => {
    const lista = metasComAlteracao([
      meta({ indicador: 'A', situacao: 'alcancada' }),
      meta({ indicador: 'B', situacao: 'alterada', justificativa: 'Motivo' }),
      meta({ indicador: 'C', situacao: 'nao_alcancada' }),
    ])
    expect(lista.map((item) => item.indicador)).toEqual(['C', 'B'])
  })
  it('lista metas sem evidência', () => {
    const lista = metasSemEvidencia([
      meta({ indicador: 'A' }),
      meta({ indicador: 'B', evidenciaUrl: 'https://x.invalid' }),
      meta({ indicador: 'C', evidenciaUrl: 'javascript:alert(1)' }),
    ])
    expect(lista.map((item) => item.indicador)).toEqual(['A', 'C'])
  })
})

describe('semanal', () => {
  const registros: RegistroSemanal[] = [
    { execucao: 'T', semana: '2026-09-21', indicador: 'Cursistas ativas', valor: 9 },
    { execucao: 'T', semana: '2026-09-14', indicador: 'Cursistas ativas', valor: 10 },
    { execucao: 'T', semana: '2026-09-14', indicador: 'Frequência média (%)', valor: 90 },
  ]
  it('lista indicadores e ordena a série por semana', () => {
    expect(indicadoresSemanais(registros)).toEqual(['Cursistas ativas', 'Frequência média (%)'])
    expect(serieDoIndicador(registros, 'Cursistas ativas').map((r) => r.valor)).toEqual([10, 9])
  })
  it('reconhece percentuais pelo nome', () => {
    expect(ehPercentual('Frequência média (%)')).toBe(true)
    expect(ehPercentual('Cursistas ativas')).toBe(false)
  })
})

describe('urlSegura', () => {
  it('aceita só http e https', () => {
    expect(urlSegura('https://exemplo.invalid/a')).toBe('https://exemplo.invalid/a')
    expect(urlSegura('javascript:alert(1)')).toBeUndefined()
    expect(urlSegura('não é link')).toBeUndefined()
    expect(urlSegura(undefined)).toBeUndefined()
  })
})

describe('prepararParaModo', () => {
  const metas = [
    meta({ indicador: 'Mulheres inscritas', situacao: 'nao_alcancada', dataLimite: '2026-11-21', justificativa: 'Motivo', anuencia: 'Ofício', evidenciaUrl: 'https://x.invalid' }),
    meta({ indicador: 'Cartazes' }),
  ]
  const semanal: RegistroSemanal[] = [
    { execucao: 'T', semana: '2026-09-14', indicador: 'Cursistas ativas', valor: 10 },
    { execucao: 'T', semana: '2026-09-14', indicador: 'Frequência média (%)', valor: 90 },
    { execucao: 'T', semana: '2026-09-14', indicador: 'Formalizações', valor: 1 },
  ]

  it('no modo interno entrega tudo', () => {
    const dados = prepararParaModo('interno', metas, semanal)
    expect(dados.metas).toEqual(metas)
    expect(dados.semanal).toEqual(semanal)
  })

  it('no modo público entrega só indicadores liberados e sem campos sensíveis', () => {
    const dados = prepararParaModo('publico', metas, semanal)
    expect(dados.metas).toEqual([
      { execucao: 'Teste/UF', etapa: 'Etapa', indicador: 'Mulheres inscritas', previsto: 10, realizado: 5, unidade: 'itens' },
    ])
    expect(dados.semanal.map((r) => r.indicador)).toEqual(['Formalizações'])
    expect(JSON.stringify(dados)).not.toMatch(/situacao|dataLimite|justificativa|anuencia|evidencia|Motivo|Ofício|2026-11-21/)
  })
})
