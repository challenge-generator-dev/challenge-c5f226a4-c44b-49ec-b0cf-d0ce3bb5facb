import type { Product } from '../models/product';

/**
 * Puerto de salida (driven port) para las operaciones de escritura del catálogo.
 *
 * Los casos de uso dependen de este contrato y nunca del mecanismo concreto de
 * persistencia. La implementación puede vivir en memoria, en una base de datos o
 * detrás de un servicio externo, siempre que respete las mismas garantías:
 *
 * - Las escrituras reciben productos del dominio ya validados; el puerto no
 *   repite reglas de negocio ni normaliza datos de entrada.
 * - Cualquier fallo técnico del almacenamiento se traduce a ProductStorageError
 *   para no filtrar detalles de infraestructura hacia la aplicación.
 * - La unicidad del sku y la existencia del producto se verifican antes de
 *   escribir, de modo que los casos de uso puedan lanzar DuplicateSkuError,
 *   DuplicateProductError o ProductNotFoundError con semántica de dominio.
 * - Las lecturas posteriores deben observar la misma fuente de verdad que estas
 *   escrituras: un alta confirmada tiene que ser visible para el catálogo.
 *
 * El puerto no expone transacciones, conexiones ni estructuras del almacén:
 * esas decisiones pertenecen exclusivamente al adaptador de persistencia.
 */
export interface ProductWriter {
  /**
   * Indica si ya existe un producto registrado con el sku normalizado.
   * Permite validar la unicidad antes de intentar una escritura.
   */
  existsBySku(sku: string): Promise<boolean>;

  /**
   * Persiste un producto nuevo en el catálogo. La implementación debe tratar
   * el producto recibido como una instantánea inmutable del dominio.
   */
  save(product: Product): Promise<void>;

  /**
   * Reemplaza por completo un producto existente conservando su identidad.
   * Si el producto no existe, la operación debe fallar sin crear uno nuevo.
   */
  replace(product: Product): Promise<void>;

  /**
   * Elimina el producto identificado por su id. La operación no debe exponer
   * si el fallo proviene de una conexión, una consulta o una colección interna.
   */
  deleteById(id: string): Promise<void>;
}