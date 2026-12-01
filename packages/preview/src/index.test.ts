import { describe, expect, it } from 'vitest';
import { PACKAGE_NAME } from './index';

describe('@kiln/preview', () => {
  it('exposes its package name', () => {
    expect(PACKAGE_NAME).toBe('@kiln/preview');
  });
});
