import {
  ESCALA_TIPOGRAFICA,
  FONTES,
  TIPOGRAFIA,
  tokensDeTipografia,
} from './tipografia';

describe('ESCALA_TIPOGRAFICA', () => {
  it('cobre os degraus que o app já usa, sem mudar nenhum tamanho', () => {
    expect(Object.values(ESCALA_TIPOGRAFICA).slice(0, 9)).toEqual([
      '0.6875rem',
      '0.75rem',
      '0.8125rem',
      '0.875rem',
      '0.9375rem',
      '1rem',
      '1.125rem',
      '1.25rem',
      '1.5rem',
    ]);
  });

  it('é toda em rem, para respeitar o tamanho de fonte do sistema', () => {
    for (const valor of Object.values(ESCALA_TIPOGRAFICA)) {
      expect(valor).toMatch(/^\d+(\.\d+)?rem$/);
    }
  });

  it('cresce sem repetir degrau', () => {
    const tamanhos = Object.values(ESCALA_TIPOGRAFICA).map(parseFloat);

    tamanhos.slice(1).forEach((tamanho, i) => {
      expect(tamanho).toBeGreaterThan(tamanhos[i]);
    });
  });

  it('o maior degrau é o do título em display, bem acima do resto', () => {
    const tamanhos = Object.values(ESCALA_TIPOGRAFICA).map(parseFloat);

    expect(tamanhos[tamanhos.length - 1]).toBeGreaterThanOrEqual(2.5);
  });
});

describe('FONTES', () => {
  it('a interface é Inter e termina em fonte do sistema', () => {
    expect(FONTES.ui).toMatch(/^'Inter Variable'/);
    expect(FONTES.ui).toMatch(/system-ui, sans-serif$/);
  });

  it('a display é Fraunces e termina em serifa genérica', () => {
    expect(FONTES.display).toMatch(/^'Fraunces Variable'/);
    expect(FONTES.display).toMatch(/serif$/);
  });
});

describe('tokensDeTipografia', () => {
  const tokens = tokensDeTipografia();

  it('nomeia cada degrau como `--texto-<degrau>`', () => {
    expect(tokens['--texto-xs']).toBe('0.75rem');
    expect(tokens['--texto-base']).toBe('0.875rem');
  });

  it('um token por degrau, mais as duas fontes', () => {
    expect(Object.keys(tokens)).toHaveLength(
      Object.keys(ESCALA_TIPOGRAFICA).length + 2,
    );
    expect(tokens['--fonte-ui']).toBe(FONTES.ui);
    expect(tokens['--fonte-display']).toBe(FONTES.display);
  });

  it('só emite o que existe na escala', () => {
    expect(TIPOGRAFIA.escala).toBe(ESCALA_TIPOGRAFICA);
  });
});
