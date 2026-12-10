/**
 * A camada de **tipografia**: a escala de tamanhos e as duas famílias.
 *
 * Antes, cada arquivo de estilo escolhia o seu `font-size` (17× `0.8125rem`, 15×
 * `0.75rem`...), e sem degraus nomeados não havia hierarquia que guiasse o olho.
 * Agora o tamanho é token, e a guarda de estilo reprova o literal.
 *
 * Os nove primeiros degraus são **exatamente** os tamanhos que o app já usava:
 * migrar para a escala não muda nenhum pixel. O último (`4xl`) é o do título em
 * display, que antes não existia.
 *
 * Tudo em `rem`, para respeitar o tamanho de fonte do sistema.
 */

export const ESCALA_TIPOGRAFICA = Object.freeze({
  '2xs': '0.6875rem',
  xs: '0.75rem',
  sm: '0.8125rem',
  base: '0.875rem',
  md: '0.9375rem',
  /** 16px: o mínimo de um campo, abaixo disso o iPhone dá zoom ao focar. */
  lg: '1rem',
  xl: '1.125rem',
  '2xl': '1.25rem',
  '3xl': '1.5rem',
  /** O título do período e dos estados vazios, sempre em display. */
  '4xl': '2.75rem',
});

/**
 * As famílias. As duas são variáveis e servidas pelo próprio app
 * (`apps/web/public/fonts`), com a fonte do sistema como reserva enquanto o
 * arquivo não chega (`font-display: swap`).
 *
 * A display (Fraunces) é só para títulos grandes e estados vazios, nunca para
 * texto corrido: ver docs/04-design-system.md, seção Tipografia.
 */
export const FONTES = Object.freeze({
  ui: "'Inter Variable', Inter, ui-sans-serif, system-ui, sans-serif",
  display: "'Fraunces Variable', Fraunces, Georgia, 'Times New Roman', serif",
});

export const TIPOGRAFIA = Object.freeze({
  escala: ESCALA_TIPOGRAFICA,
  fontes: FONTES,
});

/** Os tokens do `:root`: `--texto-<degrau>`, `--fonte-ui` e `--fonte-display`. */
export function tokensDeTipografia(): Record<string, string> {
  const degraus = Object.entries(ESCALA_TIPOGRAFICA).map(
    ([nome, valor]) => [`--texto-${nome}`, valor] as const,
  );

  return Object.fromEntries([
    ...degraus,
    ['--fonte-ui', FONTES.ui],
    ['--fonte-display', FONTES.display],
  ]);
}
