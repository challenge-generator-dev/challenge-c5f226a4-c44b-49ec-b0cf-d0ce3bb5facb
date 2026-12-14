# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/products/application/services/product-catalog.service.ts` — La pieza p1 (Orquestacion de consultas y traduccion de fallos de lectura, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/products/infrastructure/persistence/in-memory-product-repository.ts` — La pieza p2 (Implementacion de un puerto de lectura y aislamiento del almacenamiento, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/products/infrastructure/http/controllers/products.controller.ts` — La pieza p3 (Adaptacion de una consulta Express sin reglas de negocio, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/products/application/validators/product-input.validator.ts` — La pieza p4 (Validacion y normalizacion de comandos de entrada, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/products/application/services/product-registration.service.ts` — La pieza p5 (Orquestacion de validacion y escritura mediante puertos, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/products/infrastructure/persistence/in-memory-product-write-repository.ts` — La pieza p6 (Persistencia en memoria con identidad y unicidad, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Archivos que la arquitectura del reto declara y no estan

Creálos con implementacion real, en la capa que les corresponde:

- `src/acceptance/f2.test.ts`

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
Construir endpoints REST con validacion y manejo de errores (corrida e2e c1-3)

### Misión / candidato
Exponer el catalogo de productos

### Reto
- Tema: Construccion de APIs REST con Express
- Seniority: advanced-l2
- Tipo: practical
- Título: Desarrollo de Endpoints REST para Catálogo de Productos
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración Inicial y Primer Endpoint — objetivo: Configurar el entorno de desarrollo y crear el primer endpoint para listar productos. — entregable (NO resolver): Proyecto configurado con Express y endpoint GET /products funcional.
- Fase 2: Validación de Entrada y Manejo de Errores — objetivo: Implementar validaciones para los datos de entrada y manejar los errores de manera centralizada. — entregable (NO resolver): Endpoint POST /products con validaciones de entrada y middleware de manejo de errores.
- Fase 3: Optimización y Refactorización — objetivo: Optimizar el código y refactorizar para mejorar la legibilidad y mantenibilidad. — entregable (NO resolver): La API conserva los contratos de f1 y f2, pero serializa todas las respuestas de producto mediante una unica politica comprobable que excluye datos internos.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@types/supertest": "7.2.1",
    "express": "4.22.3",
    "tsx": "4.23.16"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/config/env.ts ===
export type NodeEnvironment = 'development' | 'test' | 'production';

export interface AppEnvironment {
  readonly nodeEnv: NodeEnvironment;
  readonly port: number;
  readonly host: string;
  readonly productsServiceUrl: string | null;
  readonly requestTimeoutMs: number;
  readonly NODE_ENV: NodeEnvironment;
  readonly PORT: number;
  readonly HOST: string;
}

const DEFAULT_PORT = 3000;
const DEFAULT_HOST = '0.0.0.0';
const DEFAULT_TIMEOUT_MS = 5000;

function normalizeNodeEnv(rawValue: string | undefined): NodeEnvironment {
  const value = rawValue?.trim().toLowerCase();

  if (value === 'production' || value === 'test') {
    return value;
  }

  return 'development';
}

function parsePort(rawValue: string | undefined): number {
  if (rawValue === undefined || rawValue.trim() === '') {
    return DEFAULT_PORT;
  }

  const parsedValue = Number(rawValue);

  if (!Number.isInteger(parsedValue) || parsedValue < 0 || parsedValue > 65535) {
    return DEFAULT_PORT;
  }

  return parsedValue;
}

function parsePositiveInteger(rawValue: string | undefined, fallback: number): number {
  if (rawValue === undefined || rawValue.trim() === '') {
    return fallback;
  }

  const parsedValue = Number(rawValue);

  if (!Number.isInteger(parsedValue) || parsedValue <= 0) {
    return fallback;
  }

  return parsedValue;
}

function parseHttpUrl(rawValue: string | undefined): string | null {
  if (rawValue === undefined || rawValue.trim() === '') {
    return null;
  }

  try {
    const parsedUrl = new URL(rawValue.trim());

    if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
      return null;
    }

    return parsedUrl.toString().replace(/\/$/, '');
  } catch {
    return null;
  }
}

export function loadEnvironment(source: NodeJS.ProcessEnv = process.env): AppEnvironment {
  const nodeEnv = normalizeNodeEnv(source.NODE_ENV);
  const port = parsePort(source.PORT);
  const host = source.HOST?.trim() || DEFAULT_HOST;
  const requestTimeoutMs = parsePositiveInteger(source.PRODUCTS_TIMEOUT_MS, DEFAULT_TIMEOUT_MS);
  const productsServiceUrl = parseHttpUrl(
    source.PRODUCTS_SERVICE_URL ?? source.PRODUCT_CATALOG_URL ?? source.CATALOG_SERVICE_URL
  );

  return Object.freeze({
    nodeEnv,
    port,
    host,
    productsServiceUrl,
    requestTimeoutMs,
    NODE_ENV: nodeEnv,
    PORT: port,
    HOST: host
  });
}

export const env: AppEnvironment = loadEnvironment();
export const config: AppEnvironment = env;
export const environment: AppEnvironment = env;
export const loadConfig = loadEnvironment;

export function getEnvironment(): AppEnvironment {
  return env;
}

export default env;

// === ARCHIVO: src/products/domain/models/product.ts ===
export interface ProductProps {
  id: string;
  name: string;
  sku: string;
  price: number;
  description?: string;
}

export class Product {
  public id: string;
  public name: string;
  public sku: string;
  public price: number;
  public description?: string;

  constructor(props: ProductProps);
  constructor(id: string, name: string, sku: string, price: number, description?: string);
  constructor(
    idOrProps: string | ProductProps,
    name?: string,
    sku?: string,
    price?: number,
    description?: string
  ) {
    if (typeof idOrProps === 'string') {
      this.id = idOrProps;
      this.name = name ?? '';
      this.sku = sku ?? '';
      this.price = price ?? 0;
      this.description = description;
      return;
    }

    this.id = idOrProps.id;
    this.name = idOrProps.name;
    this.sku = idOrProps.sku;
    this.price = idOrProps.price;
    this.description = idOrProps.description;
  }

  static from(props: ProductProps): Product {
    return new Product(props);
  }
}

export type ProductSnapshot = ProductProps;

export function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.sku === 'string' &&
    typeof candidate.price === 'number' &&
    (candidate.description === undefined || typeof candidate.description === 'string')
  );
}

// === ARCHIVO: src/products/domain/models/product-create-data.ts ===
export interface ProductCreateDataProps {
  name: string;
  sku: string;
  price: number;
  description?: string;
}

export class ProductCreateData {
  public name: string;
  public sku: string;
  public price: number;
  public description?: string;

  constructor(props: ProductCreateDataProps);
  constructor(name: string, sku: string, price: number, description?: string);
  constructor(
    nameOrProps: string | ProductCreateDataProps,
    sku?: string,
    price?: number,
    description?: string
  ) {
    if (typeof nameOrProps === 'string') {
      this.name = nameOrProps;
      this.sku = sku ?? '';
      this.price = price ?? 0;
      this.description = description;
      return;
    }

    this.name = nameOrProps.name;
    this.sku = nameOrProps.sku;
    this.price = nameOrProps.price;
    this.description = nameOrProps.description;
  }

  static from(props: ProductCreateDataProps): ProductCreateData {
    return new ProductCreateData(props);
  }
}

export type CreateProductData = ProductCreateData;
export type ProductCreateInput = ProductCreateData;

export function isProductCreateData(value: unknown): value is ProductCreateData {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.name === 'string' &&
    typeof candidate.sku === 'string' &&
    typeof candidate.price === 'number' &&
    (candidate.description === undefined || typeof candidate.description === 'string')
  );
}

// === ARCHIVO: src/products/domain/models/product-response.ts ===
export interface ProductResponseProps {
  id: string;
  name: string;
  sku: string;
  price: number;
  description?: string;
}

export class ProductResponse {
  public id: string;
  public name: string;
  public sku: string;
  public price: number;
  public description?: string;

  constructor(props: ProductResponseProps);
  constructor(id: string, name: string, sku: string, price: number, description?: string);
  constructor(
    idOrProps: string | ProductResponseProps,
    name?: string,
    sku?: string,
    price?: number,
    description?: string
  ) {
    if (typeof idOrProps === 'string') {
      this.id = idOrProps;
      this.name = name ?? '';
      this.sku = sku ?? '';
      this.price = price ?? 0;
      this.description = description;
      return;
    }

    this.id = idOrProps.id;
    this.name = idOrProps.name;
    this.sku = idOrProps.sku;
    this.price = idOrProps.price;
    this.description = idOrProps.description;
  }

  static from(props: ProductResponseProps): ProductResponse {
    return new ProductResponse(props);
  }
}

export type ProductResponseDTO = ProductResponse;

export function isProductResponse(value: unknown): value is ProductResponse {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.sku === 'string' &&
    typeof candidate.price === 'number' &&
    (candidate.description === undefined || typeof candidate.description === 'string')
  );
}

// === ARCHIVO: src/products/domain/models/http-error-response.ts ===
export type HttpErrorFields = Record<string, string>;

export interface HttpErrorDetail {
  code: string;
  message: string;
  fields?: HttpErrorFields;
}

export class HttpErrorResponse {
  public error: HttpErrorDetail;

  constructor(error: HttpErrorDetail);
  constructor(code: string, message: string, fields?: HttpErrorFields);
  constructor(
    errorOrCode: HttpErrorDetail | string,
    message?: string,
    fields?: HttpErrorFields
  ) {
    if (typeof errorOrCode === 'string') {
      this.error = {
        code: errorOrCode,
        message: message ?? '',
        fields
      };
      return;
    }

    this.error = {
      code: errorOrCode.code,
      message: errorOrCode.message,
      fields: errorOrCode.fields
    };
  }

