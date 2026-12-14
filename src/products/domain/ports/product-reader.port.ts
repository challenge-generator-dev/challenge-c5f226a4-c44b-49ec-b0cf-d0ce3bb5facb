import { Product } from '../models/product';

/**
 * Puerto de salida para las operaciones de lectura del catálogo.
 *
 * El dominio define este contrato y la infraestructura lo implementa: los casos
 * de uso dependen únicamente de la abstracción, nunca del almacenamiento concreto.
 * Toda implementación debe entregar instantáneas de los productos para que las
 * mutaciones externas no alteren el estado interno del almacén.
 */
export interface ProductReader {
  findAll(): Promise<Product[]>;
}

export type ProductReaderPort = ProductReader;