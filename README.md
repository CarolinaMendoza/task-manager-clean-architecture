# Task Manager - Clean Architecture

🔗 **Live demo:** https://task-manager-clean-architecture.vercel.app  
🔐 **Credenciales de prueba:**  
Email: test@test.com  
Password: 123456  

---

## 📌 Descripción

Aplicación de gestión de tareas desarrollada con **Next.js 16 (App Router)**, siguiendo principios de **Clean Architecture**.  

Incluye:

- Autenticación simulada con JWT
- CRUD completo de tareas
- Gestión de estado global con Zustand
- API interna con Next.js Route Handlers
- Pruebas unitarias con Jest + React Testing Library
- Deploy en Vercel

---

## 🛠️ Tecnologías utilizadas

- Next.js 16 (App Router)
- React 18+
- TypeScript
- Zustand
- Jest + React Testing Library
- Tailwind CSS
- Next.js Route Handlers (API interna)
- Vercel (deploy)

---

## 🏗️ Arquitectura

El proyecto sigue una estructura basada en **Clean Architecture**, separando responsabilidades:

```text
src/
├── domain/           # Entidades y value objects
├── application/      # Casos de uso (use cases)
├── infrastructure/   # Implementaciones concretas (API, storage)
├── presentation/     # Componentes UI y rutas
├── store/            # Estado global (Zustand)
└── app/              # Rutas Next.js (App Router + API)


### 🔹 Principios aplicados

- Separación de responsabilidades
- Inversión de dependencias (los use cases dependen de contratos)
- Arquitectura escalable y testeable
- Componentes desacoplados de infraestructura

### 🔄 Flujo de dependencias

UI (presentation)  
→ Store / Use Cases (application)  
→ Repositories (infrastructure)  
→ API interna (Next.js Route Handlers)

- **domain**: reglas del negocio (entidades / value objects)
- **application**: casos de uso (login, getTasks, createTask, updateStatus, deleteTask)
- **infrastructure**: implementación concreta (fetch, localStorage, API)
- **presentation**: UI y navegación

---

## 🔐 Autenticación

- Login simulado con JWT.
- Token almacenado en `localStorage`.
- Protección de ruta `/tasks` mediante `AuthGuard`.
- Logout elimina el token y redirige a `/login`.

---

## 📦 Funcionalidades

✅ Login con autenticación simulada  
✅ Listado de tareas desde API interna  
✅ Crear nueva tarea  
✅ Actualizar estado (todo / in_progress / done)  
✅ Eliminar tarea  
✅ UI responsive (Tailwind CSS)  
✅ Manejo de loading y errores  
✅ Estado global con Zustand  
✅ API implementada con Next.js Route Handlers  
✅ Cobertura de pruebas superior al 70%


## 🧪 Testing

Se implementaron pruebas unitarias para:

- Use cases (auth + tasks)
- Repositorios
- Value Objects
- Store (Zustand)
- Componentes y rutas protegidas

### ▶ Ejecutar tests

```bash
npm test
▶ Ejecutar con coverage
npm run test:coverage
Cobertura actual: ~90%

## 🎯 Decisiones Técnicas

- Se eligió **Zustand** por su simplicidad y bajo boilerplate frente a Redux.
- Se utilizó **Clean Architecture** para desacoplar UI de la lógica de negocio.
- Se implementaron **Next.js Route Handlers** para cumplir el requisito de API desplegable.
- Se priorizó alta cobertura de pruebas para garantizar confiabilidad y mantenibilidad.
- Se utilizó Tailwind CSS para acelerar el desarrollo UI manteniendo consistencia visual.

# 🧰 Instalación y ejecución

### 1️⃣ Clonar repositorio

```bash
git clone https://github.com/CarolinaMendoza/task-manager-clean-architecture.git
cd task-manager-clean-architecture
### 2️⃣ Instalar dependencias
npm install
### 3️⃣ Ejecutar en desarrollo
npm run dev
Abrir en el navegador:

http://localhost:3000
🌐 API (Next.js Route Handlers)
La aplicación incluye una API interna implementada con Next.js Route Handlers, desplegada junto con la aplicación en Vercel.

Endpoints disponibles
POST /api/login

GET /api/tasks

POST /api/tasks

PATCH /api/tasks/:id

DELETE /api/tasks/:id

⚠️ Nota:
La persistencia es in-memory (en memoria).
En entornos serverless como Vercel, el estado puede reiniciarse si la instancia se recicla.
En un entorno real se utilizaría una base de datos.


👩‍💻 Autor
Desarrollado por Carolina
Frontend Developer – React / Next.js


---
## ✅ Checklist del Reto

- [x] Autenticación simulada con JWT
- [x] CRUD completo de tareas
- [x] Gestión de estado global
- [x] Arquitectura limpia
- [x] Mocks para integración API
- [x] API desplegada
- [x] Cobertura de pruebas > 70%
- [x] Deploy en producción