  static from(error: HttpErrorDetail): HttpErrorResponse {
    return new HttpErrorResponse(error);
  }
}

export type HttpErrorBody = HttpErrorResponse;

function isStringRecord(value: unknown): value is HttpErrorFields {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  return Object.values(value).every((entry) => typeof entry === 'string');
}

export function isHttpErrorResponse(value: unknown): value is HttpErrorResponse {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  if (typeof candidate.error !== 'object' || candidate.error === null) {
    return false;
  }

  const error = candidate.error as Record<string, unknown>;

  return (
    typeof error.code === 'string' &&
    typeof error.message === 'string' &&
    (error.fields === undefined || isStringRecord(error.fields))
  );
}

// === ARCHIVO: src/products/infrastructure/http/routes/product-routes.ts ===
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

// === ARCHIVO: src/products/application/services/product-catalog.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { CatalogUnavailableError } from '../../domain/errors/catalog-unavailable.error';
import type { Product } from '../../domain/models/product';
import type { ProductReader } from '../../domain/ports/product-reader.port';

const FALLBACK_MESSAGE = 'No fue posible consultar el catalogo de productos.';
const READER_METHODS = [
  'findAll',
  'listProducts',
  'readAll',
  'getAll',
  'getProducts',
  'read',
  'list'
];

type ErrorWithCause = Error & { cause?: unknown };

function createErrorWithCause<T extends Error>(
  errorType: unknown,
  fallbackMessage: string,
  cause: unknown
): T {
  const ErrorConstructor = errorType as new (...args: unknown[]) => T;
  let error: T;

  try {
    error = new ErrorConstructor();
  } catch {
    error = new ErrorConstructor(fallbackMessage, { cause });
  }

  if (!error.message) {
    error.message = fallbackMessage;
  }

  if ((error as ErrorWithCause).cause !== cause) {
    Object.defineProperty(error, 'cause', {
      configurable: true,
      enumerable: false,
      value: cause,
      writable: true
    });
  }

  return error;
}

export class ProductCatalogService {
  constructor(private readonly productReader: ProductReader) {}

  async listProducts(): Promise<Product[]> {
    throw new Error('TODO(reto): listProducts');
  }

  private async readCatalog(): Promise<Product[]> {
    throw new Error('TODO(reto): readCatalog');
  }
}

// === ARCHIVO: src/products/infrastructure/persistence/in-memory-product-repository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductStorageError } from '../../domain/errors/product-storage.error';
import { Product } from '../../domain/models/product';
import type { ProductReader } from '../../domain/ports/product-reader.port';
import type { ProductStore } from '../../domain/ports/product-store.port';

const FALLBACK_MESSAGE = 'No fue posible leer el almacenamiento de productos.';
const PREFERRED_READ_METHODS: readonly string[] = [
  'findAll',
  'read',
  'readAll',
  'readProducts',
  'listProducts',
  'getAll',
  'getProducts',
  'getSnapshot',
  'snapshot',
  'list',
  'load',
  'getItems'
];

type ErrorWithCause = Error & { cause?: unknown };

function createErrorWithCause<T extends Error>(
  errorType: unknown,
  fallbackMessage: string,
  cause: unknown
): T {
  const ErrorConstructor = errorType as new (...args: unknown[]) => T;
  let error: T;

  try {
    error = new ErrorConstructor();
  } catch {
    error = new ErrorConstructor(fallbackMessage, { cause });
  }

  if (!error.message) {
    error.message = fallbackMessage;
  }

  if ((error as ErrorWithCause).cause !== cause) {
    Object.defineProperty(error, 'cause', {
      configurable: true,
      enumerable: false,
      value: cause,
      writable: true
    });
  }

  return error;
}

export class InMemoryProductRepository implements ProductReader {
  constructor(private readonly productStore: ProductStore) {}

  async findAll(): Promise<Product[]> {
    throw new Error('TODO(reto): findAll');
  }

  private async readSnapshot(): Promise<readonly Product[]> {
    throw new Error('TODO(reto): readSnapshot');
  }

  private resolveReadMethods(store: Record<string, unknown>): string[] {
    throw new Error('TODO(reto): resolveReadMethods');
  }

  private isReadMethod(methodName: string): boolean {
    throw new Error('TODO(reto): isReadMethod');
  }

  private readDirectCollection(
    store: Record<string, unknown>
  ): readonly Product[] | undefined {
    throw new Error('TODO(reto): readDirectCollection');
  }

  private copyProduct(product: Product): Product {
    throw new Error('TODO(reto): copyProduct');
  }
}

// === ARCHIVO: src/products/infrastructure/http/controllers/products.controller.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, Request, Response } from 'express';
import type { Product } from '../../../domain/models/product';
import type { ProductCatalogQuery } from '../../../domain/ports/product-catalog-query.port';

const QUERY_METHODS = [
  'listProducts',
  'findAll',
  'execute',
  'getAll',
  'getProducts',
  'readAll',
  'read',
  'list'
];

export class ProductsController {
  constructor(private readonly productCatalogQuery: ProductCatalogQuery) {}

  async list(_request: Request, response: Response, next: NextFunction): Promise<void> {
    throw new Error('TODO(reto): list');
  }

  private async queryCatalog(): Promise<Product[]> {
    throw new Error('TODO(reto): queryCatalog');
  }
}

// === ARCHIVO: src/products/application/validators/product-input.validator.ts ===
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

// === ARCHIVO: src/acceptance/f1.test.ts ===
import type { NextFunction, Request, Response } from 'express';
import { ProductCatalogService } from '../products/application/services/product-catalog.service';
import { ProductsController } from '../products/infrastructure/http/controllers/products.controller';
import { InMemoryProductRepository } from '../products/infrastructure/persistence/in-memory-product-repository';
import { CatalogUnavailableError } from '../products/domain/errors/catalog-unavailable.error';
import { ProductStorageError } from '../products/domain/errors/product-storage.error';
import { Product } from '../products/domain/models/product';
import type { ProductCatalogQuery } from '../products/domain/ports/product-catalog-query.port';
import type { ProductReader } from '../products/domain/ports/product-reader.port';
import type { ProductStore } from '../products/domain/ports/product-store.port';

function createProduct(
  id: string,
  name: string,
  sku: string,
  price: number,
  description?: string
): Product {
  return new Product({ id, name, sku, price, description });
}

async function captureError(action: () => Promise<unknown>): Promise<unknown> {
  try {
    await action();
  } catch (error) {
    return error;
  }

  throw new Error('Se esperaba que la operacion fallara.');
}

describe('ProductCatalogService', () => {
  it('lista el catalogo disponible', async () => {
    const products = [
      createProduct('p-1', 'Teclado', 'TEC-001', 120000, 'Teclado mecanico'),
      createProduct('p-2', 'Mouse', 'MOU-001', 80000)
    ];
    const findAll = jest.fn().mockResolvedValue(products);
    const productReader = { findAll } as unknown as ProductReader;
    const service = new ProductCatalogService(productReader);

    const result = await service.listProducts();

    expect(result).toBe(products);
    expect(findAll).toHaveBeenCalledTimes(1);
  });

  it('informa una falla de lectura del catalogo', async () => {
    const storageFailure = new Error('fallo del almacenamiento');
    const findAll = jest.fn().mockRejectedValue(storageFailure);
    const productReader = { findAll } as unknown as ProductReader;
    const service = new ProductCatalogService(productReader);

    const error = await captureError(() => service.listProducts());

    expect(error).toBeInstanceOf(CatalogUnavailableError);
    expect((error as { cause?: unknown }).cause).toBe(storageFailure);
    expect(findAll).toHaveBeenCalledTimes(1);
  });
});

describe('InMemoryProductRepository', () => {
  it('representa un catalogo vacio', async () => {
    const readAll = jest.fn().mockResolvedValue([]);
    const productStore = { readAll } as unknown as ProductStore;
    const repository = new InMemoryProductRepository(productStore);

    await expect(repository.findAll()).resolves.toEqual([]);
  });

  it('aisla el almacen de mutaciones externas', async () => {
    const internalProducts = [
      createProduct('p-1', 'Teclado', 'TEC-001', 120000),
      createProduct('p-2', 'Mouse', 'MOU-001', 80000)
    ];
    const readAll = jest.fn().mockImplementation(async () => internalProducts);
    const productStore = { readAll } as unknown as ProductStore;
    const repository = new InMemoryProductRepository(productStore);

    const firstRead = await repository.findAll();
    firstRead[0].name = 'Producto alterado';
    firstRead.push(createProduct('p-3', 'Monitor', 'MON-001', 500000));

    const secondRead = await repository.findAll();

    expect(secondRead).toHaveLength(2);
    expect(secondRead[0].name).toBe('Teclado');
    expect(secondRead.map((product) => product.id)).toEqual(['p-1', 'p-2']);
  });

  it('traduce una falla del almacen en memoria', async () => {
    const storageFailure = new Error('no se pudo leer el almacen');
    const readAll = jest.fn().mockRejectedValue(storageFailure);
    const productStore = { readAll } as unknown as ProductStore;
    const repository = new InMemoryProductRepository(productStore);

    const error = await captureError(() => repository.findAll());

    expect(error).toBeInstanceOf(ProductStorageError);
    expect((error as { cause?: unknown }).cause).toBe(storageFailure);
  });
});

