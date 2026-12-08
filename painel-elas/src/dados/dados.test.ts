import { describe, expect, it } from 'vitest'
import { INDICADORES_EM_DESTAQUE, METAS_PUBLICAS, SEMANAIS_PUBLICOS } from '../config/indicadores'
import { lerModo } from '../config/modo'
import { secoesVisiveis } from '../config/secoes'
import { emailPermitido } from '../auth/acesso'
import { estaNaLista } from '../lib/texto'
import { criarFonteExemplo } from './fonteExemplo'
import { validarMetas, validarSemanal } from './validacao'

describe('fonte de exemplo', async () => {
  const fonte = criarFonteExemplo()
  const execucoes = await fonte.listarExecucoes()

  it('traz duas execuções', () => {
    expect(execucoes.map((execucao) => execucao.nome)).toEqual(['Nova Iguaçu/RJ', 'Cidade Exemplo/UF'])
  })

  it('cada execução tem 15 metas e 12 semanas de 4 indicadores', async () => {
    for (const { nome } of execucoes) {
      const metas = await fonte.listarMetas(nome)
      const semanal = await fonte.listarSemanal(nome)
      expect(metas).toHaveLength(15)
      expect(semanal).toHaveLength(48)
      expect(new Set(semanal.map((registro) => registro.semana)).size).toBe(12)
    }
  })

  it('as semanas são segundas-feiras', async () => {
    const semanal = await fonte.listarSemanal('Nova Iguaçu/RJ')
    for (const { semana } of semanal) {
      expect(new Date(`${semana}T00:00:00Z`).getUTCDay()).toBe(1)
    }
  })

  it('os indicadores citados na configuração existem nos dados', async () => {
    for (const { nome } of execucoes) {
      const metas = (await fonte.listarMetas(nome)).map((meta) => meta.indicador)
      const semanais = (await fonte.listarSemanal(nome)).map((registro) => registro.indicador)
      for (const indicador of [...INDICADORES_EM_DESTAQUE, ...METAS_PUBLICAS]) {
        expect(estaNaLista(indicador, metas), `${indicador} em ${nome}`).toBe(true)
      }
      for (const indicador of SEMANAIS_PUBLICOS) {
        expect(estaNaLista(indicador, semanais), `${indicador} em ${nome}`).toBe(true)
      }
    }
  })

  it('não devolve dados de uma execução desconhecida', async () => {
    expect(await fonte.listarMetas('Outra/UF')).toEqual([])
  })
})

describe('validação', () => {
  it('recusa situação desconhecida, apontando a linha', () => {
    const linha = { execucao: 'A', etapa: 'B', indicador: 'C', previsto: 1, realizado: 1, unidade: 'u', situacao: 'feito' }
    expect(() => validarMetas([linha])).toThrow(/linha 1.*"feito"/)
  })
  it('aceita previsto e realizado vazios, mas não texto', () => {
    const linha = { execucao: 'A', etapa: 'B', indicador: 'C', previsto: null, unidade: 'u', situacao: 'a_verificar' }
    expect(validarMetas([linha])[0]).toMatchObject({ previsto: null, realizado: null })
    expect(() => validarMetas([{ ...linha, realizado: 'dez' }])).toThrow(/realizado/)
  })
  it('aceita a data máxima vazia, mas não fora do formato', () => {
    const linha = { execucao: 'A', etapa: 'B', indicador: 'C', previsto: 1, realizado: 1, unidade: 'u', situacao: 'alcancada' }
    expect(validarMetas([linha])[0]?.dataLimite).toBeUndefined()
    expect(validarMetas([{ ...linha, dataLimite: '2026-12-18' }])[0]?.dataLimite).toBe('2026-12-18')
    expect(() => validarMetas([{ ...linha, dataLimite: '18/12/2026' }])).toThrow(/dataLimite/)
  })
  it('exige data ISO na série semanal', () => {
    expect(() => validarSemanal([{ execucao: 'A', semana: '30/11/2026', indicador: 'C', valor: 1 }])).toThrow(/AAAA-MM-DD/)
  })
})

describe('modo e acesso', () => {
  it('cai no modo público quando o valor falta', () => {
    expect(lerModo(undefined)).toBe('publico')
    expect(lerModo('interno')).toBe('interno')
  })
  it('esconde as seções internas no modo público', () => {
    expect(secoesVisiveis('publico').map((secao) => secao.id)).toEqual(['visao-geral', 'previsto-realizado', 'evolucao-semanal'])
    expect(secoesVisiveis('interno').map((secao) => secao.id)).toEqual([
      'visao-geral',
      'alteracoes',
      'evidencias',
      'previsto-realizado',
      'evolucao-semanal',
    ])
  })
  it('só aceita e-mails do domínio da GovPar', () => {
    expect(emailPermitido('Pessoa@GovPar.org.br')).toBe(true)
    expect(emailPermitido('pessoa@gmail.com')).toBe(false)
    expect(emailPermitido('pessoa@govpar.org.br.exemplo.com')).toBe(false)
    expect(emailPermitido('@govpar.org.br')).toBe(false)
  })
})
