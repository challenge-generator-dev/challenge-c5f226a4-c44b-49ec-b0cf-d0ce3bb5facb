# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Desarrollo de Endpoints REST para Catálogo de Productos**.

| | |
|---|---|
| Tema | Construccion de APIs REST con Express |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript / Express 4 |
| Patron arquitectonico | Arquitectura hexagonal por capas con puertos y adaptadores, casos de uso con inyección por constructor, adaptadores HTTP de Express y persistencia en memoria compartida detrás de puertos |
| Tiempo estimado | 8 horas |

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @types/supertest 7.2.1
- express 4.22.3
- tsx 4.23.16
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Corre `npm install --no-audit --no-fund && npm run build` y mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Configuración Inicial y Primer Endpoint**: Proyecto configurado con Express y endpoint GET /products funcional.
- **Fase 2 — Validación de Entrada y Manejo de Errores**: Endpoint POST /products con validaciones de entrada y middleware de manejo de errores.
- **Fase 3 — Optimización y Refactorización**: La API conserva los contratos de f1 y f2, pero serializa todas las respuestas de producto mediante una unica politica comprobable que excluye datos internos.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/products/application/services/product-catalog.service.ts` — La pieza p1 (Orquestacion de consultas y traduccion de fallos de lectura, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/products/infrastructure/persistence/in-memory-product-repository.ts` — La pieza p2 (Implementacion de un puerto de lectura y aislamiento del almacenamiento, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/products/infrastructure/http/controllers/products.controller.ts` — La pieza p3 (Adaptacion de una consulta Express sin reglas de negocio, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/products/application/validators/product-input.validator.ts` — La pieza p4 (Validacion y normalizacion de comandos de entrada, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/products/application/services/product-registration.service.ts` — La pieza p5 (Orquestacion de validacion y escritura mediante puertos, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/products/infrastructure/persistence/in-memory-product-write-repository.ts` — La pieza p6 (Persistencia en memoria con identidad y unicidad, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración Inicial y Primer Endpoint | Orquestacion de consultas y traduccion de fallos de lectura | `src/products/application/services/product-catalog.service.ts:ProductCatalogService` | GET /products responde 200 con un arreglo JSON cuando el catalogo tiene productos.; Un catalogo vacio responde 200 con [] y una falla de lectura se delega al manejo de errores sin exponer detalles internos. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración Inicial y Primer Endpoint | Implementacion de un puerto de lectura y aislamiento del almacenamiento | `src/products/infrastructure/persistence/in-memory-product-repository.ts:InMemoryProductRepository` | GET /products responde 200 con un arreglo JSON cuando el catalogo tiene productos.; Un catalogo vacio responde 200 con [] y una falla de lectura se delega al manejo de errores sin exponer detalles internos. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración Inicial y Primer Endpoint | Adaptacion de una consulta Express sin reglas de negocio | `src/products/infrastructure/http/controllers/products.controller.ts:ProductsController` | GET /products responde 200 con un arreglo JSON cuando el catalogo tiene productos.; Un catalogo vacio responde 200 con [] y una falla de lectura se delega al manejo de errores sin exponer detalles internos. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Validación de Entrada y Manejo de Errores | Validacion y normalizacion de comandos de entrada | `src/products/application/validators/product-input.validator.ts:ProductInputValidator` | POST /products valida name, price y sku antes de persistir y responde 201 con el producto creado cuando la entrada es valida.; Las entradas invalidas y el JSON malformado producen respuestas 400, un sku duplicado produce 409 y ningun error expone stack traces. | — | — |
| f2 — Validación de Entrada y Manejo de Errores | Orquestacion de validacion y escritura mediante puertos | — | POST /products valida name, price y sku antes de persistir y responde 201 con el producto creado cuando la entrada es valida.; Las entradas invalidas y el JSON malformado producen respuestas 400, un sku duplicado produce 409 y ningun error expone stack traces. | — | — |
| f2 — Validación de Entrada y Manejo de Errores | Persistencia en memoria con identidad y unicidad | — | POST /products valida name, price y sku antes de persistir y responde 201 con el producto creado cuando la entrada es valida.; Las entradas invalidas y el JSON malformado producen respuestas 400, un sku duplicado produce 409 y ningun error expone stack traces. | — | — |
| f2 — Validación de Entrada y Manejo de Errores | Adaptacion del comando HTTP de creacion | — | POST /products valida name, price y sku antes de persistir y responde 201 con el producto creado cuando la entrada es valida.; Las entradas invalidas y el JSON malformado producen respuestas 400, un sku duplicado produce 409 y ningun error expone stack traces. | — | — |
| f2 — Validación de Entrada y Manejo de Errores | Mapeo centralizado y seguro de errores HTTP | — | POST /products valida name, price y sku antes de persistir y responde 201 con el producto creado cuando la entrada es valida.; Las entradas invalidas y el JSON malformado producen respuestas 400, un sku duplicado produce 409 y ningun error expone stack traces. | — | — |
| f3 — Optimización y Refactorización | Refactorizacion hacia una politica unica de representacion | — | Las respuestas de GET /products y POST /products usan la misma representacion publica y no exponen campos internos.; La refactorizacion mantiene verdes las pruebas de f1 y f2 y cubre colecciones vacias y entidades invalidas. | — | — |

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

### 1. Archivos que la arquitectura declara (1 de 40)

La propuesta arquitectonica del reto los lista y no llegaron al repo. Crealos con implementacion real, respetando la capa en la que viven:

- [ ] `src/acceptance/f2.test.ts`

### Presentes (41)

- `package.json`
- `tsconfig.json`
- `src/config/env.ts`
- `src/products/domain/models/product.ts`
- `src/products/domain/models/product-create-data.ts`
- `src/products/domain/models/product-response.ts`
- `src/products/domain/models/http-error-response.ts`
- `src/products/infrastructure/http/routes/product-routes.ts`
- `src/products/application/services/product-catalog.service.ts`
- `src/products/infrastructure/persistence/in-memory-product-repository.ts`
- `src/products/infrastructure/http/controllers/products.controller.ts`
- `src/products/application/validators/product-input.validator.ts`
- `src/acceptance/f1.test.ts`
- `src/products/domain/errors/catalog-unavailable.error.ts`
- `src/products/domain/errors/product-storage.error.ts`
- `src/products/domain/errors/product-validation.error.ts`
- `src/products/domain/errors/duplicate-sku.error.ts`
- `src/products/domain/errors/duplicate-product.error.ts`
- `src/products/domain/errors/product-response-mapping.error.ts`
- `src/products/domain/errors/product-not-found.error.ts`
- `src/products/domain/ports/product-reader.port.ts`
- `src/products/domain/ports/product-catalog-query.port.ts`
- `src/products/domain/ports/product-input-validation.port.ts`
- `src/products/domain/ports/product-writer.port.ts`
- `src/products/domain/ports/product-registration.port.ts`
- `src/products/domain/ports/product-store.port.ts`
- `src/products/domain/ports/id-generator.port.ts`
- `src/products/domain/ports/error-logger.port.ts`
- `src/products/application/mappers/product-response.mapper.ts`
- `src/products/infrastructure/persistence/in-memory-product-store.ts`
- `src/products/infrastructure/ids/crypto-id-generator.ts`
- `src/products/infrastructure/logging/console-error-logger.ts`
- `src/products/infrastructure/http/controllers/create-product.controller.ts`
- `src/products/infrastructure/http/controllers/product-maintenance.controller.ts`
- `src/products/infrastructure/http/middleware/product-error-handler.ts`
- `src/products/application/services/product-registration.service.ts`
- `src/products/infrastructure/persistence/in-memory-product-write-repository.ts`
- `src/main.ts`
- `src/server.ts`
- `src/app.ts`
- `src/products/product-module.ts`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src` (presente)
- `src/config` (presente)
- `src/products` (presente)
- `src/products/domain` (presente)
- `src/products/domain/models` (presente)
- `src/products/domain/ports` (presente)
- `src/products/domain/errors` (presente)
- `src/products/application` (presente)
- `src/products/application/services` (presente)
- `src/products/application/validators` (presente)
- `src/products/application/mappers` (presente)
- `src/products/infrastructure` (presente)
- `src/products/infrastructure/http` (presente)
- `src/products/infrastructure/http/controllers` (presente)
- `src/products/infrastructure/http/middleware` (presente)
- `src/products/infrastructure/http/routes` (presente)
- `src/products/infrastructure/persistence` (presente)
- `src/products/infrastructure/ids` (presente)
- `src/products/infrastructure/logging` (presente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- El patron es **Arquitectura hexagonal por capas con puertos y adaptadores, casos de uso con inyección por constructor, adaptadores HTTP de Express y persistencia en memoria compartida detrás de puertos**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: Construir endpoints REST con validacion y manejo de errores (corrida e2e c1-3)
- Mision: Exponer el catalogo de productos

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
