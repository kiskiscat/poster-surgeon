import { expect, it } from 'vitest';
import { proof, original } from '../src/proof';
it('darkening ink increases measured contrast', () =>
  expect(Number(proof([true, false, false]).contrast)).toBeGreaterThan(
    Number(proof(original).contrast),
  ));
it('changing leading preserves ink and width', () =>
  expect(proof([false, false, true])).toEqual({ ...proof(original), leading: 1.55 }));
