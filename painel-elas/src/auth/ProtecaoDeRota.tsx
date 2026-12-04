import type { ReactNode } from 'react'
import { MODO } from '../config/modo'
import { useAcesso } from './acesso'

/**
 * Ponto único de proteção do painel: tudo o que é exibido passa por aqui.
 * A regra de quem pode entrar fica em `acesso.ts`.
 */
export function ProtecaoDeRota({ children }: { children: ReactNode }) {
  const acesso = useAcesso(MODO)

  if (acesso.estado === 'verificando') {
    return <TelaDeAviso titulo="Verificando acesso…" />
  }
  if (acesso.estado === 'negado') {
    return <TelaDeAviso titulo="Acesso restrito" texto={acesso.motivo} />
  }
  return children
}

function TelaDeAviso({ titulo, texto }: { titulo: string; texto?: string }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-marca p-6 text-center text-white">
      <div>
        <h1 className="text-2xl font-bold">{titulo}</h1>
        {texto && <p className="mt-2 text-sobre-marca-suave">{texto}</p>}
      </div>
    </main>
  )
}
