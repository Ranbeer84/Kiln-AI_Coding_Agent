import { Writable } from 'node:stream';
import { describe, expect, it } from 'vitest';
import { createLogger } from './logger';

function capture(): { stream: Writable; lines: () => Record<string, unknown>[] } {
  const chunks: string[] = [];
  const stream = new Writable({
    write(chunk, _encoding, callback) {
      chunks.push(chunk.toString());
      callback();
    },
  });
  return {
    stream,
    lines: () =>
      chunks
        .join('')
        .split('\n')
        .filter(Boolean)
        .map((line) => JSON.parse(line) as Record<string, unknown>),
  };
}

describe('createLogger', () => {
  it('writes structured JSON with the logger name and message', () => {
    const { stream, lines } = capture();
    const logger = createLogger({ name: 'test-logger', destination: stream });
    logger.info({ taskId: 't-1' }, 'hello');
    const [entry] = lines();
    expect(entry).toMatchObject({ name: 'test-logger', msg: 'hello', taskId: 't-1' });
  });

  it('respects the minimum level', () => {
    const { stream, lines } = capture();
    const logger = createLogger({ name: 'test-logger', level: 'warn', destination: stream });
    logger.info('hidden');
    logger.warn('shown');
    expect(lines().map((entry) => entry.msg)).toEqual(['shown']);
  });

  it('redacts secrets at the top level and one level deep', () => {
    const { stream, lines } = capture();
    const logger = createLogger({ name: 'test-logger', destination: stream });
    logger.info({ apiKey: 'sk-top-secret', config: { password: 'hunter2' } }, 'config loaded');
    const raw = JSON.stringify(lines());
    expect(raw).not.toContain('sk-top-secret');
    expect(raw).not.toContain('hunter2');
    expect(raw).toContain('[REDACTED]');
  });

  it('redacts authorization headers on request objects', () => {
    const { stream, lines } = capture();
    const logger = createLogger({ name: 'test-logger', destination: stream });
    logger.info({ req: { headers: { authorization: 'Bearer abc123' } } }, 'request');
    expect(JSON.stringify(lines())).not.toContain('abc123');
  });
});
