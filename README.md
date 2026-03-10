# Sistema de Cotizacion - Backend

## Descripcion

API REST para el sistema de gestion de presupuestos y control de gastos. Implementa autenticacion JWT, manejo de presupuestos multiples, categorizacion de gastos y generacion de reportes.

## Tecnologias

- Node.js 18+ - Runtime de JavaScript
- TypeScript - Tipado estatico
- Express - Framework web
- Prisma ORM - Object-Relational Mapping
- PostgreSQL - Base de datos relacional
- JWT - Autenticacion y autorizacion
- bcryptjs - Encriptacion de contrasenas
- Zod - Validacion de esquemas
- ts-node-dev - Desarrollo con hot reload

## Arquitectura

El proyecto sigue Hexagonal Architecture (Clean Architecture):

```
src/
  domain/                     Capa de dominio (logica de negocio)
    entities/                 Entidades del dominio
    repositories/             Interfaces de repositorios
  application/                Capa de aplicacion
    dto/                      Data Transfer Objects
    use-cases/                Casos de uso
  infrastructure/             Capa de infraestructura
    database/                 Prisma y repositorios
    http/                     Express, controladores, rutas
      controllers/            Controladores HTTP
      middlewares/            Middlewares (auth, etc.)
      routes/                 Definicion de rutas
```

## Requisitos Previos

- Node.js 18.x o superior
- PostgreSQL 14.x o superior
- npm 9.x o superior

## Instalacion

1. Instalar dependencias:

```bash
cd server
npm install
```

2. Configurar variables de entorno:

Crear archivo .env en la raiz del proyecto server:

```env
DATABASE_URL="postgresql://usuario:password@localhost:5432/nombre_db?schema=public"
JWT_SECRET="tu_clave_secreta_muy_segura_aqui"
PORT=3000
```

3. Configurar base de datos:

```bash
npx prisma generate
npx prisma migrate deploy
npx prisma studio
```

## Scripts Disponibles

### Desarrollo

```bash
npm run dev
```

Inicia el servidor en modo desarrollo en http://localhost:3000

### Produccion

```bash
npm run build
```

Compila TypeScript a JavaScript en la carpeta dist/

```bash
npm start
```

Ejecuta el servidor compilado en produccion

### Base de Datos

```bash
npx prisma migrate dev --name nombre_migracion
npx prisma migrate deploy
npx prisma migrate reset
npx prisma studio
```

## Modelo de Base de Datos

### User (Usuario)
- id: String (UUID)
- name: String
- email: String (unique)
- password: String (hasheado)
- createdAt: DateTime
- budgets: Budget[]
- categories: Category[]

### Budget (Presupuesto)
- id: String (UUID)
- name: String
- totalAmount: Decimal
- startDate: DateTime
- endDate: DateTime
- isActive: Boolean
- userId: String
- user: User
- expenses: Expense[]
- unique: [userId, name]

### Category (Categoria)
- id: String (UUID)
- name: String
- color: String (hex)
- userId: String
- user: User
- expenses: Expense[]
- unique: [userId, name]

### Expense (Gasto)
- id: String (UUID)
- amount: Decimal
- date: DateTime
- description: String (opcional)
- categoryId: String
- budgetId: String
- category: Category
- budget: Budget
- createdAt: DateTime

## API Endpoints

### Autenticacion

```
POST /api/auth/register
Body: { name, email, password }
Response: { user, token }

POST /api/auth/login
Body: { email, password }
Response: { user, token }
```

### Presupuestos

```
GET /api/budgets
Headers: Authorization: Bearer {token}
Response: Budget[]

GET /api/budgets/active
Headers: Authorization: Bearer {token}
Response: Budget[]

POST /api/budgets
Headers: Authorization: Bearer {token}
Body: { name, totalAmount, startDate, endDate }
Response: Budget

PUT /api/budgets/:id
Headers: Authorization: Bearer {token}
Body: { name?, totalAmount?, startDate?, endDate?, isActive? }
Response: Budget

DELETE /api/budgets/:id
Headers: Authorization: Bearer {token}
Response: 204 No Content

GET /api/budgets/:id/summary
Headers: Authorization: Bearer {token}
Response: { budget, totalExpenses, remainingAmount }
```

