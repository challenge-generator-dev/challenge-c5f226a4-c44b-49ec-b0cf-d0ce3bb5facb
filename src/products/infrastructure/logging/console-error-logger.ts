import { ErrorLogger } from '../../domain/ports/error-logger.port';

interface ErrorLogEntry {
  timestamp: string;
  level: 'error';
  name: string;
  message: string;
  stack?: string;
  cause?: string;
  context?: unknown;
}

/**
 * Adaptador del puerto de logging que escribe una linea JSON por error en stderr.
 * Normaliza valores lanzados que no son instancias de Error, evita referencias
 * circulares al serializar y nunca propaga fallos: registrar un error no debe
 * convertir un fallo controlado en una caida del proceso.
 */
export class ConsoleErrorLogger implements ErrorLogger {
  private readonly writer: (line: string) => void;

  constructor(writer?: (line: string) => void) {
    this.writer = writer ?? ((line: string): void => console.error(line));
  }

  public logError(error: unknown, context?: unknown): void {
    this.write(error, context);
  }

  public error(error: unknown, context?: unknown): void {
    this.write(error, context);
  }

  public log(error: unknown, context?: unknown): void {
    this.write(error, context);
  }

  public capture(error: unknown, context?: unknown): void {
    this.write(error, context);
  }

  public captureError(error: unknown, context?: unknown): void {
    this.write(error, context);
  }

  private write(error: unknown, context?: unknown): void {
    const entry = this.buildEntry(error, context);
    const line = this.serialize(entry);

    try {
      this.writer(line);
    } catch {
      // Un writer defectuoso no debe alterar la respuesta ni tumbar el proceso.
    }
  }

  private buildEntry(error: unknown, context?: unknown): ErrorLogEntry {
    const timestamp = new Date().toISOString();

    if (error instanceof Error) {
      return {
        timestamp,
        level: 'error',
        name: error.name,
        message: error.message,
        stack: error.stack,
        cause: this.describeCause((error as Error & { cause?: unknown }).cause),
        context
      };
    }

    return {
      timestamp,
      level: 'error',
      name: 'NonErrorThrown',
      message: this.describeUnknown(error),
      context
    };
  }

  private describeCause(cause: unknown): string | undefined {
    if (cause === undefined || cause === null) {
      return undefined;
    }

    if (cause instanceof Error) {
      return `${cause.name}: ${cause.message}`;
    }

    return this.describeUnknown(cause);
  }

  private describeUnknown(value: unknown): string {
    if (typeof value === 'string') {
      return value;
    }

    if (value === undefined) {
      return 'Se lanzo un error sin informacion adicional.';
    }

    if (typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint') {
      return String(value);
    }

    return this.serializeSafely(value);
  }

  private serialize(entry: ErrorLogEntry): string {
    const serialized = this.serializeSafely(entry);

    if (serialized !== undefined) {
      return serialized;
    }

    return `${entry.timestamp} ${entry.name}: ${entry.message}`;
  }

  private serializeSafely(value: unknown): string {
    const seen = new WeakSet<object>();

    try {
      const serialized = JSON.stringify(value, (_key, candidate: unknown) => {
        if (typeof candidate === 'bigint') {
          return candidate.toString();
        }

        if (typeof candidate === 'object' && candidate !== null) {
          if (seen.has(candidate)) {
            return '[Circular]';
          }

          seen.add(candidate);
        }

        return candidate;
      });

      return serialized ?? String(value);
    } catch {
      return String(value);
    }
  }
}

export default ConsoleErrorLogger;