# CasaConecta

Tienda en línea de dispositivos de domótica (seguridad, iluminación, climatización y cerraduras) dirigida a familias no técnicas del Valle de los Chillos, Quito. Incluye servicio de instalación a domicilio y un asistente conversacional en desarrollo.

**Proyecto integrador — Tecnologías Emergentes en Interfaces de Usuario**
Estudiante: Cristopher Jossue Sarmiento Sanchez · Desarrollo de Software
Docente: Alejandro Tupiza

## Problema

Las familias del sector quieren adoptar domótica pero no saben qué dispositivo comprar según su necesidad ni cómo instalarlo correctamente, lo que genera desconfianza y abandono de la compra.

## Objetivo

Ofrecer una tienda en línea que permita comprar dispositivos de domótica y agendar su instalación a domicilio, apoyada por un asistente conversacional que recomienda productos según la necesidad expresada por el usuario.

## Stack tecnológico

- **Frontend:** Angular (standalone components, Router, Signals)
- **Backend:** Node.js + Express (API REST)
- **Base de datos:** SQL Server (paquete `mssql`)
- **Autenticación:** bcrypt para hash de contraseñas
- **Tecnología emergente:** Asistente conversacional (LLM) + Web Speech API *(en desarrollo)*

## Funcionalidades implementadas

- Catálogo de productos conectado a base de datos real
- Registro e inicio de sesión con sesión persistente
- Carrito de compras funcional (agregar, quitar, modificar cantidades)
- Checkout completo: creación de pedidos reales en la base de datos
- Agendamiento de instalación a domicilio integrado al checkout
- Rutas protegidas (carrito y confirmación exigen sesión iniciada)
- Página de ubicación con mapa embebido
- Diseño visual propio (paleta y tipografía personalizadas)

## Estructura del proyecto

```
casaconecta/
├── backend/
│   ├── server.js
│   └── src/
│       ├── config/         # Conexión a SQL Server
│       ├── controllers/    # Lógica de cada recurso
│       ├── routes/         # Endpoints de la API
│       └── middlewares/    # Manejo de errores
└── frontend/
    └── src/app/
        ├── core/           # Servicios (Auth, Carrito, Productos, Pedidos) y guards
        ├── shared/         # Componentes reutilizables (Navbar, TarjetaProducto)
        └── features/       # Pantallas (Inicio, Catálogo, Carrito, Auth, Instalaciones, Ubicación, Pedidos)
```

## Requisitos

- Node.js (LTS)
- Angular CLI
- SQL Server (Developer o Express)

## Instalación y ejecución

**Backend:**
```bash
cd backend
npm install
# Copiar .env.example a .env y completar con tus credenciales de SQL Server
node server.js
```
Corre en `http://localhost:3000`

**Frontend:**
```bash
cd frontend
npm install
ng serve
```
Corre en `http://localhost:4200`

## Base de datos

El proyecto usa SQL Server con 6 tablas: `Categorias`, `Productos`, `Usuarios`, `Pedidos`, `Detalle_Pedido` e `Instalaciones`. La instalación es opcional por producto (no por pedido completo), por lo que `Instalaciones` se relaciona con `Detalle_Pedido`.

## Estado actual y limitaciones conocidas

- El widget visual del chatbot está listo; la conexión funcional al modelo de lenguaje está pendiente.
- El formulario independiente de "Agendar instalación" (`/instalaciones`) es informativo; la instalación real se gestiona dentro del flujo de checkout del carrito.

## Repositorio

https://github.com/sarmientocris/casaconecta