describe('ProductsController', () => {
  function createResponseDouble(): {
    response: Response;
    status: jest.Mock;
    json: jest.Mock;
  } {
    const json = jest.fn();
    const status = jest.fn().mockReturnValue({ json });
    const response = { status } as unknown as Response;

    return { response, status, json };
  }

  it('GET /products responde 200 con el catalogo', async () => {
    const products = [
      createProduct('p-1', 'Teclado', 'TEC-001', 120000),
      createProduct('p-2', 'Mouse', 'MOU-001', 80000)
    ];
    const listProducts = jest.fn().mockResolvedValue(products);
    const productCatalogQuery = { listProducts } as unknown as ProductCatalogQuery;
    const controller = new ProductsController(productCatalogQuery);
    const { response, status, json } = createResponseDouble();
    const next = jest.fn();

    await controller.list({} as Request, response, next as NextFunction);

    expect(status).toHaveBeenCalledWith(200);
    expect(json).toHaveBeenCalledWith(products);
    expect(next).not.toHaveBeenCalled();
  });

  it('GET /products responde 200 con una coleccion vacia', async () => {
    const listProducts = jest.fn().mockResolvedValue([]);
    const productCatalogQuery = { listProducts } as unknown as ProductCatalogQuery;
    const controller = new ProductsController(productCatalogQuery);
    const { response, status, json } = createResponseDouble();
    const next = jest.fn();

    await controller.list({} as Request, response, next as NextFunction);

    expect(status).toHaveBeenCalledWith(200);
    expect(json).toHaveBeenCalledWith([]);
    expect(next).not.toHaveBeenCalled();
  });

  it('GET /products delega una falla de consulta', async () => {
    const originalError = new (
      CatalogUnavailableError as unknown as new () => Error
    )();
    const listProducts = jest.fn().mockRejectedValue(originalError);
    const productCatalogQuery = { listProducts } as unknown as ProductCatalogQuery;
    const controller = new ProductsController(productCatalogQuery);
    const { response, status, json } = createResponseDouble();
    const next = jest.fn();

    await controller.list({} as Request, response, next as NextFunction);

    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith(originalError);
    expect(status).not.toHaveBeenCalled();
    expect(json).not.toHaveBeenCalled();
  });
});

// === ARCHIVO: src/products/domain/errors/catalog-unavailable.error.ts ===
export interface CatalogUnavailableErrorOptions {
  cause?: unknown;
}

const DEFAULT_MESSAGE = 'El catálogo de productos no está disponible temporalmente.';

function isCauseOptions(value: unknown): value is CatalogUnavailableErrorOptions {
  if (typeof value !== 'object' || value === null || value instanceof Error) {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);
  return (prototype === Object.prototype || prototype === null) && 'cause' in value;
}

function resolveCause(value: unknown): unknown {
  return isCauseOptions(value) ? value.cause : value;
}

/**
 * Indica que el catálogo no pudo consultarse por una indisponibilidad
 * temporal. El adaptador HTTP decide el estado y el cuerpo público.
 */
export class CatalogUnavailableError extends Error {
  public readonly cause?: unknown;

  constructor(message?: string, options?: CatalogUnavailableErrorOptions);
  constructor(message?: string, cause?: unknown);
  constructor(cause?: unknown);
  constructor(messageOrCause?: unknown, causeOrOptions?: unknown) {
    const hasMessage = typeof messageOrCause === 'string' && messageOrCause.trim().length > 0;
    const message = hasMessage ? messageOrCause : DEFAULT_MESSAGE;

    super(message);

    this.name = 'CatalogUnavailableError';

    if (typeof messageOrCause === 'string') {
      this.cause = resolveCause(causeOrOptions);
    } else if (messageOrCause !== undefined) {
      this.cause = messageOrCause;
    } else {
      this.cause = resolveCause(causeOrOptions);
    }

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

// === ARCHIVO: src/products/domain/errors/product-storage.error.ts ===
export interface ProductStorageErrorOptions {
  cause?: unknown;
}

const DEFAULT_MESSAGE = 'No fue posible acceder al almacenamiento de productos.';

function isCauseOptions(value: unknown): value is ProductStorageErrorOptions {
  if (typeof value !== 'object' || value === null || value instanceof Error) {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);
  return (prototype === Object.prototype || prototype === null) && 'cause' in value;
}

function resolveCause(value: unknown): unknown {
  return isCauseOptions(value) ? value.cause : value;
}

/**
 * Encapsula una falla de persistencia sin exponer detalles técnicos del
 * mecanismo de almacenamiento a las capas externas.
 */
export class ProductStorageError extends Error {
  public readonly cause?: unknown;

  constructor(message?: string, options?: ProductStorageErrorOptions);
  constructor(message?: string, cause?: unknown);
  constructor(cause?: unknown);
  constructor(messageOrCause?: unknown, causeOrOptions?: unknown) {
    const hasMessage = typeof messageOrCause === 'string' && messageOrCause.trim().length > 0;
    const message = hasMessage ? messageOrCause : DEFAULT_MESSAGE;

    super(message);

    this.name = 'ProductStorageError';

    if (typeof messageOrCause === 'string') {
      this.cause = resolveCause(causeOrOptions);
    } else if (messageOrCause !== undefined) {
      this.cause = messageOrCause;
    } else {
      this.cause = resolveCause(causeOrOptions);
    }

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

// === ARCHIVO: src/products/domain/errors/product-validation.error.ts ===
export type ProductValidationFields = Record<string, string>;

export interface ProductValidationErrorOptions {
  cause?: unknown;
}

const DEFAULT_MESSAGE = 'Los datos del producto no son válidos.';

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function isFieldMap(value: unknown): value is ProductValidationFields {
  return (
    isPlainRecord(value) &&
    Object.values(value).every((fieldMessage) => typeof fieldMessage === 'string')
  );
}

function isCauseOptions(value: unknown): value is ProductValidationErrorOptions {
  return isPlainRecord(value) && 'cause' in value;
}

function copyFields(fields: ProductValidationFields): ProductValidationFields {
  const copy: ProductValidationFields = {};

  for (const [field, message] of Object.entries(fields)) {
    copy[field] = message;
  }

  return copy;
}

function resolveCause(value: unknown): unknown {
  return isCauseOptions(value) ? value.cause : value;
}

interface ResolvedValidationArguments {
  message: string;
  fields: ProductValidationFields;
  cause?: unknown;
}

/**
 * Resuelve las formas de construcción admitidas para que el error pueda
 * transportar tanto el mensaje general como el detalle por campo.
 */
function resolveArguments(args: readonly unknown[]): ResolvedValidationArguments {
  const [first, second, third] = args;
  let message = DEFAULT_MESSAGE;
  let fields: ProductValidationFields = {};
  let cause: unknown;

  if (typeof first === 'string') {
    if (first.trim().length > 0) {
      message = first;
    }

    if (isFieldMap(second)) {
      fields = copyFields(second);
      cause = resolveCause(third);
    } else {
      cause = resolveCause(second);

      if (third !== undefined) {
        cause = resolveCause(third);
      }
    }
  } else if (isFieldMap(first)) {
    fields = copyFields(first);

    if (typeof second === 'string' && second.trim().length > 0) {
      message = second;
    }

    cause = resolveCause(third);
  } else if (first === undefined) {
    if (isFieldMap(second)) {
      fields = copyFields(second);
    } else if (typeof second === 'string' && second.trim().length > 0) {
      message = second;
    } else {
      cause = resolveCause(second);
    }

    if (third !== undefined) {
      cause = resolveCause(third);
    }
  } else if (isCauseOptions(first)) {
    cause = first.cause;

    if (typeof second === 'string' && second.trim().length > 0) {
      message = second;
    }
  } else {
    cause = first;
  }

  return { message, fields, cause };
}

/**
 * Error de dominio para comandos de producto que no superan la validación.
 * Los campos inválidos se publican mediante el mapa fields.
 */
export class ProductValidationError extends Error {
  public readonly fields: ProductValidationFields;
  public readonly cause?: unknown;

  constructor(
    message?: string,
    fields?: ProductValidationFields,
    options?: ProductValidationErrorOptions
  );
  constructor(
    fields?: ProductValidationFields,
    message?: string,
    options?: ProductValidationErrorOptions
  );
  constructor(message?: string, options?: ProductValidationErrorOptions);
  constructor(message: string, fields: ProductValidationFields, cause?: unknown);
  constructor(fields: ProductValidationFields, message: string | undefined, cause?: unknown);
  constructor(cause?: unknown);
  constructor(...args: unknown[]) {
    const resolved = resolveArguments(args);

    super(resolved.message);

    this.name = 'ProductValidationError';
    this.fields = resolved.fields;
    this.cause = resolved.cause;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

// === ARCHIVO: src/products/domain/errors/duplicate-sku.error.ts ===
export interface DuplicateSkuErrorOptions {
  cause?: unknown;
  fields?: Record<string, string>;
}

/**
 * Conflicto de dominio producido cuando el SKU ya pertenece a otro producto.
 * Conserva el identificador y un detalle por campo para que la capa HTTP pueda
 * construir una respuesta consistente sin exponer información del almacenamiento.
 */
export class DuplicateSkuError extends Error {
  public readonly code = 'DUPLICATE_SKU';
  public readonly statusCode = 409;
  public readonly status = 409;
  public readonly httpStatus = 409;
  public readonly sku: string;
  public readonly fields: Record<string, string>;

  constructor(sku: string, message?: string, options?: DuplicateSkuErrorOptions);
  constructor(sku: string, options?: DuplicateSkuErrorOptions);
  constructor(
    sku: string,
    messageOrOptions: string | DuplicateSkuErrorOptions = {},
    additionalOptions: DuplicateSkuErrorOptions = {}
  ) {
    const options =
      typeof messageOrOptions === 'string' ? additionalOptions : messageOrOptions;
    const normalizedSku = sku.trim();
    const message =
      typeof messageOrOptions === 'string'
        ? messageOrOptions
        : normalizedSku.length > 0
          ? `El SKU "${normalizedSku}" ya se encuentra registrado.`
          : 'El SKU del producto ya se encuentra registrado.';

    super(message, options.cause === undefined ? undefined : { cause: options.cause });

    this.name = 'DuplicateSkuError';
    this.sku = normalizedSku;
    this.fields = {
      sku: 'Ya existe un producto registrado con este SKU.',
      ...options.fields
    };

    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, new.target);
    }
  }

  toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      sku: this.sku,
      fields: { ...this.fields }
    };
  }
}

// === ARCHIVO: src/products/domain/errors/duplicate-product.error.ts ===
export interface DuplicateProductDescriptor {
  id?: string;
  sku?: string;
  name?: string;
}

export interface DuplicateProductErrorOptions {
  cause?: unknown;
  fields?: Record<string, string>;
}

/**
 * Conflicto de dominio para una alta que intenta registrar un producto ya
 * existente. El identificador puede provenir de una entidad parcial o de un
 * valor escalar, evitando acoplar el error a la implementación del almacén.
 */
export class DuplicateProductError extends Error {
  public readonly code = 'DUPLICATE_PRODUCT';
  public readonly statusCode = 409;
  public readonly status = 409;
  public readonly httpStatus = 409;
  public readonly identifier: string;
  public readonly productId?: string;
  public readonly sku?: string;
  public readonly fields: Record<string, string>;

  constructor(
    product?: string | DuplicateProductDescriptor,
    message?: string,
    options?: DuplicateProductErrorOptions
  );
  constructor(
    product?: string | DuplicateProductDescriptor,
    options?: DuplicateProductErrorOptions
  );
  constructor(
    product: string | DuplicateProductDescriptor = {},
    messageOrOptions: string | DuplicateProductErrorOptions = {},
    additionalOptions: DuplicateProductErrorOptions = {}
  ) {
    const descriptor: DuplicateProductDescriptor =
      typeof product === 'string' ? { id: product } : product;
    const options =
      typeof messageOrOptions === 'string' ? additionalOptions : messageOrOptions;
    const productId = descriptor.id?.trim() || undefined;
    const sku = descriptor.sku?.trim() || undefined;
    const productName = descriptor.name?.trim() || undefined;
    const identifier = productId ?? sku ?? productName ?? '';
    const defaultMessage =
      identifier.length > 0
        ? `El producto "${identifier}" ya se encuentra registrado.`
        : 'El producto ya se encuentra registrado.';
    const message =
      typeof messageOrOptions === 'string' ? messageOrOptions : defaultMessage;

    super(message, options.cause === undefined ? undefined : { cause: options.cause });

    this.name = 'DuplicateProductError';
    this.identifier = identifier;
    this.productId = productId;
    this.sku = sku;
    this.fields = {
      ...(sku !== undefined
        ? { sku: 'Ya existe un producto registrado con este SKU.' }
        : { product: 'El producto ya se encuentra registrado.' }),
      ...options.fields
    };

    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, new.target);
    }
  }

  toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      identifier: this.identifier,
      productId: this.productId,
      sku: this.sku,
      fields: { ...this.fields }
    };
  }
}

// === ARCHIVO: src/products/domain/errors/product-response-mapping.error.ts ===
export interface ProductResponseMappingErrorOptions {
  cause?: unknown;
  productId?: string;
  fields?: Record<string, string>;
}

/**
 * Error interno que señala que una entidad válida de dominio no pudo
 * transformarse al contrato público de respuesta. La causa original queda
 * disponible para observabilidad, pero no forma parte del cuerpo HTTP.
 */
export class ProductResponseMappingError extends Error {
  public readonly code = 'PRODUCT_RESPONSE_MAPPING_ERROR';
  public readonly statusCode = 500;
  public readonly status = 500;
  public readonly httpStatus = 500;
  public readonly productId?: string;
  public readonly fields?: Record<string, string>;

  constructor(message?: string, options?: ProductResponseMappingErrorOptions);
  constructor(message: string, cause: unknown);
  constructor(
    message = 'No fue posible construir la respuesta del producto.',
    optionsOrCause: ProductResponseMappingErrorOptions | unknown = {}
  ) {
    const options = ProductResponseMappingError.resolveOptions(optionsOrCause);

    super(message, options.cause === undefined ? undefined : { cause: options.cause });

    this.name = 'ProductResponseMappingError';
    this.productId = options.productId?.trim() || undefined;
    this.fields =
      options.fields === undefined ? undefined : { ...options.fields };

    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, new.target);
    }
  }

  private static resolveOptions(
    value: ProductResponseMappingErrorOptions | unknown
  ): ProductResponseMappingErrorOptions {
    if (typeof value !== 'object' || value === null) {
      return value === undefined ? {} : { cause: value };
    }

    const candidate = value as Record<string, unknown>;
    const isOptions =
      'cause' in candidate || 'productId' in candidate || 'fields' in candidate;

    if (!isOptions) {
      return { cause: value };
    }

    return {
      cause: candidate.cause,
      productId:
        typeof candidate.productId === 'string' ? candidate.productId : undefined,
      fields: ProductResponseMappingError.resolveFields(candidate.fields)
    };
  }

  private static resolveFields(value: unknown): Record<string, string> | undefined {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
      return undefined;
    }

    const entries = Object.entries(value).filter(
      (entry): entry is [string, string] => typeof entry[1] === 'string'
    );

    return entries.length > 0 ? Object.fromEntries(entries) : undefined;
  }

  toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      productId: this.productId,
      fields: this.fields === undefined ? undefined : { ...this.fields }
    };
  }
}

// === ARCHIVO: src/products/domain/errors/product-not-found.error.ts ===
export interface ProductNotFoundContext {
  readonly productId: string;
  readonly operation?: string;
}

/**
 * Error de dominio que señala que la operación solicitada no puede completarse
 * porque el producto no existe en el catálogo.
 *
 * Se lanza desde los casos de uso y nunca expone detalles de infraestructura:
 * los adaptadores HTTP lo traducen a una respuesta 404 con el contrato
 * HttpErrorResponse sin filtrar stack traces ni causas técnicas.
 */
export class ProductNotFoundError extends Error {
  public readonly code = 'PRODUCT_NOT_FOUND';
  public readonly productId: string;
  public readonly operation: string;

  constructor(productId: string, operation = 'find product') {
    super(`No existe un producto con el identificador "${productId}".`);
    this.name = 'ProductNotFoundError';
    this.productId = productId;
    this.operation = operation;
    Object.setPrototypeOf(this, new.target.prototype);

    if (typeof Error.captureStackTrace === 'function') {
      Error.captureStackTrace(this, ProductNotFoundError);
    }
  }

  static forId(productId: string, operation?: string): ProductNotFoundError {
    return new ProductNotFoundError(productId, operation);
  }

  static fromContext(context: ProductNotFoundContext): ProductNotFoundError {
    return new ProductNotFoundError(context.productId, context.operation);
  }

  toJSON(): { code: string; message: string; productId: string } {
    return {
      code: this.code,
      message: this.message,
      productId: this.productId,
    };
  }
}

export function isProductNotFoundError(value: unknown): value is ProductNotFoundError {
  return value instanceof ProductNotFoundError;
}

// === ARCHIVO: src/products/domain/ports/product-reader.port.ts ===
import { Product } from '../models/product';

/**
 * Puerto de salida para las operaciones de lectura del catálogo.
 *
 * El dominio define este contrato y la infraestructura lo implementa: los casos
 * de uso dependen únicamente de la abstracción, nunca del almacenamiento concreto.
 * Toda implementación debe entregar instantáneas de los productos para que las
 * mutaciones externas no alteren el estado interno del almacén.
 */
export interface ProductReader {
  findAll(): Promise<Product[]>;
}

export type ProductReaderPort = ProductReader;

// === ARCHIVO: src/products/domain/ports/product-catalog-query.port.ts ===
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

// === ARCHIVO: src/products/domain/ports/product-input-validation.port.ts ===
import type { ProductCreateData } from '../models/product-create-data';

/**
 * Puerto de entrada (driving port) que define el contrato de validación de los
 * datos con los que se registra un producto en el catálogo.
 *
 * El dominio declara esta abstracción para que cualquier adaptador de entrada
 * (controlador HTTP, consumidor de eventos o comando) entregue el payload crudo
 * y reciba un comando ya validado y normalizado, sin conocer las reglas
 * concretas de validación ni el origen de los datos.
 *
 * Contrato de la operación:
 * - name y sku se recortan y no pueden quedar vacíos.
 * - sku se normaliza a mayúsculas para que las comparaciones sean consistentes.
 * - price debe ser un número finito mayor que cero.
 * - description es opcional; si se omite no se inventa un valor por defecto.
 *
 * Si alguna regla falla, la implementación debe lanzar ProductValidationError
 * con el detalle por campo antes de que exista cualquier intento de escritura.
 */
export interface ProductInputValidation {
  validateCreate(payload: unknown): ProductCreateData;
}

// === ARCHIVO: src/products/domain/ports/product-writer.port.ts ===
import type { Product } from '../models/product';

/**
 * Puerto de salida (driven port) para las operaciones de escritura del catálogo.
 *
 * Los casos de uso dependen de este contrato y nunca del mecanismo concreto de
 * persistencia. La implementación puede vivir en memoria, en una base de datos o
 * detrás de un servicio externo, siempre que respete las mismas garantías:
 *
 * - Las escrituras reciben productos del dominio ya validados; el puerto no
 *   repite reglas de negocio ni normaliza datos de entrada.
 * - Cualquier fallo técnico del almacenamiento se traduce a ProductStorageError
 *   para no filtrar detalles de infraestructura hacia la aplicación.
 * - La unicidad del sku y la existencia del producto se verifican antes de
 *   escribir, de modo que los casos de uso puedan lanzar DuplicateSkuError,
 *   DuplicateProductError o ProductNotFoundError con semántica de dominio.
 * - Las lecturas posteriores deben observar la misma fuente de verdad que estas
 *   escrituras: un alta confirmada tiene que ser visible para el catálogo.
 *
 * El puerto no expone transacciones, conexiones ni estructuras del almacén:
 * esas decisiones pertenecen exclusivamente al adaptador de persistencia.
 */
