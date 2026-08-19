# Cypress E2E Testing - Ecommerce

Suite completa de testing E2E con Cypress y TypeScript contra Practice Software Testing.

## Características

- **E2E Testing**: Flujo completo de compra
- **Page Object Model**: Arquitectura mantenible
- **TypeScript**: Tipado estático
- **API Testing**: Validación de endpoints
- **Custom Commands**: Comandos reutilizables
- **Multi-browser**: Chrome, Firefox

## Requisitos

- Node.js 20+
- npm

## Instalación

```bash
npm install
```

## Ejecución

```bash
# Abrir Cypress UI
npm run cy:open

# Ejecutar headless
npm run cy:run

# Ejecutar solo en Chrome
npm run cy:run:chrome

# Ejecutar solo en Firefox
npm run cy:run:firefox

# Ejecutar tests de smoke
npm run cy:run:smoke

# Ejecutar tests de regression
npm run cy:run:regression
```

## Estructura

```
cypress/
├── e2e/
│   ├── regression/
│   │   ├── ecommerce.cy.ts
│   │   └── api.cy.ts
│   └── smoke/
│       └── quick.cy.ts
├── pages/
│   ├── HomePage.ts
│   ├── ProductPage.ts
│   ├── CartPage.ts
│   └── LoginPage.ts
├── support/
│   └── e2e.ts
└── fixtures/
    └── products.json
```

<!-- lastupdate: 2026-08-18 21:18 -->
