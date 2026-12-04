import type { FonteDeDados } from './FonteDeDados'
import execucoesJson from './exemplo/execucoes.json'
import metasJson from './exemplo/metas.json'
import semanalJson from './exemplo/semanal.json'
import { validarExecucoes, validarMetas, validarSemanal } from './validacao'

/** Fonte com dados fictícios, lidos de arquivos JSON locais. */
export function criarFonteExemplo(): FonteDeDados {
  const execucoes = validarExecucoes(execucoesJson)
  const metas = validarMetas(metasJson)
  const semanal = validarSemanal(semanalJson)

  return {
    tipo: 'exemplo',
    async listarExecucoes() {
      return execucoes
    },
    async listarMetas(execucao) {
      return metas.filter((meta) => meta.execucao === execucao)
    },
    async listarSemanal(execucao) {
      return semanal.filter((registro) => registro.execucao === execucao)
    },
  }
}
