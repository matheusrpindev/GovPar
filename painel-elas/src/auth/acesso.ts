import type { Modo } from '../config/modo'

/** Só e-mails deste domínio poderão entrar no modo interno. */
export const DOMINIO_PERMITIDO = 'govpar.org.br'

export function emailPermitido(email: string): boolean {
  const partes = email.trim().toLowerCase().split('@')
  return partes.length === 2 && partes[0] !== '' && partes[1] === DOMINIO_PERMITIDO
}

export type Acesso =
  | { estado: 'liberado' }
  | { estado: 'verificando' }
  | { estado: 'negado'; motivo: string }

/**
 * Decide se a pessoa pode ver o painel.
 *
 * HOJE: libera sempre, porque a autenticação ainda não foi implementada.
 *
 * QUANDO IMPLEMENTAR (modo interno): obter a sessão do provedor de login,
 * devolver "verificando" enquanto carrega, "negado" sem sessão ou quando
 * `emailPermitido` falhar, e "liberado" no restante. A mesma checagem
 * precisa existir no servidor, na função que entrega os dados.
 */
export function useAcesso(modo: Modo): Acesso {
  void modo
  return { estado: 'liberado' }
}
