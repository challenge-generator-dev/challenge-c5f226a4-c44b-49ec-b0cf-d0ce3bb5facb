// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductCreateData } from '../../domain/models/product-create-data';
import { ProductValidationError } from '../../domain/errors/product-validation.error';
import { ProductInputValidation } from '../../domain/ports/product-input-validation.port';

export class ProductInputValidator implements ProductInputValidation {
  validateCreate(payload: unknown): ProductCreateData {
    throw new Error('TODO(reto): validateCreate');
  }

  private asRecord(payload: unknown): Record<string, unknown> {
    throw new Error('TODO(reto): asRecord');
  }
}

export default ProductInputValidator;