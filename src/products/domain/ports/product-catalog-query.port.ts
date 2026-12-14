import { Product } from '../models/product';

/**
 * Puerto de entrada que expone las consultas del catálogo de productos.
 *
 * Los adaptadores primarios (controladores HTTP) invocan los casos de uso a
 * través de este contrato. La implementación orquesta la lectura mediante el
 * puerto ProductReader y traduce cualquier fallo del almacenamiento en el error
 * de dominio CatalogUnavailableError, sin filtrar detalles técnicos.
 */
export interface ProductCatalogQuery {
  listProducts(): Promise<Product[]>;
}

export type ProductCatalogQueryPort = ProductCatalogQuery;