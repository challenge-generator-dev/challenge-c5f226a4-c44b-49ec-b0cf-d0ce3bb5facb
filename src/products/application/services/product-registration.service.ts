// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductCreateData } from '../../domain/models/product-create-data';
import { Product } from '../../domain/models/product';
import { IdGenerator } from '../../domain/ports/id-generator.port';
import { ProductWriter } from '../../domain/ports/product-writer.port';

/**
 * Caso de uso de registro de productos.
 *
 * Superficie de practica: las dependencias ya estan inyectadas. La implementacion
 * debe coordinar la deteccion de duplicados, la generacion del identificador y la
 * persistencia sin trasladar reglas de negocio al controlador.
 */
export class ProductRegistrationService {
  constructor(
    private readonly productWriter: ProductWriter,
    private readonly idGenerator: IdGenerator,
  ) {}

  async register(data: ProductCreateData): Promise<Product> {
    // TODO(reto): rechaza un nombre existente con DuplicateProductError y un SKU
    // existente con DuplicateSkuError antes de persistir.
    // TODO(reto): construye el Product con un identificador de IdGenerator y
    // delega la escritura en ProductWriter. Propaga los errores de dominio y
    // traduce los fallos tecnicos de almacenamiento a ProductStorageError.
    throw new Error('TODO(reto): product registration pending implementation');
  }

  async create(data: ProductCreateData): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async registerProduct(data: ProductCreateData): Promise<Product> {
    throw new Error('TODO(reto): registerProduct');
  }

  async createProduct(data: ProductCreateData): Promise<Product> {
    throw new Error('TODO(reto): createProduct');
  }

  async execute(data: ProductCreateData): Promise<Product> {
    throw new Error('TODO(reto): execute');
  }
}