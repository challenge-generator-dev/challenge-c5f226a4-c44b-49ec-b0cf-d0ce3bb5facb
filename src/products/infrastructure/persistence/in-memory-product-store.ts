import { Product } from '../../domain/models/product';
import { ProductStore } from '../../domain/ports/product-store.port';

/**
 * Adaptador de persistencia compartido por las lecturas y las escrituras del catalogo.
 * Mantiene dos indices en memoria (por id y por sku normalizado) y entrega siempre
 * copias, de modo que ningun consumidor pueda mutar el estado interno.
 */
export class InMemoryProductStore implements ProductStore {
  private readonly productsById = new Map<string, Product>();
  private readonly productIdBySku = new Map<string, string>();

  constructor(seed: readonly Product[] = []) {
    for (const product of seed) {
      this.persist(product);
    }
  }

  /**
   * Vista materializada del catalogo, expuesta como copia para depuracion.
   */
  public get products(): Product[] {
    return this.takeSnapshot();
  }

  // Requerido por el puerto ProductStore; la lectura de catalogo se compone fuera del almacen.
  public async findAll(): Promise<Product[]> {
    return this.takeSnapshot();
  }

  public async findById(id: string): Promise<Product | null> {
    const product = this.productsById.get(id);
    return product ? this.copy(product) : null;
  }

  public async findBySku(sku: string): Promise<Product | null> {
    const productId = this.productIdBySku.get(this.normalizeSku(sku));

    if (productId === undefined) {
      return null;
    }

    const product = this.productsById.get(productId);
    return product ? this.copy(product) : null;
  }

  public async existsById(id: string): Promise<boolean> {
    return this.productsById.has(id);
  }

  public async existsBySku(sku: string): Promise<boolean> {
    return this.productIdBySku.has(this.normalizeSku(sku));
  }

  public async count(): Promise<number> {
    return this.productsById.size;
  }

  public async save(product: Product): Promise<any> {
    return this.copy(this.persist(product));
  }

  public async insert(product: Product): Promise<Product> {
    return this.copy(this.persist(product));
  }

  public async update(product: Product): Promise<any> {
    return this.copy(this.persist(product));
  }

  public async replace(product: Product): Promise<Product> {
    return this.copy(this.persist(product));
  }

  public async delete(id: string): Promise<any> {
    return this.removeById(id);
  }

  public async deleteById(id: string): Promise<any> {
    return this.removeById(id);
  }

  public async remove(id: string): Promise<any> {
    return this.removeById(id);
  }

  public async removeById(id: string): Promise<boolean> {
    const existing = this.productsById.get(id);

    if (!existing) {
      return false;
    }

    this.productsById.delete(id);

    const skuKey = this.normalizeSku(existing.sku);
    if (this.productIdBySku.get(skuKey) === id) {
      this.productIdBySku.delete(skuKey);
    }

    return true;
  }

  public async clear(): Promise<void> {
    this.productsById.clear();
    this.productIdBySku.clear();
  }

  private persist(product: Product): Product {
    if (!(product instanceof Product)) {
      throw new TypeError('El almacen solo admite instancias de Product.');
    }

    if (typeof product.id !== 'string' || product.id.trim() === '') {
      throw new TypeError('El producto debe tener un identificador no vacio.');
    }

    const snapshot = this.copy(product);
    const previous = this.productsById.get(snapshot.id);
    const nextSkuKey = this.normalizeSku(snapshot.sku);

    if (previous) {
      const previousSkuKey = this.normalizeSku(previous.sku);
      const skuOwner = this.productIdBySku.get(previousSkuKey);

      if (previousSkuKey !== nextSkuKey && skuOwner === snapshot.id) {
        this.productIdBySku.delete(previousSkuKey);
      }
    }

    this.productsById.set(snapshot.id, snapshot);
    this.productIdBySku.set(nextSkuKey, snapshot.id);

    return snapshot;
  }

  private takeSnapshot(): Product[] {
    return Array.from(this.productsById.values(), (product) => this.copy(product));
  }

  private copy(product: Product): Product {
    return Product.from({
      id: product.id,
      name: product.name,
      sku: product.sku,
      price: product.price,
      description: product.description
    });
  }

  private normalizeSku(sku: string): string {
    return sku.trim().toUpperCase();
  }
}

export default InMemoryProductStore;