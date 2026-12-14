import type { ProductCreateData } from '../models/product-create-data';

/**
 * Puerto de entrada (driving port) que define el contrato de validación de los
 * datos con los que se registra un producto en el catálogo.
 *
 * El dominio declara esta abstracción para que cualquier adaptador de entrada
 * (controlador HTTP, consumidor de eventos o comando) entregue el payload crudo
 * y reciba un comando ya validado y normalizado, sin conocer las reglas
 * concretas de validación ni el origen de los datos.
 *
 * Contrato de la operación:
 * - name y sku se recortan y no pueden quedar vacíos.
 * - sku se normaliza a mayúsculas para que las comparaciones sean consistentes.
 * - price debe ser un número finito mayor que cero.
 * - description es opcional; si se omite no se inventa un valor por defecto.
 *
 * Si alguna regla falla, la implementación debe lanzar ProductValidationError
 * con el detalle por campo antes de que exista cualquier intento de escritura.
 */
export interface ProductInputValidation {
  validateCreate(payload: unknown): ProductCreateData;
}