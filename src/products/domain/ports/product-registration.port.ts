import type { ProductResponse } from '../models/product-response';

/**
 * Puerto de entrada (driving port) que expone el caso de uso de registro de
 * productos del catálogo.
 *
 * Los adaptadores de entrada invocan esta operación con el payload tal como
 * llega desde el exterior. El caso de uso orquesta, en este orden:
 *
 * 1. La validación y normalización del comando mediante ProductInputValidation.
 * 2. La verificación de unicidad del sku antes de cualquier escritura.
 * 3. La generación de identidad y la persistencia mediante los puertos de
 *    salida, sin conocer el almacén concreto.
 * 4. La traducción del producto resultante a ProductResponse mediante el mapper
 *    de aplicación, para no filtrar atributos internos de la entidad.
 *
 * La operación es asíncrona porque la persistencia puede delegar en un
 * adaptador externo. Los fallos de dominio (validación, sku duplicado o
 * respuesta imposible de mapear) se propagan con sus errores tipados; el
 * adaptador HTTP es el único responsable de convertirlos en respuestas HTTP.
 */
export interface ProductRegistration {
  /**
   * Registra un producto a partir de un payload de origen externo y devuelve
   * la representación pública del producto creado.
   */
  register(payload: unknown): Promise<ProductResponse>;
}