# Desarrollo de Endpoints REST para Catálogo de Productos

El sistema debe exponer un catálogo de productos a través de endpoints REST. Los productos tienen atributos como nombre, precio y descripción. Se deben implementar validaciones para asegurar que los datos de entrada sean correctos y manejar los errores de manera centralizada. El catálogo se alimenta desde un servicio externo que proporciona los productos en formato JSON.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Construccion de APIs REST con Express |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Stack

- **Lenguaje:** TypeScript
- **Framework:** Express 4
- **Version:** Node.js 22

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y ejecutar el comando de verificación antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y ejecuta `npm install --no-audit --no-fund && npm run build` en la raíz del repositorio.
- Si el comando falla, revisa el mensaje: puede deberse a bloques de práctica (`TODO(reto)`) todavía vacíos; el resto del repositorio no debería romperlo.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** Ejecuta `npm install --no-audit --no-fund && npm run build`; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar código.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración Inicial y Primer Endpoint

**Objetivo:** Configurar el entorno de desarrollo y crear el primer endpoint para listar productos.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Configurar el proyecto con Express.
- Crear un endpoint GET /products que devuelva una lista de productos.
- Asegurar que el endpoint maneje correctamente los errores del servicio externo.

**Entregable:** Proyecto configurado con Express y endpoint GET /products funcional.

<details>
<summary>Pistas de conocimiento</summary>

- Express permite crear endpoints REST de manera sencilla.
- Los errores del servicio externo deben ser manejados de manera que no afecten la respuesta al cliente.

</details>

### Fase 2: Validación de Entrada y Manejo de Errores

**Objetivo:** Implementar validaciones para los datos de entrada y manejar los errores de manera centralizada.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Agregar validaciones para los datos de entrada en el endpoint POST /products.
- Implementar un middleware para manejar los errores de manera centralizada.
- Asegurar que los errores se devuelvan al cliente con un formato consistente.

**Entregable:** Endpoint POST /products con validaciones de entrada y middleware de manejo de errores.

<details>
<summary>Pistas de conocimiento</summary>

- Express permite agregar middlewares para manejar errores de manera centralizada.
- Las validaciones de entrada deben asegurar que los datos cumplan con los requisitos del dominio.

</details>

### Fase 3: Optimización y Refactorización

**Objetivo:** Optimizar el código y refactorizar para mejorar la legibilidad y mantenibilidad.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Reformula la optimizacion como una refactorizacion verificable: extrae la representacion publica de Product a ProductResponseMapper y elimina la serializacion duplicada de los controladores.
- Integra el mapper en el listado y en la creacion sin cambiar rutas, codigos de estado, validaciones ni formato de errores.
- Ejecuta las pruebas de regresion con Jest: una entidad sin identidad debe producir un error controlado y una coleccion vacia debe seguir serializandose como [].

**Entregable:** La API conserva los contratos de f1 y f2, pero serializa todas las respuestas de producto mediante una unica politica comprobable que excluye datos internos.

<details>
<summary>Pistas de conocimiento</summary>

- Express tiene muchas buenas prácticas que pueden ayudar a mejorar la legibilidad y mantenibilidad del código.
- La refactorización debe enfocarse en hacer el código más legible y fácil de mantener.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué es un endpoint REST y cómo se implementa con Express?
- **paraQueSirve**: ¿Para qué sirve validar los datos de entrada en un endpoint REST?
- **comoSeUsa**: ¿Cómo se usa un middleware en Express para manejar errores?
- **erroresComunes**: ¿Cuáles son los errores comunes al implementar validaciones en un endpoint REST?
- **queDecisionesImplica**: ¿Qué decisiones implica refactorizar el código de un endpoint REST?

## Criterios de Evaluacion

- Configuración inicial del proyecto con Express.
- Creación del endpoint GET /products.
- Implementación de validaciones para los datos de entrada en el endpoint POST /products.
- Middleware de manejo de errores centralizado.
- Optimización y refactorización del código.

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

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Verificacion

Ejecuta este comando; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar codigo:

```bash
npm install --no-audit --no-fund && npm run build
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
