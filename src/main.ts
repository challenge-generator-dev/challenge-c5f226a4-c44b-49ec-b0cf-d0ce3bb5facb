import type { Server } from 'node:http';
import { runServerCli } from './server';

const SHUTDOWN_TIMEOUT_MS = 10_000;

function reportStartupError(error: unknown): void {
  const detail = error instanceof Error ? error.stack ?? error.message : String(error);
  console.error(`[main] Unexpected startup failure: ${detail}`);
  process.exitCode = 1;
}

function registerGracefulShutdown(server: Server): void {
  let shuttingDown = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shuttingDown) {
      return;
    }

    shuttingDown = true;
    console.info(`[main] ${signal} received. Closing the HTTP server.`);

    const forceCloseTimer = setTimeout(() => {
      console.error('[main] Graceful shutdown timed out. Closing open connections.');
      server.closeAllConnections();
      process.exitCode = 1;
    }, SHUTDOWN_TIMEOUT_MS);

    forceCloseTimer.unref();

    server.close((error?: Error) => {
      clearTimeout(forceCloseTimer);

      if (error !== undefined) {
        console.error(`[main] HTTP server closed with an error: ${error.message}`);
        process.exitCode = 1;
        return;
      }

      console.info('[main] HTTP server stopped cleanly.');
    });

    server.closeIdleConnections();
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

export async function bootstrap(): Promise<void> {
  const server = await runServerCli();

  if (server === undefined) {
    return;
  }

  registerGracefulShutdown(server);
}

function isDirectExecution(): boolean {
  return typeof require === 'function' && typeof module !== 'undefined' && require.main === module;
}

if (isDirectExecution()) {
  void bootstrap().catch(reportStartupError);
}