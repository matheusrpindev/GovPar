import { SITUACOES } from './tipos'
import type { Execucao, Meta, RegistroSemanal, Situacao } from './tipos'

/**
 * Conferência dos dados na entrada. Vale para os arquivos de exemplo e deve
 * ser reaproveitada pela função que vai ler a planilha, onde erros de
 * digitação são esperados.
 */

type Linha = Record<string, unknown>

function comoLinha(valor: unknown, onde: string): Linha {
  if (typeof valor !== 'object' || valor === null || Array.isArray(valor)) {
    throw new Error(`${onde}: esperava um objeto.`)
  }
  return valor as Linha
}

function texto(linha: Linha, campo: string, onde: string): string {
  const valor = linha[campo]
  if (typeof valor !== 'string' || valor.trim() === '') {
    throw new Error(`${onde}: o campo "${campo}" é obrigatório.`)
  }
  return valor.trim()
}

function textoOpcional(linha: Linha, campo: string): string | undefined {
  const valor = linha[campo]
  return typeof valor === 'string' && valor.trim() !== '' ? valor.trim() : undefined
}

function numeroOuNulo(linha: Linha, campo: string, onde: string): number | null {
  const valor = linha[campo]
  if (valor === null || valor === undefined || valor === '') return null
  if (typeof valor !== 'number' || !Number.isFinite(valor)) {
    throw new Error(`${onde}: o campo "${campo}" precisa ser um número ou ficar vazio.`)
  }
  return valor
}

function dataIso(linha: Linha, campo: string, onde: string): string {
  const valor = texto(linha, campo, onde)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
    throw new Error(`${onde}: o campo "${campo}" precisa estar no formato AAAA-MM-DD.`)
  }
  return valor
}

function dataIsoOpcional(linha: Linha, campo: string, onde: string): string | undefined {
  return textoOpcional(linha, campo) === undefined ? undefined : dataIso(linha, campo, onde)
}

function lista(dados: unknown, onde: string): unknown[] {
  if (!Array.isArray(dados)) throw new Error(`${onde}: esperava uma lista.`)
  return dados
}

export function validarExecucoes(dados: unknown): Execucao[] {
  return lista(dados, 'execuções').map((item, i) => {
    const onde = `execuções, linha ${i + 1}`
    const linha = comoLinha(item, onde)
    return { nome: texto(linha, 'nome', onde), atualizadoEm: dataIso(linha, 'atualizadoEm', onde) }
  })
}

export function validarMetas(dados: unknown): Meta[] {
  return lista(dados, 'metas').map((item, i) => {
    const onde = `metas, linha ${i + 1}`
    const linha = comoLinha(item, onde)
    const situacao = texto(linha, 'situacao', onde)
    if (!SITUACOES.includes(situacao as Situacao)) {
      throw new Error(`${onde}: situação "${situacao}" não existe.`)
    }
    return {
      execucao: texto(linha, 'execucao', onde),
      etapa: texto(linha, 'etapa', onde),
      indicador: texto(linha, 'indicador', onde),
      previsto: numeroOuNulo(linha, 'previsto', onde),
      realizado: numeroOuNulo(linha, 'realizado', onde),
      unidade: texto(linha, 'unidade', onde),
      situacao: situacao as Situacao,
      dataLimite: dataIsoOpcional(linha, 'dataLimite', onde),
      justificativa: textoOpcional(linha, 'justificativa'),
      anuencia: textoOpcional(linha, 'anuencia'),
      evidenciaUrl: textoOpcional(linha, 'evidenciaUrl'),
    }
  })
}

export function validarSemanal(dados: unknown): RegistroSemanal[] {
  return lista(dados, 'semanal').map((item, i) => {
    const onde = `semanal, linha ${i + 1}`
    const linha = comoLinha(item, onde)
    const valor = numeroOuNulo(linha, 'valor', onde)
    if (valor === null) throw new Error(`${onde}: o campo "valor" é obrigatório.`)
    return {
      execucao: texto(linha, 'execucao', onde),
      semana: dataIso(linha, 'semana', onde),
      indicador: texto(linha, 'indicador', onde),
      valor,
    }
  })
}