export interface ProductWriter {
  /**
   * Indica si ya existe un producto registrado con el sku normalizado.
   * Permite validar la unicidad antes de intentar una escritura.
   */
  existsBySku(sku: string): Promise<boolean>;

  /**
   * Persiste un producto nuevo en el catálogo. La implementación debe tratar
   * el producto recibido como una instantánea inmutable del dominio.
   */
  save(product: Product): Promise<void>;

  /**
   * Reemplaza por completo un producto existente conservando su identidad.
   * Si el producto no existe, la operación debe fallar sin crear uno nuevo.
   */
  replace(product: Product): Promise<void>;

  /**
   * Elimina el producto identificado por su id. La operación no debe exponer
   * si el fallo proviene de una conexión, una consulta o una colección interna.
   */
  deleteById(id: string): Promise<void>;
}

// === ARCHIVO: src/products/domain/ports/product-registration.port.ts ===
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

// === ARCHIVO: src/products/domain/ports/product-store.port.ts ===
import { Product } from '../models/product';

export type ProductStoreSnapshot = readonly Product[];
export type ProductStoreLookup = Product | null | undefined;

/**
 * Puerto de persistencia compartido por los adaptadores de lectura y escritura.
 * Expone instantáneas para evitar que un consumidor mute el estado interno.
 */
export interface ProductStore {
  findAll(): Promise<ProductStoreSnapshot>;
  findById(id: string): Promise<ProductStoreLookup>;
  findBySku(sku: string): Promise<ProductStoreLookup>;
  save(product: Product): Promise<void>;
  delete(id: string): Promise<boolean | void>;
}

export function isProductStore(value: unknown): value is ProductStore {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.findAll === 'function' &&
    typeof candidate.findById === 'function' &&
    typeof candidate.findBySku === 'function' &&
    typeof candidate.save === 'function' &&
    typeof candidate.delete === 'function'
  );
}

// === ARCHIVO: src/products/domain/ports/id-generator.port.ts ===
export type GeneratedEntityId = string;

export interface IdGenerationOptions {
  readonly prefix?: string;
}

/**
 * Puerto de salida para generar identificadores únicos sin acoplar el dominio
 * a una librería criptográfica concreta.
 */
export interface IdGenerator {
  generate(options?: IdGenerationOptions): GeneratedEntityId;
}

export function isIdGenerator(value: unknown): value is IdGenerator {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return typeof candidate.generate === 'function';
}

export function hasGeneratedId(value: unknown): value is GeneratedEntityId {
  return typeof value === 'string' && value.trim().length > 0;
}

// === ARCHIVO: src/products/domain/ports/error-logger.port.ts ===
export interface ErrorLogContext {
  readonly operation?: string;
  readonly [key: string]: unknown;
}

export type ErrorLogContextInput = ErrorLogContext | string;

/**
 * Puerto de salida para registrar fallos de aplicación e infraestructura.
 * La implementación decide el destino y el formato sin filtrar datos sensibles.
 */
export interface ErrorLogger {
  log(error: unknown, context?: ErrorLogContextInput): void;
}

export function isErrorLogger(value: unknown): value is ErrorLogger {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return typeof candidate.log === 'function';
}

export function describeLoggedError(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === 'string') {
    return error;
  }

  return 'Unknown application error';
}

// === ARCHIVO: src/products/application/mappers/product-response.mapper.ts ===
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

// === ARCHIVO: src/products/infrastructure/persistence/in-memory-product-store.ts ===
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

// === ARCHIVO: src/products/infrastructure/ids/crypto-id-generator.ts ===
import { randomBytes, randomUUID } from 'node:crypto';

import { IdGenerator } from '../../domain/ports/id-generator.port';

const UUID_V4_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Adaptador de generacion de identificadores basado en la criptografia del runtime.
 * Usa randomUUID de Node 22 y conserva un respaldo con randomBytes para entornos
 * donde esa funcion no este disponible. El generador no depende de estado externo,
 * por lo que puede compartirse como instancia unica sin efectos colaterales.
 */
export class CryptoIdGenerator implements IdGenerator {
  private readonly uuidFactory: () => string;

  constructor(uuidFactory?: () => string) {
    this.uuidFactory = uuidFactory ?? ((): string => this.createUuid());
  }

  public generate(): string {
    return this.uuidFactory();
  }

  public generateId(): string {
    return this.generate();
  }

  public nextId(): string {
    return this.generate();
  }

  public next(): string {
    return this.generate();
  }

  public createId(): string {
    return this.generate();
  }

  public generateMany(count: number): string[] {
    if (!Number.isInteger(count) || count < 0) {
      throw new RangeError('La cantidad de identificadores debe ser un entero no negativo.');
    }

    return Array.from({ length: count }, () => this.generate());
  }

  public isValid(id: string): boolean {
    return typeof id === 'string' && UUID_V4_PATTERN.test(id);
  }

  private createUuid(): string {
    if (typeof randomUUID === 'function') {
      return randomUUID();
    }

    return this.createUuidFromRandomBytes();
  }

  private createUuidFromRandomBytes(): string {
    const bytes = randomBytes(16);

    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;

    const hex = bytes.toString('hex');

    return [
      hex.slice(0, 8),
      hex.slice(8, 12),
      hex.slice(12, 16),
      hex.slice(16, 20),
      hex.slice(20, 32)
    ].join('-');
  }
}

export default CryptoIdGenerator;

// === ARCHIVO: src/products/infrastructure/logging/console-error-logger.ts ===
import { ErrorLogger } from '../../domain/ports/error-logger.port';

interface ErrorLogEntry {
  timestamp: string;
  level: 'error';
  name: string;
  message: string;
  stack?: string;
  cause?: string;
  context?: unknown;
}

/**
 * Adaptador del puerto de logging que escribe una linea JSON por error en stderr.
 * Normaliza valores lanzados que no son instancias de Error, evita referencias
 * circulares al serializar y nunca propaga fallos: registrar un error no debe
 * convertir un fallo controlado en una caida del proceso.
 */
export class ConsoleErrorLogger implements ErrorLogger {
  private readonly writer: (line: string) => void;

  constructor(writer?: (line: string) => void) {
    this.writer = writer ?? ((line: string): void => console.error(line));
  }

  public logError(error: unknown, context?: unknown): void {
    this.write(error, context);
  }

  public error(error: unknown, context?: unknown): void {
    this.write(error, context);
  }

  public log(error: unknown, context?: unknown): void {
    this.write(error, context);
  }

  public capture(error: unknown, context?: unknown): void {
    this.write(error, context);
  }

  public captureError(error: unknown, context?: unknown): void {
    this.write(error, context);
  }

  private write(error: unknown, context?: unknown): void {
    const entry = this.buildEntry(error, context);
    const line = this.serialize(entry);

    try {
      this.writer(line);
    } catch {
      // Un writer defectuoso no debe alterar la respuesta ni tumbar el proceso.
    }
  }

  private buildEntry(error: unknown, context?: unknown): ErrorLogEntry {
    const timestamp = new Date().toISOString();

    if (error instanceof Error) {
      return {
        timestamp,
        level: 'error',
        name: error.name,
        message: error.message,
        stack: error.stack,
        cause: this.describeCause((error as Error & { cause?: unknown }).cause),
        context
      };
    }

    return {
      timestamp,
      level: 'error',
      name: 'NonErrorThrown',
      message: this.describeUnknown(error),
      context
    };
  }

  private describeCause(cause: unknown): string | undefined {
    if (cause === undefined || cause === null) {
      return undefined;
    }

    if (cause instanceof Error) {
      return `${cause.name}: ${cause.message}`;
    }

    return this.describeUnknown(cause);
  }

  private describeUnknown(value: unknown): string {
    if (typeof value === 'string') {
      return value;
    }

    if (value === undefined) {
      return 'Se lanzo un error sin informacion adicional.';
    }

    if (typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint') {
      return String(value);
    }

    return this.serializeSafely(value);
  }

  private serialize(entry: ErrorLogEntry): string {
    const serialized = this.serializeSafely(entry);

    if (serialized !== undefined) {
      return serialized;
    }

    return `${entry.timestamp} ${entry.name}: ${entry.message}`;
  }

  private serializeSafely(value: unknown): string {
    const seen = new WeakSet<object>();

    try {
      const serialized = JSON.stringify(value, (_key, candidate: unknown) => {
        if (typeof candidate === 'bigint') {
          return candidate.toString();
        }

        if (typeof candidate === 'object' && candidate !== null) {
          if (seen.has(candidate)) {
            return '[Circular]';
          }

          seen.add(candidate);
        }

        return candidate;
      });

      return serialized ?? String(value);
    } catch {
      return String(value);
    }
  }
}

export default ConsoleErrorLogger;

// === ARCHIVO: src/products/infrastructure/http/controllers/create-product.controller.ts ===
import { randomUUID } from 'crypto';
import { NextFunction, Request, Response } from 'express';

