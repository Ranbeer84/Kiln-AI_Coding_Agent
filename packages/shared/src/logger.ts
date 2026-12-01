import type { DestinationStream, Logger } from 'pino';
import { pino } from 'pino';

export type { Logger };

export interface LoggerOptions {
  /** Logger name, e.g. "kiln-server". */
  name: string;
  /** Minimum level to emit. Defaults to "info". */
  level?: string;
  /** Human-readable output for local development. Ignored when `destination` is set. */
  pretty?: boolean;
  /** Custom destination stream (used by tests). */
  destination?: DestinationStream;
}

/** Field names whose values are never written to logs. */
const REDACTED_KEYS = [
  'password',
  'passwd',
  'secret',
  'token',
  'accessToken',
  'refreshToken',
  'apiKey',
  'api_key',
  'authorization',
  'cookie',
];

const REDACT_PATHS = [
  ...REDACTED_KEYS,
  ...REDACTED_KEYS.map((key) => `*.${key}`),
  'req.headers.authorization',
  'req.headers.cookie',
  'res.headers["set-cookie"]',
];

export function createLogger(options: LoggerOptions): Logger {
  const base = {
    name: options.name,
    level: options.level ?? 'info',
    redact: { paths: REDACT_PATHS, censor: '[REDACTED]' },
  };

  if (options.destination) {
    return pino(base, options.destination);
  }
  if (options.pretty) {
    return pino({ ...base, transport: { target: 'pino-pretty' } });
  }
  return pino(base);
}
