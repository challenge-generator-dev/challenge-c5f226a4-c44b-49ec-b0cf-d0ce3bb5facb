import { NextFunction, Request, RequestHandler, Response, Router } from 'express';

export type ProductRouteHandler = (
  request: Request,
  response: Response,
  next: NextFunction
) => unknown;

export interface ProductRouteHandlerMap {
  listProducts?: ProductRouteHandler;
  createProduct?: ProductRouteHandler;
  replaceProduct?: ProductRouteHandler;
  deleteProduct?: ProductRouteHandler;
}

type ProductRouteRole = keyof ProductRouteHandlerMap;
type ProductRouteSources = Record<ProductRouteRole, unknown[]>;

const COLLECTION_PATHS = ['/', '/products'];
const ITEM_PATHS = ['/:id', '/products/:id'];

const HANDLER_CANDIDATES: Record<ProductRouteRole, readonly string[]> = {
  listProducts: ['listProducts', 'list', 'getAll', 'index', 'handle', 'execute'],
  createProduct: [
    'createProduct',
    'create',
    'registerProduct',
    'register',
    'store',
    'handle',
    'execute'
  ],
  replaceProduct: [
    'replaceProduct',
    'replace',
    'updateProduct',
    'update',
    'put',
    'handle',
    'execute'
  ],
  deleteProduct: [
    'deleteProduct',
    'removeProduct',
    'delete',
    'remove',
    'destroy',
    'handle',
    'execute'
  ]
};

function toRecord(value: unknown): Record<string, unknown> | undefined {
  if (typeof value === 'object' && value !== null) {
    return value as Record<string, unknown>;
  }

  if (typeof value === 'function') {
    return value as unknown as Record<string, unknown>;
  }

  return undefined;
}

function firstDefined(record: Record<string, unknown>, keys: readonly string[]): unknown {
  for (const key of keys) {
    if (record[key] !== undefined && record[key] !== null) {
      return record[key];
    }
  }

  return undefined;
}

function compactSources(values: readonly unknown[]): unknown[] {
  return values.filter((value) => value !== undefined && value !== null);
}

function isClass(value: Function): boolean {
  return /^class\s/.test(Function.prototype.toString.call(value));
}

function resolveHandler(
  sources: readonly unknown[],
  candidates: readonly string[]
): ProductRouteHandler | undefined {
  for (const source of sources) {
    const record = toRecord(source);

    if (record) {
      for (const candidateName of candidates) {
        const candidate = record[candidateName];

        if (typeof candidate === 'function') {
          return candidate.bind(source) as ProductRouteHandler;
        }
      }
    }

    if (typeof source === 'function' && !isClass(source)) {
      return source as ProductRouteHandler;
    }
  }

  return undefined;
}

function hasHandler(source: unknown, candidates: readonly string[]): boolean {
  return resolveHandler([source], candidates) !== undefined;
}

function normalizeSources(rawSources: readonly unknown[]): ProductRouteSources {
  const sources = rawSources.filter((source) => source !== undefined && source !== null);

  if (sources.length === 0) {
    return {
      listProducts: [],
      createProduct: [],
      replaceProduct: [],
      deleteProduct: []
    };
  }

  if (sources.length === 1) {
    const onlySource = sources[0];
    const record = toRecord(onlySource);

    if (record) {
      const nestedContainer = firstDefined(record, ['controllers', 'handlers', 'routeHandlers']);

      if (nestedContainer && toRecord(nestedContainer)) {
        return normalizeSources([nestedContainer]);
      }

      const listController = firstDefined(record, [
        'productsController',
        'catalogController',
        'listProductsController',
        'productCatalogController'
      ]);
      const createController = firstDefined(record, [
        'createProductController',
        'registrationController',
        'productRegistrationController'
      ]);
      const maintenanceController = firstDefined(record, [
        'productMaintenanceController',
        'maintenanceController'
      ]);

      if (listController || createController || maintenanceController) {
        const maintenanceSources = compactSources([maintenanceController]);

        return {
          listProducts: compactSources([listController]),
          createProduct: compactSources([createController]),
          replaceProduct: maintenanceSources,
          deleteProduct: maintenanceSources
        };
      }

      const directList = firstDefined(record, ['listProducts', 'list']);
      const directCreate = firstDefined(record, ['createProduct', 'create', 'register']);
      const directReplace = firstDefined(record, ['replaceProduct', 'replace', 'update']);
      const directDelete = firstDefined(record, ['deleteProduct', 'removeProduct', 'delete', 'remove']);

      if (directList || directCreate || directReplace || directDelete) {
        return {
          listProducts: compactSources([directList]),
          createProduct: compactSources([directCreate]),
          replaceProduct: compactSources([directReplace]),
          deleteProduct: compactSources([directDelete])
        };
      }
    }

    return {
      listProducts: [onlySource],
      createProduct: [onlySource],
      replaceProduct: [onlySource],
      deleteProduct: [onlySource]
    };
  }

  if (sources.length === 2) {
    return {
      listProducts: [sources[0]],
      createProduct: [sources[1]],
      replaceProduct: [sources[1]],
      deleteProduct: [sources[1]]
    };
  }

  if (sources.length === 3) {
    return {
      listProducts: [sources[0]],
      createProduct: [sources[1]],
      replaceProduct: [sources[2]],
      deleteProduct: [sources[2]]
    };
  }

  const thirdCanDelete = hasHandler(sources[2], HANDLER_CANDIDATES.deleteProduct);
  const fourthIsDeleteHandler = hasHandler(sources[3], HANDLER_CANDIDATES.deleteProduct);

  return {
    listProducts: [sources[0]],
    createProduct: [sources[1]],
    replaceProduct: [sources[2]],
    deleteProduct: fourthIsDeleteHandler || !thirdCanDelete ? [sources[3]] : [sources[2]]
  };
}

