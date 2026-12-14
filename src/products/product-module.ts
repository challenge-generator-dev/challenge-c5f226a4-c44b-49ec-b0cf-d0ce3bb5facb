import express, { type Application, type Router } from 'express';

import { isProductCreateData } from './domain/models/product-create-data';
import type { ProductResponse } from './domain/models/product-response';
import type { ProductRegistration } from './domain/ports/product-registration.port';
import { ProductResponseMapper } from './application/mappers/product-response.mapper';
import { ProductCatalogService } from './application/services/product-catalog.service';
import { ProductRegistrationService } from './application/services/product-registration.service';
import { ProductInputValidator } from './application/validators/product-input.validator';
import { CreateProductController } from './infrastructure/http/controllers/create-product.controller';
import { ProductMaintenanceController } from './infrastructure/http/controllers/product-maintenance.controller';
import { ProductsController } from './infrastructure/http/controllers/products.controller';
import { createProductRoutes } from './infrastructure/http/routes/product-routes';
import { CryptoIdGenerator } from './infrastructure/ids/crypto-id-generator';
import { ConsoleErrorLogger } from './infrastructure/logging/console-error-logger';
import { InMemoryProductRepository } from './infrastructure/persistence/in-memory-product-repository';
import { InMemoryProductStore } from './infrastructure/persistence/in-memory-product-store';
import { InMemoryProductWriteRepository } from './infrastructure/persistence/in-memory-product-write-repository';

export interface ProductModuleControllers {
  readonly products: ProductsController;
  readonly createProduct: CreateProductController;
  readonly maintenance: ProductMaintenanceController;
}

export interface ProductModuleComponents {
  readonly router: Router;
  readonly productRouter: Router;
  readonly routes: Router;
  readonly store: InMemoryProductStore;
  readonly productStore: InMemoryProductStore;
  readonly productReader: InMemoryProductRepository;
  readonly productWriter: InMemoryProductWriteRepository;
  readonly productCatalog: ProductCatalogService;
  readonly productRegistration: ProductRegistrationService;
  readonly productRegistrationService: ProductRegistrationService;
  readonly registrationPort: ProductRegistration;
  readonly productResponseMapper: ProductResponseMapper;
  readonly idGenerator: CryptoIdGenerator;
  readonly errorLogger: ConsoleErrorLogger;
  readonly controllers: ProductModuleControllers;
}

export type ProductModuleRouter = Router & ProductModuleComponents;
export type ProductModule = ProductModuleRouter;

// Adapta el caso de uso de registro al puerto que consume el controlador HTTP.
function createRegistrationPort(
  registrationService: ProductRegistrationService,
  guard: ProductInputValidator,
  responseMapper: ProductResponseMapper
): ProductRegistration {
  return {
    async register(payload: unknown): Promise<ProductResponse> {
      const data = isProductCreateData(payload) ? payload : guard.validateCreate(payload);
      const product = await registrationService.register(data);

      return responseMapper.toResponse(product);
    }
  };
}

// Punto único de composición: los adaptadores comparten el mismo almacén en memoria.
export function createProductModule(): ProductModuleRouter {
  const productStore = new InMemoryProductStore();
  const productReader = new InMemoryProductRepository(productStore);
  const productWriter = new InMemoryProductWriteRepository(productStore);
  const idGenerator = new CryptoIdGenerator();
  const errorLogger = new ConsoleErrorLogger();
  const inputGuard = new ProductInputValidator();
  const productResponseMapper = new ProductResponseMapper();

  const catalogUseCase = new ProductCatalogService(productReader);
  const productRegistrationService = new ProductRegistrationService(productWriter, idGenerator);
  const registrationPort = createRegistrationPort(
    productRegistrationService,
    inputGuard,
    productResponseMapper
  );

  const listController = new ProductsController(catalogUseCase);
  const createProductController = new CreateProductController(
    inputGuard,
    registrationPort,
    productWriter,
    errorLogger
  );
  const productMaintenanceController = new ProductMaintenanceController(
    inputGuard,
    productReader,
    productWriter,
    errorLogger
  );

  const controllers: ProductModuleControllers = {
    products: listController,
    createProduct: createProductController,
    maintenance: productMaintenanceController
  };

  const productRoutes = createProductRoutes({
    listProducts: listController.list.bind(listController),
    createProduct: createProductController.create.bind(createProductController),
    replaceProduct: productMaintenanceController.replace.bind(productMaintenanceController),
    deleteProduct: productMaintenanceController.remove.bind(productMaintenanceController)
  });

  const router = express.Router();
  router.use(express.json());
  router.use(productRoutes);

  return Object.assign(router, {
    router,
    productRouter: router,
    routes: productRoutes,
    store: productStore,
    productStore,
    productReader,
    productWriter,
    productCatalog: catalogUseCase,
    productRegistration: productRegistrationService,
    productRegistrationService,
    registrationPort,
    productResponseMapper,
    idGenerator,
    errorLogger,
    controllers
  });
}

export const buildProductModule = createProductModule;
export const createProductsModule = createProductModule;
export const createProductRouter = createProductModule;
export const buildProductRouter = createProductModule;

export function mountProductModule(application: Application, basePath = '/'): Application {
  application.use(basePath, createProductModule());

  return application;
}

export const registerProductModule = mountProductModule;
export const setupProductModule = mountProductModule;

export default createProductModule;