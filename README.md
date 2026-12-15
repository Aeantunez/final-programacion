# Programación III – Examen Final · Desarrollo Full Stack

ReactJS · NestJS · GraphQL · MongoDB · Patrones de diseño · Git

| Carpeta | Enunciado | Tecnología |
|---|---|---|
| [`ejercicio1/`](ejercicio1) | 1 – Lógica: pulsaciones en teclado telefónico | Node.js |
| [`ejercicio2/`](ejercicio2) | 2 – Backend y arquitectura (Repository + Strategy) | NestJS + GraphQL + MongoDB |
| [`ejercicio3/`](ejercicio3) | 3 – Frontend e integración | React + Vite + Apollo Client |

Requisitos: Node.js 20 o superior (probado con Node 22). MongoDB es opcional (ver más abajo).

---

## Enunciado 1 – Lógica de programación

```bash
cd ejercicio1
node teclado.js PERRO        # muestra el detalle, la secuencia y el total
npm test                     # corre los tests (node --test)
```

Salida para `PERRO`:

```
P = 7
E = 33
R = 777
R = 777
O = 666
Secuencia: 7 - 33 - 777 - 777 - 666
Total de pulsaciones: 12
```

**Solución:** se arma una sola vez un mapa `letra -> { tecla, veces }` a partir del teclado
(`veces` = posición de la letra en su grupo + 1). Luego se recorre la palabra letra por letra
(así las letras repetidas se cuentan cada vez), se arma la secuencia con `tecla.repeat(veces)`
y se suman las pulsaciones. Complejidad O(n). Acepta mayúsculas y rechaza caracteres que no
están en el teclado.

---

## Enunciado 2 – Backend NestJS + GraphQL

```bash
cd ejercicio2
npm install --legacy-peer-deps
npm run build
npm run start:prod          # o: npm run start:dev (modo desarrollo con recarga)
```

GraphQL queda en **http://localhost:3000/graphql** (al abrirlo en el navegador muestra GraphiQL para probar).

### Persistencia

- **Con MongoDB:** crear un archivo `ejercicio2/.env` con
  `MONGODB_URI=mongodb://localhost:27017/tienda` (ver `.env.example`).
- **Sin MongoDB:** si no se define `MONGODB_URI`, se usa un repositorio en memoria con 3 productos de ejemplo.

Al iniciar, la consola indica qué persistencia se está usando.

### Operaciones

```graphql
query { products { id name price stock } }
query { product(id: 1) { id name price stock } }

mutation { createProduct(input: { name: "Auriculares", price: 30000, stock: 5 }) { id name } }
mutation { updateStock(input: { id: 2, stock: 7 }) { id stock } }

# Strategy: precio con descuento (NONE | TEN_PERCENT | TWENTY_PERCENT)
query { priceWithDiscount(id: 1, policy: TEN_PERCENT) }
```

Validaciones: precio negativo o stock menor que cero se rechazan con error (en el DTO con
`class-validator` y también en el Service).

### Arquitectura

```
src/products/
├── products.module.ts        módulo; decide qué Repository se inyecta
├── products.resolver.ts      operaciones GraphQL (sin lógica, delega en el Service)
├── products.service.ts       lógica de negocio y validaciones
├── models/product.model.ts   tipo GraphQL Product
├── dto/                      inputs de las mutations (con validaciones)
├── schemas/                  schema de Mongoose (MongoDB)
├── repositories/
│   ├── product.repository.ts           contrato (clase abstracta)
│   ├── mongo-product.repository.ts     implementación MongoDB
│   └── in-memory-product.repository.ts implementación en memoria
└── discount/discount.strategy.ts       patrón Strategy
```

Flujo: **Resolver → Service → ProductRepository → (MongoDB | memoria)**

### Patrón Repository

`ProductRepository` es una clase abstracta que define *qué* operaciones de datos existen
(`findAll`, `findById`, `create`, `updateStock`). El `ProductsService` recibe esa abstracción por
inyección de dependencias y **no sabe** si los datos vienen de MongoDB o de memoria. En
`products.module.ts` se elige la implementación concreta:

```ts
{ provide: ProductRepository, useClass: useMongo ? MongoProductRepository : InMemoryProductRepository }
```

Ventajas: la lógica de negocio queda separada del acceso a datos, se puede cambiar de base de
datos sin tocar el Service, y se puede testear el Service con un repositorio falso.

### Patrón Strategy (políticas de descuento)

Se define una interfaz `DiscountStrategy` con un método `apply(price)` y una clase por política:

- `NoDiscountStrategy` → devuelve el mismo precio.
- `PercentageDiscountStrategy(10)` → 10 % de descuento.
- `PercentageDiscountStrategy(20)` → 20 % de descuento.

Un mapa `DISCOUNT_STRATEGIES` asocia cada valor del enum `DiscountPolicy` con su estrategia. El
Service elige la estrategia en tiempo de ejecución (`DISCOUNT_STRATEGIES[policy].apply(precio)`)
sin `if/else` ni `switch`. Para agregar una política nueva (por ejemplo "2x1" o "descuento por
cantidad") se crea otra clase que implemente `DiscountStrategy` y se registra en el mapa, sin
modificar el Service (principio abierto/cerrado). Se expone en la query `priceWithDiscount`.

---

## Enunciado 3 – Frontend React

Con el backend corriendo:

```bash
cd ejercicio3
npm install
npm run dev                  # abre http://localhost:5173
```

Si el backend está en otra URL: variable `VITE_API_URL` (por defecto `http://localhost:3000/graphql`).

### Funcionalidades

- Listado de productos con nombre, precio y stock.
- Buscador por nombre (filtra mientras se escribe).
- Indicador visual **Disponible** (verde) o **Agotado** (rojo).
- Formulario para registrar un producto (con validaciones).
- Estados de carga ("Cargando productos...") y error (con botón "Reintentar").

### Estructura (separación de componentes y consumo de datos)

```
src/
├── api/apolloClient.js          configuración de Apollo Client
├── api/productQueries.js        query GET_PRODUCTS y mutation CREATE_PRODUCT
├── services/productService.js   funciones que llaman al backend (fetchProducts, createProduct)
├── hooks/useProducts.js         hook con useState + useEffect: lista, loading, error
├── components/
│   ├── ProductList.jsx          tabla + badge Disponible/Agotado
│   ├── ProductForm.jsx          formulario de alta
│   └── SearchBar.jsx            buscador
└── App.jsx                      compone todo
```

Los componentes solo reciben datos y funciones por props; no saben que existe GraphQL.
El hook `useProducts` maneja el estado y el service hace las llamadas con Apollo Client.

---

## Control de versiones

Se trabajó con una rama por enunciado, integradas a `main` con merge:

- `feature/ejercicio1-logica`
- `feature/ejercicio2-backend`
- `feature/ejercicio3-frontend`

---

## Registro de uso de Inteligencia Artificial

| Herramienta | Uso |
|---|---|
| Claude Code (Anthropic), extensión de VS Code | Generación del código base de los tres enunciados, resolución de errores de dependencias (versiones de Apollo/GraphQL con NestJS 12), redacción de este README y de los tests del enunciado 1. |

Todo el código fue revisado, ejecutado y probado manualmente (consultas y mutaciones GraphQL,
validaciones, persistencia y la interfaz React). Entiendo y puedo explicar cada parte de la solución.
