/**
 * Listas de indicadores que o painel trata de forma especial.
 *
 * Os nomes precisam bater com a coluna "indicador" da planilha. A comparação
 * ignora maiúsculas, acentos e espaços sobrando (ver lib/texto.ts).
 */

/** Cartões da visão geral, na ordem em que aparecem. */
export const INDICADORES_EM_DESTAQUE: readonly string[] = [
  'Mulheres inscritas',
  'Mulheres certificadas (mínimo)',
  'Mentoria individual',
  'Formalizações (MEI)',
]

/** Metas que podem aparecer no modo público. Todo o resto é só interno. */
export const METAS_PUBLICAS: readonly string[] = [
  'Mulheres inscritas',
  'Mulheres certificadas (mínimo)',
  'Mentoria individual',
  'Planos de negócio',
  'Formalizações (MEI)',
  'Expositoras na Feira de Negócios',
  'Público da Feira',
]

/**
 * Indicadores semanais que podem aparecer no modo público.
 * "Cursistas ativas" e "Frequência média (%)" ficam de fora porque mostram evasão.
 */
export const SEMANAIS_PUBLICOS: readonly string[] = ['Mentorias realizadas', 'Formalizações']
