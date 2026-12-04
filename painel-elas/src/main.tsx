import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Fontes hospedadas no próprio projeto (sem chamadas a servidores de terceiros).
import '@fontsource-variable/montserrat'
import '@fontsource-variable/outfit'
import './estilos/tema.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
