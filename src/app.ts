import express, {
  type ErrorRequestHandler,
  type Express,
  type Request,
  type RequestHandler,
  type Response
} from 'express';
import { env } from './config/env';
import { HttpErrorResponse } from './products/domain/models/http-error-response';
import { ConsoleErrorLogger } from './products/infrastructure/logging/console-error-logger';
import { productErrorHandler } from './products/infrastructure/http/middleware/product-error-handler';
import { createProductModule } from './products/product-module';

const PRODUCT_COLLECTION_PATH = '/products';
const JSON_BODY_LIMIT = '1mb';
const ROUTER_KEYS = ['router', 'routes', 'productRouter', 'productsRouter', 'httpRouter', 'apiRouter'] as const;
const REGISTRATION_KEYS = ['registerRoutes', 'mount', 'register'] as const;

type UnknownRecord = Record<string, unknown>;
type ProductModuleFactory = () => unknown;
type ProductModuleRegistration = (
  this: unknown,
  application: Express,
  basePath: string
) => unknown;
type ErrorMiddlewareFactory = (logger?: unknown) => unknown;

function isRecord(value: unknown): value is UnknownRecord {
  return (typeof value === 'object' && value !== null) || typeof value === 'function';
}

function isRouterLike(value: unknown): boolean {
  if (!isRecord(value)) {
    return false;
  }

  return typeof value.use === 'function' && typeof value.handle === 'function';
}

function normalizeBasePath(path: string): string {
  const trimmed = path.trim();

  if (trimmed === '' || trimmed === '/') {
    return '/';
  }

  const withLeadingSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeadingSlash.endsWith('/') ? withLeadingSlash.slice(0, -1) : withLeadingSlash;
}

function readConfiguredBasePath(productModule: UnknownRecord): string | null {
  const keys = ['basePath', 'mountPath', 'prefix', 'baseUrl'] as const;

  for (const key of keys) {
    const value = productModule[key];

    if (typeof value === 'string' && value.trim() !== '') {
      return normalizeBasePath(value);
    }
  }

  return null;
}

function routerUsesProductsPrefix(router: unknown): boolean {
  if (!isRecord(router) || !Array.isArray(router.stack)) {
    return false;
  }

  return router.stack.some((layer: unknown) => {
    if (!isRecord(layer) || !isRecord(layer.route)) {
      return false;
    }

    const rawPaths = Array.isArray(layer.route.path) ? layer.route.path : [layer.route.path];

    return rawPaths.some(
      (path: unknown) =>
        typeof path === 'string' &&
        (path === PRODUCT_COLLECTION_PATH || path.startsWith(`${PRODUCT_COLLECTION_PATH}/`))
    );
  });
}

function resolveMountPath(router: unknown, configuredBasePath: string | null): string {
  if (routerUsesProductsPrefix(router)) {
    return '/';
  }

  return configuredBasePath ?? PRODUCT_COLLECTION_PATH;
}

function mountProductModule(application: Express, productModule: unknown, depth = 0): void {
  if (depth > 3) {
    throw new TypeError('The product module returned an unsupported recursive structure.');
  }

  if (isRouterLike(productModule)) {
    const mountPath = resolveMountPath(productModule, null);
    application.use(mountPath, productModule as unknown as RequestHandler);
    return;
  }

  if (!isRecord(productModule)) {
    throw new TypeError('createProductModule() must return an Express router or a module descriptor.');
  }

  const configuredBasePath = readConfiguredBasePath(productModule);

  for (const key of ROUTER_KEYS) {
    const candidate = productModule[key];

    if (!isRouterLike(candidate)) {
      continue;
    }

    const mountPath = resolveMountPath(candidate, configuredBasePath);
    application.use(mountPath, candidate as unknown as RequestHandler);
    return;
  }

  for (const key of REGISTRATION_KEYS) {
    const candidate = productModule[key];

    if (typeof candidate !== 'function') {
      continue;
    }

    const registration = candidate as unknown as ProductModuleRegistration;
    const result = registration.call(
      productModule,
      application,
      configuredBasePath ?? PRODUCT_COLLECTION_PATH
    );

    if (
      result !== undefined &&
      result !== application &&
      result !== productModule &&
      (isRouterLike(result) || isRecord(result))
    ) {
      mountProductModule(application, result, depth + 1);
    }

    return;
  }

  throw new TypeError('The product module does not expose an HTTP router or a route registration method.');
}

function resolveProductErrorHandler(): ErrorRequestHandler {
  const exportedHandler = productErrorHandler as unknown;

  if (typeof exportedHandler === 'function') {
    if (exportedHandler.length >= 4) {
      return exportedHandler as unknown as ErrorRequestHandler;
    }

    const middleware = (exportedHandler as ErrorMiddlewareFactory)(new ConsoleErrorLogger());

    if (typeof middleware === 'function' && middleware.length >= 4) {
      return middleware as unknown as ErrorRequestHandler;
    }
  }

  throw new TypeError('productErrorHandler must be an Express error middleware or return one.');
}

function routeNotFound(request: Request, response: Response): void {
  const body = new HttpErrorResponse({
    code: 'ROUTE_NOT_FOUND',
    message: `No route matches ${request.method} ${request.originalUrl}.`
  });

  response.status(404).json(body);
}

function buildProductModule(): unknown {
  const factory = createProductModule as unknown as ProductModuleFactory;
  return factory();
}

export function createApp(): Express {
  const application = express();

  application.disable('x-powered-by');
  application.use(express.json({ limit: JSON_BODY_LIMIT, strict: true }));
  application.use(express.urlencoded({ extended: false, limit: JSON_BODY_LIMIT }));

  application.get('/health', (_request, response) => {
    response.status(200).json({
      status: 'ok',
      service: 'product-catalog-api',
      environment: env.nodeEnv,
      timestamp: new Date().toISOString()
    });
  });

  // La composición construye los adaptadores; no ejecuta consultas ni escrituras durante el arranque.
  mountProductModule(application, buildProductModule());

  application.use(routeNotFound);
  application.use(resolveProductErrorHandler());

  return application;
}

export const app: Express = createApp();

export default app;