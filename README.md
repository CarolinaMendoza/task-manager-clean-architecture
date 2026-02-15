# 🗂️ Task Manager – Frontend Challenge (React + Next.js)

Aplicación de gestión de tareas desarrollada con **Next.js 16 (App Router)**, siguiendo principios de **arquitectura limpia**, gestión de estado global con **Zustand**, mocks de API con **MSW** y pruebas unitarias con **Jest + React Testing Library**.

---

## 🚀 Demo

🔗 URL desplegada: _(agregar cuando subas a Vercel)_

---

## 🧪 Credenciales de acceso

Email: test@test.com
Password: 123456


La autenticación utiliza un **JWT simulado** mediante MSW.

---

## 🏗️ Arquitectura

El proyecto sigue una estructura basada en **Clean Architecture**, separando responsabilidades:

src/
│
├── domain/ # Entidades y value objects
│
├── application/ # Casos de uso (use cases)
│
├── infrastructure/ # Implementaciones concretas (API, storage, mocks)
│
├── presentation/ # Componentes UI y rutas
│
├── store/ # Estado global (Zustand)
│
└── app/ # Rutas Next.js (App Router)


### 🔹 Principios aplicados
- Separación de responsabilidades
- Inversión de dependencias (use cases dependen de contratos)
- Arquitectura escalable y testeable
- Componentes desacoplados de infraestructura

### Flujo de dependencias

UI (presentation) → Store/UseCases (application) → Repositories (infrastructure) → API (Next routes / MSW)

- **domain**: reglas del negocio (entidades / value objects)
- **application**: casos de uso (login, getTasks, createTask, updateStatus, deleteTask)
- **infrastructure**: detalles de implementación (fetch, storage, mocks)
- **presentation**: UI y navegación


---

## 🛠️ Tecnologías utilizadas

- **Next.js 16 (App Router)**
- **React 18+**
- **TypeScript**
- **Zustand** (state management)
- **MSW (Mock Service Worker)** para simular API
- **Jest + React Testing Library**
- **Tailwind CSS**

---

## 🔐 Autenticación

- Login simulado con JWT mock.
- Token almacenado en `localStorage`.
- Protección de ruta `/tasks` mediante guard.
- Logout elimina el token.

---

## 📦 Funcionalidades

✅ Login con autenticación simulada  
✅ Listado de tareas  
✅ Crear nueva tarea  
✅ Actualizar estado (todo / in_progress / done)  
✅ Eliminar tarea  
✅ UI responsive  
✅ Manejo de loading y errores  
✅ Estado global con Zustand  
✅ Mock API con MSW  
✅ Cobertura de pruebas superior al 70%

---

## 🧪 Testing

Se implementaron pruebas unitarias para:

- Use cases (auth + tasks)
- Repositorios
- Value Objects
- Store (Zustand)
- Componentes y rutas protegidas

### Ejecutar tests

```bash
npm test
Ejecutar con coverage
npm run test:coverage
Cobertura actual: ~90%

🧰 Instalación y ejecución
1️⃣ Clonar repositorio
git clone <url-del-repo>
cd task-manager
2️⃣ Instalar dependencias
npm install
3️⃣ Ejecutar en desarrollo
npm run dev
Abrir:

http://localhost:3000
🧩 API Mock (MSW)
La aplicación utiliza MSW para interceptar las llamadas a:

POST /api/login

GET /api/tasks

POST /api/tasks

PATCH /api/tasks/:id

DELETE /api/tasks/:id


## 🌐 API (Next.js Route Handlers)

Además del mock con MSW, el proyecto incluye una API mínima en Next.js para cumplir el entregable de “URL de API”.

Endpoints:

- `POST /api/login`
- `GET /api/tasks`
- `POST /api/tasks`
- `PATCH /api/tasks/:id`
- `DELETE /api/tasks/:id`

> Nota: La persistencia es en memoria (in-memory). En ambientes serverless (como Vercel), el estado puede reiniciarse si el runtime se recicla. Para un entorno real se usaría una base de datos.

## 🧪 Mocking con MSW (solo desarrollo)

En desarrollo se utiliza MSW para simular integración con la API sin depender del servidor.

Activación:
NEXT_PUBLIC_API_MOCKING=enabled

Recomendación:
- Dev: MSW ON (intercepta `/api/*`)
- Producción: MSW OFF y usa la API real de Next (`/api/*`)

👩‍💻 Autor
Desarrollado por Carolina
Frontend Developer – React / Next.js


---

# 🔥 Esto está alineado al reto

✔ Arquitectura limpia  
✔ Estado global  
✔ Mocks  
✔ JWT simulado  
✔ Tests + coverage  
✔ Explicación clara  
✔ Profesional  

---

## 🚀 Siguiente paso

Ahora toca:

1. Subir a GitHub
2. Deploy en Vercel
3. Poner la URL en el README

¿Vamos con deploy a Vercel ahora?