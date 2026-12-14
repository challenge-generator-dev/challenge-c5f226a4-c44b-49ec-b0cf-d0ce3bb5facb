import { ProductResponseMappingError } from '../../domain/errors/product-response-mapping.error';
import { Product } from '../../domain/models/product';
import { ProductResponse } from '../../domain/models/product-response';

export class ProductResponseMapper {
  toResponse(product: Product): ProductResponse {
    this.assertProduct(product);

    const { id, name, sku, price, description } = product;

    try {
      return ProductResponse.from({
        id,
        name,
        sku,
        price,
        ...(description !== undefined ? { description } : {})
      });
    } catch (error) {
      if (error instanceof ProductResponseMappingError) {
        throw error;
      }

      const detail = error instanceof Error ? error.message : 'error desconocido';
      throw new ProductResponseMappingError(
        `No fue posible construir la respuesta del producto: ${detail}`
      );
    }
  }

  toResponseList(products: readonly Product[]): ProductResponse[] {
    if (!Array.isArray(products)) {
      throw new ProductResponseMappingError(
        'La coleccion de productos no tiene un formato valido.'
      );
    }

    return products.map((product, index) => {
      try {
        return this.toResponse(product);
      } catch (error) {
        if (error instanceof ProductResponseMappingError) {
          throw error;
        }

        const detail = error instanceof Error ? error.message : 'error desconocido';
        throw new ProductResponseMappingError(
          `No fue posible convertir el producto en la posicion ${index}: ${detail}`
        );
      }
    });
  }

  map(product: Product): ProductResponse {
    return this.toResponse(product);
  }

  mapMany(products: readonly Product[]): ProductResponse[] {
    return this.toResponseList(products);
  }

  private assertProduct(product: Product): void {
    if (product === null || typeof product !== 'object') {
      throw new ProductResponseMappingError('El producto recibido no es valido.');
    }

    if (typeof product.id !== 'string' || product.id.trim() === '') {
      throw new ProductResponseMappingError('El producto no tiene un id publico valido.');
    }

    if (typeof product.name !== 'string') {
      throw new ProductResponseMappingError('El producto no tiene un nombre valido.');
    }

    if (typeof product.sku !== 'string' || product.sku.trim() === '') {
      throw new ProductResponseMappingError('El producto no tiene un sku valido.');
    }

    if (typeof product.price !== 'number' || !Number.isFinite(product.price)) {
      throw new ProductResponseMappingError('El producto no tiene un precio valido.');
    }

    if (product.description !== undefined && typeof product.description !== 'string') {
      throw new ProductResponseMappingError(
        'La descripcion del producto no tiene un formato valido.'
      );
    }
  }
}

export default ProductResponseMapper;