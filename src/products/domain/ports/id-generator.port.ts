export type GeneratedEntityId = string;

export interface IdGenerationOptions {
  readonly prefix?: string;
}

/**
 * Puerto de salida para generar identificadores únicos sin acoplar el dominio
 * a una librería criptográfica concreta.
 */
export interface IdGenerator {
  generate(options?: IdGenerationOptions): GeneratedEntityId;
}

export function isIdGenerator(value: unknown): value is IdGenerator {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return typeof candidate.generate === 'function';
}

export function hasGeneratedId(value: unknown): value is GeneratedEntityId {
  return typeof value === 'string' && value.trim().length > 0;
}