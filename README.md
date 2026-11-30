# CineBob

Aplicación web frontend desarrollada con **React**, **TypeScript** y **Emotion** (`@emotion/react` y `@emotion/styled`) para registrar películas vistas, puntuarlas, redactar reseñas y gestionar géneros cinematográficos con autenticación basada en **JWT** y modo de vista previa sin backend.

---

## Características principales

* **Autenticación y sesión:** inicio de sesión con correo y contraseña mediante `authService` y `AuthContext`, persistencia en `localStorage`, sincronización entre pestañas y rutas protegidas con `ProtectedRoute`. Incluye acceso de vista previa local (`demo-token-123`) sin necesidad de backend.
* **Gestión de películas (CRUD):** listado, creación, edición y borrado de entradas del diario con título, director, año, género, fecha de visionado, puntuación de 1 a 5 estrellas, reseña y póster (con búsqueda automática opcional).
* **Búsqueda con debounce y filtrado:** búsqueda en tiempo real con retardo de `400 ms`, cancelación de peticiones en curso mediante `AbortController`, filtro por género y contador de resultados mostrados frente al total.
* **Gestión de géneros (CRUD):** administración completa de géneros cinematográficos vinculados a las películas.
* **Panel de resumen y perfil:** métricas agregadas (total de películas, nota media, películas de 5 estrellas y géneros), últimas vistas y datos de la cuenta activa.
* **Estética oscura y ámbar:** sistema de diseño centralizado en `src/styles/theme.ts` y `src/styles/emotion.d.ts` combinado con estilos base en `src/styles/cinebob.css`.

---

## Requisitos previos

* **Node.js** (versión 18 o superior recomendada)
* **npm** (incluido con Node.js)
* Backend REST API compatible con los endpoints de autenticación, películas y géneros (opcional si se utiliza el modo vista previa desde la pantalla de login).

---

## Instalación

1. Clona el repositorio y entra en el directorio del proyecto:

```bash
git clone <https://github.com/rickylr75/A2.3.-Proyecto-de-frontend-utilizando-el-framework-ReactJS.git>
cd <A2.3.-Proyecto-de-frontend-utilizando-el-framework-ReactJS>
```

2. Instala las dependencias del proyecto:

```bash
npm install
```

3. Configura las variables de entorno creando un archivo `.env` en la raíz del proyecto (si el servicio `api.ts` utiliza `VITE_API_URL`):

```env
VITE_API_URL=http://localhost:3000/api
```

*(Ajusta la URL base según el puerto o dirección de tu servidor backend).*

---

## Scripts disponibles

* **Servidor de desarrollo:**

```bash
npm run dev
```

Inicia la aplicación en modo desarrollo con recarga en caliente.

* **Comprobación de tipos y compilación de producción:**

```bash
npm run build
```

Ejecuta `tsc -b && vite build` para validar TypeScript y generar el bundle optimizado en la carpeta `dist/`.

* **Vista previa del build de producción:**

```bash
npm run preview
```

Sirve localmente la versión compilada en `dist/`.

---

## Estructura del proyecto

```text
src/
├── components/
│   ├── Layout.tsx          # Estructura principal (cabecera, menú lateral, Outlet y logout)
│   └── ProtectedRoute.tsx  # Protección de rutas privadas según estado de autenticación
├── context/
│   └── AuthContext.tsx     # Estado global de usuario, token JWT, login/logout y localStorage
├── hooks/
│   ├── useAuth.ts          # Acceso tipado al contexto de autenticación
│   ├── useGet.ts           # Hook reutilizable para peticiones GET con AbortController y modo demo
│   └── usePrivateMutation.ts # Hook para operaciones de escritura (POST, PUT/PATCH, DELETE)
├── pages/
│   ├── HomePage.tsx        # Resumen de métricas y últimas películas vistas
│   ├── LoginPage.tsx       # Formulario de acceso JWT y botón de vista previa local
│   ├── PeliculasPage.tsx   # CRUD de películas, búsqueda con debounce (400 ms) y filtro por género
│   ├── GenerosPage.tsx     # CRUD de géneros cinematográficos
│   ├── PerfilPage.tsx      # Información de sesión y cierre de sesión
│   └── NotFoundPage.tsx    # Vista para rutas no existentes (404)
├── services/
│   ├── api.ts              # Cliente HTTP base con gestión de cabeceras y errores
│   ├── authService.ts      # Peticiones de autenticación y perfil
│   ├── peliculasService.ts # Operaciones CRUD y consulta filtrada de películas
│   └── generosService.ts   # Operaciones CRUD de géneros
├── styles/
│   ├── cinebob.css         # Clases utilitarias y estilos base
│   ├── emotion.d.ts        # Ampliación de tipos de Theme para @emotion/react
│   └── theme.ts            # Paleta oscura y ámbar, espaciados, bordes y tipografías
├── types/
│   └── index.ts            # Interfaces y tipos compartidos (User, Pelicula, Genero, Auth...)
└── App.tsx                 # Configuración de ThemeProvider y rutas con React Router
```

---

## Decisiones técnicas destacadas

* **Tipado estricto con Emotion:** se extendió la interfaz `Theme` de `@emotion/react` en `src/styles/emotion.d.ts` para que coincida con `src/styles/theme.ts`, garantizando autocompletado y compilación limpia con `tsc -b`.
* **Cancelación de búsquedas:** el buscador de películas aplica un `debounce` de `400 ms` y pasa un `AbortSignal` a través de `useGet` para evitar condiciones de carrera o actualizaciones de estado tras desmontar o cambiar de filtro.
* **Separación de responsabilidades:** las llamadas HTTP se encapsulan en `services/`, el estado de red y mutaciones en `hooks/`, y las vistas en `pages/`.