function isPromiseLike(value: unknown): value is PromiseLike<unknown> {
  if (
    (typeof value !== 'object' || value === null) &&
    typeof value !== 'function'
  ) {
    return false;
  }

  return typeof (value as { then?: unknown }).then === 'function';
}

function createRouteHandler(
  role: ProductRouteRole,
  sources: readonly unknown[],
  successStatus: number
): RequestHandler {
  const candidates = HANDLER_CANDIDATES[role];

  return (request: Request, response: Response, next: NextFunction): void => {
    const handler = resolveHandler(sources, candidates);

    if (!handler) {
      next(new Error(`No se configuró un controlador HTTP para la operación ${role}`));
      return;
    }

    let delegatedToNext = false;

    const trackedNext: NextFunction = (error?: unknown): void => {
      delegatedToNext = true;

      if (error === undefined) {
        next();
        return;
      }

      next(error);
    };

    const complete = (result: unknown): void => {
      if (delegatedToNext || response.headersSent || response.writableEnded) {
        return;
      }

      if (successStatus === 204) {
        response.status(204).end();
        return;
      }

      if (result === undefined) {
        response.status(successStatus).end();
        return;
      }

      response.status(successStatus).json(result);
    };

    const fail = (error: unknown): void => {
      if (delegatedToNext || response.headersSent || response.writableEnded) {
        return;
      }

      delegatedToNext = true;
      next(error);
    };

    try {
      const result = handler(request, response, trackedNext);

      if (isPromiseLike(result)) {
        Promise.resolve(result).then(complete).catch(fail);
        return;
      }

      complete(result);
    } catch (error) {
      fail(error);
    }
  };
}

function mountProductRoutes(router: Router, sources: ProductRouteSources): Router {
  router.get(
    COLLECTION_PATHS,
    createRouteHandler('listProducts', sources.listProducts, 200)
  );
  router.post(
    COLLECTION_PATHS,
    createRouteHandler('createProduct', sources.createProduct, 201)
  );
  router.put(
    ITEM_PATHS,
    createRouteHandler('replaceProduct', sources.replaceProduct, 200)
  );
  router.delete(
    ITEM_PATHS,
    createRouteHandler('deleteProduct', sources.deleteProduct, 204)
  );

  return router;
}

export function createProductRoutes(handlers: ProductRouteHandlerMap): Router;
export function createProductRoutes(...sources: unknown[]): Router;
export function createProductRoutes(...sources: unknown[]): Router {
  const router = Router();
  return mountProductRoutes(router, normalizeSources(sources));
}

export function registerProductRoutes(
  router: Router,
  handlers: ProductRouteHandlerMap
): Router;
export function registerProductRoutes(router: Router, ...sources: unknown[]): Router;
export function registerProductRoutes(router: Router, ...sources: unknown[]): Router {
  return mountProductRoutes(router, normalizeSources(sources));
}

function isRouterLike(value: unknown): value is Router {
  const record = toRecord(value);

  return (
    record !== undefined &&
    typeof record.use === 'function' &&
    typeof record.get === 'function' &&
    typeof record.handle === 'function'
  );
}

export function productRoutes(handlers: ProductRouteHandlerMap): Router;
export function productRoutes(router: Router, ...sources: unknown[]): Router;
export function productRoutes(...sources: unknown[]): Router;
export function productRoutes(...sources: unknown[]): Router {
  const firstSource = sources[0];

  if (isRouterLike(firstSource) && sources.length > 1) {
    return registerProductRoutes(firstSource, ...sources.slice(1));
  }

  return createProductRoutes(...sources);
}

export const createProductRouter = createProductRoutes;
export const buildProductRoutes = createProductRoutes;
export const buildProductRouter = createProductRoutes;
export const setupProductRoutes = registerProductRoutes;
export const registerRoutes = registerProductRoutes;
export const productRouter = productRoutes;

export default productRoutes;