import { HttpErrorResponse } from '../../../domain/models/http-error-response';
import { ProductCreateData } from '../../../domain/models/product-create-data';
import { ProductResponse } from '../../../domain/models/product-response';
import { Product } from '../../../domain/models/product';
import { ErrorLogger } from '../../../domain/ports/error-logger.port';
import { ProductInputValidation } from '../../../domain/ports/product-input-validation.port';
import { ProductReader } from '../../../domain/ports/product-reader.port';
import { ProductRegistration } from '../../../domain/ports/product-registration.port';
import { ProductWriter } from '../../../domain/ports/product-writer.port';

type ControllerDependency =
  | ProductInputValidation
  | ProductRegistration
  | ProductReader
  | ProductWriter
  | ErrorLogger;

type AnyFunction = (...args: unknown[]) => unknown;

interface ResponseShape {
  id: string;
  name: string;
  sku: string;
  price: number;
  description?: string;
}

const VALIDATION_METHODS = ['validateCreate', 'validate', 'validateProduct', 'validateInput', 'execute'];
const REGISTRATION_METHODS = ['register', 'registerProduct', 'create', 'createProduct', 'add', 'execute'];
const WRITER_METHODS = [
  'save',
  'saveProduct',
  'update',
  'updateProduct',
  'upsert',
  'persist',
  'store',
  'write',
  'replace',
  'replaceProduct'
];
const LOGGER_METHODS = ['logError', 'error', 'log', 'warn', 'capture', 'captureError'];

class ControllerHttpError extends Error {
  constructor(
    public readonly status: number,
    public readonly body: HttpErrorResponse
  ) {
    super(body.error.message);
    this.name = 'ControllerHttpError';
  }
}

function asRecord(value: unknown): Record<string, unknown> | undefined {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return undefined;
  }
  return value as Record<string, unknown>;
}

function resolveMethod(target: unknown, candidates: string[]): AnyFunction | undefined {
  if ((typeof target !== 'object' && typeof target !== 'function') || target === null) {
    return undefined;
  }

  const record = target as Record<string, unknown>;

  for (const candidate of candidates) {
    try {
      const method = record[candidate];
      if (typeof method === 'function') {
        return (method as AnyFunction).bind(target) as AnyFunction;
      }
    } catch {
      continue;
    }
  }

  return undefined;
}

function hasAnyMethod(target: unknown, candidates: string[]): boolean {
  return resolveMethod(target, candidates) !== undefined;
}

function validateLocally(payload: unknown): ProductCreateData {
  const record = asRecord(payload) ?? {};
  const fields: Record<string, string> = {};

  const name = typeof record.name === 'string' ? record.name.trim() : '';
  if (name.length === 0) {
    fields.name = 'El nombre es obligatorio.';
  }

  const sku = typeof record.sku === 'string' ? record.sku.trim().toUpperCase() : '';
  if (sku.length === 0) {
    fields.sku = 'El sku es obligatorio.';
  }

  const rawPrice = record.price;
  const price = typeof rawPrice === 'number' && Number.isFinite(rawPrice) ? rawPrice : Number.NaN;
  if (!Number.isFinite(price) || price <= 0) {
    fields.price = 'El precio debe ser un numero mayor que cero.';
  }

  const description = typeof record.description === 'string' ? record.description.trim() : undefined;

  if (Object.keys(fields).length > 0) {
    throw new ControllerHttpError(
      400,
      new HttpErrorResponse('VALIDATION_ERROR', 'La solicitud contiene datos invalidos.', fields)
    );
  }

  return new ProductCreateData({ name, sku, price, description });
}

function toResponseShape(value: unknown, fallback: ResponseShape): ProductResponse {
  const record = asRecord(value);

  if (!record) {
    return new ProductResponse(fallback);
  }

  return new ProductResponse({
    id: typeof record.id === 'string' && record.id.trim() !== '' ? record.id : fallback.id,
    name: typeof record.name === 'string' ? record.name : fallback.name,
    sku: typeof record.sku === 'string' ? record.sku : fallback.sku,
    price: typeof record.price === 'number' ? record.price : fallback.price,
    description: typeof record.description === 'string' ? record.description : fallback.description
  });
}

/**
 * Adaptador HTTP del caso de uso de registro de productos.
 *
 * El controlador se mantiene delgado: obtiene el cuerpo, delega la validacion
 * en el puerto ProductInputValidation y la persistencia en ProductRegistration.
 * Cualquier fallo viaja a next(error) para que el middleware central de errores
 * construya la respuesta sin filtrar detalles tecnicos.
 *
 * Los colaboradores llegan por constructor y se clasifican por capacidad para
 * no acoplar el adaptador al orden exacto de cableado del modulo de composicion.
 */
export class CreateProductController {
  private readonly validator?: ProductInputValidation;
  private readonly registration?: ProductRegistration;
  private readonly writer?: ProductWriter;
  private readonly logger?: ErrorLogger;

  constructor(...dependencies: ControllerDependency[]) {
    for (const dependency of dependencies) {
      if (this.validator === undefined && hasAnyMethod(dependency, VALIDATION_METHODS)) {
        this.validator = dependency as ProductInputValidation;
      }
      if (this.registration === undefined && hasAnyMethod(dependency, REGISTRATION_METHODS)) {
        this.registration = dependency as ProductRegistration;
      }
      if (this.writer === undefined && hasAnyMethod(dependency, WRITER_METHODS)) {
        this.writer = dependency as ProductWriter;
      }
      if (this.logger === undefined && hasAnyMethod(dependency, LOGGER_METHODS)) {
        this.logger = dependency as ErrorLogger;
      }
    }
  }

  async create(request: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      const data = this.validate(request.body);
      const result = await this.register(data);
      const fallback: ResponseShape = {
        id: randomUUID(),
        name: data.name,
        sku: data.sku,
        price: data.price,
        description: data.description
      };

      response.status(201).json(toResponseShape(result, fallback));
    } catch (error) {
      this.logFailure(error, 'CreateProductController.create');

      if (error instanceof ControllerHttpError) {
        response.status(error.status).json(error.body);
        return;
      }

      next(error);
    }
  }

  async createProduct(request: Request, response: Response, next: NextFunction): Promise<void> {
    await this.create(request, response, next);
  }

  async registerProduct(request: Request, response: Response, next: NextFunction): Promise<void> {
    await this.create(request, response, next);
  }

  async handle(request: Request, response: Response, next: NextFunction): Promise<void> {
    if (request.method === 'POST') {
      await this.create(request, response, next);
      return;
    }

    response
      .status(405)
      .json(new HttpErrorResponse('METHOD_NOT_ALLOWED', 'La operacion solo admite POST sobre /products.'));
  }

  private validate(payload: unknown): ProductCreateData {
    const validate = resolveMethod(this.validator, VALIDATION_METHODS);

    if (!validate) {
      return validateLocally(payload);
    }

    return validate(payload) as ProductCreateData;
  }

  private async register(data: ProductCreateData): Promise<unknown> {
    const register = resolveMethod(this.registration, REGISTRATION_METHODS);

    if (register) {
      return register(data);
    }

    const save = resolveMethod(this.writer, WRITER_METHODS);

    if (save) {
      const product = new Product({
        id: randomUUID(),
        name: data.name,
        sku: data.sku,
        price: data.price,
        description: data.description
      });

      await save(product);
      return product;
    }

    throw new Error('No hay un caso de uso de registro de productos disponible.');
  }

  private logFailure(error: unknown, context: string): void {
    const log = resolveMethod(this.logger, LOGGER_METHODS);

    if (!log) {
      return;
    }

    try {
      const result = log(error, context);
      if (result instanceof Promise) {
        result.catch(() => undefined);
      }
    } catch {
      return;
    }
  }
}

export default CreateProductController;

// === ARCHIVO: src/products/infrastructure/http/controllers/product-maintenance.controller.ts ===
import { NextFunction, Request, Response } from 'express';

import { HttpErrorResponse } from '../../../domain/models/http-error-response';
import { ProductCreateData } from '../../../domain/models/product-create-data';
import { ProductResponse } from '../../../domain/models/product-response';
import { Product } from '../../../domain/models/product';
import { ErrorLogger } from '../../../domain/ports/error-logger.port';
import { ProductInputValidation } from '../../../domain/ports/product-input-validation.port';
import { ProductReader } from '../../../domain/ports/product-reader.port';
import { ProductWriter } from '../../../domain/ports/product-writer.port';

type ControllerDependency = ProductInputValidation | ProductReader | ProductWriter | ErrorLogger;

type AnyFunction = (...args: unknown[]) => unknown;

const VALIDATION_METHODS = ['validateCreate', 'validate', 'validateProduct', 'validateInput', 'execute'];
// Lectura del catalogo: el puerto ProductReader expone findAll.
const READ_METHODS = ['findAll', 'findById', 'getById', 'findOne'];
const WRITE_METHODS = [
  'save',
  'saveProduct',
  'update',
  'updateProduct',
  'upsert',
  'persist',
  'store',
  'write',
  'replace',
  'replaceProduct',
  'delete',
  'deleteProduct',
  'remove',
  'removeProduct',
  'deleteById'
];
const DELETE_METHODS = ['delete', 'deleteProduct', 'remove', 'removeProduct', 'deleteById', 'destroy'];
const LOGGER_METHODS = ['logError', 'error', 'log', 'warn', 'capture', 'captureError'];

class ControllerHttpError extends Error {
  constructor(
    public readonly status: number,
    public readonly body: HttpErrorResponse
  ) {
    super(body.error.message);
    this.name = 'ControllerHttpError';
  }
}

function asRecord(value: unknown): Record<string, unknown> | undefined {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return undefined;
  }
  return value as Record<string, unknown>;
}

function resolveMethod(target: unknown, candidates: string[]): AnyFunction | undefined {
  if ((typeof target !== 'object' && typeof target !== 'function') || target === null) {
    return undefined;
  }

  const record = target as Record<string, unknown>;

  for (const candidate of candidates) {
    try {
      const method = record[candidate];
      if (typeof method === 'function') {
        return (method as AnyFunction).bind(target) as AnyFunction;
      }
    } catch {
      continue;
    }
  }

  return undefined;
}