### Categorias

```
GET /api/categories
Headers: Authorization: Bearer {token}
Response: Category[]

POST /api/categories
Headers: Authorization: Bearer {token}
Body: { name, color }
Response: Category

PUT /api/categories/:id
Headers: Authorization: Bearer {token}
Body: { name?, color? }
Response: Category

DELETE /api/categories/:id
Headers: Authorization: Bearer {token}
Response: 204 No Content
```

### Gastos

```
POST /api/expenses
Headers: Authorization: Bearer {token}
Body: { amount, date, description?, categoryId, budgetId }
Response: Expense

GET /api/expenses/budget/:budgetId
Headers: Authorization: Bearer {token}
Response: Expense[]

GET /api/expenses/category/:budgetId
Headers: Authorization: Bearer {token}
Response: ExpensesByCategoryDTO[]

GET /api/expenses/period/:budgetId?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD
Headers: Authorization: Bearer {token}
Response: ExpensesByDayDTO[]

DELETE /api/expenses/:id
Headers: Authorization: Bearer {token}
Response: 204 No Content
```

## Casos de Uso

### Budget (Presupuesto)
- CreateBudget - Crear nuevo presupuesto
- UpdateBudget - Actualizar presupuesto existente
- GetBudgetSummary - Obtener resumen con gastos

### Category (Categoria)
- CreateCategory - Crear nueva categoria
- UpdateCategory - Actualizar categoria
- DeleteCategory - Eliminar categoria

### Expense (Gasto)
- RegisterExpense - Registrar nuevo gasto
- GetExpensesByCategory - Agrupar gastos por categoria
- GetExpensesByPeriod - Obtener gastos por periodo

### Auth (Autenticacion)
- RegisterUser - Registro de usuario
- LoginUser - Autenticacion de usuario

## Middleware

### authMiddleware
Protege rutas que requieren autenticacion:
- Verifica token JWT en header Authorization: Bearer {token}
- Valida expiracion del token
- Anade userId al objeto req

## Validaciones

### Reglas de Negocio

1. Presupuestos
   - El nombre debe ser unico por usuario
   - totalAmount debe ser mayor a 0
   - startDate debe ser menor que endDate

2. Categorias
   - El nombre debe ser unico por usuario
   - El color debe ser un codigo hexadecimal valido

3. Gastos
   - El amount debe ser mayor a 0
   - La categoria y presupuesto deben pertenecer al usuario
   - La fecha del gasto debe estar dentro del periodo del presupuesto

## Seguridad

### Autenticacion
- Contrasenas hasheadas con bcryptjs (10 rounds)
- Tokens JWT con expiracion de 7 dias
- Secret key en variable de entorno

### Autorizacion
- Todas las operaciones verifican que los recursos pertenezcan al usuario
- Middleware de autenticacion en todas las rutas protegidas

### Validacion
- DTOs con Zod para validar entrada
- Sanitizacion de datos antes de guardar

## Manejo de Errores

El API retorna errores en formato JSON:

```json
{
  "error": "Descripcion del error"
}
```

Codigos HTTP:
- 200 - Exito
- 201 - Creado
- 204 - Sin contenido (delete exitoso)
- 400 - Peticion incorrecta
- 401 - No autorizado
- 404 - No encontrado
- 500 - Error del servidor

## Despliegue

### Produccion

1. Compilar TypeScript:
```bash
npm run build
```

2. Configurar variables de entorno en servidor

3. Ejecutar migraciones:
```bash
npx prisma migrate deploy
```

4. Iniciar servidor:
```bash
npm start
```

### Docker (Opcional)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npx prisma generate
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Variables de Entorno

```env
DATABASE_URL=postgresql://...
JWT_SECRET=clave_secreta
PORT=3000
NODE_ENV=production
```

## Notas de Desarrollo

### TypeScript
- Strict mode habilitado
- Todas las entidades y DTOs estan tipados

### Prisma
- Schema en prisma/schema.prisma
- Migraciones en prisma/migrations/
- Cliente generado en node_modules/.prisma/client

### Arquitectura
- Separacion clara de responsabilidades
- Dependency Injection en casos de uso
- Repository pattern para acceso a datos
