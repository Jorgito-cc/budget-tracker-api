# Budget Tracker - Backend API

API REST para el sistema de control de presupuestos, categorizacion de gastos y analisis financiero. Desarrollada con arquitectura hexagonal y autenticacion JWT.

## Demostracion en Linea del Frontend

- Despliegue Frontend en Netlify: https://budget-tracker-b.netlify.app/login

Nota sobre el entorno: El frontend se encuentra desplegado en Netlify como demostracion interactiva de la interfaz. La API Backend se ejecuta en entorno local junto con la base de datos PostgreSQL para procesar la autenticacion JWT y la persistencia de datos.

## Repositorios del Proyecto

- Repositorio Backend: https://github.com/Jorgito-cc/budget-tracker-api.git
- Repositorio Frontend: https://github.com/Jorgito-cc/budget-tracker.git

## Tecnologias

- Node.js 18+
- TypeScript
- Express 5
- Prisma ORM 5
- PostgreSQL
- JSON Web Tokens (JWT)
- bcryptjs
- Zod
- Swagger UI / OpenAPI 3.0

## Documentacion Interactiva (Swagger / OpenAPI)

La API cuenta con documentacion interactiva OpenAPI 3.0 mediante Swagger UI:

- URL Swagger UI: http://localhost:3000/api/docs
- Acceso directo alternativo: http://localhost:3000/docs
- Soporte para autorizacion JWT mediante el boton "Authorize" con esquema Bearer Token.

## Arquitectura

El backend implementa Arquitectura Hexagonal (Clean Architecture):

```
src/
  domain/                     Capa de dominio (logica de negocio pura)
    entities/                 Entidades de negocio (User, Budget, Category, Expense)
    repositories/             Interfaces de puertos de persistencia
  application/                Capa de aplicacion
    dto/                      Data Transfer Objects tipados
    use-cases/                Casos de uso independientes
  infrastructure/             Capa de infraestructura
    database/                 Prisma ORM y repositorios PostgreSQL
    http/                     Servidor Express, controladores, rutas, middlewares y Swagger
```

## Requisitos Previos

- Node.js 18.x o superior
- PostgreSQL 14.x o superior
- npm 9.x o superior

## Instalacion y Configuracion

1. Clonar el repositorio:

```bash
git clone https://github.com/Jorgito-cc/budget-tracker-api.git
cd budget-tracker-api
```

2. Instalar dependencias:

```bash
npm install
```

3. Configurar variables de entorno:

Crear archivo `.env` en la raiz de `budget-tracker-api`:

```env
PORT=3000
NODE_ENV=development
DATABASE_URL="postgresql://postgres:123456789@localhost:5432/cotizacionAPI?schema=public"
JWT_SECRET="clave_secreta_para_firmar_tokens"
JWT_EXPIRES_IN=7d
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:5174
```

4. Ejecutar migraciones de base de datos:

```bash
npm run prisma:generate
npm run prisma:migrate
```

## Scripts Disponibles

### Servidor de Desarrollo

```bash
npm run dev
```

Inicia el servidor con recarga automatica en http://localhost:3000.

### Compilacion

```bash
npm run build
```

Compila el codigo TypeScript a JavaScript en la carpeta `dist/`.

### Servidor en Produccion

```bash
npm start
```

### Administrador de Base de Datos (Prisma Studio)

```bash
npm run prisma:studio
```

## Endpoints de la API

### Autenticacion

- POST /api/auth/register - Registro de nuevo usuario.
- POST /api/auth/login - Inicio de sesion y generacion de token JWT.

### Presupuestos (Requiere Token Bearer)

- GET /api/budgets - Listado de presupuestos con total gastado y saldo restante.
- GET /api/budgets/active - Listado de presupuestos activos a la fecha actual.
- GET /api/budgets/:id/summary - Resumen financiero detallado de un presupuesto.
- POST /api/budgets - Creacion de presupuesto.
- PUT /api/budgets/:id - Actualizacion de presupuesto.
- DELETE /api/budgets/:id - Eliminacion de presupuesto y sus gastos vinculados.

### Categorias (Requiere Token Bearer)

- GET /api/categories - Listado de categorias con total acumulado.
- POST /api/categories - Creacion de categoria con nombre y color hexadecimal.
- PUT /api/categories/:id - Modificacion de categoria.
- DELETE /api/categories/:id - Eliminacion de categoria.

### Gastos (Requiere Token Bearer)

- POST /api/expenses - Registro de gasto con monto, fecha, categoria y presupuesto.
- GET /api/expenses/budget/:budgetId - Listado de gastos por presupuesto.
- GET /api/expenses/budget/:budgetId/by-category - Gastos agrupados por categoria y porcentaje.
- GET /api/expenses/budget/:budgetId/by-period - Gastos agrupados por dia dentro de un rango de fechas.
- DELETE /api/expenses/:id - Eliminacion de gasto.

### Estado del Sistema

- GET /health - Verificacion de operatividad del servidor.

## Modelo de Datos (Prisma Schema)

### User
- id: String (UUID, Clave primaria)
- name: String
- email: String (Unico)
- password: String (Hash con bcryptjs)
- createdAt / updatedAt: DateTime

### Budget
- id: String (UUID, Clave primaria)
- name: String
- totalAmount: Decimal (10, 2)
- startDate: DateTime
- endDate: DateTime
- userId: String (Clave foranea referenciando a User)

### Category
- id: String (UUID, Clave primaria)
- name: String
- color: String (Codigo Hex)
- userId: String (Clave foranea referenciando a User)

### Expense
- id: String (UUID, Clave primaria)
- amount: Decimal (10, 2)
- date: DateTime
- description: String (Opcional)
- categoryId: String (Clave foranea referenciando a Category)
- budgetId: String (Clave foranea referenciando a Budget)
