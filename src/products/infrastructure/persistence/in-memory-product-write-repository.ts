// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductCreateData } from '../../domain/models/product-create-data';
import { Product } from '../../domain/models/product';
import { ProductStore } from '../../domain/ports/product-store.port';

/**
 * Adaptador de escritura sobre el almacen en memoria compartido.
 *
 * Superficie de practica: cada operacion debe trabajar sobre instantaneas del
 * ProductStore, conservar el aislamiento de las entidades y traducir los fallos
 * del almacen a ProductStorageError sin filtrar detalles tecnicos.
 */
export class InMemoryProductWriteRepository {
  constructor(private readonly productStore: ProductStore) {}

  async findByName(name: string): Promise<any> {
    // TODO(reto): localiza el producto por nombre usando una lectura aislada del
    // ProductStore. No expongas referencias mutables del almacen.
    throw new Error('TODO(reto): find product by name pending implementation');
  }

  async findBySku(sku: string): Promise<any> {
    // TODO(reto): localiza el producto por SKU normalizado usando ProductStore.
    throw new Error('TODO(reto): find product by SKU pending implementation');
  }

  async findById(id: string): Promise<any> {
    // TODO(reto): localiza el producto por identificador y devuelve una copia.
    throw new Error('TODO(reto): find product by id pending implementation');
  }

  async existsByName(name: string): Promise<any> {
    // TODO(reto): comprueba la existencia del nombre sin modificar el almacen.
    throw new Error('TODO(reto): name existence check pending implementation');
  }

  async existsBySku(sku: string): Promise<any> {
    // TODO(reto): comprueba la existencia del SKU sin modificar el almacen.
    throw new Error('TODO(reto): SKU existence check pending implementation');
  }

  async nameExists(name: string): Promise<any> {
    throw new Error('TODO(reto): nameExists');
  }

  async skuExists(sku: string): Promise<any> {
    throw new Error('TODO(reto): skuExists');
  }

  async save(product: Product): Promise<any> {
    // TODO(reto): persiste el producto de forma atomica. Si el SKU ya existe,
    // lanza DuplicateSkuError; si el nombre ya existe, DuplicateProductError.
    throw new Error('TODO(reto): product persistence pending implementation');
  }

  async create(product: Product): Promise<any> {
    throw new Error('TODO(reto): create');
  }

  async insert(product: Product): Promise<any> {
    throw new Error('TODO(reto): insert');
  }

  async replace(...args: unknown[]): Promise<any> {
    // TODO(reto): sustituye el producto indicado conservando las reglas de
    // duplicidad y senala la ausencia con ProductNotFoundError cuando corresponda.
    throw new Error('TODO(reto): product replacement pending implementation');
  }

  async update(...args: unknown[]): Promise<any> {
    throw new Error('TODO(reto): update');
  }

  async delete(id: string): Promise<any> {
    // TODO(reto): elimina el producto y confirma si existia antes de escribir.
    throw new Error('TODO(reto): product deletion pending implementation');
  }

  async deleteById(id: string): Promise<any> {
    throw new Error('TODO(reto): deleteById');
  }

  async remove(id: string): Promise<any> {
    throw new Error('TODO(reto): remove');
  }

  async removeById(id: string): Promise<any> {
    throw new Error('TODO(reto): removeById');
  }
}