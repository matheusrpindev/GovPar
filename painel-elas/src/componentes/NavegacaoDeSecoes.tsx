import type { Modo } from '../config/modo'
import { secoesVisiveis } from '../config/secoes'

export function NavegacaoDeSecoes({ modo }: { modo: Modo }) {
  return (
    <nav aria-label="Seções do painel" className="border-b border-borda bg-superficie">
      <ul className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-2 sm:px-4">
        {secoesVisiveis(modo).map((secao) => (
          <li key={secao.id}>
            <a
              href={`#${secao.id}`}
              className="block px-3 py-3 text-sm font-medium whitespace-nowrap text-tinta-suave hover:text-tinta"
            >
              {secao.titulo}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
