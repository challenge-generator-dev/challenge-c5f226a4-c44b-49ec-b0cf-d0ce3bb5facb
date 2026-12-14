export type NodeEnvironment = 'development' | 'test' | 'production';

export interface AppEnvironment {
  readonly nodeEnv: NodeEnvironment;
  readonly port: number;
  readonly host: string;
  readonly productsServiceUrl: string | null;
  readonly requestTimeoutMs: number;
  readonly NODE_ENV: NodeEnvironment;
  readonly PORT: number;
  readonly HOST: string;
}

const DEFAULT_PORT = 3000;
const DEFAULT_HOST = '0.0.0.0';
const DEFAULT_TIMEOUT_MS = 5000;

function normalizeNodeEnv(rawValue: string | undefined): NodeEnvironment {
  const value = rawValue?.trim().toLowerCase();

  if (value === 'production' || value === 'test') {
    return value;
  }

  return 'development';
}

function parsePort(rawValue: string | undefined): number {
  if (rawValue === undefined || rawValue.trim() === '') {
    return DEFAULT_PORT;
  }

  const parsedValue = Number(rawValue);

  if (!Number.isInteger(parsedValue) || parsedValue < 0 || parsedValue > 65535) {
    return DEFAULT_PORT;
  }

  return parsedValue;
}

function parsePositiveInteger(rawValue: string | undefined, fallback: number): number {
  if (rawValue === undefined || rawValue.trim() === '') {
    return fallback;
  }

  const parsedValue = Number(rawValue);

  if (!Number.isInteger(parsedValue) || parsedValue <= 0) {
    return fallback;
  }

  return parsedValue;
}

function parseHttpUrl(rawValue: string | undefined): string | null {
  if (rawValue === undefined || rawValue.trim() === '') {
    return null;
  }

  try {
    const parsedUrl = new URL(rawValue.trim());

    if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
      return null;
    }

    return parsedUrl.toString().replace(/\/$/, '');
  } catch {
    return null;
  }
}

export function loadEnvironment(source: NodeJS.ProcessEnv = process.env): AppEnvironment {
  const nodeEnv = normalizeNodeEnv(source.NODE_ENV);
  const port = parsePort(source.PORT);
  const host = source.HOST?.trim() || DEFAULT_HOST;
  const requestTimeoutMs = parsePositiveInteger(source.PRODUCTS_TIMEOUT_MS, DEFAULT_TIMEOUT_MS);
  const productsServiceUrl = parseHttpUrl(
    source.PRODUCTS_SERVICE_URL ?? source.PRODUCT_CATALOG_URL ?? source.CATALOG_SERVICE_URL
  );

  return Object.freeze({
    nodeEnv,
    port,
    host,
    productsServiceUrl,
    requestTimeoutMs,
    NODE_ENV: nodeEnv,
    PORT: port,
    HOST: host
  });
}

export const env: AppEnvironment = loadEnvironment();
export const config: AppEnvironment = env;
export const environment: AppEnvironment = env;
export const loadConfig = loadEnvironment;

export function getEnvironment(): AppEnvironment {
  return env;
}

export default env;