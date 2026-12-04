import type { FonteDeDados } from './FonteDeDados'

/**
 * Fonte real (AINDA NÃO IMPLEMENTADA): planilha do Google, lida pelo servidor.
 *
 * Caminho previsto, detalhado no README:
 *
 *   navegador  ->  /.netlify/functions/dados  ->  Google Sheets API
 *
 * 1. Uma Netlify Function lê a planilha com uma conta de serviço do Google.
 *    A credencial fica em variável de ambiente da Netlify
 *    (GOOGLE_SERVICE_ACCOUNT_JSON) e nunca chega ao navegador.
 * 2. A função valida as linhas com `validacao.ts`, aplica `prepararParaModo`
 *    (lib/visibilidade.ts) e só então responde. No modo público, os campos
 *    sensíveis não saem do servidor. No modo interno, a função confere o
 *    login antes de responder.
 * 3. Esta fonte apenas chama a função com `fetch` e devolve o resultado.
 *
 * A planilha nunca deve ser "publicada na web" nem lida direto do navegador.
 */
export function criarFontePlanilha(): FonteDeDados {
  throw new Error(
    'A fonte "planilha" ainda não foi implementada. Use VITE_FONTE_DADOS=exemplo. ' +
      'Veja no README o que falta para ligar a planilha real.',
  )
}
