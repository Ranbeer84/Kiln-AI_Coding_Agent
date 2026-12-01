import { describe, expect, it } from 'vitest';
import { APP_NAME, APP_TAGLINE } from './index';

describe('@kiln/web', () => {
  it('exposes the product name and tagline', () => {
    expect(APP_NAME).toBe('Kiln');
    expect(APP_TAGLINE).toBe('Build. Run. Verify.');
  });
});
