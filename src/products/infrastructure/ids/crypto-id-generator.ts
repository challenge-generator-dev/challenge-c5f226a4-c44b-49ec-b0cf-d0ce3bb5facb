import { randomBytes, randomUUID } from 'node:crypto';

import { IdGenerator } from '../../domain/ports/id-generator.port';

const UUID_V4_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Adaptador de generacion de identificadores basado en la criptografia del runtime.
 * Usa randomUUID de Node 22 y conserva un respaldo con randomBytes para entornos
 * donde esa funcion no este disponible. El generador no depende de estado externo,
 * por lo que puede compartirse como instancia unica sin efectos colaterales.
 */
export class CryptoIdGenerator implements IdGenerator {
  private readonly uuidFactory: () => string;

  constructor(uuidFactory?: () => string) {
    this.uuidFactory = uuidFactory ?? ((): string => this.createUuid());
  }

  public generate(): string {
    return this.uuidFactory();
  }

  public generateId(): string {
    return this.generate();
  }

  public nextId(): string {
    return this.generate();
  }

  public next(): string {
    return this.generate();
  }

  public createId(): string {
    return this.generate();
  }

  public generateMany(count: number): string[] {
    if (!Number.isInteger(count) || count < 0) {
      throw new RangeError('La cantidad de identificadores debe ser un entero no negativo.');
    }

    return Array.from({ length: count }, () => this.generate());
  }

  public isValid(id: string): boolean {
    return typeof id === 'string' && UUID_V4_PATTERN.test(id);
  }

  private createUuid(): string {
    if (typeof randomUUID === 'function') {
      return randomUUID();
    }

    return this.createUuidFromRandomBytes();
  }

  private createUuidFromRandomBytes(): string {
    const bytes = randomBytes(16);

    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;

    const hex = bytes.toString('hex');

    return [
      hex.slice(0, 8),
      hex.slice(8, 12),
      hex.slice(12, 16),
      hex.slice(16, 20),
      hex.slice(20, 32)
    ].join('-');
  }
}

export default CryptoIdGenerator;