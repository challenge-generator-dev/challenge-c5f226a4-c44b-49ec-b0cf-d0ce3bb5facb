import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import type { Express } from 'express';
import { app } from './app';
import { env } from './config/env';

interface ListeningAddress {
  readonly host: string;
  readonly port: number;
}

function resolveListeningAddress(server: Server): ListeningAddress {
  const address = server.address();

  if (address !== null && typeof address === 'object') {
    const addressInfo = address as AddressInfo;
    return {
      host: addressInfo.address,
      port: addressInfo.port
    };
  }

  return {
    host: env.host,
    port: env.port
  };
}

function formatHostForUrl(host: string): string {
  if (host === '0.0.0.0' || host === '::') {
    return 'localhost';
  }

  return host.includes(':') ? `[${host}]` : host;
}

function reportStartupError(error: unknown): void {
  const detail = error instanceof Error ? error.stack ?? error.message : String(error);
  console.error(`[server] Unable to start the product catalog API: ${detail}`);
  process.exitCode = 1;
}

export function createHttpServer(application: Express = app): Server {
  const server = createServer(application);
  server.requestTimeout = env.requestTimeoutMs;
  return server;
}

export async function startServer(application: Express = app): Promise<Server> {
  const server = createHttpServer(application);

  await new Promise<void>((resolve, reject) => {
    const handleStartupError = (error: Error): void => {
      server.removeListener('listening', handleListening);
      reject(error);
    };

    const handleListening = (): void => {
      server.removeListener('error', handleStartupError);
      resolve();
    };

    server.once('error', handleStartupError);
    server.once('listening', handleListening);
    server.listen(env.port, env.host);
  });

  server.on('error', (error: Error) => {
    console.error(`[server] HTTP server error: ${error.message}`);
  });

  const address = resolveListeningAddress(server);
  const printableHost = formatHostForUrl(address.host);
  console.info(
    `[server] Product catalog API listening on http://${printableHost}:${address.port} (${env.nodeEnv})`
  );

  return server;
}

export async function runServerCli(): Promise<Server | undefined> {
  try {
    return await startServer();
  } catch (error) {
    reportStartupError(error);
    return undefined;
  }
}

function isDirectExecution(): boolean {
  return typeof require === 'function' && typeof module !== 'undefined' && require.main === module;
}

if (isDirectExecution()) {
  void runServerCli().catch(reportStartupError);
}