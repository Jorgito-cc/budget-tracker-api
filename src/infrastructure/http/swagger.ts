import { Application } from "express";

export const swaggerSpec = {
  openapi: "3.0.0",
  info: {
    title: "Budget Tracker & Cotización API",
    version: "1.0.0",
    description:
      "Documentación interactiva de la API REST para el sistema de control de presupuestos, categorías y registro de gastos.",
    contact: {
      name: "Soporte Cotización Pro",
    },
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Servidor de desarrollo local",
    },
  ],
  components: {
    securitySchemes: {
      BearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        description: "Ingresa el token JWT obtenido en el login o registro",
      },
    },
    schemas: {
      User: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          name: { type: "string", example: "Jorge Perez" },
          email: { type: "string", format: "email", example: "jorge@example.com" },
          createdAt: { type: "string", format: "date-time" },
        },
      },
      RegisterRequest: {
        type: "object",
        required: ["name", "email", "password"],
        properties: {
          name: { type: "string", example: "Jorge Perez" },
          email: { type: "string", format: "email", example: "jorge@example.com" },
          password: { type: "string", format: "password", example: "12345678" },
        },
      },
      LoginRequest: {
        type: "object",
        required: ["email", "password"],
        properties: {
          email: { type: "string", format: "email", example: "jorge@example.com" },
          password: { type: "string", format: "password", example: "12345678" },
        },
      },
      AuthResponse: {
        type: "object",
        properties: {
          token: { type: "string", example: "eyJhbGciOiJIUzI1NiIsInR5cCI..." },
          user: {
            $ref: "#/components/schemas/User",
          },
        },
      },
      Budget: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          name: { type: "string", example: "Presupuesto Mensual Marzo" },
          totalAmount: { type: "number", example: 5000.0 },
          startDate: { type: "string", format: "date-time", example: "2026-03-01T00:00:00.000Z" },
          endDate: { type: "string", format: "date-time", example: "2026-03-31T23:59:59.000Z" },
          userId: { type: "string", format: "uuid" },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" },
        },
      },
      CreateBudgetRequest: {
        type: "object",
        required: ["name", "totalAmount", "startDate", "endDate"],
        properties: {
          name: { type: "string", example: "Presupuesto Operativo" },
          totalAmount: { type: "number", example: 12000 },
          startDate: { type: "string", format: "date", example: "2026-03-01" },
          endDate: { type: "string", format: "date", example: "2026-03-31" },
        },
      },
      UpdateBudgetRequest: {
        type: "object",
        properties: {
          name: { type: "string", example: "Presupuesto Actualizado" },
          totalAmount: { type: "number", example: 15000 },
          startDate: { type: "string", format: "date", example: "2026-03-01" },
          endDate: { type: "string", format: "date", example: "2026-04-15" },
        },
      },
      BudgetSummary: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          name: { type: "string", example: "Presupuesto Mensual" },
          totalAmount: { type: "number", example: 5000 },
          startDate: { type: "string", format: "date-time" },
          endDate: { type: "string", format: "date-time" },
          totalExpenses: { type: "number", example: 2150.5 },
          remainingAmount: { type: "number", example: 2849.5 },
          isActive: { type: "boolean", example: true },
        },
      },
      Category: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          name: { type: "string", example: "Alimentación" },
          color: { type: "string", example: "#3B82F6" },
          userId: { type: "string", format: "uuid" },
          totalExpenses: { type: "number", example: 450.0 },
          createdAt: { type: "string", format: "date-time" },
        },
      },
      CreateCategoryRequest: {
        type: "object",
        required: ["name", "color"],
        properties: {
          name: { type: "string", example: "Transporte" },
          color: { type: "string", example: "#10B981" },
        },
      },
      UpdateCategoryRequest: {
        type: "object",
        properties: {
          name: { type: "string", example: "Transporte Público" },
          color: { type: "string", example: "#059669" },
        },
      },
      Expense: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          amount: { type: "number", example: 120.5 },
          date: { type: "string", format: "date-time" },
          description: { type: "string", nullable: true, example: "Compra en supermercado" },
          categoryId: { type: "string", format: "uuid" },
          budgetId: { type: "string", format: "uuid" },
          createdAt: { type: "string", format: "date-time" },
          categoryName: { type: "string", example: "Alimentación" },
          categoryColor: { type: "string", example: "#3B82F6" },
        },
      },
      CreateExpenseRequest: {
        type: "object",
        required: ["amount", "date", "categoryId", "budgetId"],
        properties: {
          amount: { type: "number", example: 150.0 },
          date: { type: "string", format: "date", example: "2026-03-05" },
          description: { type: "string", example: "Almuerzo de trabajo" },
          categoryId: { type: "string", format: "uuid" },
          budgetId: { type: "string", format: "uuid" },
        },
      },
      ExpensesByCategory: {
        type: "object",
        properties: {
          categoryId: { type: "string", format: "uuid" },
          categoryName: { type: "string", example: "Alimentación" },
          categoryColor: { type: "string", example: "#3B82F6" },
          total: { type: "number", example: 850.0 },
          percentage: { type: "number", example: 42.5 },
        },
      },
      ExpensesByDay: {
        type: "object",
        properties: {
          date: { type: "string", example: "2026-03-05" },
          total: { type: "number", example: 250.0 },
          expenses: {
            type: "array",
            items: { $ref: "#/components/schemas/Expense" },
          },
        },
      },
      ErrorResponse: {
        type: "object",
        properties: {
          error: { type: "string", example: "Mensaje de error detallado" },
        },
      },
    },
  },
  paths: {
    "/health": {
      get: {
        tags: ["Salud del Sistema"],
        summary: "Verificar estado de la API",
        responses: {
          200: {
            description: "Servicio activo y funcionando",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", example: "OK" },
                    timestamp: { type: "string", format: "date-time" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/auth/register": {
      post: {
        tags: ["Autenticación"],
        summary: "Registrar un nuevo usuario",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/RegisterRequest" },
            },
          },
        },
        responses: {
          201: {
            description: "Usuario registrado con éxito",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/AuthResponse" },
              },
            },
          },
          400: {
            description: "Datos inválidos o usuario ya existente",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
    "/api/auth/login": {
      post: {
        tags: ["Autenticación"],
        summary: "Iniciar sesión",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/LoginRequest" },
            },
          },
        },
        responses: {
          200: {
            description: "Autenticación exitosa",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/AuthResponse" },
              },
            },
          },
          401: {
            description: "Credenciales incorrectas",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
    "/api/budgets": {
      get: {
        tags: ["Presupuestos"],
        summary: "Obtener todos los presupuestos del usuario",
        security: [{ BearerAuth: [] }],
        responses: {
          200: {
            description: "Lista de presupuestos",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Budget" },
                },
              },
            },
          },
          401: { description: "No autorizado" },
        },
      },
      post: {
        tags: ["Presupuestos"],
        summary: "Crear un nuevo presupuesto",
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateBudgetRequest" },
            },
          },
        },
        responses: {
          201: {
            description: "Presupuesto creado con éxito",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Budget" },
              },
            },
          },
          400: { description: "Campos faltantes o inválidos" },
          401: { description: "No autorizado" },
        },
      },
    },
    "/api/budgets/active": {
      get: {
        tags: ["Presupuestos"],
        summary: "Obtener presupuestos activos según la fecha actual",
        security: [{ BearerAuth: [] }],
        responses: {
          200: {
            description: "Lista de presupuestos activos",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Budget" },
                },
              },
            },
          },
          401: { description: "No autorizado" },
        },
      },
    },
    "/api/budgets/{id}/summary": {
      get: {
        tags: ["Presupuestos"],
        summary: "Obtener resumen financiero del presupuesto (gastos y saldo)",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "UUID del presupuesto",
            schema: { type: "string", format: "uuid" },
          },
        ],
        responses: {
          200: {
            description: "Resumen del presupuesto",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/BudgetSummary" },
              },
            },
          },
          404: { description: "Presupuesto no encontrado" },
          401: { description: "No autorizado" },
        },
      },
    },
    "/api/budgets/{id}": {
      put: {
        tags: ["Presupuestos"],
        summary: "Actualizar datos de un presupuesto",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "UUID del presupuesto",
            schema: { type: "string", format: "uuid" },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/UpdateBudgetRequest" },
            },
          },
        },
        responses: {
          200: {
            description: "Presupuesto actualizado",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Budget" },
              },
            },
          },
          400: { description: "Datos inválidos" },
          401: { description: "No autorizado" },
        },
      },
      delete: {
        tags: ["Presupuestos"],
        summary: "Eliminar un presupuesto y sus gastos asociados",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "UUID del presupuesto",
            schema: { type: "string", format: "uuid" },
          },
        ],
        responses: {
          204: { description: "Presupuesto eliminado con éxito" },
          400: { description: "Error al eliminar" },
          401: { description: "No autorizado" },
        },
      },
    },
    "/api/categories": {
      get: {
        tags: ["Categorías"],
        summary: "Listar todas las categorías con total de gastos acumulados",
        security: [{ BearerAuth: [] }],
        responses: {
          200: {
            description: "Lista de categorías",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Category" },
                },
              },
            },
          },
          401: { description: "No autorizado" },
        },
      },
      post: {
        tags: ["Categorías"],
        summary: "Crear una nueva categoría de gastos",
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateCategoryRequest" },
            },
          },
        },
        responses: {
          201: {
            description: "Categoría creada con éxito",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Category" },
              },
            },
          },
          400: { description: "Nombre y color son requeridos" },
          401: { description: "No autorizado" },
        },
      },
    },
    "/api/categories/{id}": {
      put: {
        tags: ["Categorías"],
        summary: "Actualizar una categoría",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "UUID de la categoría",
            schema: { type: "string", format: "uuid" },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/UpdateCategoryRequest" },
            },
          },
        },
        responses: {
          200: {
            description: "Categoría actualizada",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Category" },
              },
            },
          },
          400: { description: "Datos inválidos" },
          401: { description: "No autorizado" },
        },
      },
      delete: {
        tags: ["Categorías"],
        summary: "Eliminar una categoría",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "UUID de la categoría",
            schema: { type: "string", format: "uuid" },
          },
        ],
        responses: {
          204: { description: "Categoría eliminada con éxito" },
          400: { description: "Error al eliminar" },
          401: { description: "No autorizado" },
        },
      },
    },
    "/api/expenses": {
      post: {
        tags: ["Gastos"],
        summary: "Registrar un nuevo gasto en un presupuesto",
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateExpenseRequest" },
            },
          },
        },
        responses: {
          201: {
            description: "Gasto registrado con éxito",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Expense" },
              },
            },
          },
          400: { description: "Campos faltantes o la fecha está fuera del periodo" },
          401: { description: "No autorizado" },
        },
      },
    },
    "/api/expenses/budget/{budgetId}": {
      get: {
        tags: ["Gastos"],
        summary: "Obtener todos los gastos de un presupuesto",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            name: "budgetId",
            in: "path",
            required: true,
            description: "UUID del presupuesto",
            schema: { type: "string", format: "uuid" },
          },
        ],
        responses: {
          200: {
            description: "Lista de gastos",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Expense" },
                },
              },
            },
          },
          401: { description: "No autorizado" },
        },
      },
    },
    "/api/expenses/budget/{budgetId}/by-category": {
      get: {
        tags: ["Gastos"],
        summary: "Obtener gastos agrupados por categoría y porcentaje",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            name: "budgetId",
            in: "path",
            required: true,
            description: "UUID del presupuesto",
            schema: { type: "string", format: "uuid" },
          },
        ],
        responses: {
          200: {
            description: "Distribución de gastos por categoría",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/ExpensesByCategory" },
                },
              },
            },
          },
          401: { description: "No autorizado" },
        },
      },
    },
    "/api/expenses/budget/{budgetId}/by-period": {
      get: {
        tags: ["Gastos"],
        summary: "Obtener gastos agrupados por día en un rango de fechas",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            name: "budgetId",
            in: "path",
            required: true,
            description: "UUID del presupuesto",
            schema: { type: "string", format: "uuid" },
          },
          {
            name: "startDate",
            in: "query",
            required: true,
            description: "Fecha inicio (YYYY-MM-DD)",
            schema: { type: "string", format: "date" },
          },
          {
            name: "endDate",
            in: "query",
            required: true,
            description: "Fecha fin (YYYY-MM-DD)",
            schema: { type: "string", format: "date" },
          },
        ],
        responses: {
          200: {
            description: "Gastos agrupados cronológicamente",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/ExpensesByDay" },
                },
              },
            },
          },
          400: { description: "Fechas de inicio y fin son obligatorias" },
          401: { description: "No autorizado" },
        },
      },
    },
    "/api/expenses/{id}": {
      delete: {
        tags: ["Gastos"],
        summary: "Eliminar un gasto registrado",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "UUID del gasto",
            schema: { type: "string", format: "uuid" },
          },
        ],
        responses: {
          204: { description: "Gasto eliminado con éxito" },
          400: { description: "Error al eliminar gasto" },
          401: { description: "No autorizado" },
        },
      },
    },
  },
};

export const setupSwagger = async (app: Application) => {
  try {
    const swaggerUi = await import("swagger-ui-express");
    const ui = swaggerUi.default || swaggerUi;
    app.use("/api/docs", ui.serve, ui.setup(swaggerSpec));
    app.get("/docs", (req, res) => {
      res.redirect("/api/docs");
    });
  } catch (error) {
    app.get("/api/docs", (req, res) => {
      res.json(swaggerSpec);
    });
    app.get("/docs", (req, res) => {
      res.redirect("/api/docs");
    });
  }
};
