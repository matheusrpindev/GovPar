import { urlSegura } from '../lib/url'
import { Icone } from './Icone'

/** Link para a evidência da meta, ou o aviso de que ela está pendente. */
export function LinkDeEvidencia({ url, indicador }: { url: string | undefined; indicador: string }) {
  const destino = urlSegura(url)
  if (!destino) {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap">
        <Icone nome="alerta" className="size-4 text-alterada" />
        Pendente
      </span>
    )
  }
  return (
    <a
      href={destino}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Abrir evidência de ${indicador} (nova aba)`}
      className="inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap text-verde-escuro underline underline-offset-4"
    >
      Abrir
      <Icone nome="externo" />
    </a>
  )
}
