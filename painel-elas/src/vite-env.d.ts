/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_MODO?: string
  readonly VITE_FONTE_DADOS?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