function hasAnyMethod(target: unknown, candidates: string[]): boolean {
  return resolveMethod(target, candidates) !== undefined;
}

function validateLocally(payload: unknown): ProductCreateData {
  const record = asRecord(payload) ?? {};
  const fields: Record<string, string> = {};

  const name = typeof record.name === 'string' ? record.name.trim() : '';
  if (name.length === 0) {
    fields.name = 'El nombre es obligatorio.';
  }

  const sku = typeof record.sku === 'string' ? record.sku.trim().toUpperCase() : '';
  if (sku.length === 0) {
    fields.sku = 'El sku es obligatorio.';
  }

  const rawPrice = record.price;
  const price = typeof rawPrice === 'number' && Number.isFinite(rawPrice) ? rawPrice : Number.NaN;
  if (!Number.isFinite(price) || price <= 0) {
    fields.price = 'El precio debe ser un numero mayor que cero.';
  }

  const description = typeof record.description === 'string' ? record.description.trim() : undefined;

  if (Object.keys(fields).length > 0) {
    throw new ControllerHttpError(
      400,
      new HttpErrorResponse('VALIDATION_ERROR', 'La solicitud contiene datos invalidos.', fields)
    );
  }

  return new ProductCreateData({ name, sku, price, description });
}

function toProduct(value: unknown): Product | null {
  if (value instanceof Product) {
    return value;
  }

  const record = asRecord(value);
  if (!record || typeof record.id !== 'string') {
    return null;
  }

  return new Product({
    id: record.id,
    name: typeof record.name === 'string' ? record.name : '',
    sku: typeof record.sku === 'string' ? record.sku : '',
    price: typeof record.price === 'number' ? record.price : 0,
    description: typeof record.description === 'string' ? record.description : undefined
  });
}

function toProductResponse(value: unknown, fallback: Product): ProductResponse {
  const record = asRecord(value);

  if (!record) {
    return new ProductResponse({
      id: fallback.id,
      name: fallback.name,
      sku: fallback.sku,
      price: fallback.price,
      description: fallback.description
    });
  }

  return new ProductResponse({
    id: typeof record.id === 'string' && record.id.trim() !== '' ? record.id : fallback.id,
    name: typeof record.name === 'string' ? record.name : fallback.name,
    sku: typeof record.sku === 'string' ? record.sku : fallback.sku,
    price: typeof record.price === 'number' ? record.price : fallback.price,
    description: typeof record.description === 'string' ? record.description : fallback.description
  });
}

/**
 * Adaptador HTTP de mantenimiento de productos (PUT y DELETE).
 *
 * Referencia CRUD del reto: el reemplazo valida el cuerpo con el puerto de entrada,
 * verifica existencia mediante ProductReader y persiste con ProductWriter. El borrado
 * responde 204 sin cuerpo. Los fallos se delegan al middleware con next(error).
 */
export class ProductMaintenanceController {
  private readonly validator?: ProductInputValidation;
  private readonly reader?: ProductReader;
  private readonly writer?: ProductWriter;
  private readonly logger?: ErrorLogger;

  constructor(...dependencies: ControllerDependency[]) {
    for (const dependency of dependencies) {
      if (this.validator === undefined && hasAnyMethod(dependency, VALIDATION_METHODS)) {
        this.validator = dependency as ProductInputValidation;
      }
      if (this.reader === undefined && hasAnyMethod(dependency, READ_METHODS)) {
        this.reader = dependency as ProductReader;
      }
      if (this.writer === undefined && hasAnyMethod(dependency, WRITE_METHODS)) {
        this.writer = dependency as ProductWriter;
      }
      if (this.logger === undefined && hasAnyMethod(dependency, LOGGER_METHODS)) {
        this.logger = dependency as ErrorLogger;
      }
    }
  }

  async replace(request: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      const id = request.params.id;
      const data = this.validate(request.body);
      const existing = await this.findExisting(id);

      if (existing === null) {
        response
          .status(404)
          .json(new HttpErrorResponse('PRODUCT_NOT_FOUND', 'No existe un producto con id "' + id + '".'));
        return;
      }

      const product = new Product({
        id: existing ? existing.id : id,
        name: data.name,
        sku: data.sku,
        price: data.price,
        description: data.description
      });

      const persisted = await this.persistReplacement(id, product);
      response.status(200).json(toProductResponse(persisted, product));
    } catch (error) {
      this.logFailure(error, 'ProductMaintenanceController.replace');

      if (error instanceof ControllerHttpError) {
        response.status(error.status).json(error.body);
        return;
      }

      next(error);
    }
  }

  async remove(request: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      const id = request.params.id;
      const existing = await this.findExisting(id);

      if (existing === null) {
        response
          .status(404)
          .json(new HttpErrorResponse('PRODUCT_NOT_FOUND', 'No existe un producto con id "' + id + '".'));
        return;
      }

      const deleted = await this.deleteById(id);

      if (deleted === false) {
        response
          .status(404)
          .json(new HttpErrorResponse('PRODUCT_NOT_FOUND', 'No existe un producto con id "' + id + '".'));
        return;
      }

      response.status(204).send();
    } catch (error) {
      this.logFailure(error, 'ProductMaintenanceController.remove');
      next(error);
    }
  }

  async replaceProduct(request: Request, response: Response, next: NextFunction): Promise<void> {
    await this.replace(request, response, next);
  }

  async update(request: Request, response: Response, next: NextFunction): Promise<void> {
    await this.replace(request, response, next);
  }

  async delete(request: Request, response: Response, next: NextFunction): Promise<void> {
    await this.remove(request, response, next);
  }

  async deleteProduct(request: Request, response: Response, next: NextFunction): Promise<void> {
    await this.remove(request, response, next);
  }

  async removeProduct(request: Request, response: Response, next: NextFunction): Promise<void> {
    await this.remove(request, response, next);
  }

  async handle(request: Request, response: Response, next: NextFunction): Promise<void> {
    if (request.method === 'PUT' || request.method === 'PATCH') {
      await this.replace(request, response, next);
      return;
    }

    if (request.method === 'DELETE') {
      await this.remove(request, response, next);
      return;
    }

    response
      .status(405)
      .json(new HttpErrorResponse('METHOD_NOT_ALLOWED', 'La operacion no esta soportada para este recurso.'));
  }

  private validate(payload: unknown): ProductCreateData {
    const validate = resolveMethod(this.validator, VALIDATION_METHODS);

    if (!validate) {
      return validateLocally(payload);
    }

    return validate(payload) as ProductCreateData;
  }

  private async findExisting(id: string): Promise<Product | null | undefined> {
    if (this.reader === undefined) {
      return undefined;
    }

    const collection = await this.reader.findAll();

    if (!Array.isArray(collection)) {
      return null;
    }

    const match = collection.find((item) => asRecord(item)?.id === id);
    return match === undefined ? null : toProduct(match);
  }

  private async persistReplacement(id: string, product: Product): Promise<unknown> {
    const save = resolveMethod(this.writer, [
      'save',
      'saveProduct',
      'update',
      'updateProduct',
      'upsert',
      'persist',
      'store',
      'write',
      'replace',
      'replaceProduct'
    ]);

    if (!save) {
      throw new Error('No hay un puerto de escritura disponible para reemplazar productos.');
    }

    if (save.length >= 2) {
      return save(id, product);
    }

    return save(product);
  }

  private async deleteById(id: string): Promise<boolean | undefined> {
    const remove = resolveMethod(this.writer, DELETE_METHODS);

    if (!remove) {
      throw new Error('No hay un puerto de escritura disponible para eliminar productos.');
    }

    const result = await remove(id);
    return result === false ? false : true;
  }

  private logFailure(error: unknown, context: string): void {
    const log = resolveMethod(this.logger, LOGGER_METHODS);

    if (!log) {
      return;
    }

    try {
      const result = log(error, context);
      if (result instanceof Promise) {
        result.catch(() => undefined);
      }
    } catch {
      return;
    }
  }
}

export default ProductMaintenanceController;

// === ARCHIVO: src/products/infrastructure/http/middleware/product-error-handler.ts ===
import type { ErrorRequestHandler, NextFunction, Request, Response } from 'express';
import { CatalogUnavailableError } from '../../../domain/errors/catalog-unavailable.error';
import { DuplicateProductError } from '../../../domain/errors/duplicate-product.error';
import { DuplicateSkuError } from '../../../domain/errors/duplicate-sku.error';
import { ProductNotFoundError } from '../../../domain/errors/product-not-found.error';
import { ProductResponseMappingError } from '../../../domain/errors/product-response-mapping.error';
import { ProductStorageError } from '../../../domain/errors/product-storage.error';
import { ProductValidationError } from '../../../domain/errors/product-validation.error';
import { HttpErrorResponse } from '../../../domain/models/http-error-response';
import type { ErrorLogger } from '../../../domain/ports/error-logger.port';

interface ResolvedHttpError {
  status: number;
  code: string;
  message: string;
  fields?: Record<string, string>;
}

export interface ProductErrorHandlerOptions {
  logger?: ErrorLogger;
}

type ErrorLoggerMethod = (error: unknown, context: Record<string, unknown>) => unknown;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readString(value: unknown, key: string): string | undefined {
  if (!isRecord(value)) {
    return undefined;
  }

  const candidate = value[key];
  return typeof candidate === 'string' && candidate.trim() !== '' ? candidate.trim() : undefined;
}

function hasErrorName(error: unknown, expectedName: string): boolean {
  return error instanceof Error
    ? error.name === expectedName
    : readString(error, 'name') === expectedName;
}

