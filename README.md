# Landing Page de Evento Digital

Landing page interactiva desarrollada con Next.js y Node.js para promocionar un evento digital con sistema de registro.

## Características

### Frontend (Next.js)

- Sección de inicio con animaciones de entrada
- Sección de información del evento
- Formulario de registro con validaciones
- Galería multimedia con imágenes
- Animaciones interactivas (hover effects, scroll animations)
- Temporizador que oculta el formulario después de 5 minutos
- Diseño responsive
- Navegación suave entre secciones

### Backend (Node.js + Express)

- API REST para recibir datos del formulario
- Conexión a base de datos MySQL
- Validaciones de entrada (nombre, correo, mensaje)
- Prevención de registros duplicados por correo
- Endpoind para creación de registro

## Requisitos Previos

- Node.js 18+ y npm
- MySQL 8.0+ (o MariaDB)
- Git

## Instalación

### 1. Clonar e instalar dependencias

```bash
# Instalar dependencias del frontend
npm install

# Instalar dependencias del backend
cd server
npm install
cd ..
```

### 2. Configurar Base de Datos

1. Crear una base de datos MySQL (ejecuta en mysql el script de database.sql)
2. Copiar el archivo de ejemplo de configuración:

```bash
cd server
cp .env.example .env
```

3. Editar el archivo `.env` con tus credenciales de MySQL:

```env
DB_HOST=localhost
DB_USER=login_de_usuario
DB_PASSWORD=contraseña_de_usuario
DB_NAME=event_registrations
PORT=3001
```

### 3. Iniciar el Servidor Backend

```bash
cd server
npm start
```

O en modo desarrollo con auto-reload:

```bash
cd server
npm run dev
```

El servidor se ejecutará en `http://localhost:3001`

### 4. Iniciar el Servidor Frontend

En una nueva terminal:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`
