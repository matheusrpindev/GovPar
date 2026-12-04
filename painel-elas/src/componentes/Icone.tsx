const DESENHOS = {
  check: <path d="M4 10.5l4 4 8-9" />,
  x: <path d="M5 5l10 10M15 5L5 15" />,
  ajuste: <path d="M4 7h9m0 0l-3-3m3 3l-3 3M16 13H7m0 0l3-3m-3 3l3 3" />,
  relogio: (
    <>
      <circle cx="10" cy="10" r="7" />
      <path d="M10 6v4l2.5 2" />
    </>
  ),
  duvida: (
    <>
      <circle cx="10" cy="10" r="7" />
      <path d="M7.8 8a2.3 2.3 0 114 1.5c-.9.7-1.8 1.1-1.8 2.3M10 14.4v.1" />
    </>
  ),
  alerta: (
    <>
      <path d="M10 3.5l7.5 13h-15z" />
      <path d="M10 8.5v3.5M10 14.4v.1" />
    </>
  ),
  externo: <path d="M8 5H5v10h10v-3M11 4h5v5M16 4l-7 7" />,
  info: (
    <>
      <circle cx="10" cy="10" r="7" />
      <path d="M10 9.5V14M10 6.4v.1" />
    </>
  ),
} as const

export type NomeDoIcone = keyof typeof DESENHOS

/** Ícones de traço, decorativos: o significado está sempre no texto ao lado. */
export function Icone({ nome, className = 'size-4' }: { nome: NomeDoIcone; className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {DESENHOS[nome]}
    </svg>
  )
}