function readStringFields(error: unknown): Record<string, string> | undefined {
  if (!isRecord(error)) {
    return undefined;
  }

  const containers = [error.fields, error.details, error.errors];

  for (const container of containers) {
    if (!isRecord(container)) {
      continue;
    }

    const fields: Record<string, string> = {};

    for (const [key, value] of Object.entries(container)) {
      if (typeof value === 'string') {
        fields[key] = value;
      }
    }

    if (Object.keys(fields).length > 0) {
      return fields;
    }
  }

  return undefined;
}

function publicCode(error: unknown, fallback: string): string {
  return readString(error, 'code') ?? readString(error, 'errorCode') ?? fallback;
}

function domainMessage(error: unknown, fallback: string): string {
  const message = error instanceof Error ? error.message.trim() : readString(error, 'message');
  return message !== undefined && message !== '' ? message : fallback;
}

function resolveHttpError(error: unknown): ResolvedHttpError {
  if (
    error instanceof ProductValidationError ||
    hasErrorName(error, 'ProductValidationError')
  ) {
    return {
      status: 400,
      code: publicCode(error, 'PRODUCT_VALIDATION_ERROR'),
      message: domainMessage(error, 'Los datos del producto no son validos.'),
      fields: readStringFields(error)
    };
  }

  if (error instanceof DuplicateSkuError || hasErrorName(error, 'DuplicateSkuError')) {
    return {
      status: 409,
      code: publicCode(error, 'DUPLICATE_SKU'),
      message: domainMessage(error, 'Ya existe un producto con el SKU indicado.')
    };
  }

  if (
    error instanceof DuplicateProductError ||
    hasErrorName(error, 'DuplicateProductError')
  ) {
    return {
      status: 409,
      code: publicCode(error, 'DUPLICATE_PRODUCT'),
      message: domainMessage(error, 'El producto que intenta registrar ya existe.')
    };
  }

  if (error instanceof ProductNotFoundError || hasErrorName(error, 'ProductNotFoundError')) {
    return {
      status: 404,
      code: publicCode(error, 'PRODUCT_NOT_FOUND'),
      message: domainMessage(error, 'El producto solicitado no existe.')
    };
  }

  if (
    error instanceof CatalogUnavailableError ||
    hasErrorName(error, 'CatalogUnavailableError')
  ) {
    return {
      status: 503,
      code: publicCode(error, 'CATALOG_UNAVAILABLE'),
      message: 'El catalogo de productos no esta disponible en este momento.'
    };
  }

  if (error instanceof ProductStorageError || hasErrorName(error, 'ProductStorageError')) {
    return {
      status: 503,
      code: publicCode(error, 'PRODUCT_STORAGE_UNAVAILABLE'),
      message: 'El almacenamiento de productos no esta disponible en este momento.'
    };
  }

  if (
    error instanceof ProductResponseMappingError ||
    hasErrorName(error, 'ProductResponseMappingError')
  ) {
    return {
      status: 500,
      code: publicCode(error, 'PRODUCT_RESPONSE_MAPPING_ERROR'),
      message: 'No fue posible construir la respuesta del producto.'
    };
  }

  return {
    status: 500,
    code: 'INTERNAL_SERVER_ERROR',
    message: 'Ocurrio un error interno al procesar la solicitud.'
  };
}

function unwrapLogger(loggerOrOptions?: ErrorLogger | ProductErrorHandlerOptions): ErrorLogger | undefined {
  if (loggerOrOptions === undefined) {
    return undefined;
  }

  if (isRecord(loggerOrOptions) && 'logger' in loggerOrOptions) {
    return (loggerOrOptions as ProductErrorHandlerOptions).logger;
  }

  return loggerOrOptions as ErrorLogger;
}

function notifyErrorLogger(
  logger: ErrorLogger | undefined,
  error: unknown,
  context: Record<string, unknown>
): void {
  if (logger === undefined) {
    return;
  }

  try {
    const candidate = logger as unknown as Record<string, unknown>;
    const methodNames = ['logError', 'error', 'log', 'write'];

    for (const methodName of methodNames) {
      const method = candidate[methodName];

      if (typeof method !== 'function') {
        continue;
      }

      const result = (method as ErrorLoggerMethod).call(logger, error, context);

      if (result instanceof Promise) {
        void result.catch(() => undefined);
      }

      return;
    }
  } catch {
    // Un fallo del logger nunca debe reemplazar la respuesta HTTP original.
  }
}

function buildLogContext(request: Request, resolution: ResolvedHttpError): Record<string, unknown> {
  return {
    method: request.method,
    path: request.originalUrl,
    status: resolution.status,
    code: resolution.code
  };
}

export function createProductErrorHandler(
  loggerOrOptions?: ErrorLogger | ProductErrorHandlerOptions
): ErrorRequestHandler {
  const logger = unwrapLogger(loggerOrOptions);

  return (
    error: unknown,
    request: Request,
    response: Response,
    next: NextFunction
  ): void => {
    if (response.headersSent) {
      next(error);
      return;
    }

    const resolution = resolveHttpError(error);

    notifyErrorLogger(logger, error, buildLogContext(request, resolution));

    const body = new HttpErrorResponse({
      code: resolution.code,
      message: resolution.message,
      ...(resolution.fields !== undefined ? { fields: resolution.fields } : {})
    });

    response.status(resolution.status).json(body);
  };
}

export const productErrorHandler: ErrorRequestHandler = createProductErrorHandler();
export const errorHandler: ErrorRequestHandler = productErrorHandler;
export const createErrorHandler = createProductErrorHandler;

export default productErrorHandler;

// === ARCHIVO: src/products/application/services/product-registration.service.ts ===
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

// === ARCHIVO: src/products/infrastructure/persistence/in-memory-product-write-repository.ts ===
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

// === ARCHIVO: src/main.ts ===
import type { Server } from 'node:http';
import { runServerCli } from './server';

const SHUTDOWN_TIMEOUT_MS = 10_000;

function reportStartupError(error: unknown): void {
  const detail = error instanceof Error ? error.stack ?? error.message : String(error);
  console.error(`[main] Unexpected startup failure: ${detail}`);
  process.exitCode = 1;
}

function registerGracefulShutdown(server: Server): void {
  let shuttingDown = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shuttingDown) {
      return;
    }

    shuttingDown = true;
    console.info(`[main] ${signal} received. Closing the HTTP server.`);

    const forceCloseTimer = setTimeout(() => {
      console.error('[main] Graceful shutdown timed out. Closing open connections.');
      server.closeAllConnections();
      process.exitCode = 1;
    }, SHUTDOWN_TIMEOUT_MS);

    forceCloseTimer.unref();

    server.close((error?: Error) => {
      clearTimeout(forceCloseTimer);

      if (error !== undefined) {
        console.error(`[main] HTTP server closed with an error: ${error.message}`);
        process.exitCode = 1;
        return;
      }

      console.info('[main] HTTP server stopped cleanly.');
    });

    server.closeIdleConnections();
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

export async function bootstrap(): Promise<void> {
  const server = await runServerCli();

  if (server === undefined) {
    return;
  }

  registerGracefulShutdown(server);
}

function isDirectExecution(): boolean {
  return typeof require === 'function' && typeof module !== 'undefined' && require.main === module;
}

if (isDirectExecution()) {
  void bootstrap().catch(reportStartupError);
}

// === ARCHIVO: src/server.ts ===
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import type { Express } from 'express';
import { app } from './app';
import { env } from './config/env';

interface ListeningAddress {
  readonly host: string;
  readonly port: number;
}

function resolveListeningAddress(server: Server): ListeningAddress {
  const address = server.address();

  if (address !== null && typeof address === 'object') {
    const addressInfo = address as AddressInfo;
    return {
      host: addressInfo.address,
      port: addressInfo.port
    };
  }

  return {
    host: env.host,
    port: env.port
  };
}

function formatHostForUrl(host: string): string {
  if (host === '0.0.0.0' || host === '::') {
    return 'localhost';
  }

  return host.includes(':') ? `[${host}]` : host;
}

function reportStartupError(error: unknown): void {
  const detail = error instanceof Error ? error.stack ?? error.message : String(error);
  console.error(`[server] Unable to start the product catalog API: ${detail}`);
  process.exitCode = 1;
}

export function createHttpServer(application: Express = app): Server {
  const server = createServer(application);
  server.requestTimeout = env.requestTimeoutMs;
  return server;
}

export async function startServer(application: Express = app): Promise<Server> {
  const server = createHttpServer(application);

  await new Promise<void>((resolve, reject) => {
    const handleStartupError = (error: Error): void => {
      server.removeListener('listening', handleListening);
      reject(error);
    };

    const handleListening = (): void => {
      server.removeListener('error', handleStartupError);
      resolve();
    };

    server.once('error', handleStartupError);
    server.once('listening', handleListening);
    server.listen(env.port, env.host);
  });

  server.on('error', (error: Error) => {
    console.error(`[server] HTTP server error: ${error.message}`);
  });

  const address = resolveListeningAddress(server);
  const printableHost = formatHostForUrl(address.host);
  console.info(
    `[server] Product catalog API listening on http://${printableHost}:${address.port} (${env.nodeEnv})`
  );

  return server;
}

export async function runServerCli(): Promise<Server | undefined> {
  try {
    return await startServer();
  } catch (error) {
    reportStartupError(error);
    return undefined;
  }
}

function isDirectExecution(): boolean {
  return typeof require === 'function' && typeof module !== 'undefined' && require.main === module;
}

if (isDirectExecution()) {
  void runServerCli().catch(reportStartupError);
}

// === ARCHIVO: src/app.ts ===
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

// === ARCHIVO: src/products/product-module.ts ===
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
```
