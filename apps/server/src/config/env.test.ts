import { describe, expect, it } from 'vitest';
import { EnvError, parseEnv } from './env';

const valid = {
  KILN_DATABASE_URL: 'postgresql://kiln:s3cret-pass@localhost:5432/kiln',
  KILN_REDIS_URL: 'redis://localhost:6379',
};

describe('parseEnv', () => {
  it('applies defaults for optional variables', () => {
    const env = parseEnv(valid);
    expect(env).toMatchObject({
      KILN_NODE_ENV: 'development',
      KILN_LOG_LEVEL: 'info',
      KILN_SERVER_HOST: '127.0.0.1',
      KILN_SERVER_PORT: 3001,
      KILN_WEB_ORIGIN: 'http://localhost:5173',
    });
  });

  it('coerces the port to a number', () => {
    expect(parseEnv({ ...valid, KILN_SERVER_PORT: '4010' }).KILN_SERVER_PORT).toBe(4010);
  });

  it('rejects a missing database URL and names the variable', () => {
    expect(() => parseEnv({ KILN_REDIS_URL: valid.KILN_REDIS_URL })).toThrow(/KILN_DATABASE_URL/);
  });

  it('rejects an out-of-range port', () => {
    expect(() => parseEnv({ ...valid, KILN_SERVER_PORT: '70000' })).toThrow(EnvError);
  });

  it('rejects a non-postgres database URL without echoing the value', () => {
    const bad = 'mysql://user:topsecret@localhost/db';
    try {
      parseEnv({ ...valid, KILN_DATABASE_URL: bad });
      expect.unreachable('parseEnv should have thrown');
    } catch (error) {
      expect(error).toBeInstanceOf(EnvError);
      expect((error as Error).message).toContain('KILN_DATABASE_URL');
      expect((error as Error).message).not.toContain('topsecret');
    }
  });

  it('rejects an unknown log level', () => {
    expect(() => parseEnv({ ...valid, KILN_LOG_LEVEL: 'loud' })).toThrow(/KILN_LOG_LEVEL/);
  });
});
